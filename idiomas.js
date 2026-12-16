// idiomas.js: textos de la app en varios idiomas y detección del idioma del dispositivo. Se carga PRIMERO (antes de app.js).
// Para agregar un idioma: copia el bloque "es", tradúcelo, y agrégalo en TEXTOS, IDIOMAS y LEGAL.

const TEXTOS = {
  es: {
    "amb.personal": "Personal", "amb.negocio": "Negocio",
    "per.anterior": "Período anterior", "per.siguiente": "Período siguiente", "per.mes": "Mes", "per.anio": "Año", "per.todo": "Todo el historial",
    "nav.inicio": "Inicio", "nav.analisis": "Análisis", "nav.saldo": "Saldo actual", "nav.movs": "Movimientos", "nav.pend": "Pendientes", "nav.ajustes": "Ajustes", "fab.nuevo": "Nuevo movimiento",
    "sal.titulo": "SALDO ACTUAL", "sal.ayuda": "Ingresos menos gastos concretados de todo el historial.", "sal.neto": "SALDO ACUMULADO", "sal.ingresos": "INGRESOS CONCRETADOS", "sal.gastos": "GASTOS CONCRETADOS", "sal.ambito": "El total corresponde al ámbito seleccionado.",
    "ini.resumen": "Resumen", "ini.saldo": "SALDO", "ini.ganancia": "GANANCIA", "ini.ingresos": "INGRESOS", "ini.gastos": "GASTOS", "ini.tIngresos": "Ingresos", "ini.tGastos": "Gastos",
    "ini.sinIngresos": "Sin ingresos este mes.", "ini.sinGastos": "Sin gastos este mes.", "ini.de": "de {monto}", "ini.margen": "Margen {n}%",
    "ini.varVentas": "{flecha} {n}% ventas vs mes anterior", "ini.varGastos": "{flecha} {n}% gastos vs mes anterior",
    "ale.cobroVenc.uno": "⚠ {n} cobro vencido", "ale.cobroVenc.otros": "⚠ {n} cobros vencidos", "ale.pagoVenc.uno": "⚠ {n} pago vencido", "ale.pagoVenc.otros": "⚠ {n} pagos vencidos",
    "ale.cobroProx.uno": "⏰ {n} cobro vence esta semana", "ale.cobroProx.otros": "⏰ {n} cobros vencen esta semana", "ale.pagoProx.uno": "⏰ {n} pago vence esta semana", "ale.pagoProx.otros": "⏰ {n} pagos vencen esta semana",
    "an.gastos": "🛒 Gastos", "an.ingresos": "💲 Ingresos", "an.ult6": "Últimos 6 meses", "an.mesAMes": "Mes a mes", "an.leyIng": "Ingresos", "an.leyGas": "Gastos",
    "an.clientes": "Mejores clientes", "an.productos": "Ventas por producto", "an.comoPagas": "Cómo pagas", "an.comoCobras": "Cómo cobras",
    "an.resumen": "Ingresos {i} · Gastos {g}", "an.sinMov": "Sin movimientos en este período.", "an.sinMeses": "Sin movimientos en estos meses.", "an.sinDatos": "Sin datos en este período.",
    "an.donutG": "GASTOS", "an.donutI": "INGRESOS", "an.donutAria": "Gráfico circular por categoría",
    "mov.titulo": "MOVIMIENTOS", "mov.buscar": "Buscar movimientos", "mov.filtros": "Filtros", "mov.uno": "{n} movimiento", "mov.otros": "{n} movimientos",
    "mov.ninguno": "No hay movimientos con estos filtros.", "mov.editar": "Editar movimiento", "mov.borrar": "Borrar movimiento", "mov.ticket": "Ver ticket",
    "pen.titulo": "PENDIENTES", "pen.cobrar": "Por cobrar", "pen.pagar": "Por pagar", "pen.total": "Total:", "pen.nada": "Nada pendiente.", "pen.cobrado": "Cobrado", "pen.pagado": "Pagado",
    "est.sinFecha": "Sin fecha", "est.vencido.uno": "vencido hace {n} día", "est.vencido.otros": "vencido hace {n} días", "est.hoy": "vence hoy", "est.vence.uno": "vence en {n} día", "est.vence.otros": "vence en {n} días",
    "aj.titulo": "AJUSTES", "aj.categorias": "Categorías y presupuestos", "aj.idioma": "Idioma", "aj.datos": "Importar y exportar", "aj.legal": "Legal y privacidad", "aj.borrar": "Borrar todos mis datos", "aj.version": "MTECNO Gastos · versión 2",
    "idi.titulo": "Idioma", "idi.auto": "Automático (idioma del dispositivo)", "idi.autoActual": "Automático · {idioma}", "idi.ayuda": "Por defecto, la app usa el idioma de tu dispositivo.",
    "frm.nuevo": "Nuevo movimiento", "frm.editar": "Editar movimiento", "frm.gasto": "Gasto", "frm.ingreso": "Ingreso", "frm.monto": "Monto", "frm.nota": "Nota (opcional)", "frm.cliente": "Cliente o prov.",
    "frm.clienteAria": "Cliente o proveedor", "frm.producto": "Producto", "frm.cat": "Categoría", "frm.metodo": "Método de pago", "frm.fecha": "Fecha", "frm.tipo": "Tipo", "frm.pendiente": "Queda pendiente de cobrar o pagar",
    "frm.vence": "Vence el", "frm.guardar": "Guardar", "frm.guardarCambios": "Guardar cambios", "frm.borrar": "Borrar movimiento", "frm.cerrar": "Cerrar",
    "met.Efectivo": "Efectivo", "met.Débito": "Débito", "met.Crédito": "Crédito", "met.Transferencia": "Transferencia",
    "esc.boton1": "📷 Escanear ticket", "esc.boton2": "Elegir de la galería", "esc.ayuda": "La lectura se hace en tu celular, sin internet. Puede equivocarse: revisa siempre los datos antes de guardar.",
    "esc.guardarFoto": "Guardar la foto del ticket con este gasto", "esc.verTexto": "Ver el texto leído", "esc.fotoAlt": "Foto del ticket",
    "esc.preparandoFoto": "Preparando la foto…", "esc.ajustando": "Ajustando el tamaño de la foto…", "esc.leyendo": "Leyendo el ticket… {p}%", "esc.preparandoLector": "Preparando el lector (la primera vez tarda más)…",
    "esc.sinTexto": "(no se leyó texto)", "esc.sinTotal": "No pude encontrar el total: escríbelo tú.", "esc.listo": "Listo. Revisa el monto, la fecha y la categoría antes de guardar.",
    "esc.dudoso": "No encontré la línea de TOTAL: revisa bien el monto antes de guardar.", "esc.errLector": "no se pudo cargar el lector de texto. Revisa que la carpeta ocr esté subida junto a la app.",
    "esc.errImagen": "no se pudo abrir la imagen.", "esc.soloFotos": "Elige una foto (imagen).", "esc.errEscanear": "No se pudo escanear: {m}", "esc.desconocido": "error desconocido.",
    "esc.fotoNoDisp": "La foto de este ticket no está disponible en este dispositivo.", "esc.fotoNoAbre": "No se pudo abrir la foto.", "esc.fotoNoGuarda": "No se pudo guardar la foto",
    "fil.titulo": "Filtros", "fil.periodo": "Período", "fil.tipo": "Tipo", "fil.estado": "Estado", "fil.metodo": "Método de pago", "fil.cats": "Categorías", "fil.limpiar": "Limpiar", "fil.guardar": "Guardar",
    "fil.mes": "Mes", "fil.anio": "Año", "fil.todo": "Todo", "fil.todos": "Todos", "fil.ingresos": "Ingresos", "fil.gastos": "Gastos", "fil.concretados": "Concretados", "fil.pendientes": "Pendientes", "fil.todas": "Todas",
    "cat.titulo": "Categorías y presupuestos", "cat.ayuda": "Toca el ícono para cambiarlo. El presupuesto es mensual y se muestra en Inicio.", "cat.nueva": "Nueva categoría", "cat.icono": "Ícono (emoji)",
    "cat.presupuesto": "Presupuesto mensual (opcional)", "cat.agregar": "Agregar categoría", "cat.nombreAria": "Nombre de la categoría", "cat.iconoAria": "Ícono", "cat.presAria": "Presupuesto mensual",
    "cat.cambiarIcono": "Cambiar ícono", "cat.pedirIcono": "Escribe un emoji para «{nombre}»", "cat.presDe": "Presupuesto de {nombre}", "cat.sinLimite": "Sin límite", "cat.borrar": "Borrar",
    "cat.existe": "Esa categoría ya existe.", "cat.minima": "Debe quedar al menos una categoría.", "cat.confirmarBorrar": "¿Borrar la categoría {nombre}? Los gastos ya registrados se conservan.",
    "dat.titulo": "Importar y exportar", "dat.ayuda": "Exporta tus movimientos a un archivo CSV (se abre en Excel o Google Sheets) o importa uno con tus ingresos y egresos anotados.",
    "dat.exportar": "Exportar a Excel (CSV)", "dat.importar": "Importar archivo", "dat.plantilla": "Plantilla para llenar", "dat.json": "Copia completa (JSON)", "dat.comoSummary": "¿Cómo debe ser el archivo?",
    "dat.como1": "La primera fila lleva los nombres de las columnas. Las básicas son <b>Fecha</b> (31/12/2026 o 2026-12-31), <b>Tipo</b> (Ingreso o Gasto) y <b>Monto</b>. Opcionales: Categoría, Método, Nota, Ámbito (Personal o Negocio), Cliente o proveedor, Producto, Estado (Pendiente) y Vence.",
    "dat.como2": "En lugar de Tipo y Monto puedes usar dos columnas: <b>Ingreso</b> y <b>Egreso</b>. Si no hay Tipo, los montos positivos son ingresos y los negativos, gastos. Acepta separador coma, punto y coma o tabulación. Los movimientos repetidos no se duplican.",
    "csv.h.fecha": "Fecha", "csv.h.tipo": "Tipo", "csv.h.monto": "Monto", "csv.h.categoria": "Categoría", "csv.h.metodo": "Método", "csv.h.nota": "Nota", "csv.h.ambito": "Ámbito",
    "csv.h.cliente": "Cliente o proveedor", "csv.h.producto": "Producto", "csv.h.estado": "Estado", "csv.h.vence": "Vence",
    "csv.v.ingreso": "Ingreso", "csv.v.gasto": "Gasto", "csv.v.negocio": "Negocio", "csv.v.personal": "Personal", "csv.v.pendiente": "Pendiente", "csv.v.concretado": "Concretado",
    "csv.sinDatos": "el archivo no tiene datos (está vacío o solo trae los encabezados).", "csv.muchas": "el archivo tiene demasiadas filas (máximo 20.000).",
    "csv.sinCols": "no encontré las columnas básicas. La primera fila debe tener al menos Fecha y Monto (o Fecha, Ingreso y Egreso).", "csv.fila": "Fila {n}: {motivo}",
    "csv.e.fecha": "fecha inválida", "csv.e.monto": "monto vacío o inválido", "csv.e.chico": "monto demasiado chico", "csv.mas": "…y {n} más", "csv.nadaNuevo": "no hay movimientos nuevos para importar.",
    "csv.yaExistian": "{n} ya existían.", "csv.confirmar": "Se importarán {n} movimientos ({i} ingresos y {g} gastos).", "csv.omiteRep": "{n} ya existían y se omiten.", "csv.omiteErr": "{n} filas con errores se omiten.",
    "csv.importar": "¿Importar?", "csv.importarBtn": "Importar", "csv.importados": "Importados {n} movimientos ✓", "csv.omitidas": "Se omitieron {n} filas:", "csv.jsonRoto": "el archivo JSON está dañado.",
    "csv.noCopia": "no parece una copia de esta app.", "csv.copiaOk": "Copia importada ✓", "csv.grande": "el archivo es demasiado grande (máximo 5 MB).", "csv.noImport": "No se pudo importar: {m}",
    "csv.invalido": "el archivo no es válido.", "csv.sinMovs": "Todavía no hay movimientos para exportar.", "csv.descargado": "Archivo CSV descargado", "csv.ejemplo": "Ejemplo: borra esta fila",
    "leg.titulo": "Legal y privacidad", "leg.antes": "Antes de empezar", "leg.lee": "Lee y acepta los términos y la política de privacidad para usar la app.", "leg.acepto": "Acepto los términos y la política de privacidad",
    "leg.continuar": "Continuar", "leg.gracias": "Gracias, quedó registrado ✓", "leg.registro": "Aceptaste la versión {v} el {fecha}.",
    "bor.c1": "Se borrarán TODOS tus movimientos, categorías y el registro de aceptación de este dispositivo. No se puede deshacer. ¿Continuar?", "bor.c2": "¿Seguro? Si no descargaste una copia, perderás todo.", "bor.si": "Borrar todo",
    "gen.ok": "Aceptar", "gen.cancelar": "Cancelar", "gen.borrado": "Borrado", "gen.guardado": "Guardado ✓", "gen.guardadoPend": "Guardado en pendientes ✓", "gen.cambios": "Cambios guardados ✓",
    "gen.confirmarMov": "¿Borrar este movimiento? No se puede deshacer.", "gen.errGuardar": "No se pudo guardar: el almacenamiento está lleno o bloqueado.", "gen.borrar": "Borrar", "gen.editar": "Editar", "ret.nota": "Retiro del negocio", "an.anioAnio": "Año contra año", "an.mesAnio": "Mes a mes · {tipo}: {a} vs {b}", "an.catComp": "Categorías · {tipo}: {a} vs {b}", "an.compIng": "Ingresos {la}: {a} · {lb}: {b}", "an.compGas": "Gastos {la}: {a} · {lb}: {b}", "an.nuevo": "nuevo",
  },
  en: {
    "amb.personal": "Personal", "amb.negocio": "Business",
    "per.anterior": "Previous period", "per.siguiente": "Next period", "per.mes": "Month", "per.anio": "Year", "per.todo": "All history",
    "nav.inicio": "Home", "nav.analisis": "Analysis", "nav.saldo": "Balance", "nav.movs": "Transactions", "nav.pend": "Pending", "nav.ajustes": "Settings", "fab.nuevo": "New transaction",
    "sal.titulo": "CURRENT BALANCE", "sal.ayuda": "Completed income minus expenses across all history.", "sal.neto": "ACCUMULATED BALANCE", "sal.ingresos": "COMPLETED INCOME", "sal.gastos": "COMPLETED EXPENSES", "sal.ambito": "The total reflects the selected area.",
    "ini.resumen": "Summary", "ini.saldo": "BALANCE", "ini.ganancia": "PROFIT", "ini.ingresos": "INCOME", "ini.gastos": "EXPENSES", "ini.tIngresos": "Income", "ini.tGastos": "Expenses",
    "ini.sinIngresos": "No income this month.", "ini.sinGastos": "No expenses this month.", "ini.de": "of {monto}", "ini.margen": "Margin {n}%",
    "ini.varVentas": "{flecha} {n}% sales vs last month", "ini.varGastos": "{flecha} {n}% expenses vs last month",
    "ale.cobroVenc.uno": "⚠ {n} overdue payment to collect", "ale.cobroVenc.otros": "⚠ {n} overdue payments to collect", "ale.pagoVenc.uno": "⚠ {n} overdue bill to pay", "ale.pagoVenc.otros": "⚠ {n} overdue bills to pay",
    "ale.cobroProx.uno": "⏰ {n} payment to collect is due this week", "ale.cobroProx.otros": "⏰ {n} payments to collect are due this week", "ale.pagoProx.uno": "⏰ {n} bill to pay is due this week", "ale.pagoProx.otros": "⏰ {n} bills to pay are due this week",
    "an.gastos": "🛒 Expenses", "an.ingresos": "💲 Income", "an.ult6": "Last 6 months", "an.mesAMes": "Month by month", "an.leyIng": "Income", "an.leyGas": "Expenses",
    "an.clientes": "Top customers", "an.productos": "Sales by product", "an.comoPagas": "How you pay", "an.comoCobras": "How you get paid",
    "an.resumen": "Income {i} · Expenses {g}", "an.sinMov": "No transactions in this period.", "an.sinMeses": "No transactions in these months.", "an.sinDatos": "No data in this period.",
    "an.donutG": "EXPENSES", "an.donutI": "INCOME", "an.donutAria": "Pie chart by category",
    "mov.titulo": "TRANSACTIONS", "mov.buscar": "Search transactions", "mov.filtros": "Filters", "mov.uno": "{n} transaction", "mov.otros": "{n} transactions",
    "mov.ninguno": "No transactions match these filters.", "mov.editar": "Edit transaction", "mov.borrar": "Delete transaction", "mov.ticket": "View receipt",
    "pen.titulo": "PENDING", "pen.cobrar": "To collect", "pen.pagar": "To pay", "pen.total": "Total:", "pen.nada": "Nothing pending.", "pen.cobrado": "Collected", "pen.pagado": "Paid",
    "est.sinFecha": "No date", "est.vencido.uno": "overdue by {n} day", "est.vencido.otros": "overdue by {n} days", "est.hoy": "due today", "est.vence.uno": "due in {n} day", "est.vence.otros": "due in {n} days",
    "aj.titulo": "SETTINGS", "aj.categorias": "Categories and budgets", "aj.idioma": "Language", "aj.datos": "Import and export", "aj.legal": "Legal and privacy", "aj.borrar": "Delete all my data", "aj.version": "MTECNO Expenses · version 2",
    "idi.titulo": "Language", "idi.auto": "Automatic (device language)", "idi.autoActual": "Automatic · {idioma}", "idi.ayuda": "By default, the app uses your device's language.",
    "frm.nuevo": "New transaction", "frm.editar": "Edit transaction", "frm.gasto": "Expense", "frm.ingreso": "Income", "frm.monto": "Amount", "frm.nota": "Note (optional)", "frm.cliente": "Customer/supplier",
    "frm.clienteAria": "Customer or supplier", "frm.producto": "Product", "frm.cat": "Category", "frm.metodo": "Payment method", "frm.fecha": "Date", "frm.tipo": "Type", "frm.pendiente": "Still to be collected or paid",
    "frm.vence": "Due on", "frm.guardar": "Save", "frm.guardarCambios": "Save changes", "frm.borrar": "Delete transaction", "frm.cerrar": "Close",
    "met.Efectivo": "Cash", "met.Débito": "Debit", "met.Crédito": "Credit", "met.Transferencia": "Transfer",
    "esc.boton1": "📷 Scan receipt", "esc.boton2": "Choose from gallery", "esc.ayuda": "Reading is done on your phone, offline. It can make mistakes: always check the data before saving.",
    "esc.guardarFoto": "Save the receipt photo with this expense", "esc.verTexto": "See the text read", "esc.fotoAlt": "Receipt photo",
    "esc.preparandoFoto": "Preparing the photo…", "esc.ajustando": "Adjusting the photo size…", "esc.leyendo": "Reading the receipt… {p}%", "esc.preparandoLector": "Preparing the reader (slower the first time)…",
    "esc.sinTexto": "(no text was read)", "esc.sinTotal": "I couldn't find the total: please type it in.", "esc.listo": "Done. Check the amount, date and category before saving.",
    "esc.dudoso": "I couldn't find the TOTAL line: check the amount carefully before saving.", "esc.errLector": "the text reader could not be loaded. Make sure the ocr folder is uploaded next to the app.",
    "esc.errImagen": "the image could not be opened.", "esc.soloFotos": "Choose a photo (image).", "esc.errEscanear": "Could not scan: {m}", "esc.desconocido": "unknown error.",
    "esc.fotoNoDisp": "This receipt's photo is not available on this device.", "esc.fotoNoAbre": "The photo could not be opened.", "esc.fotoNoGuarda": "The photo could not be saved",
    "fil.titulo": "Filters", "fil.periodo": "Period", "fil.tipo": "Type", "fil.estado": "Status", "fil.metodo": "Payment method", "fil.cats": "Categories", "fil.limpiar": "Clear", "fil.guardar": "Save",
    "fil.mes": "Month", "fil.anio": "Year", "fil.todo": "All", "fil.todos": "All", "fil.ingresos": "Income", "fil.gastos": "Expenses", "fil.concretados": "Completed", "fil.pendientes": "Pending", "fil.todas": "All",
    "cat.titulo": "Categories and budgets", "cat.ayuda": "Tap the icon to change it. The budget is monthly and shows on Home.", "cat.nueva": "New category", "cat.icono": "Icon (emoji)",
    "cat.presupuesto": "Monthly budget (optional)", "cat.agregar": "Add category", "cat.nombreAria": "Category name", "cat.iconoAria": "Icon", "cat.presAria": "Monthly budget",
    "cat.cambiarIcono": "Change icon", "cat.pedirIcono": "Type an emoji for “{nombre}”", "cat.presDe": "Budget for {nombre}", "cat.sinLimite": "No limit", "cat.borrar": "Delete",
    "cat.existe": "That category already exists.", "cat.minima": "At least one category must remain.", "cat.confirmarBorrar": "Delete the category {nombre}? Transactions already recorded are kept.",
    "dat.titulo": "Import and export", "dat.ayuda": "Export your transactions to a CSV file (opens in Excel or Google Sheets) or import one with your income and expenses written down.",
    "dat.exportar": "Export to Excel (CSV)", "dat.importar": "Import file", "dat.plantilla": "Template to fill in", "dat.json": "Full backup (JSON)", "dat.comoSummary": "What should the file look like?",
    "dat.como1": "The first row holds the column names. The basic ones are <b>Date</b> (day/month/year like 31/12/2026, or 2026-12-31), <b>Type</b> (Income or Expense) and <b>Amount</b>. Optional: Category, Method, Note, Scope (Personal or Business), Customer or supplier, Product, Status (Pending) and Due.",
    "dat.como2": "Instead of Type and Amount you can use two columns: <b>Income</b> and <b>Expense</b>. If there is no Type, positive amounts are income and negative ones are expenses. Comma, semicolon or tab separators are accepted. Repeated transactions are not duplicated.",
    "csv.h.fecha": "Date", "csv.h.tipo": "Type", "csv.h.monto": "Amount", "csv.h.categoria": "Category", "csv.h.metodo": "Method", "csv.h.nota": "Note", "csv.h.ambito": "Scope",
    "csv.h.cliente": "Customer or supplier", "csv.h.producto": "Product", "csv.h.estado": "Status", "csv.h.vence": "Due",
    "csv.v.ingreso": "Income", "csv.v.gasto": "Expense", "csv.v.negocio": "Business", "csv.v.personal": "Personal", "csv.v.pendiente": "Pending", "csv.v.concretado": "Completed",
    "csv.sinDatos": "the file has no data (it is empty or only has the headers).", "csv.muchas": "the file has too many rows (maximum 20,000).",
    "csv.sinCols": "I couldn't find the basic columns. The first row must have at least Date and Amount (or Date, Income and Expense).", "csv.fila": "Row {n}: {motivo}",
    "csv.e.fecha": "invalid date", "csv.e.monto": "empty or invalid amount", "csv.e.chico": "amount too small", "csv.mas": "…and {n} more", "csv.nadaNuevo": "there are no new transactions to import.",
    "csv.yaExistian": "{n} already existed.", "csv.confirmar": "{n} transactions will be imported ({i} income and {g} expenses).", "csv.omiteRep": "{n} already existed and are skipped.", "csv.omiteErr": "{n} rows with errors are skipped.",
    "csv.importar": "Import?", "csv.importarBtn": "Import", "csv.importados": "Imported {n} transactions ✓", "csv.omitidas": "{n} rows were skipped:", "csv.jsonRoto": "the JSON file is damaged.",
    "csv.noCopia": "this doesn't look like a backup of this app.", "csv.copiaOk": "Backup imported ✓", "csv.grande": "the file is too large (maximum 5 MB).", "csv.noImport": "Could not import: {m}",
    "csv.invalido": "the file is not valid.", "csv.sinMovs": "There are no transactions to export yet.", "csv.descargado": "CSV file downloaded", "csv.ejemplo": "Example: delete this row",
    "leg.titulo": "Legal and privacy", "leg.antes": "Before you start", "leg.lee": "Read and accept the terms and the privacy policy to use the app.", "leg.acepto": "I accept the terms and the privacy policy",
    "leg.continuar": "Continue", "leg.gracias": "Thanks, it has been recorded ✓", "leg.registro": "You accepted version {v} on {fecha}.",
    "bor.c1": "ALL your transactions, categories and the acceptance record on this device will be deleted. This cannot be undone. Continue?", "bor.c2": "Are you sure? If you haven't downloaded a backup, you will lose everything.", "bor.si": "Delete everything",
    "gen.ok": "OK", "gen.cancelar": "Cancel", "gen.borrado": "Deleted", "gen.guardado": "Saved ✓", "gen.guardadoPend": "Saved to pending ✓", "gen.cambios": "Changes saved ✓",
    "gen.confirmarMov": "Delete this transaction? This cannot be undone.", "gen.errGuardar": "Could not save: storage is full or blocked.", "gen.borrar": "Delete", "gen.editar": "Edit", "ret.nota": "Withdrawal from the business", "an.anioAnio": "Year over year", "an.mesAnio": "Month by month · {tipo}: {a} vs {b}", "an.catComp": "Categories · {tipo}: {a} vs {b}", "an.compIng": "Income {la}: {a} · {lb}: {b}", "an.compGas": "Expenses {la}: {a} · {lb}: {b}", "an.nuevo": "new",
  },
  pt: {
    "amb.personal": "Pessoal", "amb.negocio": "Negócio",
    "per.anterior": "Período anterior", "per.siguiente": "Próximo período", "per.mes": "Mês", "per.anio": "Ano", "per.todo": "Todo o histórico",
    "nav.inicio": "Início", "nav.analisis": "Análise", "nav.saldo": "Saldo atual", "nav.movs": "Lançamentos", "nav.pend": "Pendentes", "nav.ajustes": "Ajustes", "fab.nuevo": "Novo lançamento",
    "sal.titulo": "SALDO ATUAL", "sal.ayuda": "Receitas menos despesas concluídas de todo o histórico.", "sal.neto": "SALDO ACUMULADO", "sal.ingresos": "RECEITAS CONCLUÍDAS", "sal.gastos": "DESPESAS CONCLUÍDAS", "sal.ambito": "O total corresponde ao âmbito selecionado.",
    "ini.resumen": "Resumo", "ini.saldo": "SALDO", "ini.ganancia": "LUCRO", "ini.ingresos": "RECEITAS", "ini.gastos": "DESPESAS", "ini.tIngresos": "Receitas", "ini.tGastos": "Despesas",
    "ini.sinIngresos": "Sem receitas neste mês.", "ini.sinGastos": "Sem despesas neste mês.", "ini.de": "de {monto}", "ini.margen": "Margem {n}%",
    "ini.varVentas": "{flecha} {n}% vendas vs mês anterior", "ini.varGastos": "{flecha} {n}% despesas vs mês anterior",
    "ale.cobroVenc.uno": "⚠ {n} recebimento vencido", "ale.cobroVenc.otros": "⚠ {n} recebimentos vencidos", "ale.pagoVenc.uno": "⚠ {n} pagamento vencido", "ale.pagoVenc.otros": "⚠ {n} pagamentos vencidos",
    "ale.cobroProx.uno": "⏰ {n} recebimento vence esta semana", "ale.cobroProx.otros": "⏰ {n} recebimentos vencem esta semana", "ale.pagoProx.uno": "⏰ {n} pagamento vence esta semana", "ale.pagoProx.otros": "⏰ {n} pagamentos vencem esta semana",
    "an.gastos": "🛒 Despesas", "an.ingresos": "💲 Receitas", "an.ult6": "Últimos 6 meses", "an.mesAMes": "Mês a mês", "an.leyIng": "Receitas", "an.leyGas": "Despesas",
    "an.clientes": "Melhores clientes", "an.productos": "Vendas por produto", "an.comoPagas": "Como você paga", "an.comoCobras": "Como você recebe",
    "an.resumen": "Receitas {i} · Despesas {g}", "an.sinMov": "Sem lançamentos neste período.", "an.sinMeses": "Sem lançamentos nestes meses.", "an.sinDatos": "Sem dados neste período.",
    "an.donutG": "DESPESAS", "an.donutI": "RECEITAS", "an.donutAria": "Gráfico de pizza por categoria",
    "mov.titulo": "LANÇAMENTOS", "mov.buscar": "Buscar lançamentos", "mov.filtros": "Filtros", "mov.uno": "{n} lançamento", "mov.otros": "{n} lançamentos",
    "mov.ninguno": "Não há lançamentos com estes filtros.", "mov.editar": "Editar lançamento", "mov.borrar": "Excluir lançamento", "mov.ticket": "Ver recibo",
    "pen.titulo": "PENDENTES", "pen.cobrar": "A receber", "pen.pagar": "A pagar", "pen.total": "Total:", "pen.nada": "Nada pendente.", "pen.cobrado": "Recebido", "pen.pagado": "Pago",
    "est.sinFecha": "Sem data", "est.vencido.uno": "vencido há {n} dia", "est.vencido.otros": "vencido há {n} dias", "est.hoy": "vence hoje", "est.vence.uno": "vence em {n} dia", "est.vence.otros": "vence em {n} dias",
    "aj.titulo": "AJUSTES", "aj.categorias": "Categorias e orçamentos", "aj.idioma": "Idioma", "aj.datos": "Importar e exportar", "aj.legal": "Legal e privacidade", "aj.borrar": "Apagar todos os meus dados", "aj.version": "MTECNO Gastos · versão 2",
    "idi.titulo": "Idioma", "idi.auto": "Automático (idioma do dispositivo)", "idi.autoActual": "Automático · {idioma}", "idi.ayuda": "Por padrão, o app usa o idioma do seu dispositivo.",
    "frm.nuevo": "Novo lançamento", "frm.editar": "Editar lançamento", "frm.gasto": "Despesa", "frm.ingreso": "Receita", "frm.monto": "Valor", "frm.nota": "Nota (opcional)", "frm.cliente": "Cliente/forn.",
    "frm.clienteAria": "Cliente ou fornecedor", "frm.producto": "Produto", "frm.cat": "Categoria", "frm.metodo": "Forma de pagamento", "frm.fecha": "Data", "frm.tipo": "Tipo", "frm.pendiente": "Fica pendente de receber ou pagar",
    "frm.vence": "Vence em", "frm.guardar": "Salvar", "frm.guardarCambios": "Salvar alterações", "frm.borrar": "Excluir lançamento", "frm.cerrar": "Fechar",
    "met.Efectivo": "Dinheiro", "met.Débito": "Débito", "met.Crédito": "Crédito", "met.Transferencia": "Transferência",
    "esc.boton1": "📷 Escanear recibo", "esc.boton2": "Escolher da galeria", "esc.ayuda": "A leitura é feita no seu celular, sem internet. Pode errar: confira sempre os dados antes de salvar.",
    "esc.guardarFoto": "Salvar a foto do recibo com esta despesa", "esc.verTexto": "Ver o texto lido", "esc.fotoAlt": "Foto do recibo",
    "esc.preparandoFoto": "Preparando a foto…", "esc.ajustando": "Ajustando o tamanho da foto…", "esc.leyendo": "Lendo o recibo… {p}%", "esc.preparandoLector": "Preparando o leitor (na primeira vez demora mais)…",
    "esc.sinTexto": "(nenhum texto foi lido)", "esc.sinTotal": "Não encontrei o total: digite você mesmo.", "esc.listo": "Pronto. Confira o valor, a data e a categoria antes de salvar.",
    "esc.dudoso": "Não encontrei a linha de TOTAL: confira bem o valor antes de salvar.", "esc.errLector": "não foi possível carregar o leitor de texto. Verifique se a pasta ocr foi enviada junto com o app.",
    "esc.errImagen": "não foi possível abrir a imagem.", "esc.soloFotos": "Escolha uma foto (imagem).", "esc.errEscanear": "Não foi possível escanear: {m}", "esc.desconocido": "erro desconhecido.",
    "esc.fotoNoDisp": "A foto deste recibo não está disponível neste dispositivo.", "esc.fotoNoAbre": "Não foi possível abrir a foto.", "esc.fotoNoGuarda": "Não foi possível salvar a foto",
    "fil.titulo": "Filtros", "fil.periodo": "Período", "fil.tipo": "Tipo", "fil.estado": "Situação", "fil.metodo": "Forma de pagamento", "fil.cats": "Categorias", "fil.limpiar": "Limpar", "fil.guardar": "Salvar",
    "fil.mes": "Mês", "fil.anio": "Ano", "fil.todo": "Tudo", "fil.todos": "Todos", "fil.ingresos": "Receitas", "fil.gastos": "Despesas", "fil.concretados": "Concluídos", "fil.pendientes": "Pendentes", "fil.todas": "Todas",
    "cat.titulo": "Categorias e orçamentos", "cat.ayuda": "Toque no ícone para alterá-lo. O orçamento é mensal e aparece no Início.", "cat.nueva": "Nova categoria", "cat.icono": "Ícone (emoji)",
    "cat.presupuesto": "Orçamento mensal (opcional)", "cat.agregar": "Adicionar categoria", "cat.nombreAria": "Nome da categoria", "cat.iconoAria": "Ícone", "cat.presAria": "Orçamento mensal",
    "cat.cambiarIcono": "Alterar ícone", "cat.pedirIcono": "Digite um emoji para “{nombre}”", "cat.presDe": "Orçamento de {nombre}", "cat.sinLimite": "Sem limite", "cat.borrar": "Excluir",
    "cat.existe": "Essa categoria já existe.", "cat.minima": "Deve restar pelo menos uma categoria.", "cat.confirmarBorrar": "Excluir a categoria {nombre}? Os lançamentos já registrados são mantidos.",
    "dat.titulo": "Importar e exportar", "dat.ayuda": "Exporte seus lançamentos para um arquivo CSV (abre no Excel ou no Google Sheets) ou importe um com suas receitas e despesas anotadas.",
    "dat.exportar": "Exportar para Excel (CSV)", "dat.importar": "Importar arquivo", "dat.plantilla": "Modelo para preencher", "dat.json": "Cópia completa (JSON)", "dat.comoSummary": "Como deve ser o arquivo?",
    "dat.como1": "A primeira linha traz os nomes das colunas. As básicas são <b>Data</b> (dia/mês/ano como 31/12/2026, ou 2026-12-31), <b>Tipo</b> (Receita ou Despesa) e <b>Valor</b>. Opcionais: Categoria, Forma, Nota, Âmbito (Pessoal ou Negócio), Cliente ou fornecedor, Produto, Situação (Pendente) e Vencimento.",
    "dat.como2": "Em vez de Tipo e Valor, você pode usar duas colunas: <b>Receita</b> e <b>Despesa</b>. Se não houver Tipo, valores positivos são receitas e negativos são despesas. Aceita separador vírgula, ponto e vírgula ou tabulação. Lançamentos repetidos não são duplicados.",
    "csv.h.fecha": "Data", "csv.h.tipo": "Tipo", "csv.h.monto": "Valor", "csv.h.categoria": "Categoria", "csv.h.metodo": "Forma", "csv.h.nota": "Nota", "csv.h.ambito": "Âmbito",
    "csv.h.cliente": "Cliente ou fornecedor", "csv.h.producto": "Produto", "csv.h.estado": "Situação", "csv.h.vence": "Vencimento",
    "csv.v.ingreso": "Receita", "csv.v.gasto": "Despesa", "csv.v.negocio": "Negócio", "csv.v.personal": "Pessoal", "csv.v.pendiente": "Pendente", "csv.v.concretado": "Concluído",
    "csv.sinDatos": "o arquivo não tem dados (está vazio ou só tem os cabeçalhos).", "csv.muchas": "o arquivo tem linhas demais (máximo 20.000).",
    "csv.sinCols": "não encontrei as colunas básicas. A primeira linha deve ter pelo menos Data e Valor (ou Data, Receita e Despesa).", "csv.fila": "Linha {n}: {motivo}",
    "csv.e.fecha": "data inválida", "csv.e.monto": "valor vazio ou inválido", "csv.e.chico": "valor pequeno demais", "csv.mas": "…e mais {n}", "csv.nadaNuevo": "não há lançamentos novos para importar.",
    "csv.yaExistian": "{n} já existiam.", "csv.confirmar": "Serão importados {n} lançamentos ({i} receitas e {g} despesas).", "csv.omiteRep": "{n} já existiam e serão ignorados.", "csv.omiteErr": "{n} linhas com erros serão ignoradas.",
    "csv.importar": "Importar?", "csv.importarBtn": "Importar", "csv.importados": "{n} lançamentos importados ✓", "csv.omitidas": "{n} linhas foram ignoradas:", "csv.jsonRoto": "o arquivo JSON está danificado.",
    "csv.noCopia": "não parece uma cópia deste app.", "csv.copiaOk": "Cópia importada ✓", "csv.grande": "o arquivo é grande demais (máximo 5 MB).", "csv.noImport": "Não foi possível importar: {m}",
    "csv.invalido": "o arquivo não é válido.", "csv.sinMovs": "Ainda não há lançamentos para exportar.", "csv.descargado": "Arquivo CSV baixado", "csv.ejemplo": "Exemplo: apague esta linha",
    "leg.titulo": "Legal e privacidade", "leg.antes": "Antes de começar", "leg.lee": "Leia e aceite os termos e a política de privacidade para usar o app.", "leg.acepto": "Aceito os termos e a política de privacidade",
    "leg.continuar": "Continuar", "leg.gracias": "Obrigado, ficou registrado ✓", "leg.registro": "Você aceitou a versão {v} em {fecha}.",
    "bor.c1": "TODOS os seus lançamentos, categorias e o registro de aceite deste dispositivo serão apagados. Não é possível desfazer. Continuar?", "bor.c2": "Tem certeza? Se você não baixou uma cópia, perderá tudo.", "bor.si": "Apagar tudo",
    "gen.ok": "OK", "gen.cancelar": "Cancelar", "gen.borrado": "Excluído", "gen.guardado": "Salvo ✓", "gen.guardadoPend": "Salvo em pendentes ✓", "gen.cambios": "Alterações salvas ✓",
    "gen.confirmarMov": "Excluir este lançamento? Não é possível desfazer.", "gen.errGuardar": "Não foi possível salvar: o armazenamento está cheio ou bloqueado.", "gen.borrar": "Excluir", "gen.editar": "Editar", "ret.nota": "Retirada do negócio", "an.anioAnio": "Ano contra ano", "an.mesAnio": "Mês a mês · {tipo}: {a} vs {b}", "an.catComp": "Categorias · {tipo}: {a} vs {b}", "an.compIng": "Receitas {la}: {a} · {lb}: {b}", "an.compGas": "Despesas {la}: {a} · {lb}: {b}", "an.nuevo": "novo",
  },
  fr: {
    "amb.personal": "Personnel", "amb.negocio": "Entreprise",
    "per.anterior": "Période précédente", "per.siguiente": "Période suivante", "per.mes": "Mois", "per.anio": "Année", "per.todo": "Tout l'historique",
    "nav.inicio": "Accueil", "nav.analisis": "Analyse", "nav.saldo": "Solde actuel", "nav.movs": "Opérations", "nav.pend": "En attente", "nav.ajustes": "Réglages", "fab.nuevo": "Nouvelle opération",
    "sal.titulo": "SOLDE ACTUEL", "sal.ayuda": "Revenus moins dépenses réalisées sur tout l’historique.", "sal.neto": "SOLDE CUMULÉ", "sal.ingresos": "REVENUS RÉALISÉS", "sal.gastos": "DÉPENSES RÉALISÉES", "sal.ambito": "Le total correspond au périmètre sélectionné.",
    "ini.resumen": "Résumé", "ini.saldo": "SOLDE", "ini.ganancia": "BÉNÉFICE", "ini.ingresos": "REVENUS", "ini.gastos": "DÉPENSES", "ini.tIngresos": "Revenus", "ini.tGastos": "Dépenses",
    "ini.sinIngresos": "Aucun revenu ce mois-ci.", "ini.sinGastos": "Aucune dépense ce mois-ci.", "ini.de": "sur {monto}", "ini.margen": "Marge {n}%",
    "ini.varVentas": "{flecha} {n}% de ventes vs mois précédent", "ini.varGastos": "{flecha} {n}% de dépenses vs mois précédent",
    "ale.cobroVenc.uno": "⚠ {n} encaissement en retard", "ale.cobroVenc.otros": "⚠ {n} encaissements en retard", "ale.pagoVenc.uno": "⚠ {n} paiement en retard", "ale.pagoVenc.otros": "⚠ {n} paiements en retard",
    "ale.cobroProx.uno": "⏰ {n} encaissement à échéance cette semaine", "ale.cobroProx.otros": "⏰ {n} encaissements à échéance cette semaine", "ale.pagoProx.uno": "⏰ {n} paiement à échéance cette semaine", "ale.pagoProx.otros": "⏰ {n} paiements à échéance cette semaine",
    "an.gastos": "🛒 Dépenses", "an.ingresos": "💲 Revenus", "an.ult6": "6 derniers mois", "an.mesAMes": "Mois par mois", "an.leyIng": "Revenus", "an.leyGas": "Dépenses",
    "an.clientes": "Meilleurs clients", "an.productos": "Ventes par produit", "an.comoPagas": "Comment vous payez", "an.comoCobras": "Comment vous êtes payé",
    "an.resumen": "Revenus {i} · Dépenses {g}", "an.sinMov": "Aucune opération sur cette période.", "an.sinMeses": "Aucune opération sur ces mois.", "an.sinDatos": "Aucune donnée sur cette période.",
    "an.donutG": "DÉPENSES", "an.donutI": "REVENUS", "an.donutAria": "Graphique circulaire par catégorie",
    "mov.titulo": "OPÉRATIONS", "mov.buscar": "Rechercher des opérations", "mov.filtros": "Filtres", "mov.uno": "{n} opération", "mov.otros": "{n} opérations",
    "mov.ninguno": "Aucune opération avec ces filtres.", "mov.editar": "Modifier l'opération", "mov.borrar": "Supprimer l'opération", "mov.ticket": "Voir le ticket",
    "pen.titulo": "EN ATTENTE", "pen.cobrar": "À encaisser", "pen.pagar": "À payer", "pen.total": "Total :", "pen.nada": "Rien en attente.", "pen.cobrado": "Encaissé", "pen.pagado": "Payé",
    "est.sinFecha": "Sans date", "est.vencido.uno": "en retard de {n} jour", "est.vencido.otros": "en retard de {n} jours", "est.hoy": "échéance aujourd'hui", "est.vence.uno": "échéance dans {n} jour", "est.vence.otros": "échéance dans {n} jours",
    "aj.titulo": "RÉGLAGES", "aj.categorias": "Catégories et budgets", "aj.idioma": "Langue", "aj.datos": "Importer et exporter", "aj.legal": "Mentions légales et confidentialité", "aj.borrar": "Supprimer toutes mes données", "aj.version": "MTECNO Dépenses · version 2",
    "idi.titulo": "Langue", "idi.auto": "Automatique (langue de l'appareil)", "idi.autoActual": "Automatique · {idioma}", "idi.ayuda": "Par défaut, l'application utilise la langue de votre appareil.",
    "frm.nuevo": "Nouvelle opération", "frm.editar": "Modifier l'opération", "frm.gasto": "Dépense", "frm.ingreso": "Revenu", "frm.monto": "Montant", "frm.nota": "Note (facultatif)", "frm.cliente": "Client/fourn.",
    "frm.clienteAria": "Client ou fournisseur", "frm.producto": "Produit", "frm.cat": "Catégorie", "frm.metodo": "Moyen de paiement", "frm.fecha": "Date", "frm.tipo": "Type", "frm.pendiente": "Reste à encaisser ou à payer",
    "frm.vence": "Échéance le", "frm.guardar": "Enregistrer", "frm.guardarCambios": "Enregistrer les modifications", "frm.borrar": "Supprimer l'opération", "frm.cerrar": "Fermer",
    "met.Efectivo": "Espèces", "met.Débito": "Débit", "met.Crédito": "Crédit", "met.Transferencia": "Virement",
    "esc.boton1": "📷 Scanner un ticket", "esc.boton2": "Choisir dans la galerie", "esc.ayuda": "La lecture se fait sur votre téléphone, sans internet. Elle peut se tromper : vérifiez toujours les données avant d'enregistrer.",
    "esc.guardarFoto": "Enregistrer la photo du ticket avec cette dépense", "esc.verTexto": "Voir le texte lu", "esc.fotoAlt": "Photo du ticket",
    "esc.preparandoFoto": "Préparation de la photo…", "esc.ajustando": "Ajustement de la taille de la photo…", "esc.leyendo": "Lecture du ticket… {p}%", "esc.preparandoLector": "Préparation du lecteur (plus long la première fois)…",
    "esc.sinTexto": "(aucun texte lu)", "esc.sinTotal": "Je n'ai pas trouvé le total : saisissez-le vous-même.", "esc.listo": "Terminé. Vérifiez le montant, la date et la catégorie avant d'enregistrer.",
    "esc.dudoso": "Je n'ai pas trouvé la ligne TOTAL : vérifiez bien le montant avant d'enregistrer.", "esc.errLector": "impossible de charger le lecteur de texte. Vérifiez que le dossier ocr est bien envoyé avec l'application.",
    "esc.errImagen": "impossible d'ouvrir l'image.", "esc.soloFotos": "Choisissez une photo (image).", "esc.errEscanear": "Impossible de scanner : {m}", "esc.desconocido": "erreur inconnue.",
    "esc.fotoNoDisp": "La photo de ce ticket n'est pas disponible sur cet appareil.", "esc.fotoNoAbre": "Impossible d'ouvrir la photo.", "esc.fotoNoGuarda": "Impossible d'enregistrer la photo",
    "fil.titulo": "Filtres", "fil.periodo": "Période", "fil.tipo": "Type", "fil.estado": "Statut", "fil.metodo": "Moyen de paiement", "fil.cats": "Catégories", "fil.limpiar": "Effacer", "fil.guardar": "Enregistrer",
    "fil.mes": "Mois", "fil.anio": "Année", "fil.todo": "Tout", "fil.todos": "Tous", "fil.ingresos": "Revenus", "fil.gastos": "Dépenses", "fil.concretados": "Réalisées", "fil.pendientes": "En attente", "fil.todas": "Toutes",
    "cat.titulo": "Catégories et budgets", "cat.ayuda": "Touchez l'icône pour la changer. Le budget est mensuel et s'affiche sur l'Accueil.", "cat.nueva": "Nouvelle catégorie", "cat.icono": "Icône (emoji)",
    "cat.presupuesto": "Budget mensuel (facultatif)", "cat.agregar": "Ajouter la catégorie", "cat.nombreAria": "Nom de la catégorie", "cat.iconoAria": "Icône", "cat.presAria": "Budget mensuel",
    "cat.cambiarIcono": "Changer l'icône", "cat.pedirIcono": "Saisissez un emoji pour « {nombre} »", "cat.presDe": "Budget de {nombre}", "cat.sinLimite": "Sans limite", "cat.borrar": "Supprimer",
    "cat.existe": "Cette catégorie existe déjà.", "cat.minima": "Il doit rester au moins une catégorie.", "cat.confirmarBorrar": "Supprimer la catégorie {nombre} ? Les opérations déjà enregistrées sont conservées.",
    "dat.titulo": "Importer et exporter", "dat.ayuda": "Exportez vos opérations vers un fichier CSV (il s'ouvre dans Excel ou Google Sheets) ou importez-en un avec vos revenus et dépenses notés.",
    "dat.exportar": "Exporter vers Excel (CSV)", "dat.importar": "Importer un fichier", "dat.plantilla": "Modèle à remplir", "dat.json": "Copie complète (JSON)", "dat.comoSummary": "À quoi doit ressembler le fichier ?",
    "dat.como1": "La première ligne contient les noms des colonnes. Les colonnes de base sont <b>Date</b> (jour/mois/année comme 31/12/2026, ou 2026-12-31), <b>Type</b> (Revenu ou Dépense) et <b>Montant</b>. Facultatives : Catégorie, Moyen, Note, Périmètre (Personnel ou Entreprise), Client ou fournisseur, Produit, Statut (En attente) et Échéance.",
    "dat.como2": "À la place de Type et Montant, vous pouvez utiliser deux colonnes : <b>Revenu</b> et <b>Dépense</b>. Sans Type, les montants positifs sont des revenus et les négatifs des dépenses. Séparateur virgule, point-virgule ou tabulation accepté. Les opérations en double ne sont pas dupliquées.",
    "csv.h.fecha": "Date", "csv.h.tipo": "Type", "csv.h.monto": "Montant", "csv.h.categoria": "Catégorie", "csv.h.metodo": "Moyen", "csv.h.nota": "Note", "csv.h.ambito": "Périmètre",
    "csv.h.cliente": "Client ou fournisseur", "csv.h.producto": "Produit", "csv.h.estado": "Statut", "csv.h.vence": "Échéance",
    "csv.v.ingreso": "Revenu", "csv.v.gasto": "Dépense", "csv.v.negocio": "Entreprise", "csv.v.personal": "Personnel", "csv.v.pendiente": "En attente", "csv.v.concretado": "Réalisée",
    "csv.sinDatos": "le fichier ne contient aucune donnée (il est vide ou n'a que les en-têtes).", "csv.muchas": "le fichier contient trop de lignes (maximum 20 000).",
    "csv.sinCols": "je n'ai pas trouvé les colonnes de base. La première ligne doit contenir au moins Date et Montant (ou Date, Revenu et Dépense).", "csv.fila": "Ligne {n} : {motivo}",
    "csv.e.fecha": "date invalide", "csv.e.monto": "montant vide ou invalide", "csv.e.chico": "montant trop petit", "csv.mas": "…et {n} de plus", "csv.nadaNuevo": "il n'y a aucune nouvelle opération à importer.",
    "csv.yaExistian": "{n} existaient déjà.", "csv.confirmar": "{n} opérations seront importées ({i} revenus et {g} dépenses).", "csv.omiteRep": "{n} existaient déjà et sont ignorées.", "csv.omiteErr": "{n} lignes avec des erreurs sont ignorées.",
    "csv.importar": "Importer ?", "csv.importarBtn": "Importer", "csv.importados": "{n} opérations importées ✓", "csv.omitidas": "{n} lignes ont été ignorées :", "csv.jsonRoto": "le fichier JSON est endommagé.",
    "csv.noCopia": "cela ne ressemble pas à une copie de cette application.", "csv.copiaOk": "Copie importée ✓", "csv.grande": "le fichier est trop volumineux (maximum 5 Mo).", "csv.noImport": "Impossible d'importer : {m}",
    "csv.invalido": "le fichier n'est pas valide.", "csv.sinMovs": "Il n'y a pas encore d'opérations à exporter.", "csv.descargado": "Fichier CSV téléchargé", "csv.ejemplo": "Exemple : supprimez cette ligne",
    "leg.titulo": "Mentions légales et confidentialité", "leg.antes": "Avant de commencer", "leg.lee": "Lisez et acceptez les conditions et la politique de confidentialité pour utiliser l'application.", "leg.acepto": "J'accepte les conditions et la politique de confidentialité",
    "leg.continuar": "Continuer", "leg.gracias": "Merci, c'est enregistré ✓", "leg.registro": "Vous avez accepté la version {v} le {fecha}.",
    "bor.c1": "TOUTES vos opérations, catégories et la preuve d'acceptation de cet appareil seront supprimées. Cette action est irréversible. Continuer ?", "bor.c2": "Êtes-vous sûr ? Si vous n'avez pas téléchargé de copie, vous perdrez tout.", "bor.si": "Tout supprimer",
    "gen.ok": "OK", "gen.cancelar": "Annuler", "gen.borrado": "Supprimé", "gen.guardado": "Enregistré ✓", "gen.guardadoPend": "Enregistré en attente ✓", "gen.cambios": "Modifications enregistrées ✓",
    "gen.confirmarMov": "Supprimer cette opération ? Cette action est irréversible.", "gen.errGuardar": "Impossible d'enregistrer : le stockage est plein ou bloqué.", "gen.borrar": "Supprimer", "gen.editar": "Modifier", "ret.nota": "Prélèvement sur l'entreprise", "an.anioAnio": "Année par année", "an.mesAnio": "Mois par mois · {tipo} : {a} vs {b}", "an.catComp": "Catégories · {tipo} : {a} vs {b}", "an.compIng": "Revenus {la} : {a} · {lb} : {b}", "an.compGas": "Dépenses {la} : {a} · {lb} : {b}", "an.nuevo": "nouveau",
  },
};

// Nombres de las categorías por defecto en cada idioma (en la app se guardan siempre con su nombre en español, para que los datos no cambien al cambiar de idioma)
const NOMBRES_CAT = {
  en: { "Comida": "Food", "Transporte": "Transport", "Hogar": "Home", "Salud": "Health", "Ocio": "Leisure", "Compras": "Shopping", "Otros": "Other", "Compra de alimentos": "Groceries", "Gasolina": "Fuel", "Alquiler": "Rent", "Gimnasio": "Gym", "Restaurante": "Restaurant", "Vacaciones": "Vacation", "Viajes": "Travel", "Regalo": "Gifts", "Inversiones": "Investments", "Ahorro": "Savings", "Entretenimiento": "Entertainment", "Café": "Coffee", "Internet": "Internet", "Taxi": "Taxi", "Salario": "Salary", "Sueldo": "Salary", "Ventas": "Sales", "Otros ingresos": "Other income", "Sueldos y cargas sociales": "Payroll & benefits", "Retiro del dueño": "Owner's draw", "Mercadería e insumos": "Inventory & supplies", "Repuestos y herramientas": "Parts & tools", "Alquiler del local": "Shop rent", "Servicios": "Utilities", "Publicidad y marketing": "Advertising & marketing", "Impuestos": "Taxes", "Honorarios": "Professional fees", "Comisiones bancarias": "Bank fees", "Transporte y envíos": "Transport & shipping", "Mantenimiento": "Maintenance", "Software y suscripciones": "Software & subscriptions", "Servicios prestados": "Services provided", "Cobro de deudas": "Debt collections", "Aporte de capital": "Capital contribution" },
  pt: { "Comida": "Alimentação", "Transporte": "Transporte", "Hogar": "Casa", "Salud": "Saúde", "Ocio": "Lazer", "Compras": "Compras", "Otros": "Outros", "Compra de alimentos": "Mercado", "Gasolina": "Combustível", "Alquiler": "Aluguel", "Gimnasio": "Academia", "Restaurante": "Restaurante", "Vacaciones": "Férias", "Viajes": "Viagens", "Regalo": "Presentes", "Inversiones": "Investimentos", "Ahorro": "Poupança", "Entretenimiento": "Entretenimento", "Café": "Café", "Internet": "Internet", "Taxi": "Táxi", "Salario": "Salário", "Sueldo": "Salário", "Ventas": "Vendas", "Otros ingresos": "Outras receitas", "Sueldos y cargas sociales": "Salários e encargos", "Retiro del dueño": "Retirada do dono", "Mercadería e insumos": "Mercadorias e insumos", "Repuestos y herramientas": "Peças e ferramentas", "Alquiler del local": "Aluguel do local", "Servicios": "Serviços", "Publicidad y marketing": "Publicidade e marketing", "Impuestos": "Impostos", "Honorarios": "Honorários", "Comisiones bancarias": "Tarifas bancárias", "Transporte y envíos": "Transporte e envios", "Mantenimiento": "Manutenção", "Software y suscripciones": "Software e assinaturas", "Servicios prestados": "Serviços prestados", "Cobro de deudas": "Cobrança de dívidas", "Aporte de capital": "Aporte de capital" },
  fr: { "Comida": "Alimentation", "Transporte": "Transport", "Hogar": "Maison", "Salud": "Santé", "Ocio": "Loisirs", "Compras": "Achats", "Otros": "Autres", "Compra de alimentos": "Courses", "Gasolina": "Carburant", "Alquiler": "Loyer", "Gimnasio": "Salle de sport", "Restaurante": "Restaurant", "Vacaciones": "Vacances", "Viajes": "Voyages", "Regalo": "Cadeaux", "Inversiones": "Investissements", "Ahorro": "Épargne", "Entretenimiento": "Divertissement", "Café": "Café", "Internet": "Internet", "Taxi": "Taxi", "Salario": "Salaire", "Sueldo": "Salaire", "Ventas": "Ventes", "Otros ingresos": "Autres revenus", "Sueldos y cargas sociales": "Salaires et charges", "Retiro del dueño": "Prélèvement du propriétaire", "Mercadería e insumos": "Marchandises et fournitures", "Repuestos y herramientas": "Pièces et outils", "Alquiler del local": "Loyer du local", "Servicios": "Services", "Publicidad y marketing": "Publicité et marketing", "Impuestos": "Impôts", "Honorarios": "Honoraires", "Comisiones bancarias": "Frais bancaires", "Transporte y envíos": "Transport et livraison", "Mantenimiento": "Maintenance", "Software y suscripciones": "Logiciels et abonnements", "Servicios prestados": "Services rendus", "Cobro de deudas": "Recouvrement de créances", "Aporte de capital": "Apport en capital" },
};

// Textos legales por idioma: [título en negrita, texto]. {contacto} se reemplaza por un espacio para tu contacto.
const LEGAL = {
  es: { contacto: "[agrega aquí tu correo o WhatsApp de contacto]", version: "Versión 2 del 3 de diciembre de 2026",
    terminos: { titulo: "Términos y condiciones", items: [
      ["Qué es esta app.", "MTECNO Gastos es una herramienta gratuita para llevar un registro personal y de negocio de tus gastos e ingresos. No es asesoría contable, impositiva ni financiera."],
      ["Tus datos son tuyos.", "Todo lo que cargas se guarda solo en este dispositivo. Puedes verlo, descargarlo y borrarlo cuando quieras desde Ajustes."],
      ["Tu responsabilidad.", "Eres responsable de la información que cargas, incluidos los datos de clientes o proveedores. Haz copias de seguridad: si borras los datos del navegador o pierdes el dispositivo, la información se pierde."],
      ["Sin garantías.", "La app se ofrece tal como está. La lectura automática de tickets puede equivocarse: revisa siempre los datos antes de guardar. Verifica los importes importantes. En la medida que la ley lo permita, MTECNO no responde por pérdidas derivadas de su uso."],
      ["Sin cobros ocultos.", "La app es gratuita, sin suscripciones ni cargos. Si algún día hubiera un plan de pago, se informaría antes con claridad, con aviso previo de cada renovación y una forma simple de cancelar."],
      ["Sin falsas promesas.", "No mostramos reseñas, contadores, logos de clientes ni sellos de certificación que no existan."],
      ["Cambios.", "Si estos términos cambian, te los mostraremos de nuevo para que los aceptes."],
      ["Contacto.", "Responsable: MTECNO. Contacto: {contacto}."] ] },
    privacidad: { titulo: "Política de privacidad", items: [
      ["Qué datos guarda.", "Solo los que cargas: monto, fecha, categoría, método de pago y notas; en modo Negocio, también cliente o proveedor y producto. Además, tus categorías, presupuestos, tu idioma y el registro de aceptación de estos términos. Si escaneas un ticket y eliges guardar su foto, se guarda una copia reducida de esa foto."],
      ["Para qué y por cuánto tiempo.", "Solo para mostrarte tus resúmenes y gráficos. Se conservan en tu dispositivo hasta que los borres."],
      ["Dónde se guardan.", "En el almacenamiento local de tu navegador o de la app instalada. No se envían a ningún servidor ni a terceros, y no hay cuentas de usuario. La lectura de tickets se hace dentro de tu dispositivo: la foto no sale de él."],
      ["Cookies y rastreo.", "No usamos cookies de seguimiento, analítica, publicidad ni rastreadores. Solo usamos el almacenamiento local y la memoria de la app para que funcione sin conexión. Si en el futuro se agregara analítica, esperaría a que la aceptes."],
      ["Marketing.", "No enviamos publicidad ni mensajes de marketing. Si algún día lo hiciéramos, pediríamos un permiso aparte y habría un enlace para darte de baja."],
      ["Tus derechos.", "Puedes ver tus datos en la app, descargarlos y borrarlos en Ajustes (Importar y exportar, y Borrar todos mis datos). Si estás en Argentina, también tienes los derechos de acceso, rectificación y supresión de la Ley 25.326 de Protección de Datos Personales."],
      ["Datos de terceros.", "Si cargas nombres de clientes o proveedores, hazlo solo si los necesitas y con derecho a hacerlo. Carga solo los datos que necesitas: cada dato de más es un riesgo."],
      ["Cambios.", "Si esta política cambia, te la mostraremos de nuevo para que la aceptes."] ] } },
  en: { contacto: "[add your contact email or WhatsApp here]", version: "Version 2 of December 3, 2026",
    terminos: { titulo: "Terms and conditions", items: [
      ["What this app is.", "MTECNO Expenses is a free tool to keep a personal and business record of your expenses and income. It is not accounting, tax or financial advice."],
      ["Your data is yours.", "Everything you enter is stored only on this device. You can view, download and delete it whenever you want from Settings."],
      ["Your responsibility.", "You are responsible for the information you enter, including customer or supplier data. Make backups: if you clear your browser data or lose your device, the information is lost."],
      ["No warranties.", "The app is provided as is. Automatic receipt reading can make mistakes: always check the data before saving. Verify important amounts. To the extent permitted by law, MTECNO is not liable for losses arising from its use."],
      ["No hidden charges.", "The app is free, with no subscriptions or fees. If a paid plan is ever offered, you will be told clearly beforehand, with notice before each renewal and a simple way to cancel."],
      ["No false promises.", "We do not show reviews, counters, customer logos or certification seals that do not exist."],
      ["Changes.", "If these terms change, we will show them to you again so you can accept them."],
      ["Contact.", "Responsible party: MTECNO. Contact: {contacto}."] ] },
    privacidad: { titulo: "Privacy policy", items: [
      ["What data it stores.", "Only what you enter: amount, date, category, payment method and notes; in Business mode, also customer or supplier and product. Also your categories, budgets, your language and the record of acceptance of these terms. If you scan a receipt and choose to save its photo, a reduced copy of that photo is stored."],
      ["What for and for how long.", "Only to show you your summaries and charts. They are kept on your device until you delete them."],
      ["Where it is stored.", "In the local storage of your browser or the installed app. Nothing is sent to any server or third party, and there are no user accounts. Receipt reading happens inside your device: the photo never leaves it."],
      ["Cookies and tracking.", "We do not use tracking, analytics or advertising cookies, nor trackers. We only use local storage and the app's cache so that it works offline. If analytics were ever added, it would wait for your consent."],
      ["Marketing.", "We do not send advertising or marketing messages. If we ever did, we would ask for separate permission and provide an unsubscribe link."],
      ["Your rights.", "You can view your data in the app, download it and delete it in Settings (Import and export, and Delete all my data). If you are in Argentina, you also have the rights of access, rectification and deletion under Law 25,326 on Personal Data Protection."],
      ["Third-party data.", "If you enter names of customers or suppliers, do so only if you need them and are entitled to. Enter only the data you need: every extra piece of data is a risk."],
      ["Changes.", "If this policy changes, we will show it to you again so you can accept it."] ] } },
  pt: { contacto: "[adicione aqui seu e-mail ou WhatsApp de contato]", version: "Versão 2 de 3 de dezembro de 2026",
    terminos: { titulo: "Termos e condições", items: [
      ["O que é este app.", "O MTECNO Gastos é uma ferramenta gratuita para manter um registro pessoal e do negócio das suas despesas e receitas. Não é consultoria contábil, tributária nem financeira."],
      ["Seus dados são seus.", "Tudo o que você cadastra fica salvo apenas neste dispositivo. Você pode ver, baixar e apagar quando quiser em Ajustes."],
      ["Sua responsabilidade.", "Você é responsável pelas informações que cadastra, inclusive dados de clientes ou fornecedores. Faça cópias de segurança: se você apagar os dados do navegador ou perder o dispositivo, as informações serão perdidas."],
      ["Sem garantias.", "O app é oferecido como está. A leitura automática de recibos pode errar: confira sempre os dados antes de salvar. Verifique os valores importantes. Na medida permitida por lei, a MTECNO não responde por perdas decorrentes do uso."],
      ["Sem cobranças ocultas.", "O app é gratuito, sem assinaturas nem taxas. Se um dia houver um plano pago, você será informado antes com clareza, com aviso prévio de cada renovação e uma forma simples de cancelar."],
      ["Sem falsas promessas.", "Não exibimos avaliações, contadores, logos de clientes nem selos de certificação que não existam."],
      ["Alterações.", "Se estes termos mudarem, vamos exibi-los novamente para você aceitar."],
      ["Contato.", "Responsável: MTECNO. Contato: {contacto}."] ] },
    privacidad: { titulo: "Política de privacidade", items: [
      ["Quais dados guarda.", "Somente os que você cadastra: valor, data, categoria, forma de pagamento e notas; no modo Negócio, também cliente ou fornecedor e produto. Além disso, suas categorias, orçamentos, seu idioma e o registro de aceite destes termos. Se você escanear um recibo e escolher salvar a foto, uma cópia reduzida dela é guardada."],
      ["Para que e por quanto tempo.", "Somente para mostrar seus resumos e gráficos. Ficam no seu dispositivo até você apagá-los."],
      ["Onde ficam guardados.", "No armazenamento local do seu navegador ou do app instalado. Nada é enviado a servidores nem a terceiros, e não há contas de usuário. A leitura de recibos é feita dentro do seu dispositivo: a foto não sai dele."],
      ["Cookies e rastreamento.", "Não usamos cookies de rastreamento, análise ou publicidade, nem rastreadores. Usamos apenas o armazenamento local e a memória do app para que funcione sem conexão. Se no futuro houver análise de uso, ela esperaria o seu consentimento."],
      ["Marketing.", "Não enviamos publicidade nem mensagens de marketing. Se um dia enviássemos, pediríamos uma permissão separada e haveria um link para cancelar."],
      ["Seus direitos.", "Você pode ver seus dados no app, baixá-los e apagá-los em Ajustes (Importar e exportar, e Apagar todos os meus dados). Se você está na Argentina, também tem os direitos de acesso, retificação e exclusão da Lei 25.326 de Proteção de Dados Pessoais."],
      ["Dados de terceiros.", "Se você cadastrar nomes de clientes ou fornecedores, faça-o somente se precisar e tiver o direito de fazê-lo. Cadastre só os dados de que precisa: cada dado a mais é um risco."],
      ["Alterações.", "Se esta política mudar, vamos exibi-la novamente para você aceitar."] ] } },
  fr: { contacto: "[ajoutez ici votre e-mail ou WhatsApp de contact]", version: "Version 2 du 3 décembre 2026",
    terminos: { titulo: "Conditions d'utilisation", items: [
      ["Ce qu'est cette application.", "MTECNO Dépenses est un outil gratuit pour tenir un registre personnel et professionnel de vos dépenses et revenus. Ce n'est pas un conseil comptable, fiscal ni financier."],
      ["Vos données vous appartiennent.", "Tout ce que vous saisissez est enregistré uniquement sur cet appareil. Vous pouvez le consulter, le télécharger et le supprimer quand vous voulez depuis les Réglages."],
      ["Votre responsabilité.", "Vous êtes responsable des informations que vous saisissez, y compris les données de clients ou de fournisseurs. Faites des sauvegardes : si vous effacez les données du navigateur ou perdez l'appareil, les informations sont perdues."],
      ["Sans garantie.", "L'application est fournie telle quelle. La lecture automatique des tickets peut se tromper : vérifiez toujours les données avant d'enregistrer. Vérifiez les montants importants. Dans la mesure permise par la loi, MTECNO n'est pas responsable des pertes liées à son utilisation."],
      ["Aucun frais caché.", "L'application est gratuite, sans abonnement ni frais. Si une offre payante existait un jour, elle serait annoncée clairement à l'avance, avec un préavis avant chaque renouvellement et un moyen simple de résilier."],
      ["Pas de fausses promesses.", "Nous n'affichons pas d'avis, de compteurs, de logos de clients ni de labels de certification qui n'existent pas."],
      ["Modifications.", "Si ces conditions changent, nous vous les présenterons à nouveau pour que vous les acceptiez."],
      ["Contact.", "Responsable : MTECNO. Contact : {contacto}."] ] },
    privacidad: { titulo: "Politique de confidentialité", items: [
      ["Quelles données sont conservées.", "Uniquement celles que vous saisissez : montant, date, catégorie, moyen de paiement et notes ; en mode Entreprise, aussi le client ou fournisseur et le produit. Ainsi que vos catégories, budgets, votre langue et la preuve d'acceptation de ces conditions. Si vous scannez un ticket et choisissez d'enregistrer sa photo, une copie réduite de cette photo est conservée."],
      ["Pourquoi et combien de temps.", "Uniquement pour afficher vos résumés et graphiques. Elles restent sur votre appareil jusqu'à ce que vous les supprimiez."],
      ["Où elles sont conservées.", "Dans le stockage local de votre navigateur ou de l'application installée. Rien n'est envoyé à un serveur ni à des tiers, et il n'y a pas de comptes utilisateur. La lecture des tickets se fait dans votre appareil : la photo n'en sort pas."],
      ["Cookies et suivi.", "Nous n'utilisons pas de cookies de suivi, d'analyse ou de publicité, ni de traceurs. Nous utilisons seulement le stockage local et la mémoire de l'application pour qu'elle fonctionne hors ligne. Si une analyse d'usage était ajoutée un jour, elle attendrait votre accord."],
      ["Marketing.", "Nous n'envoyons ni publicité ni messages marketing. Si cela arrivait, nous demanderions une autorisation distincte et il y aurait un lien de désabonnement."],
      ["Vos droits.", "Vous pouvez consulter vos données dans l'application, les télécharger et les supprimer dans les Réglages (Importer et exporter, et Supprimer toutes mes données). Si vous êtes en Argentine, vous disposez aussi des droits d'accès, de rectification et de suppression de la loi 25.326 sur la protection des données personnelles."],
      ["Données de tiers.", "Si vous saisissez des noms de clients ou de fournisseurs, faites-le seulement si vous en avez besoin et le droit de le faire. Ne saisissez que les données nécessaires : chaque donnée en trop est un risque."],
      ["Modifications.", "Si cette politique change, nous vous la présenterons à nouveau pour que vous l'acceptiez."] ] } },
};

const IDIOMAS = { es: { nombre: "Español", locale: "es-AR" }, en: { nombre: "English", locale: "en" }, pt: { nombre: "Português", locale: "pt-BR" }, fr: { nombre: "Français", locale: "fr" } }; // Idiomas disponibles (con su nombre en su propio idioma)
const CLAVE_IDIOMA = "idioma_v1"; // Nombre bajo el que se guarda el idioma elegido

function detectarIdioma() { // Idioma del dispositivo: el primero de su lista que la app tenga; si ninguno, inglés
  const lista = [...(navigator.languages || []), navigator.language].filter(Boolean); // Idiomas del dispositivo, en orden de preferencia
  for (const l of lista) { const base = String(l).toLowerCase().split("-")[0]; if (TEXTOS[base]) return base; } // Primer idioma disponible
  return "en"; // Si no hay ninguno, inglés
} // Fin de detectarIdioma

let idiomaElegido = "auto"; // Lo que eligió la persona: "auto" (idioma del dispositivo) o un código
try { const v = JSON.parse(localStorage.getItem(CLAVE_IDIOMA)); if (TEXTOS[v]) idiomaElegido = v; } catch {} // Lee la elección guardada
let idioma = idiomaElegido === "auto" ? detectarIdioma() : idiomaElegido; // Idioma que se usa ahora

const localeActual = () => IDIOMAS[idioma].locale; // Código de idioma para dar formato a números y fechas
function t(clave, vars) { // Devuelve el texto de una clave en el idioma actual (con {variables} reemplazadas)
  let s = (TEXTOS[idioma] && TEXTOS[idioma][clave]) ?? TEXTOS.es[clave] ?? clave; // Texto en el idioma actual, o en español, o la clave
  if (vars) for (const k in vars) s = s.split("{" + k + "}").join(vars[k]); // Reemplaza cada {variable}
  return s; // Devuelve el texto
} // Fin de t
const tn = (clave, n, vars = {}) => t(clave + (n === 1 ? ".uno" : ".otros"), { n, ...vars }); // Texto con singular o plural según la cantidad
const nombreCat = (n) => (NOMBRES_CAT[idioma] && NOMBRES_CAT[idioma][n]) || n; // Nombre de una categoría en el idioma actual (las tuyas se muestran como las escribiste)
const nombreMetodo = (m) => TEXTOS[idioma]["met." + m] || m; // Nombre de un método de pago en el idioma actual
const NOMBRES_INVERSOS = (() => { const m = {}; for (const l in NOMBRES_CAT) for (const k in NOMBRES_CAT[l]) if (k !== "Sueldo") m[NOMBRES_CAT[l][k].toLowerCase()] = k; return m; })(); // De cualquier idioma al nombre guardado (en español). "Sueldo" es un nombre antiguo: se muestra traducido pero no se usa para reconocer
function canonCat(txt) { // Convierte un nombre de categoría (en cualquier idioma) al nombre con el que se guarda
  const s = String(txt).trim(), l = s.toLowerCase(); // Texto y su versión en minúsculas
  if (NOMBRES_INVERSOS[l]) return NOMBRES_INVERSOS[l]; // Si es el nombre traducido de una categoría por defecto
  const conocidas = [...catsPersonal.map((c) => c.nombre), ...catsNegocio.map((c) => c.nombre), ...categorias.map((c) => c.nombre), ...INGRESOS, ...INGRESOS_NEG]; // Categorías que ya existen (de Personal y de Negocio)
  return conocidas.find((n) => n.toLowerCase() === l) || s; // La existente (sin importar mayúsculas) o el texto tal cual
} // Fin de canonCat
function mesCorto(i) { // Nombre corto de un mes (0 = enero) en el idioma actual
  const m = new Date(2026, i, 1).toLocaleDateString(localeActual(), { month: "short" }).replace(".", ""); // Mes corto sin punto
  return m.charAt(0).toUpperCase() + m.slice(1); // Con la primera letra en mayúscula
} // Fin de mesCorto

function traducirHtml() { // Pone en el idioma actual todos los textos fijos de la pantalla
  document.documentElement.lang = idioma; // Idioma de la página
  document.querySelectorAll("[data-i18n]").forEach((e) => { e.textContent = t(e.dataset.i18n); }); // Textos
  document.querySelectorAll("[data-i18n-html]").forEach((e) => { e.innerHTML = t(e.dataset.i18nHtml); }); // Textos con negritas (solo de este archivo, no de la persona)
  for (const [ds, attr] of [["i18nPh", "placeholder"], ["i18nAria", "aria-label"], ["i18nAlt", "alt"], ["i18nTitle", "title"]]) document.querySelectorAll("[data-" + ds.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()) + "]").forEach((e) => e.setAttribute(attr, t(e.dataset[ds]))); // Placeholders, aria-label, alt y title
} // Fin de traducirHtml

function elegirIdioma(codigo) { // Cambia el idioma de la app ("auto" = el del dispositivo)
  idiomaElegido = codigo; // Guarda la elección
  try { localStorage.setItem(CLAVE_IDIOMA, JSON.stringify(codigo)); } catch {} // La recuerda en el navegador
  idioma = codigo === "auto" ? detectarIdioma() : codigo; // Calcula el idioma a usar
  traducirHtml(); // Traduce los textos fijos
  if (typeof alCambiarIdioma === "function") alCambiarIdioma(); // vistas.js vuelve a dibujar lo demás
} // Fin de elegirIdioma

traducirHtml(); // Traduce la pantalla al abrir la app
