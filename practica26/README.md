# Práctica 26 

**Nombre:** Nicolas Becerra Muro
**ID:** 252101

## Preguntas

### 1. ¿Qué hace Ionic y qué hace Capacitor? ¿Por qué se necesitan los dos?

**Ionic** es una librería de componentes (`<ion-header>`, `<ion-button>`, `<ion-input>`…) que hace que la página web se vea como una app de teléfono. Solo se ocupa de la vista. **Capacitor** es la herramienta que mete esa web dentro de una app nativa de Android (o iOS), la empaqueta como APK y da acceso a funciones del teléfono mediante plugins, como la cámara (`@capacitor/camera`) y el almacenamiento (`@capacitor/preferences`). Se necesitan los dos porque hacen cosas distintas: Ionic solo dibuja la interfaz, pero no puede instalarse como app ni usar la cámara, y Capacitor genera la app y da acceso al hardware, pero no ofrece componentes visuales. Angular pone la lógica, Ionic el aspecto y Capacitor la app instalable.

### 2. ¿Qué hace `Preferences.set` en el navegador y qué hace en Android?

`Preferences.set` guarda un valor de texto asociado a una llave. En el navegador usa `localStorage`, con la llave `CapacitorStorage.credencial`, que se puede ver en DevTools → Application → Local Storage. En Android usa el almacenamiento propio de la app (`SharedPreferences`), que sobrevive aunque se cierre la app. El código de Angular es el mismo en ambos casos; el plugin elige la implementación según la plataforma.

### 3. ¿En qué se diferencia de la app de React Native (Práctica 25)?

La app de React Native dibuja **vistas nativas** de Android (`<View>`, `<Text>`) desde un motor de JavaScript, sin navegador. Esta app es **híbrida**: por fuera es un APK, pero por dentro es una página web de Angular que corre en un WebView, y Ionic hace que parezca nativa. En React Native se escribe una interfaz distinta a la web (componentes propios y `StyleSheet`); aquí se reutiliza Angular, HTML y CSS tal cual. En Capacitor la web va copiada dentro del APK; en React Native el JavaScript va empaquetado en un bundle y se traduce a vistas nativas.

### 4. ¿Qué hay en `android/app/src/main/assets/public/` y de dónde salió?

Hay una copia de la web compilada de Angular: `index.html`, los archivos JavaScript y CSS, `favicon.ico` y `avatar.svg`. Salió de la carpeta `dist/credencial/browser`, que es el `webDir` configurado en `capacitor.config.ts` y que genera `ng build`. `npx cap add android` y `npx cap sync` copian ese contenido a `assets/public`. El WebView de la app carga ese `index.html`, por eso la app funciona sin internet.

### 5. ¿Por qué hay que correr `npx cap sync` después de cambiar el código?

Porque el APK no usa el código fuente, sino la copia de `dist` que está en `android/app/src/main/assets/public`. Al cambiar el código y correr `ng build`, solo se actualiza `dist`; `npx cap sync` copia esa nueva versión (y los plugins) al proyecto de Android. Si no se hace, el APK se genera con la versión vieja de la web.

## Evidencias

En `evidencias`
