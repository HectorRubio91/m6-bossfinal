# MISION M6 - Boss Final - Web Development I

*«Servidor y cliente, unidos por fin.»*

## Como probarlo

Al entrar en la web aparece la lista de la compra, donde se pueden añadir productos indicando su nombre, cantidad y categoría. Cada producto tiene un botón para acceder a su edición, desde donde se pueden modificar sus datos o eliminarlo. También se puede volver al listado sin necesidad de guardar cambios. Las categorías disponibles son alimento, limpieza, higiene, animales y otros. Hay una seccion de favoritos en las que puedes añadir los productos que mas te gustan de tu lista al darle a la estrellita.

Para ejecutar las pruebas automatizadas hay que usar npm run test:run.

## Uso de IA

He utilizado la IA durante el desarrollo para orientarme con Next.js y entender cómo funciona el App Router. También me ha ayudado en la parte de deteccion y control de errores.

Le pregunta a la IA como lo haria ella y he intentado mantener una estructura sencilla, evitando crear un castillo pero no he podido hacer lo mas pequeño por lo que pedia la mision. He ido revisando y probando los cambios durante el desarrollo para entender qué hace cada parte del código que me daba la IA.


## Autopsia

- Una de las partes mas discutibles es la forma de almacenar la lista de la compra, en mi pagina web se hace mediante un JSON, como ya hice en la mision 4, en vez de una base de datos; los items se guardan en productos.json mediante operaciones de lectura y escritura. La alternativa de la IA habria sido usar una base de datos como PostgreSQL o un servicio como Vercel Blob. Mantuve el JSON por que era la alternativa sencilla pero manteniendo todas las funcionalidades y operaciones de la mision. Pero el principal problema de mi alternativa es que no garantiza que los datos persistan al desplegar la web con Vercel. 

- Otra zona discutida es la identificacion de los productos mediante id, en la mision se pone de ejemplo usar una ruta dinamica [slug], como podria ser /productos/leche, pero me decante por usar un id con identificador aleatorio UUID para cada producto. La variante slug es mas estetica, sin embargo el identificador permite localizar cada producto de forma directa y evita los solapamientos cuando se duplican nombres o se modifican, para ello se podria haber puesto una condicion de que no se pudiesen repetir nombres, pero queria que el usuario pudiese tener leche para dos productos, y que con cantidades diferentes el supiese si se refiere a entera, semi... o casos similares, y la parte estetica no me era tan importante. 

