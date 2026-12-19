# Invitación de boda — Shirley & Osmar

Invitación web estática con HTML, CSS y JavaScript, responsive y lista para GitHub Pages.

## Estructura
- `index.html`: contenido y secciones de la invitación.
- `styles.css`: paleta refinada en oliva, durazno, lavanda, rosa pastel y marfil; diseño adaptable y animaciones.
- `script.js`: apertura animada del sobre, reveal al desplazarse, cuenta regresiva, música y confirmación por WhatsApp.
- `assets/music/musica.mp3`: coloca aquí el archivo de música de fondo (debe llamarse `musica.mp3`).
- `assets/images/`: puedes agregar aquí las fotografías reales.

## Cambiar imágenes de ejemplo
Las imágenes actuales se cargan desde Unsplash como referencia. Para usar fotografías propias, guárdalas en `assets/images/` y cambia el `src` correspondiente en `index.html` por una ruta local, por ejemplo:

```html
<img src="assets/images/pareja-1.jpg" alt="Shirley y Osmar">
```

## Música
Agrega tu canción en `assets/music/musica.mp3`. La reproducción se inicia al hacer clic en “Abrir invitación”, respetando las restricciones de reproducción automática de los navegadores. El botón flotante permite pausar o reanudar.

## WhatsApp
El número de confirmación ya está configurado en `script.js`: `51953211384` (formato internacional, sin + ni espacios). El botón abre WhatsApp con un mensaje precargado.

## Publicar con GitHub Pages
1. Crea un repositorio público en GitHub y sube todos los archivos y carpetas.
2. Abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**.
4. Selecciona la rama `main` y la carpeta `/ (root)`, luego guarda.
5. Espera la publicación y abre la URL que GitHub muestre en Pages.

La invitación no requiere servidor ni base de datos. Las fuentes e imágenes externas necesitan conexión a internet.
