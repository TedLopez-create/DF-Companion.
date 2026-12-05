# DF Companion

PWA en español para Dead Frontier. Incluye catálogo inicial de categorías de armas, familias de armaduras, jefes, horario de Boss Nests, reloj UTC-5 y calculadora orientativa de builds.

## Publicar gratis en GitHub Pages
1. Crea un repositorio público llamado `df-companion`.
2. Sube `index.html`, `data.js`, `app.js`, `manifest.webmanifest`, `sw.js` y este README a la raíz.
3. En GitHub abre Settings → Pages.
4. En Build and deployment elige Deploy from a branch, branch `main`, folder `/ (root)`.
5. Guarda y espera la URL publicada.
6. Abre la URL con Chrome en Android → menú ⋮ → Instalar aplicación / Añadir a pantalla principal.

## Archivos
- `index.html`: interfaz y estilos.
- `data.js`: base de datos editable.
- `app.js`: navegación, filtros, temporizadores y Build Lab.
- `manifest.webmanifest`: instalación PWA.
- `sw.js`: caché offline.

## Datos en vivo
El BossMap externo se enlaza a DFProfiler. No se inventan posiciones ni se finge una conexión al servidor. La integración real requiere una API pública estable/permitida y debe respetar las condiciones del juego y del proveedor.

## Precisión
Los valores de objetos cambian. Las familias, mecánicas y ciclos deben contrastarse con la wiki y el juego antes de completar estadísticas individuales.
