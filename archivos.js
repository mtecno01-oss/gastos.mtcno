// archivos.js: importar y exportar documentos. Se carga DESPUÉS de app.js y usa sus variables (gastos, categorias, guardar, mostrar...)
const columnasCsv = () => ["fecha", "tipo", "monto", "categoria", "metodo", "nota", "ambito", "cliente", "producto", "estado", "vence"].map((k) => t("csv.h." + k)); // Encabezados del archivo CSV, en el idioma actual
const SINONIMOS = { // Nombres de columna que se aceptan al importar (sin tildes ni mayúsculas), en español, inglés, portugués y francés
  fecha: ["fecha", "date", "dia", "data"], // Fecha del movimiento
  tipo: ["tipo", "type", "movimiento", "clase"], // Ingreso o gasto
  monto: ["monto", "importe", "valor", "amount", "total", "precio", "montant", "price"], // Cantidad de dinero
  ingreso: ["ingreso", "ingresos", "entrada", "entradas", "cobro", "haber", "income", "receita", "receitas", "revenu", "revenus", "entree", "entrees"], // Columna solo de ingresos
  egreso: ["egreso", "egresos", "gasto", "gastos", "salida", "salidas", "debe", "expense", "expenses", "despesa", "despesas", "depense", "depenses", "sortie", "sorties", "saida", "saidas"], // Columna solo de egresos
  categoria: ["categoria", "rubro", "category", "categorie"], // Categoría
  metodo: ["metodo", "metodo de pago", "medio de pago", "forma de pago", "method", "payment method", "forma", "forma de pagamento", "moyen", "mode de paiement", "moyen de paiement", "methode"], // Cómo se pagó o cobró
  nota: ["nota", "notas", "detalle", "descripcion", "concepto", "observaciones", "comentario", "note", "notes", "description", "descricao", "observacoes", "commentaire", "libelle", "memo"], // Detalle
  ambito: ["ambito", "scope", "perimetre"], // Personal o negocio
  cliente: ["cliente", "proveedor", "cliente o proveedor", "cliente proveedor", "customer", "supplier", "client", "fournisseur", "fornecedor", "customer or supplier", "client ou fournisseur", "cliente ou fornecedor"], // Cliente o proveedor
  producto: ["producto", "articulo", "item", "product", "produto", "produit", "article"], // Producto
  estado: ["estado", "status", "state", "statut", "etat", "situacao"], // Concretado o pendiente
  vence: ["vence", "vencimiento", "fecha de vencimiento", "due", "due date", "vencimento", "data de vencimento", "echeance", "date d echeance"], // Vencimiento de un pendiente
}; // Fin de SINONIMOS

const limpio = (s) => String(s ?? "").trim().replace(/^'(?=[=+\-@])/, ""); // Quita espacios y el apóstrofo de protección que pone la exportación
const clave = (g) => [g.fecha, tipoDe(g), g.monto.toFixed(2), String(g.categoria).toLowerCase(), String(g.nota || "").toLowerCase(), ambDe(g)].join("|"); // Identifica un movimiento para detectar repetidos

function descargar(nombre, contenido, tipo) { // Descarga un archivo con el contenido dado
  const archivo = new Blob([contenido], { type: tipo }); // Crea el archivo en memoria
  const enlace = document.createElement("a"); // Enlace temporal de descarga
  enlace.href = URL.createObjectURL(archivo); // Apunta al archivo
  enlace.download = nombre; // Nombre del archivo
  enlace.click(); // Inicia la descarga
  setTimeout(() => URL.revokeObjectURL(enlace.href), 4000); // Libera memoria unos segundos después
} // Fin de descargar

function celda(v, sep = ";") { // Prepara un valor para una celda CSV
  let s = String(v ?? ""); // Convierte a texto
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // Evita que Excel lo ejecute como fórmula
  return s.includes(sep) || /["\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; // Pone comillas si hace falta
} // Fin de celda

function csvTexto(filas, sep = ";") { // Convierte filas a texto CSV (tildes bien en Excel)
  return "\uFEFF" + filas.map((f) => f.map((v) => celda(v, sep)).join(sep)).join("\r\n") + "\r\n"; // Marca UTF-8 al inicio y una fila por línea
} // Fin de csvTexto
const formatoCsv = () => (idioma === "en" ? { sep: ",", dec: "." } : { sep: ";", dec: "," }); // Inglés: coma y punto decimal; los demás: punto y coma y coma decimal (como espera Excel en cada idioma)

function parsearCsv(texto, sep) { // Convierte texto CSV en filas de celdas (respeta comillas)
  const filas = []; // Resultado
  let fila = [], celdaActual = "", comillas = false; // Fila actual, celda actual y si estamos dentro de comillas
  const cerrarFila = () => { fila.push(celdaActual); celdaActual = ""; if (fila.some((x) => x.trim() !== "")) filas.push(fila); fila = []; }; // Termina una fila (ignora las vacías)
  for (let i = 0; i < texto.length; i++) { // Recorre cada carácter
    const c = texto[i]; // Carácter actual
    if (comillas) { // Dentro de comillas
      if (c === '"') { if (texto[i + 1] === '"') { celdaActual += '"'; i++; } else comillas = false; } // Comilla doble = comilla; si no, cierra
      else celdaActual += c; // Texto normal
    } else if (c === '"') comillas = true; // Abre comillas
    else if (c === sep) { fila.push(celdaActual); celdaActual = ""; } // Fin de celda
    else if (c === "\n" || c === "\r") { if (c === "\r" && texto[i + 1] === "\n") i++; cerrarFila(); } // Fin de fila
    else celdaActual += c; // Texto normal
  } // Fin del for
  cerrarFila(); // Cierra la última fila
  return filas; // Devuelve las filas
} // Fin de parsearCsv

function separador(texto) { // Detecta si el archivo separa con ; , o tabulación
  const l = texto.split(/\r?\n/)[0]; // Primera línea (encabezados)
  const n = (c) => l.split(c).length - 1; // Cuántas veces aparece el carácter
  if (n(";") >= n(",") && n(";") >= n("\t")) return ";"; // Punto y coma
  return n("\t") > n(",") ? "\t" : ","; // Tabulación o coma
} // Fin de separador

function fechaIso(s) { // Convierte 31/12/2026, 31-12-26 o 2026-12-31 a AAAA-MM-DD (o null si no es válida)
  s = String(s).trim(); // Texto limpio
  let a, m, d, t = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/); // Intenta año primero
  if (t) [a, m, d] = [t[1], t[2], t[3]]; // Año-mes-día
  else { // Si no, intenta día primero
    t = s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4}|\d{2})(?!\d)/); // Día/mes/año (prueba primero 4 cifras para no leer 2026 como 20)
    if (!t) return null; // No reconocida
    [d, m, a] = [t[1], t[2], t[3]]; // Día, mes y año
    if (a.length === 2) a = "20" + a; // Años de 2 cifras
  } // Fin del else
  const f = new Date(Date.UTC(+a, +m - 1, +d)); // Arma la fecha
  if (f.getUTCFullYear() !== +a || f.getUTCMonth() !== +m - 1 || f.getUTCDate() !== +d || +a < 1990 || +a > 2100) return null; // Rechaza fechas imposibles (31/02) o fuera de rango
  return f.toISOString().slice(0, 10); // AAAA-MM-DD
} // Fin de fechaIso

function numero(s) { // Convierte "$ 1.250,50", "1250.5" o "-30" en número (o null)
  s = String(s).replace(/[^\d.,\-]/g, ""); // Quita $, espacios y letras
  const neg = s.includes("-"); // Guarda si es negativo
  s = s.replace(/-/g, ""); // Quita el signo
  const p = s.lastIndexOf("."), c = s.lastIndexOf(","); // Última posición de punto y de coma
  if (p >= 0 && c >= 0) s = p > c ? s.replace(/,/g, "") : s.replace(/\./g, "").replace(",", "."); // Con ambos, el último es el decimal
  else if (c >= 0) s = /^\d+,\d{1,2}$/.test(s) ? s.replace(",", ".") : s.replace(/,/g, ""); // Solo coma: decimal si tiene 1 o 2 cifras después
  else if (p >= 0 && /^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ""); // Solo punto: 1.250 son mil doscientos cincuenta
  const n = parseFloat(s); // Convierte a número
  return Number.isFinite(n) ? (neg ? -n : n) : null; // Número con su signo, o null
} // Fin de numero

function aMovimiento(f, col) { // Convierte una fila del archivo en un movimiento (o explica por qué no se puede)
  const val = (k) => (col[k] >= 0 ? limpio(f[col[k]]) : ""); // Valor de una columna (vacío si no existe)
  const fecha = fechaIso(val("fecha")); // Fecha
  if (!fecha) return { e: t("csv.e.fecha") }; // Sin fecha válida no se puede
  let tipo = null, monto = null; // Tipo y monto a determinar
  const tx = sinAcentos(val("tipo")); // Tipo escrito en el archivo
  if (/^(ingreso|ingresos|entrada|cobro|income|receita|receitas|revenu|revenus|recette|entree)/.test(tx)) tipo = "ingreso"; // Es un ingreso
  else if (/^(gasto|gastos|egreso|egresos|salida|pago|expense|expenses|despesa|despesas|saida|depense|depenses|sortie)/.test(tx)) tipo = "gasto"; // Es un gasto
  if (col.monto >= 0) monto = numero(val("monto")); // Monto de la columna Monto
  if (!monto && (col.ingreso >= 0 || col.egreso >= 0)) { // Si hay columnas separadas de ingreso y egreso
    const i = col.ingreso >= 0 ? numero(val("ingreso")) : null; // Monto de ingreso
    const g = col.egreso >= 0 ? numero(val("egreso")) : null; // Monto de egreso
    if (i) { tipo = "ingreso"; monto = i; } else if (g) { tipo = "gasto"; monto = g; } // Usa la que tenga valor
  } // Fin del if
  if (!monto) return { e: t("csv.e.monto") }; // Sin monto no se puede
  if (!tipo) tipo = monto > 0 ? "ingreso" : "gasto"; // Sin tipo: positivo es ingreso y negativo es gasto
  monto = Math.round(Math.abs(monto) * 100) / 100; // Monto positivo con 2 decimales
  if (!(monto >= 0.01)) return { e: t("csv.e.chico") }; // Descarta montos casi cero
  const pendiente = /pendiente|pending|pendente|attente/.test(sinAcentos(val("estado"))); // True si está pendiente
  const am = sinAcentos(val("ambito")); // Ámbito escrito
  const me = sinAcentos(val("metodo")); // Método escrito
  return { m: { // Movimiento listo para guardar
    id: 0, tipo, monto, fecha, // Datos básicos (el id se asigna después)
    categoria: canonCat(val("categoria").slice(0, 30)) || (tipo === "ingreso" ? "Otros ingresos" : "Otros"), // Categoría (el nombre en cualquier idioma se convierte al guardado) o una por defecto
    metodo: /efect|cash|dinheiro|espece|liquide/.test(me) ? "Efectivo" : /deb|debit/.test(me) ? "Débito" : /cred|credit|tarjeta|cartao|carte/.test(me) ? "Crédito" : /transf|bank|banco|virement|banque/.test(me) ? "Transferencia" : (val("metodo").slice(0, 20) || "Efectivo"), // Método normalizado (4 idiomas)
    nota: val("nota").slice(0, 80), // Nota
    ambito: /negocio|empresa|comercio|business|entreprise/.test(am) ? "negocio" : /personal|casa|hogar|home|pessoal|personnel/.test(am) ? "personal" : ambito, // Ámbito (si no se indica, el actual)
    cliente: val("cliente").slice(0, 40), producto: val("producto").slice(0, 40), // Cliente y producto
    ...(pendiente ? { pendiente: true, vence: fechaIso(val("vence")) || "" } : {}), // Datos de pendiente
  } }; // Fin del movimiento
} // Fin de aMovimiento

async function importarCsv(texto) { // Importa un documento CSV de ingresos y egresos
  const filas = parsearCsv(texto, separador(texto)); // Filas del archivo
  if (filas.length < 2) throw new Error(t("csv.sinDatos")); // Necesita datos
  if (filas.length > 20001) throw new Error(t("csv.muchas")); // Límite de filas
  const cab = filas[0].map(sinAcentos); // Encabezados normalizados
  const col = {}; // Posición de cada columna
  for (const k in SINONIMOS) col[k] = cab.findIndex((h) => SINONIMOS[k].includes(h)); // Busca cada columna por sus nombres posibles
  if (col.fecha < 0 || (col.monto < 0 && col.ingreso < 0 && col.egreso < 0)) throw new Error(t("csv.sinCols")); // Faltan columnas
  const existentes = new Set(gastos.map((g) => clave(g))); // Movimientos que ya tienes
  const nuevos = [], errores = []; // Resultados
  let repetidos = 0; // Cuántos ya existían
  for (let i = 1; i < filas.length; i++) { // Recorre las filas de datos
    const r = aMovimiento(filas[i], col); // Intenta convertir la fila
    if (r.e) errores.push(t("csv.fila", { n: i + 1, motivo: r.e })); // Guarda el motivo del error
    else if (existentes.has(clave(r.m))) repetidos++; // Cuenta los repetidos
    else nuevos.push(r.m); // Movimiento nuevo
  } // Fin del for
  const detalle = errores.length ? "\n" + errores.slice(0, 8).join("\n") + (errores.length > 8 ? "\n" + t("csv.mas", { n: errores.length - 8 }) : "") : ""; // Lista breve de errores
  if (!nuevos.length) throw new Error(t("csv.nadaNuevo") + (repetidos ? " " + t("csv.yaExistian", { n: repetidos }) : "") + detalle); // Nada para importar
  const ni = nuevos.filter((m) => m.tipo === "ingreso").length; // Cantidad de ingresos
  if (!(await confirmar(t("csv.confirmar", { n: nuevos.length, i: ni, g: nuevos.length - ni }) + (repetidos ? "\n" + t("csv.omiteRep", { n: repetidos }) : "") + (errores.length ? "\n" + t("csv.omiteErr", { n: errores.length }) : "") + "\n" + t("csv.importar"), t("csv.importarBtn"), false))) return; // Pide confirmar en una ventana de la app
  const base = Math.max(Date.now(), gastos.reduce((a, g) => Math.max(a, Number(g.id) || 0), 0)) + 1; // Primer id libre
  nuevos.forEach((m, i) => { // Agrega cada movimiento
    m.id = base + i; // Id único
    gastos.push(m); // Lo suma a la lista
    if (m.tipo === "gasto" && !listaCats(m.ambito).some((c) => c.nombre === m.categoria)) agregarCategoria(m.categoria, 0, "", "", listaCats(m.ambito)); // Crea la categoría de gasto si no existe (en la lista del ámbito del movimiento)
  }); // Fin del forEach
  guardar(); mostrar(); aviso(t("csv.importados", { n: nuevos.length })); // Guarda y redibuja
  if (errores.length) avisoDlg(t("csv.omitidas", { n: errores.length }) + detalle); // Avisa qué se omitió
} // Fin de importarCsv

function importarJson(texto) { // Importa una copia completa (JSON) de esta app
  let d; // Datos leídos
  try { d = JSON.parse(texto); } catch { throw new Error(t("csv.jsonRoto")); } // Lee el JSON
  const nuevos = Array.isArray(d) ? d : d.gastos; // Acepta copias antiguas (lista) y nuevas (objeto)
  if (!Array.isArray(nuevos)) throw new Error(t("csv.noCopia")); // Verifica el formato
  const ids = new Set(gastos.map((g) => g.id)); // Ids existentes
  gastos = gastos.concat(nuevos.filter((g) => valido(g) && !ids.has(g.id)).map(({ foto, ...resto }) => resto)); // Suma solo los válidos y nuevos (sin la marca de foto: las fotos no viajan en las copias)
  const sumarCats = (lista, origen) => { if (Array.isArray(origen)) for (const c of origen) if (c && c.nombre && !lista.some((x) => x.nombre === c.nombre)) agregarCategoria(String(c.nombre), c.presupuesto, c.color, c.icono, lista); }; // NUEVO: suma a una lista las categorías que le faltan (presupuesto nunca negativo; conserva color e ícono si son válidos)
  sumarCats(listaCats("personal"), d.categorias); // Categorías personales (las copias antiguas traían solo esta lista)
  sumarCats(listaCats("negocio"), d.categoriasNegocio); // NUEVO: categorías del negocio (copias nuevas)
  for (const g of gastos) if (ambDe(g) === "negocio" && tipoDe(g) === "gasto" && !listaCats("negocio").some((c) => c.nombre === g.categoria)) agregarCategoria(g.categoria, 0, "", "", listaCats("negocio")); // NUEVO: si un gasto de negocio usa una categoría que no está, la crea
  guardar(); mostrar(); aviso(t("csv.copiaOk")); // Guarda y redibuja
} // Fin de importarJson

async function leerTexto(archivo) { // Lee un archivo de texto (UTF-8, o Windows-1252 si es de Excel antiguo)
  const buf = await archivo.arrayBuffer(); // Contenido en bruto
  let t = new TextDecoder("utf-8").decode(buf); // Intenta UTF-8
  if (t.includes("\uFFFD")) t = new TextDecoder("windows-1252").decode(buf); // Si hay caracteres rotos, usa la codificación de Excel
  return t.replace(/^\uFEFF/, ""); // Quita la marca UTF-8 del inicio
} // Fin de leerTexto

$("exportarCsv").addEventListener("click", () => { // Botón exportar a Excel (CSV)
  if (!gastos.length) return avisoDlg(t("csv.sinMovs")); // Nada que exportar
  const { sep, dec } = formatoCsv(); // Separador y decimal del idioma actual
  const filas = [...gastos].sort((a, b) => a.fecha.localeCompare(b.fecha)).map((g) => [ // Una fila por movimiento, de más antiguo a más nuevo
    g.fecha, t(tipoDe(g) === "ingreso" ? "csv.v.ingreso" : "csv.v.gasto"), g.monto.toFixed(2).replace(".", dec), nombreCat(g.categoria), g.metodo ? nombreMetodo(g.metodo) : "", g.nota || "", // Datos básicos (nombres en el idioma actual)
    t(ambDe(g) === "negocio" ? "csv.v.negocio" : "csv.v.personal"), g.cliente || "", g.producto || "", t(g.pendiente ? "csv.v.pendiente" : "csv.v.concretado"), g.vence || "", // Resto de datos
  ]); // Fin del map
  descargar("movimientos-" + hoy() + ".csv", csvTexto([columnasCsv(), ...filas], sep), "text/csv;charset=utf-8"); // Descarga el archivo
  aviso(t("csv.descargado")); // Mensaje breve
}); // Fin del evento

$("plantillaCsv").addEventListener("click", () => { // Botón plantilla para llenar
  const { sep, dec } = formatoCsv(); // Separador y decimal del idioma actual
  const fila = (tipo, monto, cat, met) => [hoy(), t("csv.v." + tipo), monto.replace(".", dec), nombreCat(cat), nombreMetodo(met), t("csv.ejemplo"), t("csv.v.personal"), "", "", t("csv.v.concretado"), ""]; // Fila de ejemplo
  descargar("plantilla-movimientos.csv", csvTexto([columnasCsv(), fila("ingreso", "1500.00", "Salario", "Transferencia"), fila("gasto", "35.50", "Comida", "Efectivo")], sep), "text/csv;charset=utf-8"); // Descarga encabezados y dos filas de ejemplo
}); // Fin del evento

$("exportar").addEventListener("click", () => { // Botón copia completa (JSON)
  descargar("gastos-" + hoy() + ".json", JSON.stringify({ gastos, categorias: listaCats("personal"), categoriasNegocio: listaCats("negocio"), aceptacion }, null, 2), "application/json"); // Descarga todo: movimientos, categorías de Personal y de Negocio, y aceptación
}); // Fin del evento

$("importar").addEventListener("change", async (e) => { // Al elegir un archivo para importar
  const archivo = e.target.files[0]; // Archivo elegido
  if (!archivo) return; // Si no hay archivo, no hace nada
  try { // Intenta importarlo
    if (archivo.size > 5e6) throw new Error(t("csv.grande")); // Límite de tamaño
    const texto = await leerTexto(archivo); // Lee el contenido
    if (/^[\[{]/.test(texto.trim())) importarJson(texto); else await importarCsv(texto); // JSON si empieza con { o [; si no, CSV
  } catch (err) { avisoDlg(t("csv.noImport", { m: err && err.message ? err.message : t("csv.invalido") })); } // Avisa el motivo
  e.target.value = ""; // Permite elegir el mismo archivo otra vez
}); // Fin del evento
