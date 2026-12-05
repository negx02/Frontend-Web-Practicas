# Práctica 22 

**Nombre:** Nicolas Becerra Muro
**ID:** 252101

## Preguntas

### Ejercicio 1

**Si el formulario ya valida, ¿por qué también valida el servidor?**

Porque el formulario corre en el navegador de la persona, que puede saltárselo: desde las herramientas del navegador, con `curl` o con Postman se puede mandar cualquier cosa directo a la API. La validación del formulario es comodidad (avisa al instante y evita peticiones inútiles); la del servidor es la que protege los datos, porque es la única que nadie puede evitar. Además, la API puede recibir datos de otras aplicaciones, no solo de este panel.

**¿Por qué `httpResource` para leer y `HttpClient` para crear, editar y eliminar?**

`httpResource` es declarativo: describe qué se quiere leer y expone `value`, `isLoading` y `error` como signals, y se vuelve a pedir solo cuando cambian las señales de las que depende. Eso es lo que conviene para datos que se muestran en pantalla. Crear, editar y eliminar son acciones puntuales que dispara una persona (un clic en Guardar), con efectos en el servidor; no deben repetirse solas cuando cambie una señal. Con `HttpClient` se decide exactamente cuándo se manda la petición y qué hacer con la respuesta o el error (navegar, mostrar mensajes, rehabilitar el botón).

**¿Qué pasa si se olvida el `subscribe()`?**

No pasa nada, y ese es el problema: los Observables de `HttpClient` son «fríos», la petición no se manda hasta que alguien se suscribe. Sin `subscribe()` no se envía el POST, no hay error y en la pestaña Red no aparece ninguna petición.

### Ejercicio 2

**¿A qué pieza de React corresponden las rutas hijas (`children`), el interceptor y el guardia?**

- Las rutas hijas (`children`) corresponden a las rutas anidadas de React Router, que se pintan dentro del `<Outlet />` del componente padre (aquí, el panel con su `<router-outlet />`).
- El interceptor corresponde a los interceptores de Axios de la Práctica 16 (`interceptors.request` e `interceptors.response`).
- El guardia corresponde al componente `<RutaProtegida>` de la Práctica 17.

**¿Cuándo se ejecuta el guardia y por qué `salir()` tiene que navegar al login?**

El guardia `canActivate` se ejecuta cuando el router intenta activar una ruta, es decir, al navegar hacia ella; no se vuelve a ejecutar mientras la persona ya está en esa página. Si `salir()` solo borrara la sesión, no habría navegación, el guardia no se evaluaría y la pantalla del panel seguiría a la vista. Por eso `salir()` borra la sesión y además navega a `/login`: esa navegación es la que dispara la revisión.

### Ejercicio 3

**¿Cómo decide un mismo formulario, con dos rutas, si manda POST o PATCH?**

Por el `id`. La ruta `clases/:id/editar` trae el parámetro `id`, que llega al componente como `input()` (con `withComponentInputBinding`); la ruta `clases/nueva` no lo trae. En `guardar()`, si hay `id` se llama a `actualizar()` (PATCH) y, si no, a `crear()` (POST). Con ese mismo `id` se llena el formulario con `patchValue` al editar y se muestra el botón Eliminar.

**¿Por qué el estado del formulario no se puede observar con un `computed()`?**

Porque `FormGroup` y `FormControl` no son signals: su estado (`dirty`, `valid`, `value`) cambia por dentro del objeto y se anuncia con Observables (`valueChanges`, `statusChanges`). Un `computed()` solo se vuelve a calcular cuando cambia un signal que leyó, así que uno que lea `form.dirty` se calcularía una vez y no se enteraría de los cambios. Para observarlo hay que convertir el Observable con `toSignal()`, o consultarlo en el momento en que se necesita, como hace `puedeSalir()`.

**¿Qué diferencia hay entre `canActivate` y `canDeactivate`, y qué casos no cubre la guarda de salida?**

`canActivate` decide si se puede **entrar** a una ruta, antes de activarla, y suele depender de la sesión. `canDeactivate` decide si se puede **salir** de la ruta actual y recibe la instancia del componente, así que puede consultar su estado (aquí, si el formulario tiene cambios sin guardar).

La guarda de salida solo cubre las navegaciones que pasan por el router. No cubre cerrar la pestaña o el navegador, recargar la página ni escribir otra dirección o ir a otro sitio; para eso se usaría el evento `beforeunload` del navegador.

## Evidencias

Carpeta `evidencias`