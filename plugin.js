// TV Latam: canales en vivo de una lista M3U (Perú, Chile, Argentina, España y canales
// internacionales), agrupados por género.
// Nivel superior solo con declaraciones (Kino carga el módulo sin red).
// La única llamada de red del plugin es kino.fetch(lista), y solo si la persona
// escribe una dirección en Configurar. Sin esa dirección usa la lista incluida.
// Los canales para adultos de la lista original no se incluyen.

const PAGINA = 200;
// Una categoría con este número de canales o menos se junta en "Otros"
// (Deportes nunca se junta).
const MAX_CATEGORIA_CHICA = 3;

// <datos>
const EMBEBIDA = [
  ["13 C","http://190.108.83.69:8000/play/a02o/index.m3u8"],
  ["A G WEST","http://190.108.83.69:8000/play/a0c9/index.m3u8"],
  ["A H L1MAX","http://190.108.83.69:8000/play/a0bl/index.m3u8"],
  ["A&E HD","http://190.108.83.69:8000/play/a02y/index.m3u8"],
  ["AMC HD","http://190.108.83.69:8000/play/a033/index.m3u8"],
  ["AMC SERIES","http://190.108.83.69:8000/play/a00p/index.m3u8"],
  ["ATV","http://190.108.83.69:8000/play/a019/index.m3u8"],
  ["AXN HD","http://190.108.83.69:8000/play/a04c/index.m3u8"],
  ["Adult Swim","http://190.108.83.69:8000/play/a02k/index.m3u8"],
  ["America TV HD","http://190.108.83.69:8000/play/a00f/index.m3u8"],
  ["Animal Planet HD","http://190.108.83.69:8000/play/a043/index.m3u8"],
  ["Antena 3","http://190.108.83.69:8000/play/a01e/index.m3u8"],
  ["Atres Series HD","http://190.108.83.69:8000/play/a0al/index.m3u8"],
  ["BBC World","http://190.108.83.69:8000/play/a01c/index.m3u8"],
  ["BETHEL TV","http://190.108.83.69:8000/play/a040/index.m3u8"],
  ["Baby TV","http://190.108.83.69:8000/play/a022/index.m3u8"],
  ["CCTV-CGTN","http://190.108.83.69:8000/play/a07h/index.m3u8"],
  ["CHV HD","http://190.108.83.69:8000/play/a03g/index.m3u8"],
  ["CNN Chile","http://190.108.83.69:8000/play/a0cs/index.m3u8"],
  ["CNN Espanol","http://190.108.83.69:8000/play/a023/index.m3u8"],
  ["Canal 13 HD","http://190.108.83.69:8000/play/a02v/index.m3u8"],
  ["Canal N","http://190.108.83.69:8000/play/a07r/index.m3u8"],
  ["Cartoon Network HD","http://190.108.83.69:8000/play/a08g/index.m3u8"],
  ["Cartoonito","http://190.108.83.69:8000/play/a0aa/index.m3u8"],
  ["Cinecanal HD","http://190.108.83.69:8000/play/a048/index.m3u8"],
  ["Cinemax","http://190.108.83.69:8000/play/a06s/index.m3u8"],
  ["Comedy Central HD","http://190.108.83.69:8000/play/a02z/index.m3u8"],
  ["DHE HD","http://190.108.83.69:8000/play/a03v/index.m3u8"],
  ["DW Espanol","http://190.108.83.69:8000/play/a01l/index.m3u8"],
  ["De Película","http://190.108.83.69:8000/play/a06o/index.m3u8"],
  ["Discovery Channel  HD","http://190.108.83.69:8000/play/a044/index.m3u8"],
  ["Discovery Kids HD","http://190.108.83.69:8000/play/a0bn/index.m3u8"],
  ["Discovery Science","http://190.108.83.69:8000/play/a02b/index.m3u8"],
  ["Discovery Theater HD","http://190.108.83.69:8000/play/a03e/index.m3u8"],
  ["Discovery Turbo","http://190.108.83.69:8000/play/a026/index.m3u8"],
  ["Discovery World HD","http://190.108.83.69:8000/play/a036/index.m3u8"],
  ["Disney HD","http://190.108.83.69:8000/play/a04f/index.m3u8"],
  ["Disney Junior","http://190.108.83.69:8000/play/a025/index.m3u8"],
  ["E! Entertainment TV","http://190.108.83.69:8000/play/a02c/index.m3u8"],
  ["ESPN 2 HD","http://190.108.83.69:8000/play/a0an/index.m3u8"],
  ["ESPN 3 HD","http://190.108.83.69:8000/play/a039/index.m3u8"],
  ["ESPN 4HD","http://190.108.83.69:8000/play/a04h/index.m3u8"],
  ["ESPN 5HD","http://190.108.83.69:8000/play/a032/index.m3u8"],
  ["ESPN 6HD","http://190.108.83.69:8000/play/a02w/index.m3u8"],
  ["ESPN 7HD","http://190.108.83.69:8000/play/a049/index.m3u8"],
  ["ESPN HD","http://190.108.83.69:8000/play/a03s/index.m3u8"],
  ["ESPN Premium HD","http://190.108.83.69:8000/play/a03w/index.m3u8"],
  ["ETC","http://190.108.83.69:8000/play/a08c/index.m3u8"],
  ["EWTN","http://190.108.83.69:8000/play/a02h/index.m3u8"],
  ["El Gourmet HD","http://190.108.83.69:8000/play/a030/index.m3u8"],
  ["El Trece","http://190.108.83.69:8000/play/a01d/index.m3u8"],
  ["Enlace","http://190.108.83.69:8000/play/a02j/index.m3u8"],
  ["Europa Europa","http://190.108.83.69:8000/play/a00z/index.m3u8"],
  ["Exitosa TV","http://190.108.83.69:8000/play/a07s/index.m3u8"],
  ["FX HD","http://190.108.83.69:8000/play/a04i/index.m3u8"],
  ["Film&Arts","http://190.108.83.69:8000/play/a00n/index.m3u8"],
  ["Food Network","http://190.108.83.69:8000/play/a08e/index.m3u8"],
  ["France 24","http://190.108.83.69:8000/play/a01j/index.m3u8"],
  ["G DS","http://190.108.83.69:8000/play/a0cb/index.m3u8"],
  ["G LA KARIBEÑA","http://190.108.83.69:8000/play/a0cd/index.m3u8"],
  ["GLOBAL","http://190.108.83.69:8000/play/a01b/index.m3u8"],
  ["Golden Edge","http://190.108.83.69:8000/play/a00w/index.m3u8"],
  ["Golden HD","http://190.108.83.69:8000/play/a00i/index.m3u8"],
  ["H AMERICA TV","http://190.108.83.69:8000/play/a097/index.m3u8"],
  ["H ATV SUR HD","http://190.108.83.69:8000/play/a0cq/index.m3u8"],
  ["H ATV+ HD","http://190.108.83.69:8000/play/a0cp/index.m3u8"],
  ["H LATELE HD","http://190.108.83.69:8000/play/a0cr/index.m3u8"],
  ["H LATINA HD","http://190.108.83.69:8000/play/a09a/index.m3u8"],
  ["H TV PERU","http://190.108.83.69:8000/play/a092/index.m3u8"],
  ["HBO 2","http://190.108.83.69:8000/play/a0cx/index.m3u8"],
  ["HBO Family HD","http://190.108.83.69:8000/play/a03x/index.m3u8"],
  ["HBO HD","http://190.108.83.69:8000/play/a035/index.m3u8"],
  ["HBO MUNDI","http://190.108.83.69:8000/play/a01h/index.m3u8"],
  ["HBO POP HD","http://190.108.83.69:8000/play/a03k/index.m3u8"],
  ["HBO Plus","http://190.108.83.69:8000/play/a06b/index.m3u8"],
  ["HBO Signature","http://190.108.83.69:8000/play/a01g/index.m3u8"],
  ["HBO XTREME HD","http://190.108.83.69:8000/play/a03y/index.m3u8"],
  ["HEI HD","http://190.108.83.69:8000/play/a072/index.m3u8"],
  ["HGTV","http://190.108.83.69:8000/play/a02f/index.m3u8"],
  ["HOLA TV HD","http://190.108.83.69:8000/play/a073/index.m3u8"],
  ["HTV","http://190.108.83.69:8000/play/a00q/index.m3u8"],
  ["History 2","http://190.108.83.69:8000/play/a00j/index.m3u8"],
  ["History Channel HD","http://190.108.83.69:8000/play/a045/index.m3u8"],
  ["Home & Health HD","http://190.108.83.69:8000/play/a08k/index.m3u8"],
  ["ID HD","http://190.108.83.69:8000/play/a04d/index.m3u8"],
  ["Kanal D Drama","http://190.108.83.69:8000/play/a084/index.m3u8"],
  ["L1","http://190.108.83.69:8000/play/a08s/index.m3u8"],
  ["L1 MAX","http://190.108.83.69:8000/play/a083/index.m3u8"],
  ["Las Estrellas HD","http://190.108.83.69:8000/play/a09l/index.m3u8"],
  ["Latina HD","http://190.108.83.69:8000/play/a00g/index.m3u8"],
  ["Lifetime","http://190.108.83.69:8000/play/a02i/index.m3u8"],
  ["Love Nature","http://190.108.83.69:8000/play/a085/index.m3u8"],
  ["MEGA HD","http://190.108.83.69:8000/play/a03m/index.m3u8"],
  ["MTV HD","http://190.108.83.69:8000/play/a03a/index.m3u8"],
  ["Movistar Deportes","http://190.108.83.69:8000/play/a07o/index.m3u8"],
  ["NTN 24 Horas","http://190.108.83.69:8000/play/a00r/index.m3u8"],
  ["Nat Geo HD","http://190.108.83.69:8000/play/a046/index.m3u8"],
  ["Nick HD","http://190.108.83.69:8000/play/a03l/index.m3u8"],
  ["Nuestra Tele","http://190.108.83.69:8000/play/a00k/index.m3u8"],
  ["OROMAR TV","http://190.108.83.69:8000/play/a017/index.m3u8"],
  ["POPU TV","http://190.108.83.69:8000/play/a070/index.m3u8"],
  ["Panamericana","http://190.108.83.69:8000/play/a018/index.m3u8"],
  ["Pasiones HD","http://190.108.83.69:8000/play/a03h/index.m3u8"],
  ["Plim Plim TV","http://190.108.83.69:8000/play/a07n/index.m3u8"],
  ["Plus TV Life","http://190.108.83.69:8000/play/a086/index.m3u8"],
  ["R ALPHA","http://190.108.83.69:8000/play/a09c/index.m3u8"],
  ["R CHARAPA TV","http://190.108.83.69:8000/play/a067/index.m3u8"],
  ["R Estacion Tv","http://190.108.83.69:8000/play/a07k/index.m3u8"],
  ["R Nex Tv","http://190.108.83.69:8000/play/a06r/index.m3u8"],
  ["R ORIENTAL","http://190.108.83.69:8000/play/a05y/index.m3u8"],
  ["R PREMIUM GO","http://190.108.83.69:8000/play/a082/index.m3u8"],
  ["R PUCALLPA TV","http://190.108.83.69:8000/play/a05z/index.m3u8"],
  ["R UCAYALINA TV","http://190.108.83.69:8000/play/a060/index.m3u8"],
  ["RADIO BETHEL","http://190.108.83.69:8000/play/a041/index.m3u8"],
  ["RPP","http://190.108.83.69:8000/play/a01a/index.m3u8"],
  ["SONY CHANNEL HD","http://190.108.83.69:8000/play/a04a/index.m3u8"],
  ["STAR CHANNEL HD","http://190.108.83.69:8000/play/a04j/index.m3u8"],
  ["Sony Movies","http://190.108.83.69:8000/play/a08j/index.m3u8"],
  ["Space HD","http://190.108.83.69:8000/play/a04e/index.m3u8"],
  ["Stingray Concerts HD","http://190.108.83.69:8000/play/a00d/index.m3u8"],
  ["Studio Universal HD","http://190.108.83.69:8000/play/a074/index.m3u8"],
  ["Sun Channel HD","http://190.108.83.69:8000/play/a03z/index.m3u8"],
  ["T NOVA TV","http://190.108.83.69:8000/play/a07y/index.m3u8"],
  ["T PBO HD","http://190.108.83.69:8000/play/a05r/index.m3u8"],
  ["TCM","http://190.108.83.69:8000/play/a00y/index.m3u8"],
  ["TLC","http://190.108.83.69:8000/play/a02a/index.m3u8"],
  ["TNT HD","http://190.108.83.69:8000/play/a047/index.m3u8"],
  ["TNT Novelas HD","http://190.108.83.69:8000/play/a038/index.m3u8"],
  ["TNT Series HD","http://190.108.83.69:8000/play/a034/index.m3u8"],
  ["TNT Sports Premiun HD","http://190.108.83.69:8000/play/a03i/index.m3u8"],
  ["TVE","http://190.108.83.69:8000/play/a08m/index.m3u8"],
  ["TVN HD","http://190.108.83.69:8000/play/a03f/index.m3u8"],
  ["Telefé","http://190.108.83.69:8000/play/a08l/index.m3u8"],
  ["Telemundo","http://190.108.83.69:8000/play/a02d/index.m3u8"],
  ["Tlnovelas","http://190.108.83.69:8000/play/a06n/index.m3u8"],
  ["Tooncast","http://190.108.83.69:8000/play/a02e/index.m3u8"],
  ["UNIVERSAL CHANNEL HD","http://190.108.83.69:8000/play/a031/index.m3u8"],
  ["USA","http://190.108.83.69:8000/play/a00v/index.m3u8"],
  ["Universal Cinema SD","http://190.108.83.69:8000/play/a0cz/index.m3u8"],
  ["Universal Comedy SD","http://190.108.83.69:8000/play/a0d0/index.m3u8"],
  ["Universal Premiere SD","http://190.108.83.69:8000/play/a0cy/index.m3u8"],
  ["Via X Esports","http://190.108.83.69:8000/play/a00u/index.m3u8"],
  ["Warner Channel HD","http://190.108.83.69:8000/play/a04b/index.m3u8"],
  ["Willax","http://190.108.83.69:8000/play/a07t/index.m3u8"]
];
// </datos>

// <ayudas>
// Orden en pantalla: Deportes siempre primero y Otros siempre al final.
const CATEGORIAS = [
  { id: "deportes", title: "Deportes", genre: "deportes" },
  { id: "abiertos", title: "Canales abiertos", genre: "entretenimiento" },
  { id: "regionales", title: "Regionales y locales", genre: "entretenimiento" },
  { id: "noticias", title: "Noticias", genre: "noticias" },
  { id: "cine", title: "Cine y series", genre: "peliculas" },
  { id: "novelas", title: "Novelas", genre: "entretenimiento" },
  { id: "documentales", title: "Documentales", genre: "documentales" },
  { id: "estilo", title: "Estilo de vida", genre: "entretenimiento" },
  { id: "infantil", title: "Infantil", genre: "infantil" },
  { id: "musica", title: "Música", genre: "musica" },
  { id: "religiosos", title: "Religiosos", genre: "otros" },
  { id: "otros", title: "Otros", genre: "otros" },
];

// Se evalúan en este orden: gana la primera regla que coincide.
// Se comparan contra el nombre ya limpio, en minúsculas y sin tildes.
const REGLAS = [
  ["deportes", /espn|deportes|tnt sports|(^| )l1( |$)|esports|(^| )ds( |$)/],
  ["infantil", /cartoon|toonc|disney|discovery kids|(^| )nick( |$)|plim plim|baby tv/],
  ["religiosos", /bethel|ewtn|(^| )enlace( |$)/],
  ["noticias", /(^| )cnn|(^| )dw( |$)|france 24|ntn ?24|bbc|cctv|cgtn|(^| )rpp( |$)|(^| )canal n( |$)|exitosa|willax|noticias/],
  ["musica", /musica|(^| )htv( |$)|(^| )mtv( |$)|stingray|karibena|concert/],
  ["novelas", /pasiones|novelas|las estrellas|telemundo|kanal d/],
  ["documentales", /discovery|animal planet|nat geo|history|(^| )a&e( |$)|(^| )id( |$)|love nature|(^| )dhe( |$)/],
  ["estilo", /food network|gourmet|home & health|hgtv|(^| )tlc( |$)|lifetime|(^| )e!|hola tv/],
  ["cine", /hbo|cinemax|cinecanal|(^| )amc( |$)|(^| )axn( |$)|(^| )tnt( |$)|(^| )tcm( |$)|universal|(^| )space( |$)|star channel|sony|(^| )fx( |$)|warner|de pelicula|golden|comedy central|(^| )usa( |$)|film ?& ?arts|europa europa|atres series|adult swim/],
  ["abiertos", /america tv|(^| )atv|latina|panamericana|(^| )global( |$)|tv peru|(^| )etc( |$)|(^| )chv( |$)|(^| )tvn( |$)|(^| )mega( |$)|canal 13|(^| )13 c( |$)|el trece|telefe|(^| )tve( |$)|antena 3|latele|la tele/],
  ["regionales", /oromar|popu tv|nuestra tele|charapa|pucallpa|ucayalina|oriental|nex tv|estacion tv|alpha|premium go|nova tv|(^| )pbo( |$)/],
];

// Siglas que se dejan en mayúsculas al limpiar nombres.
const SIGLAS = new Set([
  "hd", "sd", "tv", "hbo", "tnt", "cnn", "amc", "axn", "dhe", "ds", "fx", "ntn",
  "htv", "tcm", "espn", "bbc", "cctv", "cgtn", "atv", "chv", "tvn", "tve", "usa",
  "etc", "ewtn", "rpp", "mtv", "tlc", "hgtv", "id", "l1", "max", "hei", "pbo", "dw",
]);

// Texto mal codificado que aparece en esta lista, y tildes que faltan.
const ARREGLOS = [
  [/Ã¦/g, "ñ"], [/[ÃÂÅ]¦/g, "í"], [/Ã‘/g, "Ñ"], [/Ã˜/g, "é"],
  [/Ã±/g, "ñ"], [/Ã¡/g, "á"], [/Ã©/g, "é"], [/Ã­/g, "í"], [/Ã³/g, "ó"], [/Ãº/g, "ú"],
];
const TILDES = [
  [/\bMusica\b/g, "Música"], [/\bPelicula\b/g, "Película"], [/\bEspanol\b/g, "Español"],
  [/\bAmerica\b/g, "América"], [/\bPeru\b/g, "Perú"], [/\bEstacion\b/g, "Estación"],
  [/\bPremiun\b/g, "Premium"], [/\bLatele\b/g, "La Tele"], [/\bTv\b/g, "TV"],
];

// Canales para adultos: se descartan aunque vengan en una lista nueva.
const ADULTO = /playboy|sextreme|^venus$|xxx|porn|erotic/i;

function sinTildes(s) {
  return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Devuelve el nombre limpio y la letra de grupo que el operador pone delante
// ("R" regionales, "T", "H", "G", "A"); esa letra no se muestra.
function limpiarNombre(crudo) {
  let n = String(crudo || "");
  for (const [de, a] of ARREGLOS) n = n.replace(de, a);
  n = n.replace(/^\d{4}\s+/, "");                 // número interno del operador
  const prefijos = [];
  for (let i = 0; i < 2; i++) {                   // letra de grupo del operador
    const m = n.match(/^([AHRTG]) (?=\S)/);
    if (!m || n.length - 2 < 2) break;
    prefijos.push(m[1]);
    n = n.slice(2);
  }
  n = n.replace(/\bL1MAX\b/i, "L1 MAX");
  n = n.replace(/(\d)(HD)\b/gi, "$1 $2");          // "ESPN 7HD" -> "ESPN 7 HD"
  n = n.replace(/\s*\([^)]*[a-z][^)]*\)/g, "");    // notas internas entre paréntesis
  n = n.replace(/\s+/g, " ").trim();
  n = n.split(" ").map((t, i) => {
    const tieneMin = /[a-zà-ÿ]/.test(t);
    const tieneMay = /[A-Z]/.test(t);
    if (i > 0 && /^(de|del|la|las|el|los|y)$/i.test(t)) return t.toLowerCase();
    if (tieneMay && !tieneMin) {
      return t.replace(/[A-Za-zÀ-ÿ]+/g, (w) =>
        SIGLAS.has(w.toLowerCase()) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
    }
    if (tieneMin && !tieneMay) return t.charAt(0).toUpperCase() + t.slice(1);
    return t;
  }).join(" ");
  for (const [de, a] of TILDES) n = n.replace(de, a);
  return { titulo: n, prefijos };
}

function categoriaDe(titulo, prefijos) {
  const k = sinTildes(titulo);
  for (const [id, re] of REGLAS) if (re.test(k)) return id;
  if (prefijos.includes("R") || prefijos.includes("T")) return "regionales";
  return "otros";
}

const LOGOS = {
  "13 C": "https://i.imgur.com/2ntAQoW.png",
  "A G WEST": "https://upload.wikimedia.org/wikipedia/en/1/1e/MSG_Western_New_York_logo.png",
  "A H L1MAX": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/L1_MAX_logo.png/512px-L1_MAX_logo.png",
  "A&E HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/A%26E_Network_%28Australia%29_logo.svg/960px-A%26E_Network_%28Australia%29_logo.svg.png",
  "AMC HD": "https://i.imgur.com/yj8RNnG.png",
  "AMC SERIES": "https://i.imgur.com/yj8RNnG.png",
  "ATV": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/ATV_Per%C3%BA_logo_2018.svg/512px-ATV_Per%C3%BA_logo_2018.svg.png",
  "AXN HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/AXN_logo_%282015%29.svg/960px-AXN_logo_%282015%29.svg.png",
  "Adult Swim": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Adult_Swim_2003_logo.svg/960px-Adult_Swim_2003_logo.svg.png",
  "America TV HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Am%C3%A9rica_Televisi%C3%B3n_logo_%282016%29.svg/512px-Am%C3%A9rica_Televisi%C3%B3n_logo_%282016%29.svg.png",
  "Animal Planet HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/2018_Animal_Planet_logo.svg/960px-2018_Animal_Planet_logo.svg.png",
  "Antena 3": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Logo_Antena_3_2025_%28Naranja%29.svg/960px-Logo_Antena_3_2025_%28Naranja%29.svg.png",
  "Atres Series HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Atrescine_logo.svg/960px-Atrescine_logo.svg.png",
  "BBC World": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/BBC_Logo_2021.svg/512px-BBC_Logo_2021.svg.png",
  "BETHEL TV": "https://i.imgur.com/BYdMsLL.png",
  "Baby TV": "https://upload.wikimedia.org/wikipedia/he/b/b8/LogoBabyIsrael.png",
  "CCTV-CGTN": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/CGTN_logo_2016.svg/512px-CGTN_logo_2016.svg.png",
  "CHV HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Logo_Chilevisi%C3%B3n_2018.svg/512px-Logo_Chilevisi%C3%B3n_2018.svg.png",
  "CNN Chile": "https://i.imgur.com/t4EXijz.png",
  "CNN Espanol": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/CNN.svg/512px-CNN.svg.png",
  "Canal 13 HD": "https://i.imgur.com/as1JqdO.png",
  "Canal N": "https://i.imgur.com/Xytvw3J.png",
  "Cartoon Network HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Cartoon_Network_2010_logo.svg/960px-Cartoon_Network_2010_logo.svg.png",
  "Cartoonito": "https://i.imgur.com/6vYWCD0.png",
  "Cinecanal HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/CinecanalLA.png/960px-CinecanalLA.png",
  "Cinemax": "https://i.imgur.com/cZWoJWD.png",
  "Comedy Central HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Comedy_Central_2018.svg/512px-Comedy_Central_2018.svg.png",
  "DHE HD": "https://i.imgur.com/nsttoEa.png",
  "DW Espanol": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Deutsche_Welle_logo.svg/512px-Deutsche_Welle_logo.svg.png",
  "De Película": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/De_Pel%C3%ADcula_logo.png/512px-De_Pel%C3%ADcula_logo.png",
  "De PelÅ¦cula": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/De_Pel%C3%ADcula_logo.png/512px-De_Pel%C3%ADcula_logo.png",
  "Discovery Channel  HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/2019_Discovery_logo.svg/960px-2019_Discovery_logo.svg.png",
  "Discovery Kids HD": "https://i.imgur.com/2JPtmZR.png",
  "Discovery Science": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Discovery_science_new_logo_2017.png/960px-Discovery_science_new_logo_2017.png",
  "Discovery Theater HD": "https://i.imgur.com/T07gvEb.png",
  "Discovery Turbo": "https://i.imgur.com/osCVMop.png",
  "Discovery World HD": "https://i.imgur.com/yNFmUkE.png",
  "Disney HD": "https://upload.wikimedia.org/wikipedia/commons/3/3d/2022_Disney_Channel_logo.svg",
  "Disney Junior": "https://upload.wikimedia.org/wikipedia/commons/e/e3/2024_Disney_Jr._Logo.svg",
  "E! Entertainment TV": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/E%21_logo_2012.svg/512px-E%21_logo_2012.svg.png",
  "ESPN 2 HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/ESPN2_logo.svg/960px-ESPN2_logo.svg.png",
  "ESPN 3 HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/ESPN3_Logo.png/960px-ESPN3_Logo.png",
  "ESPN 4HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/ESPN_4_logo.svg/960px-ESPN_4_logo.svg.png",
  "ESPN 5HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/ESPN_5_logo.svg/960px-ESPN_5_logo.svg.png",
  "ESPN 6HD": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/ESPN_6_logo.svg/960px-ESPN_6_logo.svg.png",
  "ESPN 7HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/ESPN_7_logo.svg/960px-ESPN_7_logo.svg.png",
  "ESPN HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/ESPN_wordmark.svg/960px-ESPN_wordmark.svg.png",
  "ESPN Premium HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/ESPN_Premium_logo.svg/960px-ESPN_Premium_logo.svg.png",
  "ETC": "https://i.imgur.com/Kx4dgbR.png",
  "EWTN": "https://i.imgur.com/NXeygNk.png",
  "El Gourmet HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/El_Gourmet_logo.png/512px-El_Gourmet_logo.png",
  "El Trece": "https://i.imgur.com/TrgBAdA.png",
  "Enlace": "https://i.imgur.com/YwUVTmS.png",
  "Europa Europa": "https://i.imgur.com/w5SOfyJ.png",
  "Exitosa TV": "https://i.imgur.com/pu0BSB7.png",
  "FX HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/FX_logo_2013.svg/512px-FX_logo_2013.svg.png",
  "Film&Arts": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Film_%26_Arts_2016.png/512px-Film_%26_Arts_2016.png",
  "Food Network": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Food_Network_logo.svg/512px-Food_Network_logo.svg.png",
  "France 24": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/France_24_logo_2013.svg/512px-France_24_logo_2013.svg.png",
  "G DS": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/DSPORTS_logo_%282022%29.svg/512px-DSPORTS_logo_%282022%29.svg.png",
  "G LA KARIBEÑA": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Radio_La_Karibe%C3%B1a_logo.png/512px-Radio_La_Karibe%C3%B1a_logo.png",
  "G LA KARIBEÃ‘A": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Radio_La_Karibe%C3%B1a_logo.png/512px-Radio_La_Karibe%C3%B1a_logo.png",
  "GLOBAL": "https://i.imgur.com/944fbor.png",
  "Golden Edge": "https://i.imgur.com/SlSbcp3.png",
  "Golden HD": "https://i.imgur.com/NNd1lYl.png",
  "H AMERICA TV": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Am%C3%A9rica_Televisi%C3%B3n_logo_%282016%29.svg/512px-Am%C3%A9rica_Televisi%C3%B3n_logo_%282016%29.svg.png",
  "H ATV SUR HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/ATV_Per%C3%BA_logo_2018.svg/512px-ATV_Per%C3%BA_logo_2018.svg.png",
  "H ATV+ HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/ATV_Per%C3%BA_logo_2018.svg/512px-ATV_Per%C3%BA_logo_2018.svg.png",
  "H LATELE HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/La_Tele_logo_2019.png/512px-La_Tele_logo_2019.png",
  "H LATINA HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Latina_Televisi%C3%B3n_logo_%282019%29.svg/512px-Latina_Televisi%C3%B3n_logo_%282019%29.svg.png",
  "H TV PERU": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/TV_Per%C3%BA_logo_2020.svg/512px-TV_Per%C3%BA_logo_2020.svg.png",
  "HBO 2": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/HBO2_logo.svg/960px-HBO2_logo.svg.png",
  "HBO Family HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/HBO_Family.svg/960px-HBO_Family.svg.png",
  "HBO HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/HBO_logo.svg/960px-HBO_logo.svg.png",
  "HBO MUNDI": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/HBO_Mundi.svg/960px-HBO_Mundi.svg.png",
  "HBO POP HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/HBO_Pop.svg/960px-HBO_Pop.svg.png",
  "HBO Plus": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/HBO_logo.svg/512px-HBO_logo.svg.png",
  "HBO Signature": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/HBO_Signature.svg/960px-HBO_Signature.svg.png",
  "HBO XTREME HD": "https://www.vertvcable.com/wp-content/uploads/2022/02/hboextreme.jpg",
  "HEI HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/HEi_Network_logo.png/512px-HEi_Network_logo.png",
  "HGTV": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/HGTV_2015_logo.svg/512px-HGTV_2015_logo.svg.png",
  "HOLA TV HD": "https://i.imgur.com/oF2kZLy.jpeg",
  "HTV": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/HTV_logo_2016.png/512px-HTV_logo_2016.png",
  "History 2": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/History2_logo_%282022%29.svg/500px-History2_logo_%282022%29.svg.png",
  "History Channel HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/History_Logo.svg/512px-History_Logo.svg.png",
  "Home & Health HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Discovery_Home_%26_Health_2016.png/512px-Discovery_Home_%26_Health_2016.png",
  "ID HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Investigation_Discovery_logo_2020.svg/512px-Investigation_Discovery_logo_2020.svg.png",
  "Kanal D Drama": "https://i.ibb.co/7ykfjhL/unnamed-removebg.png",
  "L1": "https://i.imgur.com/eRmXneK.png",
  "L1 MAX": "https://i.imgur.com/2fziU2B.png",
  "Las Estrellas HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Las_Estrellas_logo.svg/512px-Las_Estrellas_logo.svg.png",
  "Latina HD": "https://i.imgur.com/MOsWriY.png",
  "Lifetime": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Lifetime_2020.svg/512px-Lifetime_2020.svg.png",
  "Love Nature": "https://tv.lovenature.com/wp-content/uploads/2024/10/LoveNature2024_Logo_full_colour-copy.png",
  "MEGA HD": "https://i.imgur.com/RlZfR84.png",
  "MTV HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/MTV_logo_2021.svg/512px-MTV_logo_2021.svg.png",
  "Movistar Deportes": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Movistar_Deportes_logo_2017.png/512px-Movistar_Deportes_logo_2017.png",
  "NTN 24 Horas": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/NTN24_logo_2018.svg/512px-NTN24_logo_2018.svg.png",
  "Nat Geo HD": "https://i.imgur.com/OT9zuu8.png",
  "Nick HD": "https://i.imgur.com/yK6XmT6.png",
  "Nuestra Tele": "https://i.imgur.com/JoGQqmP.png",
  "OROMAR TV": "https://oromartv.com/images/OTV400.png",
  "POPU TV": "https://i.imgur.com/qjWaERN.png",
  "Panamericana": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Logo_Panamericana_2020.png/1280px-Logo_Panamericana_2020.png",
  "Pasiones HD": "https://i.imgur.com/BCWbGf9.png",
  "Plim Plim TV": "https://i.imgur.com/MYc8srh.png",
  "Plus TV Life": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Plus_TV_logo_2014.png/512px-Plus_TV_logo_2014.png",
  "R ALPHA": "https://i.imgur.com/c1QqslA.png",
  "R CHARAPA TV": "https://i.imgur.com/tFRmMkf.png",
  "R Estacion Tv": "https://i.imgur.com/48MDOA0.png",
  "R Nex Tv": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Nex_Panam%C3%A1_logo.png/512px-Nex_Panam%C3%A1_logo.png",
  "R ORIENTAL": "https://i.imgur.com/xQla4BN.png",
  "R PREMIUM GO": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Cartoon_Network_2010_logo.svg/512px-Cartoon_Network_2010_logo.svg.png",
  "R PUCALLPA TV": "https://i.imgur.com/9GCK07c.png",
  "R UCAYALINA TV": "https://i.imgur.com/1VoE1HI.png",
  "RADIO BETHEL": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Bethel_Radio_logo.png/512px-Bethel_Radio_logo.png",
  "RPP": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/RPP_Noticias_logo.png/512px-RPP_Noticias_logo.png",
  "SONY CHANNEL HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Sony_Channel_Logo.png/960px-Sony_Channel_Logo.png",
  "STAR CHANNEL HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Star_Channel_2020.svg/960px-Star_Channel_2020.svg.png",
  "Sony Movies": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Sony_Movies_Logo.svg/500px-Sony_Movies_Logo.svg.png",
  "Space HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Space_logo_2020.png/512px-Space_logo_2020.png",
  "Stingray Concerts HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Stingray_Classica_logo.svg/512px-Stingray_Classica_logo.svg.png",
  "Studio Universal HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/StudioUniversal2016.png/960px-StudioUniversal2016.png",
  "Sun Channel HD": "https://i.imgur.com/B26qL3e.png",
  "T NOVA TV": "https://static.wikia.nocookie.net/logopedia/images/4/4d/Nova_logo_re.svg",
  "T PBO HD": "https://i.imgur.com/vBpxX4S.png",
  "TCM": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Turner_Classic_Movies_logo_2021.svg/512px-Turner_Classic_Movies_logo_2021.svg.png",
  "TLC": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/TLC_Logo_2020.svg/512px-TLC_Logo_2020.svg.png",
  "TNT HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/TNT_Logo_2016.svg/960px-TNT_Logo_2016.svg.png",
  "TNT Novelas HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/TNT_Novelas_2025.svg/1920px-TNT_Novelas_2025.svg.png",
  "TNT Series HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/TNT_Logo_2016.svg/960px-TNT_Logo_2016.svg.png",
  "TNT Sports Premiun HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/TNT_Logo_2016.svg/512px-TNT_Logo_2016.svg.png",
  "TVE": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/TVE_logo_2008.svg/512px-TVE_logo_2008.svg.png",
  "TVN HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Logo_TVN_2020.svg/512px-Logo_TVN_2020.svg.png",
  "Telefé": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Logo_Telefe_2024.png/512px-Logo_Telefe_2024.png",
  "TelefÃ˜": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Logo_Telefe_2024.png/512px-Logo_Telefe_2024.png",
  "Telemundo": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Telemundo_logo_2018.svg/512px-Telemundo_logo_2018.svg.png",
  "Tlnovelas": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Tlnovelas_2019.png/512px-Tlnovelas_2019.png",
  "Tooncast": "https://i.imgur.com/3yXRbQy.png",
  "UNIVERSAL CHANNEL HD": "https://i.imgur.com/FI0AtXv.png",
  "USA": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/USA_Network_logo_2016.svg/512px-USA_Network_logo_2016.svg.png",
  "Universal Cinema SD": "https://i.imgur.com/XxfET68.png",
  "Universal Comedy SD": "https://i.imgur.com/avBL8pQ.png",
  "Universal Premiere SD": "https://i.imgur.com/KdFk80C.png",
  "Via X Esports": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Via_X_Esports_logo.png/512px-Via_X_Esports_logo.png",
  "Warner Channel HD": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Warner_TV_logo.svg/960px-Warner_TV_logo.svg.png",
  "Willax": "https://i.imgur.com/bZnDDPH.png"
};

const PATRONES_LOGO = [
  [/\b(espn)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/ESPN_wordmark.svg/512px-ESPN_wordmark.svg.png"],
  [/\b(fox sports)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Fox_Sports_logo.svg/512px-Fox_Sports_logo.svg.png"],
  [/\b(dsports|directv|g ds|\bds\b)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/DSPORTS_logo_%282022%29.svg/512px-DSPORTS_logo_%282022%29.svg.png"],
  [/\b(tnt sports|tnt)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/TNT_Logo_2016.svg/512px-TNT_Logo_2016.svg.png"],
  [/\b(l1 max|l1max|l1)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/L1_MAX_logo.png/512px-L1_MAX_logo.png"],
  [/\b(tyc sports)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/TyC_Sports_logo_2021.png/512px-TyC_Sports_logo_2021.png"],
  [/\b(hbo)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/HBO_logo.svg/512px-HBO_logo.svg.png"],
  [/\b(cinemax)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Cinemax_logo_2011.svg/512px-Cinemax_logo_2011.svg.png"],
  [/\b(cinecanal)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/CinecanalLA.png/512px-CinecanalLA.png"],
  [/\b(cine latino|cinelatino)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Cinelatino_2018.png/512px-Cinelatino_2018.png"],
  [/\b(de pelicula)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/De_Pel%C3%ADcula_logo.png/512px-De_Pel%C3%ADcula_logo.png"],
  [/\b(golden)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Canal_Golden_logo.png/512px-Canal_Golden_logo.png"],
  [/\b(warner)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Warner_TV_logo_2023.svg/512px-Warner_TV_logo_2023.svg.png"],
  [/\b(sony)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Sony_Channel_LA_2019.svg/512px-Sony_Channel_LA_2019.svg.png"],
  [/\b(universal|studio universal)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Universal_TV_2018_logo.svg/512px-Universal_TV_2018_logo.svg.png"],
  [/\b(axn)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/AXN_logo_%282015%29.svg/512px-AXN_logo_%282015%29.svg.png"],
  [/\b(a&e)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/A%26E_Network_%28Australia%29_logo.svg/512px-A%26E_Network_%28Australia%29_logo.svg.png"],
  [/\b(amc)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Amc_logo.svg/512px-Amc_logo.svg.png"],
  [/\b(paramount)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Paramount_Network_2020.svg/512px-Paramount_Network_2020.svg.png"],
  [/\b(star channel)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Star_Channel_Latin_America_2021.svg/512px-Star_Channel_Latin_America_2021.svg.png"],
  [/\b(cartoon network)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Cartoon_Network_2010_logo.svg/512px-Cartoon_Network_2010_logo.svg.png"],
  [/\b(cartoonito)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Cartoonito_2021.svg/512px-Cartoonito_2021.svg.png"],
  [/\b(baby tv|babytv)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/BabyTV_logo.svg/512px-BabyTV_logo.svg.png"],
  [/\b(disney)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/2019_Disney_Channel_logo.svg/512px-2019_Disney_Channel_logo.svg.png"],
  [/\b(nickelodeon|nick)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Nickelodeon_2023.svg/512px-Nickelodeon_2023.svg.png"],
  [/\b(tooncast)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Tooncast_2019.png/512px-Tooncast_2019.png"],
  [/\b(adult swim)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Adult_Swim_2003_logo.svg/512px-Adult_Swim_2003_logo.svg.png"],
  [/\b(animal planet)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/2018_Animal_Planet_logo.svg/512px-2018_Animal_Planet_logo.svg.png"],
  [/\b(discovery kids)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Discovery_Kids_logo_2021.svg/512px-Discovery_Kids_logo_2021.svg.png"],
  [/\b(discovery)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/2019_Discovery_logo.svg/512px-2019_Discovery_logo.svg.png"],
  [/\b(history|h2)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/History_Logo.svg/512px-History_Logo.svg.png"],
  [/\b(national geographic|nat geo)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/National_Geographic_Logo.svg/512px-National_Geographic_Logo.svg.png"],
  [/\b(america tv|america)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Am%C3%A9rica_Televisi%C3%B3n_logo_%282016%29.svg/512px-Am%C3%A9rica_Televisi%C3%B3n_logo_%282016%29.svg.png"],
  [/\b(atv\+|atv sur|atv)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/ATV_Per%C3%BA_logo_2018.svg/512px-ATV_Per%C3%BA_logo_2018.svg.png"],
  [/\b(latina)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Latina_Televisi%C3%B3n_logo_%282019%29.svg/512px-Latina_Televisi%C3%B3n_logo_%282019%29.svg.png"],
  [/\b(panamericana)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Panamericana_Televisi%C3%B3n_logo_%282013%29.svg/512px-Panamericana_Televisi%C3%B3n_logo_%282013%29.svg.png"],
  [/\b(tv peru)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/TV_Per%C3%BA_logo_2020.svg/512px-TV_Per%C3%BA_logo_2020.svg.png"],
  [/\b(willax)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Willax_Televisi%C3%B3n_logo_2017.png/512px-Willax_Televisi%C3%B3n_logo_2017.png"],
  [/\b(canal n)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Canal_N_logo_2017.png/512px-Canal_N_logo_2017.png"],
  [/\b(rpp)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/RPP_Noticias_logo.png/512px-RPP_Noticias_logo.png"],
  [/\b(chilevision|chv)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Logo_Chilevisi%C3%B3n_2018.svg/512px-Logo_Chilevisi%C3%B3n_2018.svg.png"],
  [/\b(canal 13|13 c)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Canal_13_Chile_2024.svg/512px-Canal_13_Chile_2024.svg.png"],
  [/\b(tvn)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Logo_TVN_2020.svg/512px-Logo_TVN_2020.svg.png"],
  [/\b(mega)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Mega_logo_2020.svg/512px-Mega_logo_2020.svg.png"],
  [/\b(telefe)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Logo_Telefe_2024.png/512px-Logo_Telefe_2024.png"],
  [/\b(el trece)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/El_Trece_2024.png/512px-El_Trece_2024.png"],
  [/\b(el nueve)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Canal_9_Argentina_2021.svg/512px-Canal_9_Argentina_2021.svg.png"],
  [/\b(antena 3)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Logo_Antena_3_2025_%28Naranja%29.svg/512px-Logo_Antena_3_2025_%28Naranja%29.svg.png"],
  [/\b(atres series|atreseries)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Atreseries_logo_2016.svg/512px-Atreseries_logo_2016.svg.png"],
  [/\b(tve|star tve)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/TVE_logo_2008.svg/512px-TVE_logo_2008.svg.png"],
  [/\b(cnn)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/CNN.svg/512px-CNN.svg.png"],
  [/\b(dw)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Deutsche_Welle_logo.svg/512px-Deutsche_Welle_logo.svg.png"],
  [/\b(bbc)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/BBC_Logo_2021.svg/512px-BBC_Logo_2021.svg.png"],
  [/\b(mtv)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/MTV_logo_2021.svg/512px-MTV_logo_2021.svg.png"],
  [/\b(htv)\b/i, "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/HTV_logo_2016.png/512px-HTV_logo_2016.png"]
];

function logoPorPatron(titulo) {
  const norm = sinTildes(titulo).toLowerCase();
  for (const [pat, url] of PATRONES_LOGO) {
    if (pat.test(norm)) return url;
  }
  return undefined;
}

function parsearM3U(texto) {
  const salida = [];
  let nombre = null;
  let logo = null;
  for (const cruda of String(texto).split(/\r?\n/)) {
    const linea = cruda.trim();
    if (!linea) continue;
    if (linea.startsWith("#EXTINF")) {
      const matchLogo = linea.match(/tvg-logo="([^"]+)"/i);
      logo = matchLogo ? matchLogo[1] : null;
      const i = linea.indexOf(",");
      nombre = i >= 0 ? linea.slice(i + 1) : "";
      continue;
    }
    if (linea.startsWith("#")) continue;
    if (/^https?:\/\//i.test(linea)) {
      salida.push({ nombre: nombre || linea, url: linea, logo: logo || undefined });
    }
    nombre = null;
    logo = null;
  }
  return salida;
}

function idDe(url) {
  const m = String(url).match(/\/play\/([A-Za-z0-9]+)\//);
  if (m) return m[1];
  let h = 5381;
  for (let i = 0; i < url.length; i++) h = ((h * 33) ^ url.charCodeAt(i)) >>> 0;
  return "c" + h.toString(16);
}

function clave(titulo) {
  // Sin "HD" para que "ESPN HD" quede antes que "ESPN 2 HD".
  return sinTildes(titulo).replace(/(^| )hd( |$)/g, " ").replace(/\s+/g, " ").trim();
}

function comparar(a, b) {
  const ta = a.split(/(\d+)/);
  const tb = b.split(/(\d+)/);
  const n = Math.min(ta.length, tb.length);
  for (let i = 0; i < n; i++) {
    if (ta[i] === tb[i]) continue;
    if (i % 2 === 1) return Number(ta[i]) - Number(tb[i]);
    return ta[i] < tb[i] ? -1 : 1;
  }
  return ta.length - tb.length;
}

function preparar(entradas) {
  const urls = new Set();
  const ids = new Set();
  const nombres = new Map();
  const lista = [];
  for (const e of entradas) {
    if (!e || !/^https?:\/\//i.test(e.url) || urls.has(e.url)) continue;
    if (ADULTO.test(String(e.nombre || "").trim())) continue;
    urls.add(e.url);
    const limpio = limpiarNombre(e.nombre);
    let titulo = limpio.titulo;
    if (!titulo) continue;
    const veces = (nombres.get(titulo) || 0) + 1;
    nombres.set(titulo, veces);
    if (veces > 1) titulo += " (" + veces + ")";
    let id = idDe(e.url);
    while (ids.has(id)) id += "x";
    ids.add(id);
    const logo = e.logo || LOGOS[e.nombre] || LOGOS[titulo] || logoPorPatron(titulo);
    lista.push({ id, title: titulo, categoryId: categoriaDe(titulo, limpio.prefijos), url: e.url, logo: logo || undefined });
  }
  // Categorías con muy pocos canales se juntan en "Otros".
  const cuenta = new Map();
  for (const c of lista) cuenta.set(c.categoryId, (cuenta.get(c.categoryId) || 0) + 1);
  for (const c of lista) {
    if (c.categoryId !== "deportes" && c.categoryId !== "otros" && cuenta.get(c.categoryId) <= MAX_CATEGORIA_CHICA) {
      c.categoryId = "otros";
    }
  }
  lista.sort((a, b) => comparar(clave(a.title), clave(b.title)));
  return lista;
}
// </ayudas>

async function canalesActuales() {
  await null;
  const direccion = kino.config.get("lista");
  let entradas = null;
  if (direccion) {
    const llave = "lista:" + direccion;
    const guardada = kino.storage.get(llave);
    if (guardada) {
      try { entradas = JSON.parse(guardada); } catch (e) { entradas = null; }
    }
    if (!entradas) {
      try {
        const r = await kino.fetch(direccion, { timeoutMs: 15000 });
        if (r.ok) {
          const texto = await r.text();
          const nuevas = parsearM3U(texto).slice(0, 2000);
          if (nuevas.length > 0) {
            entradas = nuevas;
            try { kino.storage.set(llave, JSON.stringify(nuevas), { ttlMs: 6 * 60 * 60 * 1000 }); } catch (e) { /* sin caché */ }
          } else {
            kino.log("La lista no trae canales; uso la lista incluida.");
          }
        } else {
          kino.log("La lista respondió " + r.status + "; uso la lista incluida.");
        }
      } catch (e) {
        kino.log("No pude bajar la lista (" + ((e && e.code) || "error") + "); uso la lista incluida.");
      }
    }
  }
  return preparar(entradas || EMBEBIDA.map(([nombre, url]) => ({ nombre, url })));
}

export async function home() {
  const canales = await canalesActuales();
  const deportes = canales.filter((c) => c.categoryId === "deportes").slice(0, 15);
  const cine = canales.filter((c) => c.categoryId === "cine").slice(0, 15);
  const rows = [];
  if (deportes.length) {
    rows.push({
      id: "tv-deportes",
      title: "Deportes en vivo",
      items: deportes.map((c) => ({
        id: "live." + c.id,
        title: c.title,
        ref: c.id,
        poster: c.logo || undefined,
        backdrop: c.logo || undefined,
        kind: "live",
      })),
    });
  }
  if (cine.length) {
    rows.push({
      id: "tv-cine",
      title: "Cine y series en vivo",
      items: cine.map((c) => ({
        id: "live." + c.id,
        title: c.title,
        ref: c.id,
        poster: c.logo || undefined,
        backdrop: c.logo || undefined,
        kind: "live",
      })),
    });
  }
  return rows;
}

export async function liveCategories() {
  const canales = await canalesActuales();
  const presentes = new Set(canales.map((c) => c.categoryId));
  return CATEGORIAS.filter((c) => presentes.has(c.id)).map((c) => ({ id: c.id, title: c.title, genre: c.genre }));
}

export async function liveChannels(args, maybeCursor) {
  let categoryId = null;
  let cursor = null;
  if (typeof args === "string") {
    try {
      const p = JSON.parse(args);
      if (p && typeof p === "object") {
        categoryId = p.categoryId || p.id || args;
        cursor = p.cursor || maybeCursor;
      } else {
        categoryId = args;
        cursor = maybeCursor;
      }
    } catch (_) {
      categoryId = args;
      cursor = maybeCursor;
    }
  } else if (args && typeof args === "object") {
    categoryId = args.categoryId || args.id;
    cursor = args.cursor || maybeCursor;
  }
  const canales = (await canalesActuales()).filter((c) => c.categoryId === categoryId);
  const desde = cursor ? Number(cursor) || 0 : 0;
  const items = canales.slice(desde, desde + PAGINA).map((c) => ({
    id: c.id,
    title: c.title,
    ref: c.id,
    logo: c.logo || undefined,
    stream: { url: c.url, mime: "application/x-mpegURL" },
  }));
  if (desde + PAGINA < canales.length) return { items, next: String(desde + PAGINA) };
  return { items };
}

export async function liveSearch(args) {
  const query = typeof args === "string" ? args : (args && args.query) || "";
  const q = sinTildes(query).trim();
  if (!q) return { items: [] };
  const canales = await canalesActuales();
  const filtrados = canales.filter((c) => sinTildes(c.title).includes(q));
  const items = filtrados.slice(0, 50).map((c) => ({
    id: c.id,
    title: c.title,
    ref: c.id,
    logo: c.logo || undefined,
    stream: { url: c.url, mime: "application/x-mpegURL" },
  }));
  return { items };
}

export async function resolve(ref) {
  await null;
  const canales = await canalesActuales();
  let c = canales.find((x) => x.id === ref || x.url === ref);
  if (!c && typeof ref === "string" && /^https?:\/\//i.test(ref)) {
    return { url: ref, mime: "application/x-mpegURL" };
  }
  if (!c) throw kino.error("not_found");
  return { url: c.url, mime: "application/x-mpegURL" };
}

// ─────────────────────────────────────────────────────────────
// SCREEN & SCREEN EVENT (Pantalla nativa TV Latam — Estilo Xuper)
// ─────────────────────────────────────────────────────────────

function channelInitials(title) {
  const clean = String(title || "").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (!words.length) return "TV";
  if (words.length === 1) {
    const w = words[0];
    return w.length <= 4 ? w.toUpperCase() : w.slice(0, 2).toUpperCase();
  }
  return words.slice(0, 3).map((w) => w[0]).join("").toUpperCase();
}

const CANALES_POR_PAGINA = 30;

export async function screen(context) {
  const ctx = context || {};
  const state = ctx.state || {};
  const device = ctx.device || "phone";
  const cat = state.cat || "deportes";
  const query = state.query || "";
  const page = typeof state.page === "number" ? state.page : 0;

  const res = await renderLiveScreen({ cat, query, page, device });
  return res.root;
}

export async function screenEvent(ev) {
  const { name, arg, value, state } = ev || {};
  const curState = Object.assign({ cat: "deportes", query: "", page: 0 }, state || {});

  if (name === "setCat") {
    curState.cat = value || arg || "deportes";
    curState.page = 0;
  } else if (name === "search") {
    curState.query = typeof value === "string" ? value : (typeof arg === "string" ? arg : "");
    curState.page = 0;
  } else if (name === "setPage") {
    const p = Number(arg !== undefined ? arg : value);
    if (!Number.isNaN(p) && p >= 0) curState.page = p;
  } else if (name === "clearSearch") {
    curState.query = "";
    curState.page = 0;
  }

  return {
    state: curState,
  };
}

async function renderLiveScreen({ cat, query, page, device }) {
  const canales = await canalesActuales();
  const categorias = await liveCategories();

  let filtrados = canales;
  if (query && query.trim()) {
    const q = sinTildes(query).trim();
    filtrados = canales.filter((c) => sinTildes(c.title).includes(q));
  } else if (cat) {
    filtrados = canales.filter((c) => c.categoryId === cat);
  }

  const total = filtrados.length;
  const totalPages = Math.ceil(total / CANALES_POR_PAGINA) || 1;
  const curPage = Math.max(0, Math.min(page, totalPages - 1));
  const inicio = curPage * CANALES_POR_PAGINA;
  const listaPagina = filtrados.slice(inicio, inicio + CANALES_POR_PAGINA);

  // Generar widgets de canales
  const tiles = listaPagina.map((c, idx) => {
    const key = "tile-" + c.id + "-" + idx;
    const initials = channelInitials(c.title);
    return {
      type: "card",
      key,
      background: "surfaceVariant",
      gap: 4,
      badge: { text: "EN VIVO", color: "error" },
      onTap: { go: { play: { ref: c.id, kind: "live", id: c.id, title: c.title } } },
      children: [
        {
          type: "image",
          key: key + "-img",
          url: c.logo || undefined,
          aspect: "4:3",
          fit: "contain",
          margin: { x: 12, top: 12, bottom: 4 },
          fallback: {
            type: "col",
            key: key + "-fb",
            children: [
              { type: "text", key: key + "-ini", text: initials, variant: "h3", maxLines: 1 },
            ],
          },
        },
        {
          type: "text",
          key: key + "-txt",
          text: c.title,
          maxLines: 2,
          variant: "caption",
          align: "center",
          padding: { x: 8, bottom: 8 },
        },
      ],
    };
  });

  const columns = device === "tv" ? 6 : device === "desktop" ? 4 : 2;

  // Barra de búsqueda y categorías
  const headerControls = {
    type: "row",
    key: "header-controls",
    gap: 8,
    children: [
      {
        type: "dropdown",
        key: "catPicker",
        value: cat,
        labelText: "Categoría",
        options: categorias.map((c) => ({ value: c.id, label: c.title })),
        onChanged: { event: "setCat" },
      },
      {
        type: "textInput",
        key: "searchField",
        value: query,
        placeholder: "Buscar canal...",
        icon: "search",
        onChanged: { event: "search" },
      },
    ],
  };

  const paginacionKids = [];
  if (curPage > 0) {
    paginacionKids.push({
      type: "button",
      key: "btnPrev",
      label: "« Anteriores",
      variant: "secondary",
      onTap: { event: "setPage", arg: String(curPage - 1) },
    });
  }
  paginacionKids.push({
    type: "text",
    key: "lblWhere",
    text: total === 0 ? "Sin canales encontrados" : `${inicio + 1}–${Math.min(total, inicio + CANALES_POR_PAGINA)} de ${total} canales`,
    variant: "caption",
    align: "center",
  });
  if (curPage < totalPages - 1) {
    paginacionKids.push({
      type: "button",
      key: "btnNext",
      label: "Siguientes »",
      variant: "primary",
      onTap: { event: "setPage", arg: String(curPage + 1) },
    });
  }

  const paginationRow = {
    type: "row",
    key: "row-pagination",
    gap: 12,
    padding: { y: 8 },
    children: paginacionKids,
  };

  const bodyChildren = [headerControls];

  if (tiles.length > 0) {
    bodyChildren.push({
      type: "grid",
      key: "grid-" + cat + (query ? "-q" : "") + "-p" + curPage,
      columns,
      gap: 12,
      children: tiles,
    });
    if (totalPages > 1) {
      bodyChildren.push(paginationRow);
    }
  } else {
    bodyChildren.push({
      type: "emptyState",
      key: "empty-channels",
      icon: "live_tv",
      title: "No se encontraron canales",
      message: query ? `No hay resultados para "${query}"` : "No hay canales disponibles en esta categoría",
    });
  }

  if (listaPagina.length > 0) {
    bodyChildren.push({
      type: "titleGrid",
      key: "hidden-canvas-grid",
      hidden: true,
      items: listaPagina.map((c) => ({
        id: c.id,
        title: c.title,
        ref: c.id,
        poster: c.logo || undefined,
        backdrop: c.logo || undefined,
        kind: "live",
      })),
    });
  }

  bodyChildren.push({
    type: "button",
    key: "donate_btn",
    label: "Donar",
    labelEn: "Donate",
    variant: "primary",
    onTap: { ui: [{ toggle: "donate_col", prop: "hidden" }] }
  });
  bodyChildren.push({
    type: "col",
    key: "donate_col",
    hidden: true,
    gap: 8,
    padding: { y: 8 },
    children: [
      { type: "text", key: "donate_title", text: "Donar", textEn: "Donate", variant: "h4" },
      { type: "text", key: "donate_hint", text: "Elige método de pago", textEn: "Choose a payment method", variant: "caption" },
      { type: "row", key: "donate_row", gap: 8, wrap: true, children: [
        { type: "button", key: "donate_kofi", label: "Ko-fi", variant: "primary", onTap: { go: { url: { href: "https://ko-fi.com/JuandreXter" } } } },
        { type: "button", key: "donate_mp", label: "MercadoPago", variant: "secondary", onTap: { go: { url: { href: "https://link.mercadopago.com.co/juandrexterplugins" } } } }
      ] }
    ]
  });

  const root = {
    type: "scaffold",
    key: "scaffold-tvlatam",
    appBar: {
      type: "appBar",
      key: "appbar-tvlatam",
      title: "TV Latam",
      mergeWithKinoBar: true,
      leading: {
        type: "button",
        key: "btn-close",
        icon: "arrow_back",
        variant: "icon",
        label: "Cerrar",
        labelEn: "Close",
        onTap: { go: { close: true } },
      },
    },
    body: {
      type: "scroll",
      key: "scroll-tvlatam",
      children: [
        {
          type: "col",
          key: "col-tvlatam",
          gap: 12,
          padding: { x: 16, y: 12 },
          children: bodyChildren,
        },
      ],
    },
  };

  return {
    root,
    state: { cat, query, page: curPage },
  };
}
