# Práctica 24 

**Nombre:** Nicolas Becerra Muro
**ID:** 252101

## Preguntas

### 1. ¿Cuáles son los tres requisitos de una PWA y qué hace cada uno?

- **Manifiesto (`manifest.webmanifest`):** es un JSON con el nombre, los íconos, los colores y la forma de abrir la app (`display: standalone`, `start_url`). Con él el navegador sabe cómo mostrar la app instalada: su nombre, su ícono, sin la barra del navegador y con qué color de arranque.
- **Service worker (`sw.js`):** es un script que el navegador instala aparte de la página y que se pone en medio de cada petición. Guarda en caché los archivos de la app y decide si responde desde la red o desde lo guardado, lo que permite abrir la app sin internet.
- **HTTPS:** es la conexión segura (o `localhost` mientras se desarrolla). El navegador solo registra service workers e instala PWAs en contextos seguros, porque un service worker intercepta todo el tráfico de la app y no debe poder ser manipulado.

Si falta uno de los tres, el navegador no ofrece instalar la app.

### 2. ¿Qué archivos generó `vite-plugin-pwa` en `dist/` y para qué sirve cada uno?

- **`manifest.webmanifest`:** el bloque `manifest` de `vite.config.ts` convertido en JSON. Es lo que lee el navegador para instalar la app.
- **`sw.js`:** el service worker que escribió Workbox con la configuración de `workbox` (precache, `NetworkFirst` y `CacheFirst`).
- **`workbox-xxxx.js`:** la librería Workbox de la que depende `sw.js` para el precache y las estrategias.
- **`registerSW.js`:** hace el paso de registro, `navigator.serviceWorker.register('/sw.js')`.
- **`index.html`:** el mismo de la app, ahora con `<link rel="manifest">` y el `<script src="/registerSW.js">`.

### 3. ¿Por qué las clases usan `NetworkFirst` y las imágenes `CacheFirst`?

Las clases son datos que cambian (los lugares disponibles suben y bajan con cada inscripción), por eso conviene pedirlas primero a la red para mostrar el dato más reciente y usar lo guardado solo si no hay conexión o la red tarda más de 4 segundos. Las imágenes casi nunca cambian, así que conviene responder primero desde lo guardado: carga más rápido, ahorra datos y funciona sin red; solo se va a la red la primera vez que se pide cada imagen.

### 4. ¿Por qué en `npm run dev` no hay service worker?

Porque `vite-plugin-pwa` genera el service worker y el manifiesto durante el build, y el servidor de desarrollo no ejecuta ese paso. Además, un service worker guardaría archivos en caché y serviría versiones viejas mientras se programa, así que los cambios no se verían al guardar. Por eso la PWA se prueba con `npm run build` y `npm run preview`.

### 5. ¿Qué diferencia hay entre una PWA y una aplicación híbrida?

Una PWA es una página web que el navegador instala: se distribuye por una URL, se actualiza sola al desplegar una versión nueva, no pasa por tiendas de aplicaciones y solo accede a lo que el navegador permite (compartir, vibrar, caché). Una aplicación híbrida (Ionic, Cordova, Capacitor) empaqueta código web dentro de un contenedor nativo (WebView) que se compila como `.apk` o `.ipa`, se publica en una tienda y se instala desde ahí. Puede acceder a más funciones del dispositivo mediante plugins nativos, pero requiere compilar, publicar y actualizar por tienda.

## Evidencias

En `evidencias`