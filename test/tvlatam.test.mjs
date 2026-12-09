import test from "node:test";
import assert from "node:assert/strict";

const storage = new Map();
const config = new Map();

globalThis.kino = {
  config: {
    get: (k) => config.get(k) || null,
  },
  storage: {
    get: (k) => storage.get(k) || null,
    set: (k, v) => storage.set(k, v),
  },
  fetch: async (url) => {
    if (url === "http://test.com/custom.m3u") {
      return {
        ok: true,
        status: 200,
        text: async () => `#EXTM3U
#EXTINF:-1 tvg-id="custom1" tvg-logo="https://example.com/logo1.png" group-title="Noticias",Canal Noticias HD
http://190.108.83.69:8000/play/custom1/index.m3u8
#EXTINF:-1 tvg-id="custom2" group-title="Deportes",Canal Deportes 4K
http://190.108.83.69:8000/play/custom2/index.m3u8`,
      };
    }
    return { ok: false, status: 404, text: async () => "" };
  },
  log: () => {},
  error: (code, msg) => new Error(`${code}: ${msg}`),
};

const plugin = await import("../plugin.js");

test("liveCategories devuelve categorías válidas", async () => {
  const cats = await plugin.liveCategories();
  assert.ok(Array.isArray(cats));
  assert.ok(cats.length > 0);
  assert.ok(cats.some((c) => c.id === "deportes"));
});

test("liveChannels devuelve canales de deportes con logos", async () => {
  // Test con objeto { categoryId }
  const resObj = await plugin.liveChannels({ categoryId: "deportes" });
  assert.ok(resObj.items.length > 0);
  assert.ok(resObj.items.some((i) => i.title.includes("ESPN")));
  assert.ok(resObj.items[0].logo, "Los canales deben tener logo");

  // Test con string categoría directa
  const resStr = await plugin.liveChannels("deportes");
  assert.ok(resStr.items.length > 0);

  // Test con JSON string
  const resJson = await plugin.liveChannels('{"categoryId":"deportes"}');
  assert.ok(resJson.items.length > 0);
});

test("liveSearch filtra canales por nombre", async () => {
  const res = await plugin.liveSearch({ query: "espn" });
  assert.ok(res.items.length > 0);
  for (const item of res.items) {
    assert.match(item.title.toLowerCase(), /espn/);
  }
});

test("resolve devuelve stream del canal", async () => {
  const res = await plugin.resolve("a03s");
  assert.equal(res.url, "http://190.108.83.69:8000/play/a03s/index.m3u8");
  assert.equal(res.mime, "application/x-mpegURL");
});

test("home devuelve filas de deportes y cine con kind live y poster", async () => {
  const rows = await plugin.home();
  assert.ok(Array.isArray(rows));
  assert.ok(rows.length >= 2);
  assert.ok(rows[0].items.length > 0);
  assert.equal(rows[0].items[0].kind, "live");
  assert.ok(rows[0].items[0].poster, "Los ítems de home deben tener poster");
});

test("M3U personalizada se procesa con await r.text() y extrae tvg-logo", async () => {
  storage.clear();
  config.set("lista", "http://test.com/custom.m3u");
  const cats = await plugin.liveCategories();
  assert.ok(cats.length > 0);
  const chs = await plugin.liveChannels({ categoryId: "deportes" });
  assert.ok(chs.items.length > 0);
  const otros = await plugin.liveChannels({ categoryId: "otros" });
  assert.ok(otros.items.length > 0);
  assert.equal(otros.items[0].logo, "https://example.com/logo1.png");
  config.clear();
  storage.clear();
});

test("screen devuelve un scaffold válido con barra, buscador y canales", async () => {
  const root = await plugin.screen({ device: "phone" });
  assert.equal(root.type, "scaffold");
  assert.equal(root.appBar.title, "TV Latam");
  assert.equal(root.appBar.mergeWithKinoBar, true);
  assert.equal(root.body.type, "scroll");
  const col = root.body.children[0];
  assert.equal(col.type, "col");
  // Grid de canales presente
  const grid = col.children.find((c) => c.type === "grid");
  assert.ok(grid, "Debe incluir un grid de canales");
  assert.ok(grid.children.length > 0);
  const firstTile = grid.children[0];
  assert.equal(firstTile.type, "card");
  assert.equal(firstTile.badge.text, "EN VIVO");
});

test("screenEvent gestiona cambio de categoría, búsqueda y paginación", async () => {
  const evCat = await plugin.screenEvent({ name: "setCat", value: "cine" });
  assert.equal(evCat.state.cat, "cine");
  assert.equal(evCat.state.page, 0);

  const evSearch = await plugin.screenEvent({ name: "search", value: "espn" });
  assert.equal(evSearch.state.query, "espn");
  assert.equal(evSearch.state.page, 0);

  const evPage = await plugin.screenEvent({ name: "setPage", arg: "2" });
  assert.equal(evPage.state.page, 2);
});
