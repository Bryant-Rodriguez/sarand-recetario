# Sarand

Recetario digital para cocinar juntos y compartir alrededor de la mesa.

## Páginas

- `index.html`: portada y acceso a las secciones.
- `recetas.html`: catálogo con búsqueda por nombre o ingrediente y filtros por categoría.
- `dedicatoria.html`: mensaje del regalo.
- Una página por receta para onigiri, yakisoba, dorayaki, pollo teriyaki, yakimeshi, tamagoyaki y sunomono.

Cada receta incluye cantidades, tiempos de preparación y cocción, consejos, una fuente de referencia y un modo de cocina que muestra un paso a la vez. Las ilustraciones son originales de Sarand. La fotografía de onigiri y la portada se pueden ampliar. El diseño se adapta a escritorio, tableta y celular, y respeta la preferencia de movimiento reducido del sistema.

## Editar recetas

Los datos y las ilustraciones se generan desde `herramientas/generar-recetas.cjs`. Edita la lista `recipes` y ejecuta `node herramientas/generar-recetas.cjs` desde esta carpeta. El comando actualiza las fichas, el catálogo y las ilustraciones SVG. La portada y la dedicatoria conservan su contenido.

## Tecnologías

- HTML semántico, CSS adaptable y JavaScript sin dependencias externas.
- No requiere instalación: abre `index.html` o usa Live Server en Visual Studio Code.
- GitHub Pages puede publicar la carpeta raíz del repositorio.
