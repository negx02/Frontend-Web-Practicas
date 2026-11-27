# Práctica 21 

**Nombre:** Nicolas Becerra Muro
**ID:** 252101

## Preguntas

### Ejercicio 1

**¿Qué pieza de React Router corresponde a `router-outlet`, a `routerLink` y a `routerLinkActive`?**

- `router-outlet` corresponde a `<Outlet />`: el hueco donde se pinta la página de la ruta que coincide con la URL.
- `routerLink` corresponde a `<Link to="...">`: el enlace que cambia de página sin recargar el navegador.
- `routerLinkActive` corresponde a `<NavLink>`, que sabe si su ruta es la actual. En Angular se le dice la clase CSS que debe poner (`barra__enlace--activo`); en React `NavLink` entrega `isActive` para elegir la clase.

**¿Por qué la ruta comodín (`**`) va al final y la ruta vacía necesita `pathMatch: 'full'`?**

El router recorre la lista de rutas en orden y se queda con la primera que coincide. La ruta `**` coincide con cualquier URL, así que si estuviera antes, atraparía todo y las rutas de después nunca se alcanzarían. Por eso va al final, como último recurso.

La ruta vacía (`''`) usa por defecto `pathMatch: 'prefix'`, y la cadena vacía es prefijo de cualquier URL. Sin `'full'`, la redirección a `/clases` se aplicaría a todas las rutas. Con `pathMatch: 'full'` solo coincide cuando la URL completa está vacía.

### Ejercicio 2

**¿Dónde vive el valor de un campo en un formulario reactivo y en qué se diferencia del `useState` de React?**

Vive en un `FormControl`, que es parte del `FormGroup` creado con `FormBuilder`. Se lee con `form.controls.nombre.value` o `form.getRawValue()`. Es un objeto que existe fuera de la plantilla y que, además del valor, lleva su estado: `valid`, `touched`, `dirty` y `errors`.

En React, con `useState`, cada campo necesita su estado, su `value` y su `onChange` escritos a mano, y la validación y el saber si ya se tocó el campo también se programan a mano. En Angular, `formControlName` enlaza el campo con el control, y el control ya sabe si es válido o si ya fue tocado, así que los mensajes se muestran con `touched` y `hasError`.

**¿Qué regresa un validador propio cuando el valor es válido y cuando no, y cómo se relaciona con `hasError`?**

Cuando el valor es válido regresa `null`. Cuando no lo es regresa un objeto de errores, por ejemplo `{ multiploDe: { n: 5, valor: 47 } }`. La clave del objeto es el nombre del error: Angular la guarda en `control.errors`, y `hasError('multiploDe')` pregunta si esa clave existe. El valor de la clave es información extra que se puede usar en el mensaje.

### Ejercicio 3

**¿Qué cambió en el servicio del catálogo y por qué ningún componente se enteró?**

Las clases dejaron de venir de un arreglo local y ahora vienen de un `httpResource` contra `GET /clases`. Del recurso se sacan, con `computed`, las clases sin el sobre `{ data, meta }`, y de ahí salen `visibles`, `minutosTotales`, `cargando` y `error`.

Los componentes solo leen esas señales del servicio (`visibles()`, `minutosTotales()`, `seleccionada()`), y la forma de leerlas no cambió. No saben de dónde salen los datos, así que cambiar la fuente no los obliga a cambiar. Lo único nuevo que agregaron fue mostrar los estados de cargando y error.

**¿Por qué no hizo falta iniciar sesión para leer el catálogo?**

Porque en el backend `GET /clases` está marcada como pública con `@Publico()`. El guard global deja pasar las rutas públicas sin token. Solo las rutas que lo piden, como crear, editar o borrar clases, que exigen el rol admin, necesitan sesión.

## Evidencias

Carpeta `evidencias`