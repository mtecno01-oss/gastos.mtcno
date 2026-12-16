// escaner.js: escanear tickets de compra leyendo el texto de la foto (OCR) en el celular, sin internet.
// Se carga DESPUÉS de app.js y archivos.js: usa sus funciones (sinAcentos, fechaIso, llenarSelect, hoy, aviso...).
// El lector de texto (carpeta ocr/) se carga solo la primera vez que escaneas, para que la app abra rápido.

const REGLAS = [ // [categorías candidatas, palabras del ticket]: se usa la primera candidata que exista en tu lista (se prueban en este orden)
  [["Gasolina", "Transporte", "Transporte y envíos"], ["ypf", "shell", "axion", "puma", "estacion de servicio", "combustible", "nafta", "gasoil"]], // Combustible
  [["Taxi", "Transporte", "Transporte y envíos"], ["uber", "cabify", "taxi", "remis"]], // Viajes en auto
  [["Transporte", "Transporte y envíos"], ["peaje", "correo", "andreani", "oca", "cadeteria", "flete", "sube", "estacionamiento"]], // Otros transportes
  [["Salud"], ["farmacia", "farmacity", "drogueria", "medicamento", "clinica", "sanatorio", "optica", "laboratorio", "odontologia", "ibuprofeno", "paracetamol"]], // Salud
  [["Internet", "Servicios", "Hogar"], ["internet", "fibertel", "telecentro", "iplan"]], // Internet
  [["Alquiler", "Alquiler del local", "Hogar"], ["alquiler", "inmobiliaria", "expensas"]], // Alquiler
  [["Hogar", "Repuestos y herramientas", "Mantenimiento", "Servicios"], ["ferreteria", "easy", "sodimac", "pintureria", "corralon", "luz", "edenor", "edesur", "metrogas", "aysa", "limpieza", "bazar"]], // Casa y servicios
  [["Repuestos y herramientas"], ["repuestos", "electronica", "componentes", "celulares", "accesorios", "herramientas", "soldador"]], // Repuestos (Negocio)
  [["Publicidad y marketing"], ["publicidad", "imprenta", "grafica", "carteleria", "facebook ads", "google ads", "meta ads", "instagram"]], // Publicidad (Negocio)
  [["Impuestos"], ["afip", "arca", "arba", "agip", "monotributo", "impuesto", "rentas", "municipalidad"]], // Impuestos (Negocio)
  [["Honorarios"], ["contador", "estudio contable", "abogado", "escribania", "gestoria"]], // Honorarios (Negocio)
  [["Software y suscripciones"], ["microsoft", "adobe", "google workspace", "hosting", "dominio", "suscripcion"]], // Software (Negocio)
  [["Comisiones bancarias"], ["comision", "mercado pago", "mercadopago", "payway", "banco"]], // Comisiones (Negocio)
  [["Gimnasio"], ["gimnasio", "gym", "crossfit", "pilates", "megatlon"]], // Gimnasio
  [["Café", "Restaurante", "Comida"], ["cafe", "cafeteria", "starbucks", "havanna"]], // Cafeterías
  [["Restaurante", "Comida"], ["restaurante", "resto", "parrilla", "pizzeria", "burger", "mcdonalds", "lomito", "empanadas", "rotiseria", "cerveceria", "bar", "sushi", "delivery"]], // Restaurantes
  [["Entretenimiento", "Ocio"], ["cine", "hoyts", "cinemark", "teatro", "spotify", "netflix", "entradas", "juegos"]], // Entretenimiento
  [["Viajes", "Vacaciones"], ["hotel", "hostel", "aerolinea", "aerolineas", "vuelo", "pasaje", "despegar", "booking", "airbnb", "turismo"]], // Viajes
  [["Regalo", "Compras"], ["jugueteria", "regaleria", "floreria"]], // Regalos
  [["Compras"], ["ropa", "indumentaria", "zapateria", "calzado", "mercadolibre", "electro", "tienda", "libreria", "perfumeria", "shopping"]], // Compras en general
  [["Compra de alimentos", "Comida"], ["supermercado", "super", "carrefour", "coto", "jumbo", "disco", "panaderia", "panificadora", "almacen", "carniceria", "verduleria", "fiambreria", "kiosco", "heladeria", "granja", "leche", "pan", "yerba", "carne", "fruta", "verdura", "queso", "gaseosa"]], // Alimentos (al final, porque sus palabras son las más comunes)
]; // Fin de REGLAS

const letrasRe = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/g; // Una letra (para contar letras de una línea)

function importesDe(linea) { // Devuelve los importes con 2 decimales de una línea (9.640,50 / 9640,50 / 9,640.50)
  const r = []; // Resultado
  for (const m of linea.matchAll(/\d{1,3}(?:[.,\s]\d{3})*[.,]\d{2}(?!\d)|\d+[.,]\d{2}(?!\d)/g)) { // Busca números con decimales
    const s = m[0]; // Texto encontrado
    r.push(Number(s.slice(0, -3).replace(/[.,\s]/g, "") + "." + s.slice(-2))); // Los 2 últimos dígitos son los decimales, sea cual sea el separador
  } // Fin del for
  return r; // Lista de importes
} // Fin de importesDe

function enterosDe(linea) { // Importes sin decimales (por si el ticket dice TOTAL $ 3250)
  return (linea.match(/\b\d{1,3}(?:[.,]\d{3})+\b|\b\d{2,7}\b/g) || []).map((x) => Number(x.replace(/[.,]/g, ""))); // Quita separadores de miles
} // Fin de enterosDe

function buscarTotal(lineas) { // Encuentra el total pagado del ticket
  const norm = lineas.map(sinAcentos); // Líneas sin tildes ni símbolos, para comparar
  let hallado = null; // Total encontrado
  norm.forEach((n, i) => { // Revisa cada línea
    if (!/\btotal\b/.test(n) || /\bsub ?total\b|\bsubtotal\b/.test(n) || /\b(iva|impuesto|impuestos|descuento|ahorro|items|articulos|cantidad)\b/.test(n)) return; // Solo líneas de TOTAL (no subtotal, IVA, etc.)
    let a = importesDe(lineas[i]); // Importes de la línea
    if (!a.length) a = enterosDe(lineas[i]); // Si no hay decimales, prueba con enteros
    if (!a.length && lineas[i + 1]) a = importesDe(lineas[i + 1]); // A veces el importe quedó en la línea siguiente
    if (a.length) hallado = a[a.length - 1]; // Se queda con el último total que encuentre
  }); // Fin del forEach
  if (hallado) return { monto: hallado, seguro: true }; // Encontrado por la palabra TOTAL
  const excluir = /\b(efectivo|pago|pagos|vuelto|cambio|recibido|tarjeta|debito|credito|iva|cuit|tel|telefono|nro|numero|cod|codigo|descuento)\b/; // Líneas que no son el total (pago, vuelto...)
  let max = 0; // Mayor importe
  lineas.forEach((l, i) => { if (!excluir.test(norm[i])) for (const v of importesDe(l)) if (v > max) max = v; }); // Busca el mayor importe fuera de esas líneas
  return { monto: max || null, seguro: false }; // Sin la palabra TOTAL, el resultado es menos seguro
} // Fin de buscarTotal

function buscarFecha(texto) { // Encuentra la fecha del ticket (la primera válida y razonable)
  const t = texto.replace(/(?<=\d)[Oo]|[Oo](?=\d)/g, "0"); // Corrige la O leída en lugar de 0 cuando está pegada a un número
  const manana = new Date(Date.now() + 864e5).toISOString().slice(0, 10); // Límite superior: mañana
  const hace3 = new Date(Date.now() - 3 * 365 * 864e5).toISOString().slice(0, 10); // Límite inferior: hace 3 años
  for (const m of t.matchAll(/\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{4}\b|\b\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2}\b/g)) { // Formatos de fecha comunes
    const f = fechaIso(m[0]); // Convierte a AAAA-MM-DD
    if (f && f <= manana && f >= hace3) return f; // Devuelve la primera fecha válida
  } // Fin del for
  return null; // No encontró ninguna
} // Fin de buscarFecha

function buscarComercio(lineas) { // Encuentra el nombre del comercio (primeras líneas del ticket)
  for (const l of lineas.slice(0, 5)) { // Mira las primeras 5 líneas
    const limpia = l.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9 .&'\-]/g, " ").replace(/\s+/g, " ").trim(); // Quita símbolos raros
    const letras = (limpia.match(letrasRe) || []).length; // Cantidad de letras
    if (letras < 4 || letras < limpia.length / 2) continue; // Salta líneas casi sin letras
    if (/\b(ticket|factura|cuit|fecha|cliente|tel|telefono|iva|comprobante|original|duplicado)\b/.test(sinAcentos(limpia))) continue; // Salta líneas administrativas
    return limpia.slice(0, 40).toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase()); // Nombre con mayúscula inicial en cada palabra
  } // Fin del for
  return ""; // No encontró nombre
} // Fin de buscarComercio

function categoriaSugerida(texto, comercio) { // Sugiere una categoría que exista en tu lista
  for (const fuente of [sinAcentos(comercio), sinAcentos(texto)]) { // Primero el nombre del comercio, después todo el texto
    for (const [candidatas, palabras] of REGLAS) { // Prueba cada regla
      if (!palabras.some((p) => new RegExp("(^| )" + p + "( |$)").test(fuente))) continue; // ¿Aparece alguna de sus palabras?
      for (const nombre of candidatas) { // Prueba las categorías candidatas, de la más específica a la más general
        const existe = categorias.find((c) => c.nombre.toLowerCase() === nombre.toLowerCase()); // ¿Existe en tu lista?
        if (existe) return existe.nombre; // La devuelve
      } // Fin del for de candidatas
    } // Fin del for de reglas
  } // Fin del for de fuentes
  return null; // Sin sugerencia
} // Fin de categoriaSugerida

function interpretarTicket(texto) { // Convierte el texto leído en datos para el formulario
  const lineas = texto.split(/\r?\n/).map((l) => l.trim()).filter(Boolean); // Líneas con contenido
  const total = buscarTotal(lineas); // Total
  const comercio = buscarComercio(lineas); // Comercio
  return { monto: total.monto, seguro: total.seguro, fecha: buscarFecha(texto), comercio, categoria: categoriaSugerida(texto, comercio) }; // Datos encontrados
} // Fin de interpretarTicket

// ---------- Foto del ticket guardada en el dispositivo (opcional) ----------
const DB_NOMBRE = "tickets_v1"; // Nombre de la base de datos de fotos
function abrirDb() { // Abre (o crea) la base de datos de fotos
  return new Promise((ok, mal) => { // Devuelve una promesa
    const p = indexedDB.open(DB_NOMBRE, 1); // Pide abrirla
    p.onupgradeneeded = () => p.result.createObjectStore("fotos"); // La primera vez crea el almacén de fotos
    p.onsuccess = () => ok(p.result); // Abierta
    p.onerror = () => mal(p.error); // Error
  }); // Fin de la promesa
} // Fin de abrirDb
async function conDb(modo, fn) { // Ejecuta una operación sobre el almacén de fotos
  const db = await abrirDb(); // Abre la base
  return new Promise((ok, mal) => { // Devuelve una promesa
    const t = db.transaction("fotos", modo); // Transacción de lectura o escritura
    const r = fn(t.objectStore("fotos")); // Hace la operación
    t.oncomplete = () => { db.close(); ok(r && r.result); }; // Terminó bien
    t.onerror = t.onabort = () => { db.close(); mal(t.error); }; // Falló
  }); // Fin de la promesa
} // Fin de conDb
const guardarFoto = (id, blob) => conDb("readwrite", (s) => s.put(blob, id)); // Guarda la foto de un movimiento
const leerFoto = (id) => conDb("readonly", (s) => s.get(id)); // Lee la foto de un movimiento
const borrarFoto = (id) => conDb("readwrite", (s) => s.delete(id)).catch(() => {}); // Borra la foto de un movimiento

async function verTicket(id) { // Muestra la foto guardada de un movimiento
  try { // Intenta abrirla
    const b = await leerFoto(id); // Lee la foto
    if (!b) return avisoDlg(t("esc.fotoNoDisp")); // No existe
    $("modalTicket").dataset.url = URL.createObjectURL(b); // Dirección temporal de la foto
    $("imgTicket").src = $("modalTicket").dataset.url; // La muestra
    $("modalTicket").hidden = false; // Abre la ventana
  } catch { avisoDlg(t("esc.fotoNoAbre")); } // Avisa si falla
} // Fin de verTicket
$("cerrarTicket").addEventListener("click", () => { // Botón cerrar
  $("modalTicket").hidden = true; // Cierra la ventana
  URL.revokeObjectURL($("modalTicket").dataset.url || ""); // Libera memoria
  $("imgTicket").removeAttribute("src"); // Quita la imagen
}); // Fin del evento

// ---------- Escaneo ----------
let fotoPendiente = null; // Foto reducida del último ticket escaneado (se guarda solo si lo eliges)
let escaneando = false; // True mientras se lee un ticket

function estadoEsc(texto, pct) { // Actualiza el mensaje y la barra de progreso
  $("estadoEscaneo").hidden = false; // Muestra el panel
  $("textoEscaneo").textContent = texto; // Escribe el mensaje
  $("progreso").value = pct; // Mueve la barra
} // Fin de estadoEsc

function cargarLector() { // Carga el lector de texto la primera vez que se necesita
  if (window.Tesseract) return Promise.resolve(); // Ya está cargado
  return new Promise((ok, mal) => { // Devuelve una promesa
    const s = document.createElement("script"); // Etiqueta script
    s.src = "ocr/tesseract.min.js"; // ENLACE al lector de texto (carpeta ocr)
    s.onload = ok; // Cargó bien
    s.onerror = () => mal(new Error(t("esc.errLector"))); // Falló
    document.head.append(s); // Lo agrega a la página
  }); // Fin de la promesa
} // Fin de cargarLector

async function abrirImagen(archivo) { // Abre la foto respetando la rotación de la cámara
  if (window.createImageBitmap) { try { return await createImageBitmap(archivo, { imageOrientation: "from-image" }); } catch {} } // Forma moderna
  return new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => mal(new Error(t("esc.errImagen"))); i.src = URL.createObjectURL(archivo); }); // Plan B: abrirla como imagen común
} // Fin de abrirImagen

function lienzoDe(img, maxLado) { // Dibuja la foto reducida a un tamaño máximo, en gris y con el contraste estirado (así se lee mejor)
  const k = Math.min(1, maxLado / Math.max(img.width, img.height)); // Factor para reducir (nunca agranda más que el original)
  const lienzo = document.createElement("canvas"); // Lienzo
  lienzo.width = Math.round(img.width * k); lienzo.height = Math.round(img.height * k); // Tamaño reducido
  const ctx = lienzo.getContext("2d", { willReadFrequently: true }); // Contexto de dibujo
  ctx.drawImage(img, 0, 0, lienzo.width, lienzo.height); // Dibuja la foto
  const dat = ctx.getImageData(0, 0, lienzo.width, lienzo.height); // Lee los píxeles
  const px = dat.data; // Lista de píxeles (R, G, B, A)
  const hist = new Uint32Array(256); // Cuenta de cada nivel de gris
  for (let i = 0; i < px.length; i += 4) { const g = ((px[i] * 299 + px[i + 1] * 587 + px[i + 2] * 114) / 1000) | 0; px[i] = g; hist[g]++; } // Pasa a gris y cuenta
  const n = px.length / 4; // Cantidad de píxeles
  let acum = 0, lo = 0, hi = 255; // Percentiles para el contraste
  for (let v = 0; v < 256; v++) { acum += hist[v]; if (acum > n * 0.02) { lo = v; break; } } // Nivel oscuro (2%)
  acum = 0; for (let v = 255; v >= 0; v--) { acum += hist[v]; if (acum > n * 0.02) { hi = v; break; } } // Nivel claro (98%)
  const rango = Math.max(hi - lo, 1); // Ancho del rango
  for (let i = 0; i < px.length; i += 4) { const v = Math.max(0, Math.min(255, ((px[i] - lo) * 255) / rango)); px[i] = px[i + 1] = px[i + 2] = v; } // Estira el contraste
  ctx.putImageData(dat, 0, 0); // Devuelve los píxeles al lienzo
  return lienzo; // Lienzo listo para leer
} // Fin de lienzoDe

async function fotoLiviana(img) { // Crea la foto reducida (JPG) que se guarda si lo eliges
  const k = Math.min(1, 1000 / Math.max(img.width, img.height)); // Máximo 1000 px de lado
  const chico = document.createElement("canvas"); // Lienzo
  chico.width = Math.round(img.width * k); chico.height = Math.round(img.height * k); // Tamaño reducido
  chico.getContext("2d").drawImage(img, 0, 0, chico.width, chico.height); // Dibuja la foto original reducida
  return new Promise((ok) => chico.toBlob(ok, "image/jpeg", 0.6)); // La convierte en JPG liviano
} // Fin de fotoLiviana

function alturaMediana(datos) { // Altura típica de las palabras leídas, en píxeles
  const hs = (datos.blocks || []).flatMap((b) => b.paragraphs.flatMap((p) => p.lines.flatMap((l) => l.words))).filter((w) => /[A-Za-z0-9]/.test(w.text)).map((w) => w.bbox.y1 - w.bbox.y0).sort((a, b) => a - b); // Alturas ordenadas
  return hs.length >= 5 ? hs[Math.floor(hs.length / 2)] : null; // La del medio (o null si se leyó muy poco)
} // Fin de alturaMediana

async function leerImagen(img) { // Lee el texto de la foto con el lector (todo dentro del celular)
  await cargarLector(); // Carga el lector si hace falta
  const base = new URL("ocr/", location.href).href; // Dirección completa de la carpeta ocr
  const lector = await Tesseract.createWorker("spa", 1, { workerPath: base + "worker.min.js", corePath: base, langPath: base, logger: (m) => { // Crea el lector en español
    if (m.status === "recognizing text") estadoEsc(t("esc.leyendo", { p: Math.round(m.progress * 100) }), 20 + m.progress * 70); // Avance de la lectura
    else estadoEsc(t("esc.preparandoLector"), 10); // Preparación
  } }); // Fin de createWorker
  try { // Lee y siempre libera memoria al final
    await lector.setParameters({ tessedit_pageseg_mode: "4", preserve_interword_spaces: "1" }); // Una columna de texto, respetando espacios entre columnas
    const ladoOriginal = Math.max(img.width, img.height); // Lado mayor de la foto original
    const lado1 = Math.min(1800, ladoOriginal); // Primera lectura: hasta 1800 px
    let r = await lector.recognize(lienzoDe(img, 1800), {}, { blocks: true }); // Primera lectura
    const h = alturaMediana(r.data); // Tamaño de las letras leídas
    if (h && (h > 32 || h < 12)) { // El lector lee mejor con letras de 14 a 30 px: si están muy grandes o muy chicas, reajusta
      const lado2 = Math.min(ladoOriginal, Math.max(600, Math.min(3200, Math.round(lado1 * 22 / h)))); // Nuevo tamaño para que las letras midan ~22 px
      if (Math.abs(lado2 - lado1) > lado1 * 0.15) { // Solo si el cambio vale la pena
        estadoEsc(t("esc.ajustando"), 50); // Mensaje
        r = await lector.recognize(lienzoDe(img, lado2), {}, { blocks: true }); // Segunda lectura con el tamaño ajustado
      } // Fin del if interno
    } // Fin del if
    return r.data.text; // Devuelve el texto leído
  } finally { await lector.terminate(); } // Libera el lector
} // Fin de leerImagen

function aplicarResultado(r, texto, blob) { // Completa el formulario con lo leído (sin guardar nada)
  $("tipo").value = "gasto"; llenarSelect(); // Un ticket de compra es un gasto
  if (r.monto) $("monto").value = r.monto.toFixed(2); // Monto
  $("fecha").value = r.fecha || hoy(); // Fecha del ticket, o la de hoy
  if (r.categoria) $("categoria").value = r.categoria; // Categoría sugerida
  if (r.comercio) { $("nota").value = r.comercio.slice(0, 80); if (ambito === "negocio") $("cliente").value = r.comercio.slice(0, 40); } // Comercio como nota (y como proveedor en modo Negocio)
  fotoPendiente = blob; $("guardarFoto").checked = false; // Deja la foto lista, sin guardar
  $("textoLeido").textContent = texto.trim() || t("esc.sinTexto"); // Texto leído, por si quieres verificarlo
  $("avisoEscaneo").textContent = !r.monto ? t("esc.sinTotal") : r.seguro ? t("esc.listo") : t("esc.dudoso"); // Mensaje según la seguridad
  $("resultadoEscaneo").hidden = false; // Muestra el resultado
  const campos = ["monto", "fecha", "categoria", "nota"].map($); // Campos completados
  campos.forEach((c) => c.classList.add("sugerido")); // Los resalta
  setTimeout(() => campos.forEach((c) => c.classList.remove("sugerido")), 3000); // Quita el resaltado a los 3 segundos
  $("formulario").scrollIntoView({ behavior: quieto ? "auto" : "smooth", block: "start" }); // Lleva la pantalla al formulario
} // Fin de aplicarResultado

async function escanear(archivo) { // Proceso completo: foto, lectura e interpretación
  if (escaneando || !archivo) return; // Evita dos escaneos a la vez
  if (!/^image\//.test(archivo.type) && !/\.(jpe?g|png|webp|bmp)$/i.test(archivo.name || "")) return avisoDlg(t("esc.soloFotos")); // Solo imágenes
  escaneando = true; $("escaner").classList.add("ocupado"); $("resultadoEscaneo").hidden = true; // Marca como ocupado
  try { // Intenta escanear
    estadoEsc(t("esc.preparandoFoto"), 5); // Primer mensaje
    const img = await abrirImagen(archivo); // Abre la foto
    try { // Siempre libera la imagen al final
      const blob = await fotoLiviana(img); // Foto liviana (solo se guarda si lo eliges)
      const texto = await leerImagen(img); // Lee el texto
      aplicarResultado(interpretarTicket(texto), texto, blob); // Completa el formulario
    } finally { if (img.close) img.close(); } // Libera la imagen
  } catch (err) { avisoDlg(t("esc.errEscanear", { m: err && err.message ? err.message : t("esc.desconocido") })); } // Avisa el motivo
  finally { escaneando = false; $("escaner").classList.remove("ocupado"); $("estadoEscaneo").hidden = true; } // Libera todo
} // Fin de escanear

function alGuardarMovimiento(g) { // app.js la llama justo antes de guardar un movimiento nuevo
  if (fotoPendiente && $("guardarFoto").checked) { // Si pediste guardar la foto
    g.foto = true; // Marca que este movimiento tiene foto
    guardarFoto(g.id, fotoPendiente).catch(() => { // Si no se pudo guardar
      const m = gastos.find((x) => x.id === g.id); // Busca el movimiento
      if (m) { delete m.foto; guardar(); mostrar(false); } // Le quita la marca
      aviso(t("esc.fotoNoGuarda")); // Avisa
    }); // Fin del catch
  } // Fin del if
  fotoPendiente = null; $("resultadoEscaneo").hidden = true; $("guardarFoto").checked = false; // Limpia el escaneo
} // Fin de alGuardarMovimiento

for (const id of ["fotoCamara", "fotoGaleria"]) $(id).addEventListener("change", (e) => { escanear(e.target.files[0]); e.target.value = ""; }); // Al elegir o sacar una foto, la escanea
