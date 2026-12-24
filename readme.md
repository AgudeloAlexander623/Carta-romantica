# Carta romántica

Una carta digital pequeña para regalar: abres la página, pulsas «Abrir Carta 💌» y el mensaje se va escribiendo solo. Cuando termina, aparece un botón para ver tres fotos. Está hecha con HTML, CSS y JavaScript sin librerías, así que no hay que instalar nada.

## Lo que hay hoy

- Una portada con el título y el botón de abrir.
- La carta, que se escribe letra por letra y muestra un cursor mientras avanza.
- Una galería de tres fotos, con botones para volver a la carta o empezar de nuevo.
- Un botón flotante (🎵) para reproducir o pausar música en bucle.
- Corazones subiendo de fondo y tarjetas con efecto de vidrio.
- Un ajuste en el CSS para que se vea bien en móviles.

## Cómo abrirla

Basta con abrir `index.html` en el navegador. Si prefieres servirla desde local, puedes ejecutar `python3 -m http.server` en esta carpeta y entrar en `http://localhost:8000`.

## Cómo personalizarla

Lo normal es tocar solo tres cosas:

1. **El texto.** Está en `letterText`, al principio de `script.js`. Es un string con saltos de línea: cambia ahí el mensaje y la firma. Si quieres que escriba más rápido o más lento, modifica el `50` de `setTimeout(typeWriter, 50)` (milisegundos por carácter).
2. **Las fotos.** `index.html` busca `images/photo1.jpg`, `images/photo2.jpg` y `images/photo3.jpg`. Esa carpeta aún no está; mientras no pongas fotos, cada hueco muestra un marcador rosa que dice «Agrega tu foto».
3. **La canción.** El `<audio>` apunta a `music/song.mp3`, que tampoco está incluido. Los navegadores bloquean el audio automático, por eso la música intenta arrancar al pulsar «Abrir Carta» y también se puede activar con el botón 🎵.

Los colores, el degradado de fondo y los tamaños están en `styles.css`. Las fuentes (Dancing Script y Poppins) se cargan desde Google Fonts en `index.html`, así que sin conexión se verán con las fuentes por defecto del navegador.

## Lo que falta

Esta es una primera versión y todavía hay trabajo por delante:

- Elegir las fotos y la canción, y decidir si la música se queda o no.
- Ordenar las carpetas: hay `src/` (con `assets/`, `data/` y `modules/`) y `styles/` vacías que ahora mismo no se usan.
- Repasar detalles de la galería y de accesibilidad de los botones.

## Archivos

```
.
├── index.html   → estructura de las tres pantallas y del reproductor
├── styles.css   → estilos, animaciones y media query
├── script.js    → texto de la carta, efecto de escritura y navegación
└── readme.md
```
