# PWA Shell — CasaAmor

Wrapper PWA estático para hostear en GitHub Pages (o cualquier hosting estático). Resuelve la limitación de Apps Script para "Instalar app" con ícono custom en Android.

## Cómo funciona

1. El shell vive en una URL pública (ej: `https://USUARIO.github.io/casaamor/`).
2. Esa URL tiene un manifest.json + service worker → Chrome la reconoce como PWA real instalable.
3. Al abrir el shell, un iframe a pantalla completa carga la Web App de Apps Script.
4. El usuario ve la app igual que antes, pero ahora con el ícono CasaAmor real en el home del celular.

## Archivos

- `index.html` — Página shell que iframe-embebe la URL de Apps Script.
- `manifest.json` — Manifest PWA con name, short_name, theme_color, e iconos.
- `sw.js` — Service worker mínimo (requerido por Chrome para detectar "instalable").
- `icon-192.png`, `icon-512.png` — Íconos PWA (192 y 512 px).
- `apple-touch-icon-180.png` — Ícono iOS.
- `favicon-32.png` — Ícono de pestaña.

## Setup en GitHub Pages

1. **Crear repo público** en GitHub: nombre sugerido `casaamor-app` (o el que prefieras).
2. **Subir los 6 archivos** de esta carpeta al root del repo (drag & drop en la web de GitHub o vía git clone + push).
3. **Activar GitHub Pages**:
   - En el repo → Settings → Pages.
   - Source: "Deploy from a branch".
   - Branch: `main` / folder: `/ (root)`.
   - Guardar. En 1-2 minutos GitHub publica el sitio.
4. **Conseguir la URL**: GitHub te muestra una URL tipo `https://TUUSUARIO.github.io/casaamor-app/`.
5. **Abrir esa URL en Chrome del celu** → menú ⋮ → **"Instalar app"** (no "Crear acceso directo" — debería decir "Instalar app" porque ahora cumple los criterios de PWA).
6. Listo: queda un ícono CasaAmor en el home, abre full-screen y carga la app.

## Cambiar el logo

1. Re-correr `python iconos/regenerar_iconos_real.py` con el nuevo JPG/PNG fuente.
2. Copiar los PNGs de `iconos/` a `pwa-shell/`.
3. Commit + push al repo → GitHub Pages auto-redespliega en 1-2 minutos.
4. En el celu: desinstalar la app vieja → recargar la URL → reinstalar.

## Si el ícono no aparece tras instalar

- Verificar que la URL de GitHub Pages carga `manifest.json` (abrir `https://TUUSUARIO.github.io/casaamor-app/manifest.json` directo).
- Limpiar caché de Chrome del sitio (Configuración → Privacidad → Borrar datos).
- Desinstalar y reinstalar.
