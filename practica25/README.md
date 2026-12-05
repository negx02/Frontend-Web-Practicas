# Práctica 25 

**Nombre:** Nicolas Becerra Muro
**ID:** 252101

## Preguntas

### 1. ¿En qué se diferencia una app de React Native de una página web dentro de una app?

Una página web dentro de una app (WebView o híbrida) es HTML, CSS y JavaScript dibujados por un navegador embebido: cada `<div>` sigue siendo un elemento web. En React Native el código de React corre en un motor de JavaScript (Hermes) dentro del teléfono y cada `<View>`, `<Text>` o `<Image>` se convierte en una vista nativa de Android, la misma que usaría una app escrita en Kotlin. No hay HTML ni CSS ni navegador: se usan componentes propios (`View`, `Text`, `Pressable`, `FlatList`), estilos con `StyleSheet` y módulos nativos para el hardware, como el GPS y la vibración.

### 2. ¿Qué archivos de la app de React reusaste sin cambios y por qué se pudo?

Se reusaron sin cambios `src/tipos.ts`, `src/servicios/gimnasio.ts` y `src/hooks/useClases.ts`. Se pudo porque no dibujan pantalla: son TypeScript, axios, estado y `useEffect`, y React Native usa el mismo React (mismos hooks, estado y props). Lo que cambia entre web y móvil es solo la capa que dibuja (`div`/`View`). El único archivo que cambió fue `api.ts`, que ahora lee la URL de `EXPO_PUBLIC_API_URL` en lugar de `VITE_API_URL`.

### 3. ¿Por qué en el celular no sirve `http://localhost:3000`?

Porque `localhost` siempre significa «esta misma máquina». En el celular, `localhost` es el propio celular, donde no hay ningún backend corriendo en el puerto 3000, no la computadora donde está `gimnasio-backend`. Por eso la API se busca con la IP de la computadora en la red local (por ejemplo `http://192.168.1.50:3000`), con el celular y la computadora en la misma red Wi-Fi y el firewall permitiendo el puerto 3000.

### 4. ¿Qué agregó `expo prebuild` al `AndroidManifest.xml` y de dónde lo sacó?

Generó el `AndroidManifest.xml` a partir de `app.json` y de los módulos instalados. Agregó:

- `ACCESS_FINE_LOCATION` (y `ACCESS_COARSE_LOCATION`), los permisos del GPS, que salen del plugin `expo-location` configurado en `app.json`.
- `VIBRATE`, el permiso de vibrar, que sale de `expo-haptics`.
- `INTERNET`, que necesita la app para consultar la API.
- `android:usesCleartextTraffic="true"`, que permite usar una API `http://` sin la «s», y que sale del plugin `expo-build-properties` de `app.json`.
- El `package` `mx.itson.titanes`, que sale de `android.package` de `app.json` y es también la carpeta de `MainActivity.kt`.

### 5. ¿Qué hace la app si niegas el permiso de ubicación y por qué es importante?

La app no truena: el hook `useDistancia` recibe un estado distinto de `granted`, pasa al estado `sin-permiso`, el encabezado muestra «Sin permiso de ubicación» y el catálogo sigue funcionando normal. Es importante porque el usuario decide si comparte su ubicación y la app no puede depender de ese permiso: una función opcional que falla no debe romper el resto. Respetar la negativa y degradar con gracia es lo que se espera de una app que usa datos sensibles del dispositivo.

## Evidencias

En `evidencias`