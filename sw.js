const CACHE = "gastos-v14"; // Copia de la app; súbelo de número cada vez que cambies archivos
const CACHE_OCR = "gastos-ocr-v1"; // Copia aparte del lector de tickets (pesa ~10 MB): no se borra al actualizar la app
const ARCHIVOS = ["./", "index.html", "estilos.css", "idiomas.js", "app.js", "archivos.js", "vistas.js", "escaner.js", "manifest.json", "icono-192.png", "icono-512.png", "icono-maskable-512.png", "logo-splash.jpg", "logo-header.jpg"]; // Archivos que se guardan para usar sin internet

self.addEventListener("install", (e) => { // Se ejecuta al instalar el service worker
  self.skipWaiting(); // La versión nueva no espera a que cierres la app
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(ARCHIVOS.map((a) => c.add(a).catch(() => {}))))); // Guarda cada archivo; si uno falta, no impide guardar los demás
}); // Fin del evento

self.addEventListener("activate", (e) => { // Se ejecuta al activarse
  e.waitUntil(caches.keys().then((claves) => Promise.all( // Revisa las copias guardadas
    claves.filter((k) => k.startsWith("gastos-") && k !== CACHE && k !== CACHE_OCR).map((k) => caches.delete(k)) // Borra solo versiones viejas de esta app; respeta cachés de otras apps del mismo origen
  )).then(() => self.clients.claim())); // Toma el control de la app abierta
}); // Fin del evento

self.addEventListener("fetch", (e) => { // Se ejecuta cada vez que la app pide un archivo
  if (e.request.method !== "GET") return; // Solo guarda y responde pedidos de lectura
  const esOcr = new URL(e.request.url).pathname.includes("/ocr/"); // ¿Es un archivo del lector de tickets?
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((resp) => { // Usa la copia guardada; si no existe, va a internet
    if (esOcr && resp.ok) { const copia = resp.clone(); caches.open(CACHE_OCR).then((c) => c.put(e.request, copia)); } // Guarda el archivo del lector para la próxima vez
    return resp; // Devuelve la respuesta
  }))); // Fin de respondWith
}); // Fin del evento
