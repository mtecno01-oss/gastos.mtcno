// vistas.js: dibuja todas las pantallas (Inicio, Análisis, Movimientos, Pendientes y Ajustes), las hojas que suben desde abajo y la navegación.
// Se carga DESPUÉS de idiomas.js y app.js, y ANTES de archivos.js y escaner.js.

let vista = "inicio"; // Pantalla actual: inicio, analisis, movs, pend o ajustes
let rangoAn = "mes"; // Período de Análisis: mes o anio
let tipoAn = "gasto"; // Qué muestra Análisis: gasto o ingreso
let editando = null; // Movimiento que se está editando (o null si es uno nuevo)
const FILTRO_BASE = { rango: "mes", tipo: "todos", estado: "concretado", metodo: "todos", categoria: "todos", texto: "" }; // Filtros por defecto de Movimientos
const filtro = { ...FILTRO_BASE }; // Filtros actuales de Movimientos
const METODOS = ["Efectivo", "Débito", "Crédito", "Transferencia"]; // Métodos de pago (se guardan con estos nombres; se muestran traducidos)

// ---------- Período (mes, año o todo) ----------
const mesActual = () => (/^\d{4}-\d{2}$/.test($("mes").value) ? $("mes").value : hoy().slice(0, 7)); // Mes elegido (AAAA-MM); si está vacío, el actual
const anioActual = () => (/^\d{4}$/.test($("anio").value) ? $("anio").value : hoy().slice(0, 4)); // Año elegido; si está vacío, el actual
const pad = (n) => String(n).padStart(2, "0"); // Agrega un 0 a los números de una cifra
function enPeriodo(lista, rango) { // Movimientos de un período
  if (rango === "mes") return lista.filter((g) => g.fecha.startsWith(mesActual())); // Solo el mes elegido
  if (rango === "anio") return lista.filter((g) => g.fecha.startsWith(anioActual() + "-")); // Solo el año elegido
  return lista; // Todo el historial
} // Fin de enPeriodo
const rangoDeVista = () => (vista === "inicio" ? "mes" : vista === "analisis" ? rangoAn : vista === "movs" ? filtro.rango : null); // Período que usa la pantalla actual (null = no usa período)

function actualizarPeriodo() { // Muestra el selector de período que corresponde a la pantalla
  const r = rangoDeVista(); // Período de esta pantalla
  $("periodo").hidden = r === null; // Pendientes y Ajustes no lo usan
  $("mes").hidden = r !== "mes"; $("anio").hidden = r !== "anio"; $("textoTodo").hidden = r !== "todo"; // Muestra el que corresponde
  $("anterior").disabled = $("siguiente").disabled = r === "todo"; // Sin flechas cuando es todo el historial
} // Fin de actualizarPeriodo

function mover(delta) { // Pasa al período anterior (-1) o siguiente (+1)
  const r = rangoDeVista(); // Período actual
  if (r === "mes") { const [a, m] = mesActual().split("-").map(Number); const f = new Date(a, m - 1 + delta, 1); $("mes").value = f.getFullYear() + "-" + pad(f.getMonth() + 1); } // Cambia de mes
  else if (r === "anio") $("anio").value = Number(anioActual()) + delta; // Cambia de año
  mostrar(false); // Redibuja
} // Fin de mover

// ---------- Piezas visuales ----------
function crear(tag, clase, texto) { // Crea un elemento con clase y texto
  const e = document.createElement(tag); // Elemento
  if (clase) e.className = clase; // Clase
  if (texto !== undefined) e.textContent = texto; // Texto
  return e; // Devuelve el elemento
} // Fin de crear

function circulo(nombre, tipo) { // Círculo de color con el ícono de una categoría
  const i = infoCat(nombre, tipo); // Ícono y color
  const s = crear("span", "ico", i.icono); // Círculo con el ícono (emoji)
  s.style.background = i.color + "2B"; // Su color, suave
  return s; // Devuelve el círculo
} // Fin de circulo

function vacio(contenedor, texto) { contenedor.append(crear("p", "vacio", texto)); } // Mensaje cuando no hay datos

function fechaLarga(f) { // Fecha en texto, en el idioma actual: "Jueves, 3 de diciembre"
  const d = new Date(f + "T12:00:00"); // Fecha al mediodía (evita saltos por zona horaria)
  const mismoAnio = f.slice(0, 4) === hoy().slice(0, 4); // ¿Es de este año?
  const t1 = d.toLocaleDateString(localeActual(), { weekday: "long", day: "numeric", month: "long", ...(mismoAnio ? {} : { year: "numeric" }) }); // Fecha legible (con el año si no es el actual)
  return t1.charAt(0).toUpperCase() + t1.slice(1); // Primera letra en mayúscula
} // Fin de fechaLarga

function asegurarOpcion(sel, valor, texto) { // Agrega una opción a un selector si todavía no existe (por ejemplo, una categoría que ya borraste)
  if (![...sel.options].some((o) => o.value === valor)) { const o = crear("option", "", texto); o.value = valor; sel.append(o); } // La agrega
} // Fin de asegurarOpcion

function llenarSelect() { // Rellena el selector de categorías según el tipo y ajusta el formulario
  const actual = $("categoria").value; // Recuerda la elección
  const nombres = $("tipo").value === "ingreso" ? ingresosDe() : categorias.map((c) => c.nombre); // Lista según el tipo (con los nombres guardados)
  $("categoria").replaceChildren(...nombres.map((n) => { const o = crear("option", "", nombreCat(n)); o.value = n; return o; })); // Opciones: se ven traducidas, se guardan con su nombre
  if (nombres.includes(actual)) $("categoria").value = actual; // Restaura la elección si existe
  $("datosVenta").hidden = ambito !== "negocio"; // Cliente y producto solo en modo negocio
  document.querySelectorAll("[data-tipo]").forEach((b) => b.classList.toggle("activo", b.dataset.tipo === $("tipo").value)); // Marca Gasto o Ingreso
} // Fin de llenarSelect

function aplicarAmbito() { // Ajusta la pantalla al ámbito elegido
  document.querySelectorAll("[data-amb]").forEach((b) => b.classList.toggle("activo", b.dataset.amb === ambito)); // Marca el botón activo
  document.querySelectorAll("[data-solo]").forEach((s) => { s.hidden = s.dataset.solo !== ambito; }); // Muestra lo exclusivo de cada ámbito
} // Fin de aplicarAmbito

function donut(caja, datosCat, total, tipo) { // Gráfico circular con el total en el centro
  caja.replaceChildren(); // Borra lo anterior
  const ns = "http://www.w3.org/2000/svg"; // Espacio de nombres de SVG
  const nuevo = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; }; // Crea un elemento SVG con atributos
  const svg = nuevo("svg", { viewBox: "0 0 42 42", role: "img", "aria-label": t("an.donutAria") }); // Dibujo de 42 x 42
  svg.append(nuevo("circle", { cx: 21, cy: 21, r: 15.9155, fill: "none", stroke: "#EEE8E2", "stroke-width": 5 })); // Anillo de fondo
  const g = nuevo("g", { transform: "rotate(-90 21 21)" }); // Grupo girado para empezar arriba
  const etiquetasPct = []; // Porcentajes que se dibujan encima de los segmentos
  let acum = 0; // Porcentaje ya dibujado
  if (total) for (const nombre of Object.keys(datosCat)) { // Un arco por categoría
    const pct = datosCat[nombre] / total * 100; // Su porcentaje
    g.append(nuevo("circle", { cx: 21, cy: 21, r: 15.9155, fill: "none", stroke: infoCat(nombre, tipo).color, "stroke-width": 5, "stroke-dasharray": pct + " " + (100 - pct), "stroke-dashoffset": -acum })); // Arco de su color
    if (pct >= 7) { // Etiqueta dentro del segmento si tiene espacio suficiente
      const ang = (-90 + (acum + pct / 2) * 3.6) * Math.PI / 180; // Ángulo medio del segmento
      const x = 21 + 15.9155 * Math.cos(ang), y = 21 + 15.9155 * Math.sin(ang); // Punto medio del anillo
      const etiqueta = nuevo("text", { x, y, "text-anchor": "middle", "dominant-baseline": "central", "font-size": 2, "font-weight": 700, fill: "#fff", stroke: "#263238", "stroke-width": .35, "paint-order": "stroke", "pointer-events": "none" }); // Texto contrastado sobre el color
      etiqueta.textContent = Math.round(pct) + "%"; etiquetasPct.push(etiqueta); // Porcentaje del segmento
    }
    acum += pct; // Suma al total dibujado
  } // Fin del for
  svg.append(g, ...etiquetasPct); // Agrega arcos y etiquetas derechas encima de ellos
  const t1 = nuevo("text", { x: 21, y: 19.4, "text-anchor": "middle", "font-size": 2.6, fill: "#6B7280" }); // Título del centro
  t1.textContent = tipo === "ingreso" ? t("an.donutI") : t("an.donutG"); // Texto
  const t2 = nuevo("text", { x: 21, y: 24.4, "text-anchor": "middle", "font-size": 3.8, "font-weight": 700, fill: "#1F2430" }); // Monto del centro
  t2.textContent = "$ " + Math.round(total).toLocaleString(localeActual()); // Total sin decimales
  svg.append(t1, t2); // Agrega los textos
  caja.append(svg); // Muestra el dibujo
} // Fin de donut

function barras(contenedor, d, total) { // Barras horizontales (clientes, productos, métodos de pago)
  contenedor.replaceChildren(); // Borra lo anterior
  const nombres = Object.keys(d).sort((a, b) => d[b] - d[a]); // De mayor a menor
  if (!nombres.length) return vacio(contenedor, t("an.sinDatos")); // Sin datos
  for (const nombre of nombres) { // Una fila por elemento
    const fila = crear("div", "fila"); // Fila
    const linea = crear("span", "", contenedor.id === "porMetodo" ? nombreMetodo(nombre) : nombre); // Nombre (los métodos se traducen)
    linea.append(crear("b", "", dinero(d[nombre]))); // Monto
    const barra = crear("div", "barra"); // Fondo de la barra
    const lleno = crear("i"); // Parte llena
    lleno.style.width = Math.min(d[nombre] / (total || 1) * 100, 100) + "%"; // Ancho según el total
    barra.append(lleno); // Une lo lleno
    fila.append(linea, barra); // Arma la fila
    contenedor.append(fila); // La muestra
  } // Fin del for
} // Fin de barras

function columnas(caja, lista, doble, claves = ["ing", "gas"], clases = ["in", "ga"]) { // Columnas por mes. doble = dos barras juntas (por defecto ingresos y gastos; "claves" y "clases" permiten comparar otras cosas, como un año contra otro)
  caja.replaceChildren(); // Borra lo anterior
  const [k1, k2] = claves; // Nombre de los dos valores de cada columna (el segundo es el que se usa si no es doble)
  const hayDatos = lista.some((x) => x[k2] > 0 || (doble && x[k1] > 0)); // ¿Hay algún monto en estos meses?
  caja.classList.toggle("sinDatos", !hayDatos); // Sin datos, la caja no reserva altura
  if (!hayDatos) return vacio(caja, t("an.sinMeses")); // Muestra un mensaje y termina
  const max = Math.max(...lista.map((x) => Math.max(x[k2], doble ? x[k1] : 0)), 1); // Mayor valor para escalar
  for (const x of lista) { // Recorre los meses
    const col = crear("div", x.actual ? "actual" : ""); // Columna del mes
    const par = crear("span", "par"); // Contenedor de las barras
    for (const [clase, v] of doble ? [[clases[0], x[k1]], [clases[1], x[k2]]] : [["", x[k2]]]) { // Una o dos barras
      const b = crear("i", clase); // Barra
      b.style.height = (v / max * 100) + "%"; // Alto proporcional
      b.title = dinero(v); // Monto al mantener el dedo o el cursor
      par.append(b); // La agrega
    } // Fin del for interno
    col.append(par, crear("span", "", x.nombre)); // Une barras y nombre del mes
    caja.append(col); // Muestra la columna
  } // Fin del for
} // Fin de columnas

// ---------- Ir a Movimientos con filtros ----------
function verCategoria(nombre, tipo, rango) { // Abre Movimientos mostrando solo una categoría
  Object.assign(filtro, FILTRO_BASE, { categoria: nombre, tipo, rango }); // Filtros: esa categoría y tipo, en el período dado
  $("buscar").value = ""; // Borra la búsqueda
  irA("movs"); // Cambia de pantalla
} // Fin de verCategoria

// ---------- Inicio ----------
function llenarLista(contenedor, d0, tipo, textoVacio, conPresupuesto) { // Lista de categorías con ícono y monto
  contenedor.replaceChildren(); // Borra lo anterior
  const d = { ...d0 }; // Copia de los datos
  if (conPresupuesto) for (const c of categorias) if (c.presupuesto > 0 && !(c.nombre in d)) d[c.nombre] = 0; // Muestra categorías con presupuesto aunque estén en cero
  const nombres = Object.keys(d).sort((a, b) => d[b] - d[a]); // De mayor a menor
  if (!nombres.length) return vacio(contenedor, textoVacio); // Sin datos
  for (const nombre of nombres) { // Una fila por categoría
    const cat = conPresupuesto ? categorias.find((c) => c.nombre === nombre) : null; // Categoría (para su presupuesto)
    const tope = cat ? cat.presupuesto : 0; // Presupuesto mensual (0 = sin límite)
    const fila = crear("button", "fila-cat" + (tope > 0 && d[nombre] > tope ? " excede" : "")); // Fila tocable
    fila.type = "button"; // No envía formularios
    fila.onclick = () => verCategoria(nombre, tipo, "mes"); // Al tocarla, muestra sus movimientos
    const txt = crear("div", "txt"); // Texto de la fila
    txt.append(crear("span", "nombre", nombreCat(nombre))); // Nombre de la categoría (en el idioma actual)
    if (tope > 0) { // Si tiene presupuesto
      txt.append(crear("small", "", t("ini.de", { monto: dinero(tope) }))); // Presupuesto
      const mini = crear("div", "mini"); // Barra de avance
      const lleno = crear("i"); // Parte llena
      lleno.style.width = Math.min(d[nombre] / tope * 100, 100) + "%"; // Ancho según el presupuesto
      mini.append(lleno); txt.append(mini); // Une la barra
    } // Fin del if
    fila.append(circulo(nombre, tipo), txt, crear("b", "", dinero(d[nombre]))); // Arma la fila
    contenedor.append(fila); // La muestra
  } // Fin del for
} // Fin de llenarLista

function renderInicio(todos) { // Dibuja Inicio: resumen del mes y listas de ingresos y gastos
  const mes = mesActual(); // Mes elegido
  const delMes = todos.filter((g) => g.fecha.startsWith(mes)); // Movimientos del mes
  const ing = suma(delMes, "ingreso"), gas = suma(delMes, "gasto"); // Totales
  const [a, m] = mes.split("-").map(Number); // Año y mes
  const fp = new Date(a, m - 2, 1); // Mes anterior
  const previo = todos.filter((g) => g.fecha.startsWith(fp.getFullYear() + "-" + pad(fp.getMonth() + 1))); // Movimientos del mes anterior
  const neg = ambito === "negocio"; // True si es modo negocio
  const act = neg ? ing : gas; // Valor que se compara
  const pre = suma(previo, neg ? "ingreso" : "gasto"); // Mismo valor del mes anterior
  const partes = []; // Frases de la línea de comparación
  if (neg && ing > 0) partes.push(t("ini.margen", { n: Math.round((ing - gas) / ing * 100) })); // Margen de ganancia
  if (pre > 0) partes.push(t(neg ? "ini.varVentas" : "ini.varGastos", { flecha: act >= pre ? "▲" : "▼", n: Math.abs(Math.round((act - pre) / pre * 100)) })); // Variación
  $("compara").textContent = partes.join(" · "); // Muestra la línea
  $("etiqueta").textContent = neg ? t("ini.ganancia") : t("ini.saldo"); // Título de la primera columna
  animar($("balance"), ing - gas); animar($("ingresos"), ing); animar($("gastos"), gas); // Cifras animadas
  $("balance").classList.toggle("neg", ing - gas < 0); // Rojo si el saldo es negativo
  llenarLista($("listaIngresos"), agrupar(delMes.filter((g) => tipoDe(g) === "ingreso")), "ingreso", t("ini.sinIngresos"), false); // Lista de ingresos
  llenarLista($("listaGastos"), agrupar(delMes.filter((g) => tipoDe(g) === "gasto")), "gasto", t("ini.sinGastos"), true); // Lista de gastos (con presupuestos)
} // Fin de renderInicio

// ---------- Saldo acumulado ----------
function renderSaldo(todos) { // Total histórico de movimientos concretados del ámbito actual
  const ingresos = suma(todos, "ingreso"), gastosTotal = suma(todos, "gasto"); // Pendientes ya fueron excluidos por datos()
  const saldo = ingresos - gastosTotal; // Acumulado desde el primer movimiento
  $("saldoActual").textContent = dinero(saldo); $("saldoActual").classList.toggle("neg", saldo < 0); // Total acumulado
  $("saldoIngresos").textContent = dinero(ingresos); $("saldoGastos").textContent = dinero(gastosTotal); // Totales del mismo ámbito
} // Fin de renderSaldo

function alertas() { // Tarjetas de aviso sobre cobros y pagos
  const caja = $("alertas"); // Contenedor
  caja.replaceChildren(); // Borra lo anterior
  for (const [nom, tp] of [["cobro", "ingreso"], ["pago", "gasto"]]) { // Revisa cobros y pagos
    const l = pendientes().filter((g) => tipoDe(g) === tp && g.vence); // Pendientes con fecha
    const ven = l.filter((g) => diasA(g.vence) < 0).length; // Cuántos ya vencieron
    const prox = l.filter((g) => diasA(g.vence) >= 0 && diasA(g.vence) <= 7).length; // Cuántos vencen en 7 días
    for (const [n, clave, roja] of [[ven, "ale." + nom + "Venc", true], [prox, "ale." + nom + "Prox", false]]) { // Arma los avisos
      if (!n) continue; // Salta si no hay ninguno
      const b = crear("button", "tarjeta" + (roja ? " roja" : ""), tn(clave, n)); // Tarjeta (singular o plural)
      b.type = "button"; b.onclick = () => irA("pend"); // Al tocarla abre Pendientes
      caja.append(b); // La muestra
    } // Fin del for interno
  } // Fin del for
} // Fin de alertas

// ---------- Análisis ----------
function renderAnalisis(todos) { // Dibuja Análisis: gráfico, categorías, evolución y extras de negocio
  document.querySelectorAll("#rangoAn [data-rango]").forEach((b) => b.classList.toggle("activo", b.dataset.rango === rangoAn)); // Marca Mes o Año
  document.querySelectorAll("[data-tan]").forEach((b) => b.classList.toggle("activo", b.dataset.tan === tipoAn)); // Marca Gastos o Ingresos
  const lista = enPeriodo(todos, rangoAn); // Movimientos del período
  const delTipo = lista.filter((g) => tipoDe(g) === tipoAn); // Solo del tipo elegido
  const total = suma(lista, tipoAn); // Total del tipo elegido
  const porCat = agrupar(delTipo); // Por categoría
  donut($("grafico"), porCat, total, tipoAn); // Gráfico circular
  $("resumenAn").textContent = t("an.resumen", { i: dinero(suma(lista, "ingreso")), g: dinero(suma(lista, "gasto")) }); // Resumen del período
  const cont = $("listaAn"); // Lista de categorías
  cont.replaceChildren(); // Borra lo anterior
  const nombres = Object.keys(porCat).sort((a, b) => porCat[b] - porCat[a]); // De mayor a menor
  if (!nombres.length) vacio(cont, t("an.sinMov")); // Sin datos
  for (const nombre of nombres) { // Una fila por categoría
    const fila = crear("button", "fila-cat"); // Fila tocable
    fila.type = "button"; fila.onclick = () => verCategoria(nombre, tipoAn, rangoAn); // Al tocarla, muestra sus movimientos
    const pct = porCat[nombre] / total * 100; // Porcentaje del total
    const txt = crear("div", "txt"); // Texto de la fila
    txt.append(crear("span", "nombre", nombreCat(nombre)), crear("small", "", (pct < 1 ? "<1" : Math.round(pct)) + "%")); // Nombre y porcentaje
    fila.append(circulo(nombre, tipoAn), txt, crear("b", "", dinero(porCat[nombre]))); // Arma la fila
    cont.append(fila); // La muestra
  } // Fin del for
  const anio = anioActual(), [a, m] = mesActual().split("-").map(Number); // Año y mes elegidos
  const meses = rangoAn === "anio" ? Array.from({ length: 12 }, (_, i) => ({ nombre: mesCorto(i), clave: anio + "-" + pad(i + 1) })) : [5, 4, 3, 2, 1, 0].map((i) => { const f = new Date(a, m - 1 - i, 1); return { nombre: mesCorto(f.getMonth()), clave: f.getFullYear() + "-" + pad(f.getMonth() + 1) }; }); // 12 meses del año o los últimos 6
  columnas($("evolucion"), meses.map((x) => { const l = todos.filter((g) => g.fecha.startsWith(x.clave)); return { nombre: x.nombre, ing: suma(l, "ingreso"), gas: suma(l, "gasto") }; }), true); // Columnas de ingresos y gastos
  $("tituloEvolucion").textContent = rangoAn === "anio" ? t("an.mesAMes") : t("an.ult6"); // Título de la evolución
  const iR = lista.filter((g) => tipoDe(g) === "ingreso"); // Ingresos del período
  barras($("porCliente"), agrupar(iR, "cliente"), suma(iR, "ingreso")); // Mejores clientes (modo Negocio)
  barras($("porProducto"), agrupar(iR, "producto"), suma(iR, "ingreso")); // Ventas por producto (modo Negocio)
  barras($("porMetodo"), agrupar(delTipo, "metodo"), total); // Métodos de pago o de cobro
  $("tituloMetodo").textContent = tipoAn === "ingreso" ? t("an.comoCobras") : t("an.comoPagas"); // Título según el tipo
  renderComparacion(todos); // NUEVO: comparación con años anteriores (solo aparece si hay datos de años anteriores)
} // Fin de renderAnalisis

// ---------- Análisis: comparación con años anteriores (NUEVO) ----------
function variacion(act, prev) { // Texto del cambio entre dos montos: "▲ 12%", "▼ 5%", "= 0%" o "nuevo"
  if (!prev) return act ? t("an.nuevo") : "—"; // Sin monto anterior: es nuevo (o no hay nada)
  const p = Math.round((act - prev) / prev * 100); // Porcentaje de cambio
  return (p > 0 ? "▲ " : p < 0 ? "▼ " : "= ") + Math.abs(p) + "%"; // Flecha y porcentaje
} // Fin de variacion

const claseVar = (act, prev, tipo) => (act === prev ? "" : (act > prev) === (tipo === "ingreso") ? "mejor" : "peor"); // Verde si mejoró (más ingresos o menos gastos) y rojo si empeoró

function renderComparacion(todos) { // Compara el período elegido con el mismo período de un año anterior (el más reciente que tenga datos)
  const sec = $("compAnios"); // Sección completa
  const [a, m] = mesActual().split("-").map(Number); // Año y mes elegidos
  const sel = rangoAn === "anio" ? Number(anioActual()) : a; // Año que se está mirando
  const previos = [...new Set(todos.map((g) => Number(g.fecha.slice(0, 4))))].filter((y) => y < sel).sort((x, y) => y - x); // Años anteriores con datos (el más reciente primero)
  sec.hidden = !previos.length; // Si no hay años anteriores, la sección se oculta
  if (!previos.length) return; // Y no hace falta dibujar nada
  const ant = previos[0]; // Año contra el que se compara
  const anios = [...new Set([...todos.map((g) => Number(g.fecha.slice(0, 4))).filter((y) => y <= sel), sel])].sort((x, y) => x - y).slice(-5); // Hasta 5 años, terminando en el elegido
  columnas($("compAniosCol"), anios.map((y) => { const l = todos.filter((g) => g.fecha.startsWith(y + "-")); return { nombre: String(y), actual: y === sel, ing: suma(l, "ingreso"), gas: suma(l, "gasto") }; }), true); // Columnas de ingresos y gastos de cada año
  const delAnio = (y) => todos.filter((g) => g.fecha.startsWith(y + "-")); // Movimientos de un año
  const lA = delAnio(sel), lB = delAnio(ant); // Año elegido y año de comparación
  const nombreTipo = tipoAn === "ingreso" ? t("fil.ingresos") : t("fil.gastos"); // "Ingresos" o "Gastos" (según el botón de arriba)
  columnas($("compMesMes"), Array.from({ length: 12 }, (_, i) => { const p = pad(i + 1); return { nombre: mesCorto(i), actual: rangoAn === "mes" && i === m - 1, ant: suma(lB.filter((g) => g.fecha.slice(5, 7) === p), tipoAn), act: suma(lA.filter((g) => g.fecha.slice(5, 7) === p), tipoAn) }; }), true, ["ant", "act"], ["ant", tipoAn === "ingreso" ? "in" : "ga"]); // 12 meses: año anterior (gris) y año elegido (verde o naranja)
  $("tituloMesMes").textContent = t("an.mesAnio", { tipo: nombreTipo, a: sel, b: ant }); // Título de la comparación mes a mes
  const punto = (clase, texto) => { const s = crear("span"); s.append(crear("i", clase), String(texto)); return s; }; // Punto de color con su texto (para la leyenda)
  $("leyMesMes").replaceChildren(punto("ant", ant), punto(tipoAn === "ingreso" ? "in" : "ga", sel)); // Leyenda: año anterior y año elegido
  const pref = (y) => (rangoAn === "anio" ? y + "-" : y + "-" + pad(m) + "-"); // Comienzo de las fechas del período (el año o el mes de ese año)
  const pA = todos.filter((g) => g.fecha.startsWith(pref(sel))), pB = todos.filter((g) => g.fecha.startsWith(pref(ant))); // Movimientos del período elegido y del mismo período del año de comparación
  const etiqueta = (y) => (rangoAn === "anio" ? String(y) : mesCorto(m - 1) + " " + y); // Nombre del período: "2026" o "dic 2026"
  const lblA = etiqueta(sel), lblB = etiqueta(ant); // Nombres de los dos períodos
  const linea = (clave, tipo) => { const x = suma(pA, tipo), y = suma(pB, tipo); const s = crear("span", "", t(clave, { la: lblA, lb: lblB, a: dinero(x), b: dinero(y) }) + " · "); s.append(crear("span", "var " + claseVar(x, y, tipo), variacion(x, y))); return s; }; // Una línea de resumen con su cambio
  $("resumenComp").replaceChildren(linea("an.compIng", "ingreso"), document.createElement("br"), linea("an.compGas", "gasto")); // Resumen de ingresos y gastos
  $("tituloCatComp").textContent = t("an.catComp", { tipo: nombreTipo, a: lblA, b: lblB }); // Título de la comparación por categoría
  const cA = agrupar(pA.filter((g) => tipoDe(g) === tipoAn)), cB = agrupar(pB.filter((g) => tipoDe(g) === tipoAn)); // Total por categoría en cada período
  const nombres = [...new Set([...Object.keys(cA), ...Object.keys(cB)])].sort((x, y) => Math.max(cB[y] || 0, cA[y] || 0) - Math.max(cB[x] || 0, cA[x] || 0)).slice(0, 10); // Las 10 categorías con más movimiento
  const cont = $("compCats"); // Lista en pantalla
  cont.replaceChildren(); // Borra lo anterior
  if (!nombres.length) vacio(cont, t("an.sinMov")); // Sin datos
  for (const nombre of nombres) { // Una fila por categoría
    const x = cA[nombre] || 0, y = cB[nombre] || 0; // Monto del período elegido y del de comparación
    const fila = crear("button", "fila-cat"); // Fila tocable
    fila.type = "button"; fila.onclick = () => verCategoria(nombre, tipoAn, rangoAn); // Al tocarla, muestra sus movimientos del período elegido
    const detalle = crear("small", "", lblB + ": " + dinero(y) + " · "); // Monto de comparación
    detalle.append(crear("span", "var " + claseVar(x, y, tipoAn), variacion(x, y))); // Y cuánto cambió
    const txt = crear("div", "txt"); // Texto de la fila
    txt.append(crear("span", "nombre", nombreCat(nombre)), detalle); // Nombre y detalle
    fila.append(circulo(nombre, tipoAn), txt, crear("b", "", dinero(x))); // Arma la fila
    cont.append(fila); // La muestra
  } // Fin del for
} // Fin de renderComparacion

// ---------- Movimientos: ver, editar y borrar ----------
const hayFiltros = () => JSON.stringify(filtro) !== JSON.stringify(FILTRO_BASE); // True si hay algún filtro distinto del básico

function listaFiltrada() { // Movimientos que cumplen los filtros y la búsqueda
  let l = gastos.filter((g) => ambDe(g) === ambito); // Solo del ámbito actual
  l = filtro.estado === "pendiente" ? l.filter((g) => g.pendiente) : filtro.estado === "todos" ? l : l.filter((g) => !g.pendiente); // Concretados, pendientes o todos
  l = enPeriodo(l, filtro.rango); // Del período elegido
  if (filtro.tipo !== "todos") l = l.filter((g) => tipoDe(g) === filtro.tipo); // Solo ingresos o solo gastos
  if (filtro.metodo !== "todos") l = l.filter((g) => g.metodo === filtro.metodo); // Solo un método de pago
  if (filtro.categoria !== "todos") l = l.filter((g) => g.categoria === filtro.categoria); // Solo una categoría
  if (filtro.texto) { const q = sinAcentos(filtro.texto); l = l.filter((g) => sinAcentos([g.categoria, nombreCat(g.categoria), g.nota, g.cliente, g.producto, g.metodo, nombreMetodo(g.metodo)].filter(Boolean).join(" ")).includes(q)); } // Búsqueda de texto (también en el nombre traducido)
  return l.sort((a, b) => b.fecha.localeCompare(a.fecha) || b.id - a.id); // Más recientes primero
} // Fin de listaFiltrada

function botonIcono(simbolo, etiqueta, accion) { // Botón redondo chico con un símbolo
  const b = crear("button", "icono-btn", simbolo); // Botón
  b.type = "button"; b.setAttribute("aria-label", etiqueta); b.title = etiqueta; // Accesibilidad
  b.onclick = (e) => { e.stopPropagation(); accion(); }; // Al tocarlo hace su acción (sin abrir la fila)
  return b; // Devuelve el botón
} // Fin de botonIcono

async function borrarMovimiento(g) { // Borra un movimiento (con confirmación en una ventana de la app)
  if (!(await confirmar(t("gen.confirmarMov"), t("gen.borrar")))) return false; // Si cancela, no borra
  if (g.foto && typeof borrarFoto === "function") borrarFoto(g.id); // Borra también su foto
  gastos = gastos.filter((x) => x.id !== g.id && x.vinculo !== g.id); guardar(); mostrar(false); aviso(t("gen.borrado")); // Borra (y también su ingreso espejo, si lo tenía), guarda y redibuja
  return true; // Se borró
} // Fin de borrarMovimiento

const botonBorrar = (g) => botonIcono("🗑", t("mov.borrar"), () => borrarMovimiento(g)); // Botón tacho
const botonEditar = (g) => botonIcono("✏️", t("mov.editar"), () => abrirEdicion(g)); // Botón lápiz
const botonTicket = (g) => (g.foto ? botonIcono("🧾", t("mov.ticket"), () => { if (typeof verTicket === "function") verTicket(g.id); }) : null); // Botón para ver la foto del ticket (si la hay)

function filaMovimiento(g, botones) { // Fila de un movimiento: ícono, texto, monto y botones. Tocarla abre la edición
  const ing = tipoDe(g) === "ingreso"; // ¿Es un ingreso?
  const fila = crear(botones.li ? "li" : "div", "fila-mov" + (g.pendiente ? " pend" : "")); // Fila
  fila.onclick = (e) => { if (!e.target.closest("button")) abrirEdicion(g); }; // Tocar la fila (fuera de sus botones) abre la edición
  const txt = crear("div", "txt"); // Texto
  txt.append(crear("span", "nombre", nombreCat(g.categoria))); // Categoría (en el idioma actual)
  const detalle = g.pendiente ? [g.nota, g.cliente, g.producto, estado(g.vence)] : [g.nota, g.cliente, g.producto, nombreMetodo(g.metodo)]; // Detalle (en pendientes, el vencimiento en lugar del método)
  txt.append(crear("small", "", detalle.filter(Boolean).join(" · "))); // Nota, cliente, producto y método o vencimiento
  const der = crear("div", "der"); // Columna derecha
  der.append(crear("b", "monto" + (ing ? " pos" : ""), (ing ? "+ " : "") + dinero(g.monto))); // Monto
  const acc = crear("div", "acc"); // Botones
  for (const b of botones.lista) if (b) acc.append(b); // Agrega los botones
  der.append(acc); // Une los botones
  fila.append(circulo(g.categoria, ing ? "ingreso" : "gasto"), txt, der); // Arma la fila
  return fila; // Devuelve la fila
} // Fin de filaMovimiento

function renderMovs() { // Dibuja Movimientos agrupados por fecha
  const l = listaFiltrada(); // Movimientos filtrados
  const cont = $("lista"); // Contenedor
  cont.replaceChildren(); // Borra lo anterior
  $("resumenMovs").textContent = tn("mov", l.length) + (l.length ? " · " + t("an.resumen", { i: dinero(suma(l, "ingreso")), g: dinero(suma(l, "gasto")) }) : ""); // Cantidad y totales de lo que se ve
  $("abrirFiltros").classList.toggle("con", hayFiltros()); // Punto en el botón si hay filtros
  if (!l.length) return vacio(cont, t("mov.ninguno")); // Sin resultados
  let ultima = ""; // Última fecha dibujada
  for (const g of l) { // Recorre los movimientos
    if (g.fecha !== ultima) { cont.append(crear("h3", "fecha-grupo", fechaLarga(g.fecha))); ultima = g.fecha; } // Encabezado de cada día
    cont.append(filaMovimiento(g, { lista: [botonEditar(g), botonTicket(g), botonBorrar(g)] })); // Fila con lápiz, ticket y tacho
  } // Fin del for
} // Fin de renderMovs

function chipsDe(id, opciones, clave) { // Dibuja una fila de opciones (chips) de un filtro
  const c = $(id); // Contenedor
  c.replaceChildren(); // Borra lo anterior
  for (const [valor, texto] of opciones) { // Una opción por chip
    const b = crear("button", "chip" + (filtro[clave] === valor ? " activo" : ""), texto); // Chip
    b.type = "button"; // No envía formularios
    b.onclick = () => { filtro[clave] = valor; dibujarFiltros(); actualizarPeriodo(); mostrar(false); }; // Al tocarlo, aplica el filtro
    c.append(b); // Lo agrega
  } // Fin del for
} // Fin de chipsDe

function dibujarFiltros() { // Dibuja todas las opciones de la hoja de filtros
  chipsDe("chRango", [["mes", t("fil.mes")], ["anio", t("fil.anio")], ["todo", t("fil.todo")]], "rango"); // Período
  chipsDe("chTipo", [["todos", t("fil.todos")], ["ingreso", t("fil.ingresos")], ["gasto", t("fil.gastos")]], "tipo"); // Tipo
  chipsDe("chEstado", [["concretado", t("fil.concretados")], ["pendiente", t("fil.pendientes")], ["todos", t("fil.todos")]], "estado"); // Estado
  chipsDe("chMetodo", [["todos", t("fil.todos")], ...METODOS.map((m) => [m, nombreMetodo(m)])], "metodo"); // Método de pago
  const nombres = [...new Set([...categorias.map((c) => c.nombre), ...ingresosDe(), ...gastos.filter((g) => ambDe(g) === ambito).map((g) => g.categoria)])]; // Todas las categorías (sin repetir)
  chipsDe("chCategoria", [["todos", t("fil.todas")], ...nombres.map((n) => [n, nombreCat(n)])], "categoria"); // Categoría
} // Fin de dibujarFiltros

// ---------- Pendientes ----------
function dibujarPendientes() { // Dibuja las listas de cobros y pagos pendientes
  const p = pendientes(); // Pendientes del ámbito
  $("navPend").querySelectorAll(".insignia").forEach((i) => i.remove()); // Quita la insignia anterior
  if (p.length) $("navPend").append(crear("b", "insignia", p.length)); // Cantidad sobre el botón de la barra inferior
  $("totalCobrar").textContent = dinero(suma(p, "ingreso")); // Total por cobrar
  $("totalPagar").textContent = dinero(suma(p, "gasto")); // Total por pagar
  for (const [id, tp, clave] of [["porCobrar", "ingreso", "pen.cobrado"], ["porPagar", "gasto", "pen.pagado"]]) { // Una lista por tipo
    const ul = $(id); // Lista en pantalla
    ul.replaceChildren(); // Borra lo anterior
    const lista = p.filter((g) => tipoDe(g) === tp).sort((a, b) => (a.vence || "9999").localeCompare(b.vence || "9999")); // Más urgentes primero
    if (!lista.length) vacio(ul, t("pen.nada")); // Mensaje si no hay nada
    for (const g of lista) { // Recorre los pendientes
      const ok = crear("button", "pildora-ok", t(clave)); // Botón cobrado/pagado
      ok.type = "button"; ok.onclick = (e) => { e.stopPropagation(); g.pendiente = false; delete g.vence; g.fecha = hoy(); guardar(); mostrar(false); aviso(t(clave) + " ✓"); }; // Pasa a movimiento concretado con fecha de hoy
      const fila = filaMovimiento(g, { li: true, lista: [ok, botonEditar(g), botonBorrar(g)] }); // Fila con sus botones
      if (g.vence && diasA(g.vence) < 0) fila.classList.add("venc"); // Roja si ya venció
      ul.append(fila); // La muestra
    } // Fin del for interno
  } // Fin del for
} // Fin de dibujarPendientes

// ---------- Categorías (editor) ----------
function listarCategorias() { // Dibuja el editor de categorías
  const ul = $("listaCategorias"); // Lista en pantalla
  document.querySelector("#hojaCategorias h2").textContent = t("cat.titulo") + " · " + t("amb." + ambito); // NUEVO: el título indica si editas las categorías de Personal o de Negocio
  ul.replaceChildren(); // Borra lo anterior
  for (const c of categorias) { // Recorre las categorías
    const li = crear("li", "cat"); // Fila
    const ico = circulo(c.nombre, "gasto"); // Círculo con el ícono
    ico.title = t("cat.cambiarIcono"); ico.setAttribute("role", "button"); // Se puede tocar
    ico.onclick = async () => { // Al tocarlo
      const e = await pedirTexto(t("cat.pedirIcono", { nombre: nombreCat(c.nombre) }), c.icono || ICONOS[c.nombre] || "🔖"); // Pide el emoji en una ventana de la app
      if (e && e.trim()) { c.icono = e.trim().slice(0, 8); guardar(); mostrar(); } // Lo guarda y redibuja
    }; // Fin del onclick
    const campo = crear("input"); // Campo de presupuesto
    Object.assign(campo, { type: "number", min: "0", step: "0.01", placeholder: t("cat.sinLimite"), value: c.presupuesto > 0 ? c.presupuesto : "" }); // Configura el campo
    campo.setAttribute("aria-label", t("cat.presDe", { nombre: nombreCat(c.nombre) })); // Accesibilidad
    campo.onchange = () => { c.presupuesto = Math.max(0, parseFloat(campo.value) || 0); guardar(); mostrar(false); }; // Guarda el presupuesto sin redibujar el editor
    const borrar = crear("button", "borrar", t("cat.borrar")); // Botón borrar
    borrar.type = "button"; // No envía formularios
    borrar.onclick = async () => { // Al tocarlo
      if (categorias.length < 2) return avisoDlg(t("cat.minima")); // Evita quedarse sin categorías
      if (await confirmar(t("cat.confirmarBorrar", { nombre: nombreCat(c.nombre) }), t("gen.borrar"))) { // Confirma en una ventana de la app
        categorias = categorias.filter((x) => x !== c); // Quita la categoría
        guardar(); mostrar(); // Guarda y redibuja
      } // Fin del if
    }; // Fin del onclick
    li.append(ico, crear("span", "nombre", nombreCat(c.nombre)), campo, borrar); // Arma la fila
    ul.append(li); // La muestra
  } // Fin del for
} // Fin de listarCategorias

// ---------- Idioma ----------
const textoIdiomaActual = () => (idiomaElegido === "auto" ? t("idi.autoActual", { idioma: IDIOMAS[idioma].nombre }) : IDIOMAS[idioma].nombre); // Texto que muestra el idioma elegido

function dibujarIdiomas() { // Dibuja las opciones de idioma
  const c = $("listaIdiomas"); // Contenedor
  c.replaceChildren(); // Borra lo anterior
  $("idiomaActual").textContent = textoIdiomaActual(); // Muestra el idioma actual en Ajustes
  for (const [codigo, nombre] of [["auto", t("idi.auto")], ...Object.entries(IDIOMAS).map(([k, v]) => [k, v.nombre])]) { // Automático y cada idioma
    const b = crear("button", "fila-idioma" + (idiomaElegido === codigo ? " activo" : "")); // Fila
    b.type = "button"; b.dataset.idioma = codigo; // No envía formularios y recuerda su código
    b.append(crear("span", "", nombre), crear("i", "", idiomaElegido === codigo ? "✓" : "")); // Nombre y marca
    b.onclick = () => { elegirIdioma(codigo); cerrarHoja(); }; // Cambia el idioma y cierra la hoja
    c.append(b); // La agrega
  } // Fin del for
} // Fin de dibujarIdiomas

function bloqueLegal(doc) { // Arma el texto de un documento legal (lista numerada)
  const frag = document.createDocumentFragment(); // Contenedor temporal
  frag.append(crear("h3", "", doc.titulo)); // Título
  const ol = crear("ol"); // Lista numerada
  for (const [neg, texto] of doc.items) { // Cada punto
    const li = crear("li"); // Ítem
    li.append(crear("b", "", neg), " "); // Título del punto en negrita
    const partes = texto.split("{contacto}"); // El contacto se reemplaza por un espacio para completar
    partes.forEach((p, i) => { li.append(p); if (i < partes.length - 1) li.append(crear("span", "contacto", LEGAL[idioma].contacto)); }); // Texto y contacto
    ol.append(li); // Lo agrega
  } // Fin del for
  frag.append(ol); // Agrega la lista
  return frag; // Devuelve el bloque
} // Fin de bloqueLegal

function dibujarLegal() { // Dibuja los textos legales en el idioma actual (en la ventana de aceptación y en Ajustes)
  const L = LEGAL[idioma]; // Textos del idioma
  for (const id of ["legalModal", "legalMas"]) { // Los dos lugares donde se muestran
    const c = $(id); // Contenedor
    c.replaceChildren(bloqueLegal(L.terminos)); // Términos
    c.querySelector("h3").after((() => { const p = crear("p"); p.append(crear("small", "", L.version)); return p; })()); // Versión debajo del título
    c.append(bloqueLegal(L.privacidad)); // Política de privacidad
  } // Fin del for
} // Fin de dibujarLegal

// ---------- Todo junto ----------
function mostrar(editor = true) { // Redibuja la pantalla (editor=false no toca el editor de categorías)
  llenarSelect(); // Actualiza el selector del formulario
  if (editor) listarCategorias(); // Actualiza el editor de categorías
  actualizarPeriodo(); // Muestra el selector de período que corresponde
  const todos = datos(); // Movimientos concretados del ámbito
  renderInicio(todos); renderSaldo(todos); renderAnalisis(todos); renderMovs(); dibujarPendientes(); alertas(); // Dibuja cada pantalla
} // Fin de mostrar

function alCambiarIdioma() { // escribe de nuevo todo lo que depende del idioma (la llama elegirIdioma)
  dibujarLegal(); dibujarIdiomas(); prepararHoja(); registroAceptacion(); mostrar(); // Textos legales, idiomas, formulario, registro y pantallas
  if (!$("hojaFiltros").hidden) dibujarFiltros(); // Si los filtros están abiertos, los redibuja
} // Fin de alCambiarIdioma

// ---------- Navegación y hojas ----------
function irA(v) { // Cambia de pantalla
  vista = v; // Guarda la pantalla actual
  document.querySelectorAll("[data-vista]").forEach((s) => { s.hidden = s.dataset.vista !== v; }); // Muestra solo la pantalla elegida
  document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("activo", b.dataset.ir === v)); // Marca el botón activo
  $("fab").hidden = v === "ajustes"; // El botón + no se muestra en Ajustes
  scrollTo(0, 0); // Vuelve arriba
  mostrar(false); // Redibuja
} // Fin de irA

let hojaAbierta = null; // Hoja que está abierta (o null)
function abrirHoja(id) { // Abre una hoja que sube desde abajo
  cerrarHoja(true); // Cierra otra si hubiera
  hojaAbierta = id; $(id).hidden = false; document.body.classList.add("sinScroll"); // La muestra y bloquea el desplazamiento de atrás
  try { history.pushState({ hoja: id }, ""); } catch {} // El botón Atrás del celular la cierra
} // Fin de abrirHoja
function cerrarHoja(sinHistorial) { // Cierra la hoja abierta
  if (!hojaAbierta) return; // Si no hay ninguna, no hace nada
  const id = hojaAbierta; // Hoja a cerrar
  hojaAbierta = null; $(id).hidden = true; document.body.classList.remove("sinScroll"); // La oculta
  try { if (!sinHistorial && history.state && history.state.hoja === id) history.back(); } catch {} // Quita su entrada del historial
  if (id === "hojaNuevo" && editando) finalizarEdicion(); // Si cerraste una edición sin guardar, deja el formulario limpio
} // Fin de cerrarHoja
window.addEventListener("popstate", () => { if (hojaAbierta) cerrarHoja(true); }); // El botón Atrás cierra la hoja

function limpiarCampos() { // Vacía los campos del formulario
  for (const id of ["monto", "nota", "cliente", "producto", "vence"]) $(id).value = ""; // Limpia los textos
  $("pendiente").checked = false; $("lVence").hidden = true; // Desmarca pendiente
} // Fin de limpiarCampos

function prepararHoja() { // Ajusta los textos de la hoja según sea un movimiento nuevo o una edición
  $("tituloHoja").textContent = editando ? t("frm.editar") : t("frm.nuevo"); // Título
  $("btnGuardar").textContent = editando ? t("frm.guardarCambios") : t("frm.guardar"); // Botón guardar
  $("btnBorrarMov").hidden = !editando; // El botón borrar solo aparece al editar
  $("escaner").hidden = !!editando; // El escáner solo se usa en movimientos nuevos
} // Fin de prepararHoja

function finalizarEdicion() { // Termina la edición y deja el formulario como para un movimiento nuevo
  editando = null; limpiarCampos(); $("fecha").value = hoy(); $("tipo").value = "gasto"; llenarSelect(); prepararHoja(); // Todo vuelve a su estado normal
} // Fin de finalizarEdicion

function abrirNuevo() { // Abre el formulario para un movimiento nuevo
  editando = null; prepararHoja(); llenarSelect(); // Modo nuevo
  if (!$("fecha").value) $("fecha").value = hoy(); // La fecha empieza en hoy
  abrirHoja("hojaNuevo"); // Abre la hoja
} // Fin de abrirNuevo

function abrirEdicion(g) { // Abre el formulario con los datos de un movimiento para corregirlos
  editando = g; // Recuerda cuál se edita
  $("tipo").value = tipoDe(g); llenarSelect(); // Tipo y categorías que corresponden
  asegurarOpcion($("categoria"), g.categoria, nombreCat(g.categoria)); $("categoria").value = g.categoria; // Categoría (aunque ya no exista en tu lista)
  asegurarOpcion($("metodo"), g.metodo, nombreMetodo(g.metodo)); $("metodo").value = g.metodo; // Método de pago
  $("monto").value = g.monto; $("fecha").value = g.fecha; $("nota").value = g.nota || ""; // Monto, fecha y nota
  $("cliente").value = g.cliente || ""; $("producto").value = g.producto || ""; // Cliente y producto
  $("pendiente").checked = !!g.pendiente; $("lVence").hidden = !g.pendiente; $("vence").value = g.vence || ""; // Estado pendiente y vencimiento
  prepararHoja(); abrirHoja("hojaNuevo"); // Ajusta los textos y abre la hoja
} // Fin de abrirEdicion

document.querySelectorAll("nav button").forEach((b) => b.addEventListener("click", () => irA(b.dataset.ir))); // Botones de la barra inferior
document.querySelectorAll("[data-amb]").forEach((b) => b.addEventListener("click", () => { // Botones Personal / Negocio
  ambito = b.dataset.amb; // Guarda el ámbito elegido
  usarCats(); // NUEVO: cambia a la lista de categorías del ámbito elegido (de app.js)
  try { localStorage.setItem(AMB, JSON.stringify(ambito)); } catch {} // Lo recuerda en el navegador
  aplicarAmbito(); mostrar(); // Ajusta y redibuja (también el editor de categorías, que ahora es distinto en cada ámbito)
})); // Fin del evento
document.querySelectorAll("[data-hoja]").forEach((b) => b.addEventListener("click", () => abrirHoja(b.dataset.hoja))); // Filas de Ajustes que abren una hoja
document.querySelectorAll("[data-cerrar]").forEach((b) => b.addEventListener("click", () => cerrarHoja())); // Botones X
document.querySelectorAll(".hoja").forEach((h) => h.addEventListener("click", (e) => { if (e.target === h) cerrarHoja(); })); // Tocar el fondo oscuro cierra la hoja
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("dialogo").hidden) cerrarHoja(); }); // La tecla Esc cierra la hoja (salvo que haya una ventana de pregunta abierta)

$("fab").addEventListener("click", abrirNuevo); // El botón + abre el formulario de nuevo movimiento
$("btnBorrarMov").addEventListener("click", async () => { if (editando && await borrarMovimiento(editando)) { editando = null; cerrarHoja(); finalizarEdicion(); } }); // Borrar desde la edición
$("anterior").addEventListener("click", () => mover(-1)); // Flecha izquierda: período anterior
$("siguiente").addEventListener("click", () => mover(1)); // Flecha derecha: período siguiente
$("mes").addEventListener("change", () => mostrar(false)); // Al cambiar de mes, redibuja
$("anio").addEventListener("change", () => mostrar(false)); // Al cambiar de año, redibuja
document.querySelectorAll("#rangoAn [data-rango]").forEach((b) => b.addEventListener("click", () => { rangoAn = b.dataset.rango; mostrar(false); })); // Análisis: Mes o Año
document.querySelectorAll("[data-tan]").forEach((b) => b.addEventListener("click", () => { tipoAn = b.dataset.tan; mostrar(false); })); // Análisis: Gastos o Ingresos
$("buscar").addEventListener("input", () => { filtro.texto = $("buscar").value.trim(); renderMovs(); }); // Búsqueda en Movimientos
$("abrirFiltros").addEventListener("click", () => { dibujarFiltros(); abrirHoja("hojaFiltros"); }); // Abre los filtros
$("limpiarFiltros").addEventListener("click", () => { Object.assign(filtro, FILTRO_BASE); $("buscar").value = ""; dibujarFiltros(); mostrar(false); }); // Quita todos los filtros
document.querySelectorAll("[data-tipo]").forEach((b) => b.addEventListener("click", () => { $("tipo").value = b.dataset.tipo; llenarSelect(); })); // Gasto / Ingreso en el formulario
$("tipo").addEventListener("change", llenarSelect); // Al cambiar gasto/ingreso, cambian las categorías
$("pendiente").addEventListener("change", () => { $("lVence").hidden = !$("pendiente").checked; }); // Muestra la fecha de vencimiento si queda pendiente

// ---------- Formularios ----------
$("formulario").addEventListener("submit", (e) => { // Al guardar un movimiento nuevo o los cambios de uno existente
  e.preventDefault(); // Evita que recargue la página
  const datosForm = { // Datos escritos en el formulario
    tipo: $("tipo").value, // Gasto o ingreso
    monto: Math.round(parseFloat($("monto").value) * 100) / 100, // Monto con 2 decimales
    categoria: $("categoria").value, // Categoría
    metodo: $("metodo").value, // Método
    fecha: $("fecha").value, // Fecha
    nota: $("nota").value.trim(), // Nota
    cliente: ambito === "negocio" ? $("cliente").value.trim() : "", // Cliente o proveedor
    producto: ambito === "negocio" ? $("producto").value.trim() : "", // Producto
  }; // Fin del objeto
  const g = editando || { id: Date.now(), ambito }; // El movimiento que se edita, o uno nuevo
  Object.assign(g, datosForm); // Copia los datos al movimiento
  if ($("pendiente").checked) { g.pendiente = true; g.vence = $("vence").value; } else { delete g.pendiente; delete g.vence; } // Pendiente (con su vencimiento) o concretado
  const eraEdicion = !!editando; // ¿Era una edición?
  if (!eraEdicion) { if (typeof alGuardarMovimiento === "function") alGuardarMovimiento(g); gastos.push(g); } // Si es nuevo: adjunta la foto del ticket (si lo pediste) y lo agrega
  sincronizarRetiro(g); // NUEVO: si es un Retiro del dueño, lo refleja como ingreso "Salario" en Personal (de app.js)
  guardar(); // Guarda
  if (!eraEdicion) limpiarCampos(); // Limpia los campos del movimiento nuevo
  if (!g.pendiente) { $("mes").value = g.fecha.slice(0, 7); $("anio").value = g.fecha.slice(0, 4); } // Muestra el período guardado
  editando = null; cerrarHoja(); if (eraEdicion) finalizarEdicion(); // Cierra la hoja (y deja el formulario limpio si era una edición)
  mostrar(false); // Redibuja
  aviso(eraEdicion ? t("gen.cambios") : g.pendiente ? t("gen.guardadoPend") : t("gen.guardado")); // Mensaje breve
  navigator.vibrate?.(30); // Vibración corta si el celular lo permite
}); // Fin del evento

$("formCategoria").addEventListener("submit", (e) => { // Al agregar una categoría
  e.preventDefault(); // Evita recargar
  const nombre = $("catNombre").value.trim(); // Nombre limpio
  if (categorias.some((c) => c.nombre.toLowerCase() === nombre.toLowerCase())) return avisoDlg(t("cat.existe")); // Evita duplicados
  agregarCategoria(nombre, parseFloat($("catPresupuesto").value), "", $("catIcono").value); // Agrega con un color propio
  guardar(); // Guarda
  for (const id of ["catNombre", "catPresupuesto", "catIcono"]) $(id).value = ""; // Limpia los campos
  mostrar(); // Redibuja
}); // Fin del evento

// ---------- Términos y privacidad, borrar datos, pantalla de inicio ----------
const ACEP = "aceptacion_v1"; // Nombre bajo el que se guarda la aceptación de términos
const VERSION_LEGAL = "2026-12-03-v2"; // Versión de los textos legales: si la cambias, se vuelve a pedir la aceptación
let aceptacion = leer(ACEP, null); // Registro de aceptación guardado (versión y fecha), o null

function registroAceptacion() { // Muestra cuándo se aceptaron los términos
  $("registroAcep").textContent = aceptacion ? t("leg.registro", { v: aceptacion.version, fecha: new Date(aceptacion.fecha).toLocaleString(localeActual()) }) : ""; // Texto del registro
} // Fin de registroAceptacion

dibujarLegal(); dibujarIdiomas(); // Dibuja los textos legales y las opciones de idioma
$("modalLegal").hidden = !!aceptacion && aceptacion.version === VERSION_LEGAL; // Pide aceptar si nunca aceptó o si cambió la versión
registroAceptacion(); // Muestra el registro actual
$("acepto").addEventListener("change", () => { $("continuar").disabled = !$("acepto").checked; }); // El botón se activa solo con la casilla marcada
$("continuar").addEventListener("click", () => { // Al continuar
  aceptacion = { version: VERSION_LEGAL, fecha: new Date().toISOString() }; // Registra versión y fecha y hora
  try { localStorage.setItem(ACEP, JSON.stringify(aceptacion)); } catch {} // Lo guarda en el dispositivo
  $("modalLegal").hidden = true; // Cierra la ventana
  registroAceptacion(); // Actualiza el registro en Ajustes
  aviso(t("leg.gracias")); // Mensaje breve
}); // Fin del evento

$("borrarTodo").addEventListener("click", async () => { // Botón borrar todos mis datos
  if (!(await confirmar(t("bor.c1"), t("bor.si")))) return; // Primera confirmación
  if (!(await confirmar(t("bor.c2"), t("bor.si")))) return; // Segunda confirmación
  try { for (const k of [CLAVE, CLAVE_CAT, CLAVE_CAT_NEG, AMB, ACEP, "catmig_v1", "catneg_v1", CLAVE_IDIOMA]) localStorage.removeItem(k); } catch {} // Borra todo lo guardado
  if (typeof indexedDB !== "undefined") await new Promise((ok) => { try { const q = indexedDB.deleteDatabase("tickets_v1"); q.onsuccess = q.onerror = q.onblocked = ok; setTimeout(ok, 1500); } catch { ok(); } }); // Borra también las fotos de tickets
  location.reload(); // Reinicia la app en blanco
}); // Fin del evento

setTimeout(() => { // Después de mostrar el logo...
  $("splash").classList.add("salir"); // ...lo hace desaparecer suavemente
  setTimeout(() => $("splash").remove(), 600); // Y lo quita de la pantalla
}, quieto ? 500 : 1700); // Más corto si el usuario pidió menos animaciones

$("fecha").value = hoy(); // La fecha del formulario empieza en hoy
$("mes").value = hoy().slice(0, 7); // El mes empieza en el actual
$("anio").value = hoy().slice(0, 4); // El año empieza en el actual
aplicarAmbito(); // Ajusta la pantalla al ámbito guardado
mostrar(); // Primer dibujo

if ("serviceWorker" in navigator) { // Si el navegador permite modo sin conexión
  navigator.serviceWorker.register("sw.js"); // ENLACE a sw.js: guarda los archivos para usar sin internet
} // Fin del if
