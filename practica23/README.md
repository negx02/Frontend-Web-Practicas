# Práctica 23 

**Nombre:** Nicolas Becerra Muro
**ID:** 252101

## Preguntas

### Ejercicio 1

**¿Qué diferencia hay entre un signal y un Observable?**

Un signal siempre tiene un valor: se lee en cualquier momento con paréntesis (`valor()`), es síncrono y Angular sabe qué plantillas lo usan para repintarlas cuando cambia. Un Observable es un flujo de valores a lo largo del tiempo: no tiene un valor «actual» que se pueda leer, hay que suscribirse para recibirlos, puede emitir muchas veces, terminar o fallar, y permite operadores como `debounceTime` o `switchMap` para trabajar con el tiempo y con peticiones. Por eso el tubo de búsqueda se arma con Observables y al final se pasa a signal con `toSignal` para que la plantilla lo lea fácilmente.

### Ejercicio 2

**¿Qué problema evita `switchMap` y qué pasaría con `mergeMap`?**

`switchMap` evita que una respuesta vieja pise a una nueva: cuando llega una búsqueda nueva, cancela la petición anterior que seguía pendiente (en la pestaña Red aparece como cancelada) y solo se queda con la última. Con `mergeMap` todas las peticiones seguirían vivas al mismo tiempo; si la de «yo» tarda más que la de «yoga», su respuesta llegaría después y la pantalla mostraría resultados de «yo» aunque la caja diga «yoga». Además se desperdician peticiones que ya no sirven.

**¿Qué pasa si se quita `catchError` y la API se apaga?**

El error viajaría por el Observable y lo terminaría: el `BehaviorSubject` ya no volvería a buscar nada, porque un Observable que falla se cierra. La búsqueda quedaría muerta hasta recargar la página, y la pantalla se quedaría en «cargando» o sin avisar del problema. Con `catchError` dentro del `switchMap`, el error se convierte en un resultado más (con el mensaje de error), y el tubo exterior sigue vivo para la siguiente búsqueda.

## Evidencias

Carpeta `evidencias`>