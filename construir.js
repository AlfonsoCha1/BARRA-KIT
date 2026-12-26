// Junta componentes y páginas en index.html.  Uso: node construir.js
const fs = require("fs");
const leer = (carpeta) => JSON.parse(fs.readFileSync(carpeta + "/lista.json", "utf8")).map((d) => ({ ...d, codigo: fs.readFileSync(`${carpeta}/${d.id}.html`, "utf8").trim() }));
const json = (x) => () => JSON.stringify(x).replace(/</g, "\\u003c");
const datos = leer("componentes"), paginas = leer("paginas");
fs.writeFileSync("index.html", fs.readFileSync("plantilla.html", "utf8").replace("/*DATOS*/", json(datos)).replace("/*PAGINAS*/", json(paginas)));
console.log(`${datos.length} componentes y ${paginas.length} páginas en index.html`);
