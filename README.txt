# Dreaming Moon — Regalo de Navidad

Página navideña estática para GitHub Pages.

## Archivos
- `index.html`: estructura y contenido.
- `css/style.css`: diseño adaptable para computadora y celular.
- `js/script.js`: música, carta desplegable, Phoverbius y regalos interactivos.
- `assets/music/`: aquí va la canción MP3.

## Añadir la canción
1. Coloca el archivo de la primera canción elegida dentro de `assets/music/`.
2. Renómbralo exactamente a `christmas-song.mp3`.
3. Si el archivo tiene otro nombre y quieres conservarlo, cambia el nombre en `index.html`, en la línea del `<source src="assets/music/christmas-song.mp3">`.

La música no se reproduce automáticamente: el visitante debe pulsar **Activar música**.

## Publicar en GitHub Pages
1. Descomprime la carpeta.
2. Sube el contenido de `Dreaming-Moon-Navidad` a tu repositorio (manteniendo las carpetas `css`, `js` y `assets`).
3. En GitHub abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Elige la rama `main` y la carpeta `/ (root)`, y guarda.
6. Espera a que GitHub Pages publique el sitio.

Si tu repositorio ya tiene una página, haz una copia de seguridad antes de reemplazar archivos.

## Personalización
- Los cinco Phoverbius y los seis regalos están en `js/script.js`.
- La carta del administrador está en `index.html` y se dejó tal como fue compartida.
- Los colores principales se editan al inicio de `css/style.css`, dentro de `:root`.
