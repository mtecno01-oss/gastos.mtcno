# MTECNO Gastos

Aplicación web progresiva (PWA) para registrar ingresos y gastos personales o de un negocio. Funciona en español, inglés, portugués y francés, y puede utilizarse sin conexión después de la primera carga. El escaneo de tickets se procesa en el dispositivo.

## Usar la aplicación

Cuando termine la publicación, abre **[MTECNO Gastos](https://mtecno01-oss.github.io/gastos.mtcno/)** desde un navegador actualizado. Para instalarla no hace falta descargar un APK:

- **Android:** abre el enlace en Chrome y elige **Instalar aplicación** o **Agregar a pantalla principal** en el menú del navegador.
- **iPhone/iPad:** abre el enlace en Safari, toca **Compartir** y selecciona **Agregar a pantalla de inicio**.
- **Computadora:** usa Chrome o Edge y el botón **Instalar** de la barra de direcciones, si aparece. También puedes abrir la web normalmente.

La instalación como aplicación y el modo sin conexión requieren que el sitio se sirva por HTTPS; GitHub Pages lo proporciona.

## Tus datos

Los movimientos se guardan localmente en el navegador y dispositivo que utilizas; no se envían a una cuenta ni se sincronizan automáticamente entre el celular y la computadora. Para llevar los datos de un dispositivo a otro, usa **Ajustes → Importar y exportar → Copia completa (JSON)** y luego importa esa copia en el otro dispositivo. Conserva una copia de respaldo: borrar los datos del navegador puede borrar también los movimientos guardados allí.

## Publicación

El workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) publica la carpeta raíz en GitHub Pages cada vez que se actualiza la rama `main`, y también permite iniciar una publicación manualmente desde **Actions**. El código fuente puede consultarse y descargarse desde este repositorio público.

## Reconocimientos

El motor OCR Tesseract.js y los datos de idioma incluidos en `ocr/` se distribuyen con sus licencias correspondientes; consulta `ocr/LEEME.txt` y `ocr/LICENCIA-Apache-2.0.txt`.
