const CLAVE = "gastos_v1"; // Nombre bajo el que se guardan los movimientos
const CLAVE_CAT = "categorias_v1"; // Nombre bajo el que se guardan las categorías PERSONALES
const CLAVE_CAT_NEG = "categorias_neg_v1"; // NUEVO: nombre bajo el que se guardan las categorías del NEGOCIO
const AMB = "ambito_v1"; // Nombre bajo el que se guarda el ámbito elegido
const PALETA = ["#0F5C4D", "#2E6FBA", "#C98A00", "#8A4FA8", "#C2410C", "#3A8F5A", "#5C6B7A", "#B3265E", "#E07A5F", "#00838F", "#6D4C41", "#7CB342", "#FBC02D", "#5E35B1", "#EC407A", "#FB8C00", "#9E9D24", "#039BE5", "#8D6E63", "#00ACC1", "#C0CA33", "#78909C", "#D4A373", "#455A64"]; // 24 colores distintos para las categorías
const INGRESOS = ["Salario", "Ventas", "Regalo", "Inversiones", "Otros ingresos"]; // Categorías de ingresos PERSONALES
const INGRESOS_NEG = ["Ventas", "Servicios prestados", "Cobro de deudas", "Aporte de capital", "Otros ingresos"]; // NUEVO: categorías de ingresos del NEGOCIO
const GASTOS_PERS = ["Comida", "Transporte", "Hogar", "Salud", "Ocio", "Compras", "Otros"]; // Categorías de gasto personales por defecto
const GASTOS_NEG = ["Sueldos y cargas sociales", "Retiro del dueño", "Mercadería e insumos", "Repuestos y herramientas", "Alquiler del local", "Servicios", "Publicidad y marketing", "Impuestos", "Honorarios", "Comisiones bancarias", "Transporte y envíos", "Mantenimiento", "Software y suscripciones", "Otros"]; // NUEVO: categorías de gasto del negocio por defecto
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches; // True si el usuario pidió menos animaciones
const $ = (id) => document.getElementById(id); // Atajo para buscar elementos por id

function leer(clave, vacio) { // Lee datos guardados sin romper si están dañados
  try { const v = JSON.parse(localStorage.getItem(clave)); return v ?? vacio; } catch { return vacio; } // Devuelve el valor o el vacío
} // Fin de leer

const valido = (g) => g && /^\d{4}-\d{2}-\d{2}$/.test(g.fecha) && Number.isFinite(g.monto) && g.monto >= 0 && typeof g.categoria === "string" && g.categoria !== ""; // Comprueba que un movimiento esté completo y bien formado
let gastos = [].concat(leer(CLAVE, [])).filter(valido); // Lista de movimientos (descarta los incompletos)
let ambito = leer(AMB, "personal") === "negocio" ? "negocio" : "personal"; // Ámbito actual: personal o negocio (MOVIDO aquí arriba porque ahora se necesita antes)

function cargarCats(clave, porDefecto) { // NUEVO: lee y valida una lista de categorías guardada (o crea la de por defecto)
  const lista = [].concat(leer(clave, [])).filter((c) => c && typeof c.nombre === "string" && c.nombre).map((c) => ({ nombre: c.nombre, presupuesto: Math.max(0, Number(c.presupuesto) || 0), color: /^#[0-9a-f]{6}$/i.test(c.color) ? c.color : "", icono: typeof c.icono === "string" ? c.icono.slice(0, 8) : "" })); // Categorías guardadas y válidas (con su color e ícono)
  const base = lista.length ? lista : porDefecto.map((n) => ({ nombre: n, presupuesto: 0, color: "", icono: "" })); // Si no hay ninguna válida, usa las de por defecto
  base.forEach((c, i) => { if (!c.color) c.color = PALETA[i % PALETA.length]; }); // Las que no tienen color toman el de su posición
  return base; // Devuelve la lista lista para usar
} // Fin de cargarCats

let catsPersonal = cargarCats(CLAVE_CAT, GASTOS_PERS); // NUEVO: categorías de gasto del ámbito Personal
let catsNegocio = cargarCats(CLAVE_CAT_NEG, GASTOS_NEG); // NUEVO: categorías de gasto del ámbito Negocio
let categorias = catsPersonal; // "categorias" es la lista del ámbito ACTUAL (el resto de los archivos sigue usándola igual que antes)
let catsAmb = "personal"; // NUEVO: ámbito al que pertenece la lista que hoy está en "categorias"

function agregarCategoria(nombre, presupuesto = 0, color = "", icono = "", lista = categorias) { // Crea una categoría nueva (en "lista"; por defecto, la del ámbito actual) con un color que todavía no esté en uso
  const libre = PALETA.find((p) => !lista.some((c) => c.color === p)) || PALETA[lista.length % PALETA.length]; // Primer color sin usar en esa lista
  const c = { nombre, presupuesto: Math.max(0, Number(presupuesto) || 0), color: /^#[0-9a-f]{6}$/i.test(color) ? color : libre, icono: typeof icono === "string" ? icono.trim().slice(0, 8) : "" }; // Datos de la categoría
  lista.push(c); // La agrega a la lista
  return c; // La devuelve
} // Fin de agregarCategoria

function usarCats() { // NUEVO: apunta "categorias" a la lista del ámbito actual. Hay que llamarla cada vez que cambie "ambito"
  if (catsAmb === "negocio") catsNegocio = categorias; else catsPersonal = categorias; // Guarda la lista anterior por si fue reemplazada al editarla
  categorias = ambito === "negocio" ? catsNegocio : catsPersonal; // Cambia a la lista del ámbito actual
  catsAmb = ambito; // Recuerda a qué ámbito pertenece ahora
} // Fin de usarCats

function listaCats(amb) { // NUEVO: devuelve la lista de categorías de un ámbito concreto (sirve para importar sin depender del ámbito actual)
  if (amb === catsAmb) return categorias; // Si es el ámbito actual, la lista viva es "categorias"
  return amb === "negocio" ? catsNegocio : catsPersonal; // Si no, la variable de ese ámbito
} // Fin de listaCats

const ingresosDe = () => (ambito === "negocio" ? INGRESOS_NEG : INGRESOS); // NUEVO: categorías de ingreso del ámbito actual (usar esto en lugar de INGRESOS)

const CATEGORIAS_NUEVAS = ["Compra de alimentos", "Gasolina", "Alquiler", "Gimnasio", "Restaurante", "Vacaciones", "Viajes", "Regalo", "Inversiones", "Ahorro", "Entretenimiento", "Café", "Internet", "Taxi"]; // Categorías personales que se suman una sola vez (también a quienes ya usaban la app)
if (!leer("catmig_v1", false)) { // Si todavía no se sumaron
  for (const n of CATEGORIAS_NUEVAS) if (!categorias.some((c) => c.nombre.toLowerCase() === n.toLowerCase())) agregarCategoria(n); // Suma las que falten a la lista personal (no toca las tuyas)
  try { localStorage.setItem("catmig_v1", "true"); guardar(); } catch {} // Recuerda que ya se sumaron: si borras alguna, no vuelve a aparecer
} // Fin del if
usarCats(); // NUEVO: deja "categorias" apuntando a la lista del ámbito con el que se abrió la app

const tipoDe = (g) => (g.tipo === "ingreso" ? "ingreso" : "gasto"); // Los movimientos antiguos sin tipo son gastos
const ambDe = (g) => (g.ambito === "negocio" ? "negocio" : "personal"); // Los movimientos antiguos sin ámbito son personales

if (!leer("catneg_v1", false)) { // NUEVO: una sola vez, protege los movimientos de negocio que ya cargaste antes de este cambio
  for (const g of gastos) if (ambDe(g) === "negocio" && tipoDe(g) === "gasto" && !catsNegocio.some((c) => c.nombre === g.categoria)) agregarCategoria(g.categoria, 0, "", "", catsNegocio); // Si un gasto de negocio usa una categoría que no está en la lista nueva, la agrega (así no se pierde ni queda gris)
  try { localStorage.setItem("catneg_v1", "true"); guardar(); } catch {} // Recuerda que ya se hizo y guarda las listas
} // Fin del if

const datos = () => gastos.filter((g) => !g.pendiente && ambDe(g) === ambito); // Movimientos ya concretados del ámbito actual
const pendientes = () => gastos.filter((g) => g.pendiente && ambDe(g) === ambito); // Cobros y pagos pendientes del ámbito actual
const suma = (lista, t) => lista.filter((g) => tipoDe(g) === t).reduce((s, g) => s + g.monto, 0); // Suma los de un tipo
const diasA = (f) => { const n = f ? Math.round((new Date(f) - new Date(hoy())) / 86400000) : null; return Number.isFinite(n) ? n : null; }; // Días que faltan para una fecha (negativo = ya pasó; null si no hay fecha válida)

function agrupar(lista, campo = "categoria") { // Suma los montos por un campo (categoría, método, cliente...)
  const r = {}; // Resultado
  for (const g of lista) if (g[campo]) r[g[campo]] = (r[g[campo]] || 0) + g.monto; // Acumula si el campo tiene valor
  return r; // Devuelve el objeto
} // Fin de agrupar

const CAT_RETIRO = "Retiro del dueño"; // NUEVO: categoría de Negocio que también se registra como sueldo en Personal

function sincronizarRetiro(g) { // NUEVO: si "g" es un Retiro del dueño (Negocio), crea o actualiza su ingreso "Salario" en Personal; si ya no lo es, quita ese ingreso
  gastos = gastos.filter((x) => x.vinculo !== g.id); // Quita el ingreso espejo anterior (si había)
  if (ambDe(g) !== "negocio" || tipoDe(g) !== "gasto" || g.categoria !== CAT_RETIRO) return; // Solo los gastos de Negocio con categoría "Retiro del dueño" tienen espejo
  let id = Date.now(); // Id nuevo para el ingreso
  while (gastos.some((x) => x.id === id)) id++; // Se asegura de que no se repita
  const e = { id, vinculo: g.id, ambito: "personal", tipo: "ingreso", categoria: "Salario", monto: g.monto, fecha: g.fecha, metodo: g.metodo, nota: t("ret.nota"), cliente: "", producto: "" }; // Ingreso personal con los mismos monto, fecha y método ("vinculo" guarda de qué retiro viene)
  if (g.pendiente) { e.pendiente = true; e.vence = g.vence || ""; } // Si el retiro está pendiente, el ingreso también
  gastos.push(e); // Lo agrega a la lista
} // Fin de sincronizarRetiro

function guardar() { // Guarda todo en el navegador
  if (catsAmb === "negocio") catsNegocio = categorias; else catsPersonal = categorias; // NUEVO: asegura que la lista actual quede en su variable
  try { // Intenta guardar
    localStorage.setItem(CLAVE, JSON.stringify(gastos)); // Guarda los movimientos
    localStorage.setItem(CLAVE_CAT, JSON.stringify(catsPersonal)); // Guarda las categorías personales
    localStorage.setItem(CLAVE_CAT_NEG, JSON.stringify(catsNegocio)); // NUEVO: guarda las categorías del negocio
  } catch { avisoDlg(t("gen.errGuardar")); } // Avisa si falla
} // Fin de guardar

function dinero(n) { // Da formato de dinero a un número
  return (n < 0 ? "-" : "") + "$ " + Math.abs(n).toLocaleString(localeActual(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }); // Ej: $ 1.250,00 (español) o $ 1,250.00 (inglés)
} // Fin de dinero

function hoy() { // Fecha de hoy como AAAA-MM-DD
  const d = new Date(); // Fecha actual
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); // Ajusta a la hora local
  return d.toISOString().slice(0, 10); // Recorta a AAAA-MM-DD
} // Fin de hoy

function estado(f) { // Texto del vencimiento
  const d = diasA(f); // Días que faltan
  if (d === null) return t("est.sinFecha"); // Sin vencimiento
  if (d < 0) return tn("est.vencido", -d); // Ya venció
  return d === 0 ? t("est.hoy") : tn("est.vence", d); // Vence hoy o más adelante
} // Fin de estado

const ICONOS = { "Comida": "🍴", "Transporte": "🚌", "Hogar": "🛋️", "Salud": "💊", "Ocio": "🎉", "Compras": "🛍️", "Otros": "📦", "Compra de alimentos": "🛒", "Gasolina": "⛽", "Alquiler": "🏠", "Gimnasio": "🏋️", "Restaurante": "🍽️", "Vacaciones": "🏖️", "Viajes": "✈️", "Regalo": "🎁", "Inversiones": "📈", "Ahorro": "🐷", "Entretenimiento": "🎬", "Café": "☕", "Internet": "🌐", "Taxi": "🚕", "Sueldos y cargas sociales": "👥", "Retiro del dueño": "💼", "Mercadería e insumos": "🧾", "Repuestos y herramientas": "🔧", "Alquiler del local": "🏪", "Servicios": "💡", "Publicidad y marketing": "📣", "Impuestos": "🏛️", "Honorarios": "📑", "Comisiones bancarias": "🏦", "Transporte y envíos": "🚚", "Mantenimiento": "🛠️", "Software y suscripciones": "💻" }; // Ícono de cada categoría de gasto (las últimas 13 son NUEVAS, del negocio)
const INFO_ING = { "Salario": ["💵", "#3A8F5A"], "Sueldo": ["💵", "#3A8F5A"], "Ventas": ["🏷️", "#00838F"], "Regalo": ["🎁", "#EC407A"], "Inversiones": ["📈", "#FB8C00"], "Otros ingresos": ["💰", "#5C6B7A"], "Servicios prestados": ["🛠️", "#2E6FBA"], "Cobro de deudas": ["🤝", "#7CB342"], "Aporte de capital": ["🏦", "#5E35B1"] }; // Ícono y color de cada categoría de ingreso (las últimas 3 son NUEVAS, del negocio)

function infoCat(nombre, tipo) { // Ícono y color de una categoría (de gasto o de ingreso)
  if (tipo === "ingreso") { const i = INFO_ING[nombre]; return { icono: i ? i[0] : "💰", color: i ? i[1] : "#3A8F5A" }; } // Ingresos: tabla fija
  const c = categorias.find((x) => x.nombre === nombre); // Gastos: busca la categoría en la lista del ámbito actual
  return { icono: (c && c.icono) || ICONOS[nombre] || "🔖", color: c ? c.color : "#9AA5B1" }; // Su ícono y color (o genéricos si ya no existe)
} // Fin de infoCat

const colorDe = (nombre) => infoCat(nombre, "gasto").color; // Color de una categoría de gasto
const sinAcentos = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); // Minúsculas, sin tildes ni símbolos (para comparar y buscar)

function animar(el, destino) { // Cambia un monto contando de forma animada
  const ini = parseFloat(el.dataset.v || 0); // Valor anterior
  el.dataset.v = destino; // Recuerda el nuevo valor
  if (quieto) { el.textContent = dinero(destino); return; } // Sin animación si el usuario lo prefiere
  const t0 = performance.now(); // Instante de inicio
  const paso = (t) => { // Se ejecuta en cada cuadro
    const p = Math.min((t - t0) / 450, 1); // Avance de 0 a 1
    el.textContent = dinero(ini + (destino - ini) * p); // Valor intermedio
    if (p < 1) requestAnimationFrame(paso); // Sigue hasta terminar
  }; // Fin de paso
  requestAnimationFrame(paso); // Arranca la animación
} // Fin de animar

function aviso(texto) { // Muestra un mensaje breve abajo
  const t = $("toast"); // Elemento del mensaje
  t.textContent = texto; // Escribe el texto
  t.classList.add("ver"); // Lo hace visible
  clearTimeout(aviso.reloj); // Cancela el cierre anterior
  aviso.reloj = setTimeout(() => t.classList.remove("ver"), 1800); // Lo oculta a los 1,8 segundos
} // Fin de aviso

function dialogo(mensaje, op = {}) { // Ventana propia de la app: aviso, confirmación o pregunta de texto. Devuelve una promesa con la respuesta
  return new Promise((resolver) => { // Se resuelve cuando la persona responde
    const caja = $("dialogo"), ok = $("dlgOk"), cancelar = $("dlgCancelar"), campo = $("dlgCampo"); // Piezas de la ventana
    $("dlgTexto").textContent = mensaje; // Mensaje
    ok.textContent = op.ok || t("gen.ok"); // Texto del botón principal
    ok.classList.toggle("rojo", !!op.peligro); // Botón rojo si la acción es peligrosa
    cancelar.hidden = !op.cancelar; cancelar.textContent = t("gen.cancelar"); // Botón Cancelar solo si hace falta
    campo.hidden = !op.campo; campo.value = op.valor || ""; // Campo de texto solo si hace falta
    caja.hidden = false; // Muestra la ventana
    if (op.campo) campo.focus(); // Pone el cursor en el campo
    const cerrar = (valor) => { caja.hidden = true; document.removeEventListener("keydown", tecla); resolver(valor); }; // Cierra y entrega la respuesta
    const tecla = (e) => { if (e.key === "Escape") cerrar(op.campo ? null : false); else if (e.key === "Enter" && op.campo) cerrar(campo.value); }; // Esc cancela, Enter acepta
    ok.onclick = () => cerrar(op.campo ? campo.value : true); // Aceptar
    cancelar.onclick = () => cerrar(op.campo ? null : false); // Cancelar
    document.addEventListener("keydown", tecla); // Escucha el teclado
  }); // Fin de la promesa
} // Fin de dialogo
const avisoDlg = (mensaje) => dialogo(mensaje); // Aviso simple (reemplaza a alert)
const confirmar = (mensaje, ok, peligro = true) => dialogo(mensaje, { cancelar: true, ok, peligro }); // Confirmación (reemplaza a confirm): true o false
const pedirTexto = (mensaje, valor) => dialogo(mensaje, { campo: true, cancelar: true, valor }); // Pregunta de texto (reemplaza a prompt): texto o null
