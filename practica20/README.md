# Práctica 20 

**Nombre:** Nicolas Becerra Muro
**ID:** 252101

## Preguntas

### Ejercicio 1

**¿Qué diferencia hay entre un signal y un computed, y cuál se parece a `useState` y cuál a `useMemo`?**

Un `signal()` es un valor que se guarda y se cambia directamente con `set()` o `update()`. Se parece a `useState`: es el dato original. Un `computed()` es un valor derivado de otros signals: no se escribe, solo se lee, y se recalcula solo cuando cambia alguno de los signals que usa; mientras no cambien, regresa el resultado guardado. Se parece a `useMemo`, con la diferencia de que no hay que escribir una lista de dependencias, porque Angular detecta qué signals se leyeron dentro.

### Ejercicio 2

**¿Qué pasa si el filtro hace `new Catalogo()` en lugar de `inject(Catalogo)`?**

Crea una instancia nueva del servicio, con sus propios signals, distinta de la que usa el tablero. El filtro cambiaría la categoría de su copia, pero el tablero sigue leyendo la otra instancia, que no cambió, así que al pulsar un filtro no pasaría nada visible. Con `inject(Catalogo)`, Angular entrega siempre la misma instancia compartida, y por eso el filtro, el tablero y el panel lateral ven el mismo estado.

## Evidencias

Carpeta `evidencias`