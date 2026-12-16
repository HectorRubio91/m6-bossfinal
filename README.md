# MISION M6 - Boss Final - Web Development I

*«Servidor y cliente, unidos por fin.»*

## Como probarlo

Primero hay que instalar las dependencias del proyecto:

```bash
npm install
```

Después, ejecutar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

Al entrar aparece la lista de la compra, donde se pueden añadir productos indicando su nombre, cantidad y categoría. Cada producto tiene un botón para acceder a su edición, desde donde se pueden modificar sus datos o eliminarlo. También se puede volver al listado sin necesidad de guardar cambios.

Las categorías disponibles son alimento, limpieza, higiene, animales y otros.

Para ejecutar las pruebas automatizadas se utiliza:

```bash
npm run test:run
```

Estas pruebas comprueban el funcionamiento del esquema de validación de productos mediante Zod.

Los datos se almacenan actualmente en el archivo `data/productos.json`, por lo que esta versión está preparada para ejecutarse localmente.

## Uso de IA

He utilizado la IA durante el desarrollo para orientarme con Next.js, entender cómo funciona el App Router y organizar la estructura del proyecto. También me ha ayudado a implementar las diferentes funcionalidades, resolver errores y comprender tecnologías como TanStack Query, Zod y Vitest.

He intentado mantener una estructura sencilla, evitando crear demasiados archivos o añadir funcionalidades que no fueran necesarias para el proyecto. He ido revisando y probando los cambios durante el desarrollo para entender qué hace cada parte del código y por qué se utiliza.

La IA también me ha servido para comprobar los requisitos del proyecto y preparar las pruebas automatizadas.

---

Quiero desarrollar una aplicación web para gestionar una lista de la compra. El proyecto debe realizarse utilizando Next.js 16 y JavaScript, aprovechando las funcionalidades del App Router y manteniendo una estructura sencilla.

## Objetivo

Crear una aplicación web que permita gestionar productos de una lista de la compra mediante las operaciones básicas de creación, consulta, modificación y eliminación.

La aplicación debe tener una interfaz sencilla y clara, sin funcionalidades adicionales innecesarias. El objetivo principal es demostrar el uso de Next.js como framework full-stack, incluyendo tanto la parte visual como la lógica de servidor.

## Tecnología y requisitos técnicos

- Next.js 16 con App Router.
- React.
- JavaScript, sin TypeScript.
- Tailwind CSS v4 para los estilos.
- TanStack Query para gestionar las peticiones y actualizar los datos.
- Zod para validar los productos.
- Vitest para realizar pruebas automatizadas.
- Route Handlers propios para gestionar las operaciones de la API.
- Separación entre Server Components y Client Components.
- Utilización de layouts anidados.
- Manejo de errores y páginas no encontradas.
- Código organizado, sencillo y fácil de mantener.

## Estructura de la aplicación

La aplicación debe contar con las siguientes páginas:

1. Página principal: redirige al listado de productos.
2. Listado de productos: muestra todos los productos y permite añadir nuevos.
3. Detalle del producto: permite consultar y modificar los datos de un producto concreto.

La navegación debe utilizar rutas dinámicas mediante el identificador único de cada producto.

## Funcionalidades principales

### 1. Listar productos

Mostrar todos los productos almacenados, indicando:

- Nombre.
- Cantidad.
- Categoría.

Cada producto debe tener un botón de edición para acceder a su página correspondiente.

Si no hay productos, mostrar un mensaje indicándolo.

### 2. Añadir productos

Incluir un formulario para introducir nuevos productos.

Los campos necesarios son:

- Nombre.
- Cantidad.
- Categoría.

Al añadir un producto, debe guardarse y aparecer automáticamente en el listado.

### 3. Editar productos

Cada producto debe tener una página individual a la que se accede mediante su identificador.

Desde esta página se pueden modificar el nombre, la cantidad y la categoría.

También debe existir una opción para volver al listado sin realizar cambios.

### 4. Eliminar productos

Permitir eliminar un producto desde su página de edición.

Antes de eliminarlo, mostrar una confirmación para evitar borrados accidentales.

### 5. Categorías

Los productos pueden pertenecer a una de las siguientes categorías:

- Alimento.
- Limpieza.
- Higiene.
- Animales.
- Otros.

## Validación de datos

Utilizar Zod para definir un esquema compartido de validación.

Las condiciones son:

- El nombre no puede estar vacío.
- La cantidad debe ser un número entero.
- La cantidad debe ser como mínimo 1.
- La categoría debe pertenecer a las opciones permitidas.

El mismo esquema debe utilizarse para validar los datos en el servidor.

## Arquitectura de Next.js

### App Router y layouts

Utilizar el sistema de rutas basado en archivos de Next.js.

Implementar un layout raíz para toda la aplicación y un layout anidado específico para la sección de productos.

### Server Components y Client Components

Utilizar Server Components por defecto para las páginas y la obtención inicial de datos.

Utilizar Client Components únicamente cuando sea necesaria la interactividad, como en los formularios y las operaciones gestionadas mediante TanStack Query.

### API propia

Crear Route Handlers para gestionar las operaciones sobre los productos.

Las rutas disponibles son:

- `GET /api/productos`: obtener todos los productos.
- `POST /api/productos`: añadir un producto.
- `GET /api/productos/[id]`: obtener un producto concreto.
- `PATCH /api/productos/[id]`: modificar un producto.
- `DELETE /api/productos/[id]`: eliminar un producto.

### Obtención y actualización de datos

Utilizar TanStack Query para gestionar las peticiones desde los componentes interactivos.

Después de añadir, modificar o eliminar un producto, actualizar los datos de la aplicación mediante la invalidación de las consultas correspondientes.

### Gestión de errores

Implementar una página de error mediante `error.js` y una página para rutas o productos inexistentes mediante `not-found.js`.

Cuando se intente acceder a un producto que no existe, utilizar `notFound()`.

## Pruebas automatizadas

Utilizar Vitest para comprobar el funcionamiento de la validación de productos.

Las pruebas deben verificar tanto los datos correctos como diferentes casos inválidos, incluyendo nombres vacíos, cantidades incorrectas y categorías no permitidas.

## Resultado esperado

Una aplicación web funcional que permita gestionar una lista de la compra, utilizando Next.js 16 y demostrando el uso de sus principales características: App Router, layouts anidados, rutas dinámicas, Server Components, Client Components y Route Handlers.

El código debe mantenerse sencillo y organizado, evitando complejidad innecesaria y priorizando que las funcionalidades principales funcionen correctamente.

## Autopsia

- Una de las decisiones principales fue mantener una estructura sencilla, evitando repartir funcionalidades pequeñas en demasiados archivos. Quería que el proyecto fuese fácil de entender y mantener sin añadir complejidad innecesaria.
- Decidí utilizar JavaScript en lugar de TypeScript, manteniendo la configuración inicial del proyecto.
- Para identificar los productos utilicé un `id` único generado mediante `randomUUID()`. De esta forma cada producto tiene su propia ruta y puede consultarse o modificarse individualmente.
- Otra decisión fue utilizar TanStack Query para gestionar las peticiones y actualizar el listado después de realizar cambios, evitando tener que recargar manualmente la página.
- También incorporé Zod para centralizar la validación de los productos y Vitest para comprobar que los datos cumplen las condiciones establecidas.
- Durante el desarrollo tuve que prestar atención a la diferencia entre Server Components y Client Components, ya que Next.js permite ejecutar parte de la aplicación en el servidor y reservar la interactividad para los componentes que la necesitan.
- Finalmente, utilicé layouts anidados para compartir la estructura visual entre el listado y la página de edición, evitando repetir elementos comunes.

