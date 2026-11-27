# Práctica 19 

**Nombre:** Nicolas Becerra Muro
**ID:** 252101

## Preguntas

### Ejercicio 1

**¿Qué archivo de Angular hace el papel de `main.tsx`, de `App.tsx` y de `vite.config.ts`?**

- `main.tsx` corresponde a `src/main.ts`: arranca la aplicación con `bootstrapApplication(App, appConfig)`, igual que `createRoot(...).render(...)` en React.
- `App.tsx` corresponde a `src/app/app.ts` junto con `app.html` y `app.css`: es el componente raíz (`App`, con el selector `app-root`), que se pinta en la etiqueta `<app-root>` de `src/index.html`.
- `vite.config.ts` corresponde a `angular.json` (junto con `tsconfig.json`): ahí se configura cómo se compila, qué carpeta `public` se sirve, el servidor de desarrollo y el build. La configuración de la aplicación en sí (los proveedores) vive en `src/app/app.config.ts`.

### Ejercicio 2

**¿Por qué `clase()` lleva paréntesis y para qué sirve `track`?**

`clase` es un `input.required()`, es decir, un signal: una función que guarda el valor. Los paréntesis la llaman y regresan el valor actual (`clase().nombre`). Sin ellos se tendría la función misma, no la clase. Además, al leerlo con paréntesis dentro del template, Angular sabe que ese template depende del signal y lo vuelve a pintar cuando cambia.

`track` le dice a `@for` cómo identificar cada elemento (aquí `track clase.id`), igual que `key` en React. Con esa identidad, cuando la lista cambia Angular reutiliza los nodos del DOM de las clases que siguen, y solo crea o elimina los que cambiaron, en lugar de rehacer todo. El `track` es obligatorio: sin él el compilador marca error.

## Evidencias

Carpeta `evidencias`

