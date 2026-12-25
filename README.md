# Sarand

Recetario digital para cocinar juntos y compartir alrededor de la mesa.

## Páginas

- `index.html`: portada y acceso a las secciones.
- `recetas.html`: catálogo con búsqueda por nombre o ingrediente y filtros por categoría.
- `dedicatoria.html`: mensaje del regalo.
- Una página por receta para onigiri, yakisoba, dorayaki, pollo teriyaki, yakimeshi, tamagoyaki y sunomono.

Cada receta incluye cantidades, tiempos, consejos, una fuente de referencia y un modo de cocina paso a paso. Las fotografías de Wikimedia Commons se pueden ampliar. Sus fuentes y licencias figuran en `creditos-fotografias.html`. El diseño se adapta a escritorio, tableta y celular.

## Editar recetas

Los datos se generan desde `herramientas/generar-recetas.cjs`. Edita la lista `recipes` y ejecuta `node herramientas/generar-recetas.cjs` desde esta carpeta. Las fotografías y sus créditos se guardan en `imagenes/fotos`. El script `herramientas/descargar-fotos.ps1` permite descargarlas de nuevo desde Wikimedia Commons.

## Tecnologías

- HTML semántico, CSS adaptable y JavaScript sin dependencias externas.
- No requiere instalación: abre `index.html` o usa Live Server en Visual Studio Code.
- GitHub Pages puede publicar la carpeta raíz del repositorio.
