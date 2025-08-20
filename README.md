/*Este proyecto utiliza Next.js como framework principal para aplicaciones React con renderizado del lado del servidor (SSR) y generación de sitios estáticos (SSG).*/

    //Estructura de Carpetas//
* src/pages/: Contiene las rutas principales de la aplicación. Cada archivo representa una página accesible por URL. El archivo index.js redirige a la página principal ubicada en home.js.
* src/components/: Componentes reutilizables, organizados por funcionalidad y subcarpetas (Layout, Footer, Header). Se recomienda mantener el casing consistente (por ejemplo, siempre Layout).
* src/layouts/: Define layouts globales, como BasicLayout, que estructuran la presentación de las páginas.
* src/scss/: Archivos de estilos globales y variables SCSS para personalización visual.
* public/: Archivos estáticos accesibles directamente desde el navegador (imágenes, íconos, etc.).

    //Principios y Patrones//
* Importación Absoluta: Se usa @/ para importar desde la raíz de src, facilitando la navegación y evitando errores de rutas relativas.
* Componentización: Los layouts y componentes se separan para facilitar la reutilización y el mantenimiento.
* Integración con Semantic UI: Se utiliza semantic-ui-react y semantic-ui-css para una interfaz moderna y responsiva.
* Estilos con SCSS: Los estilos se gestionan con SCSS para modularidad y variables de color.

    //Flujo de Datos//
* Las páginas importan layouts y componentes para estructurar el contenido.
* Los layouts pueden incluir componentes globales como Footer y Header.
* Los estilos globales se cargan en _app.js.

    //Comandos Clave//
* Desarrollo: npm run dev o yarn dev
* Build: npm run build o yarn build
* Producción: npm start o yarn start