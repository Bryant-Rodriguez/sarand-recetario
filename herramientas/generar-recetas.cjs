// Genera las fichas estáticas y las ilustraciones de Sarand sin dependencias.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const recipes = [
  {
    id: 'onigiri', name: 'Onigiri de salmón', category: 'bocados', yield: '4 a 6 unidades', prep: 25, cook: 25, rest: 10,
    description: 'Arroz japonés moldeado a mano con un centro de salmón y una tira de nori.',
    ingredients: ['200 g de arroz japonés de grano corto, crudo', '240 ml de agua, o la cantidad indicada en el paquete', '120 g de salmón ya cocido y desmenuzado', '15 ml de mayonesa, opcional', '2 hojas de alga nori', '2 g de sal fina y un poco de agua para las manos'],
    steps: ['Enjuaga el arroz hasta que el agua salga casi clara. Escúrrelo y ponlo en un recipiente con los 240 ml de agua. Si el paquete lo indica, déjalo remojar 15 minutos antes de cocinarlo.', 'Pon el arroz y el agua en una olla. Lleva a ebullición, tapa y cocina a fuego bajo unos 12 a 15 minutos, siguiendo las indicaciones del paquete. Déjalo reposar tapado durante 10 minutos.', 'Mezcla el salmón cocido y desmenuzado con la mayonesa, si la usas. Deja que el arroz se entibie lo suficiente para manipularlo.', 'Lávate las manos, humedécelas y distribuye un poco de sal en las palmas. Aplana una porción de arroz, pon salmón en el centro y cubre con más arroz. Moldea sin aplastar.', 'Corta el nori en tiras y envuelve la base de cada pieza justo antes de servir.'],
    tip: 'Puedes moldear el arroz con papel film. Si cocinas el salmón desde crudo, alcanza 63 °C en el centro. Mantén el salmón refrigerado hasta usarlo y enfría rápidamente el arroz sobrante.', source: 'https://www.justonecookbook.com/onigiri-rice-balls/'
  },
  {
    id: 'yakisoba', name: 'Yakisoba de verduras', category: 'principales', yield: '2 porciones', prep: 10, cook: 15, rest: 0,
    description: 'Fideos salteados con verduras y una salsa agridulce de preparación casera.',
    ingredients: ['300 g de fideos yakisoba precocidos', '1 zanahoria mediana, unos 100 g', '½ cebolla, unos 80 g', '150 g de col verde', '15 ml de salsa de soya', '15 ml de salsa inglesa, o una versión vegetal', '15 ml de kétchup', '5 g de azúcar, opcional', '15 ml de aceite vegetal', '5 g de semillas de sésamo, opcionales'],
    steps: ['Corta la zanahoria en tiras finas, la cebolla en plumas y la col en trozos pequeños.', 'Mezcla la soya, la salsa inglesa, el kétchup y el azúcar, si lo usas. Separa los fideos según las instrucciones del paquete.', 'Calienta el aceite en una sartén grande. Saltea la cebolla y la zanahoria 3 a 4 minutos a fuego medio-alto.', 'Añade la col y cocina unos 2 minutos más, hasta que empiece a ablandarse. Incorpora los fideos y saltea 2 a 3 minutos, separándolos con una espátula.', 'Agrega la salsa y mezcla durante 1 minuto, hasta que los fideos estén calientes y cubiertos. Sirve con el sésamo si lo deseas.'],
    tip: 'Si usas fideos secos, cuécelos antes según el paquete y considera ese tiempo adicional. Algunas salsas inglesas contienen anchoas.', source: 'https://www.justonecookbook.com/vegetable-yakisoba/'
  },
  {
    id: 'dorayaki', name: 'Dorayaki casero', category: 'postres', yield: '6 unidades pequeñas', prep: 15, cook: 20, rest: 15,
    description: 'Dos tortitas suaves de miel envuelven un relleno dulce de frijol rojo.',
    ingredients: ['2 huevos', '80 g de azúcar', '15 ml de miel', '120 g de harina de trigo', '2 g de polvo de hornear', '30 ml de agua, aproximadamente', '5 ml de aceite vegetal para la sartén', '120 g de anko o crema de chocolate'],
    steps: ['Bate los huevos con el azúcar y la miel hasta que la mezcla esté más clara y espesa.', 'Tamiza la harina y el polvo de hornear sobre la mezcla. Incorpora suavemente y añade el agua poco a poco hasta lograr una masa espesa que fluya.', 'Deja reposar la masa 15 minutos en el refrigerador. Calienta una sartén antiadherente a fuego medio-bajo, úntala con una película fina de aceite y retira el exceso.', 'Vierte porciones iguales para formar 12 tortitas pequeñas. Cuando aparezcan burbujas y los bordes se vean firmes, voltéalas y cocina el otro lado unos 30 segundos, hasta que el centro esté cocido.', 'Deja entibiar las tortitas en un plato, cubiertas con un paño limpio ligeramente húmedo. Reparte el relleno entre seis y cubre cada una con otra tortita.'],
    tip: 'El anko es una pasta dulce de frijol rojo. La crema de chocolate funciona como variante casera.', source: 'https://www.justonecookbook.com/dorayaki-japanese-red-bean-pancake/'
  },
  {
    id: 'curry-japones', name: 'Curry japonés con pollo', category: 'principales', yield: '4 porciones', prep: 20, cook: 45, rest: 0,
    description: 'Pollo, papas y zanahorias en una salsa de curry espesa y ligeramente dulce, servidos con arroz japonés.',
    ingredients: ['500 g de muslos de pollo deshuesados', '300 g de cebolla', '200 g de zanahoria', '350 g de papas', '2 dientes de ajo', '150 g de manzana pelada y rallada', '15 ml de aceite vegetal', '600 ml de caldo de pollo bajo en sal', '40 g de mantequilla sin sal', '40 g de harina de trigo', '12 g de curry en polvo, o al gusto', '2 g de garam masala, opcional', 'Sal y pimienta al gusto', '240 g de arroz japonés de grano corto, crudo', '300 ml de agua para el arroz, o la cantidad indicada en el paquete'],
    steps: ['Corta el pollo en cubos de unos 3 cm. Pela las papas y zanahorias y córtalas en trozos de 2 a 3 cm. Corta la cebolla en tiras, pica el ajo y ralla la manzana.', 'Calienta el aceite en una olla a fuego medio. Cocina la cebolla 8 a 10 minutos, removiendo, hasta que esté dorada. Añade el ajo y el pollo, salpimienta ligeramente y cocina 4 a 5 minutos, hasta dorar la superficie.', 'Agrega las papas, las zanahorias, la manzana y el caldo. Lleva a hervor suave y cocina tapado a fuego medio-bajo 20 a 25 minutos, hasta que las verduras estén tiernas y el pollo alcance 74 °C en el centro.', 'Mientras se cocina el curry, enjuaga el arroz y cuécelo con el agua siguiendo las instrucciones del paquete. Déjalo reposar tapado si así se indica.', 'Derrite la mantequilla en una sartén a fuego medio-bajo. Incorpora la harina y remueve 2 a 3 minutos. Añade el curry y el garam masala y remueve unos 30 segundos.', 'Retira la sartén del fuego. Incorpora poco a poco unos 150 ml del caldo caliente de la olla y bate hasta obtener una mezcla sin grumos. Vierte la mezcla en la olla y remueve.', 'Cocina destapado a fuego bajo 5 a 8 minutos, removiendo, hasta que la salsa espese. Prueba, ajusta la sal y sirve con el arroz caliente.'],
    tip: 'El curry en polvo varía en intensidad. Si la salsa queda muy espesa, añade un poco de agua. Esta versión prepara el roux en casa.', source: 'https://www.marionskitchen.com/japanese-chicken-curry/', extraSource: 'https://www.justonecookbook.com/simple-chicken-curry/'
  },
  {
    id: 'mochi-fresa', name: 'Mochi de fresa', category: 'postres', yield: '6 unidades', prep: 40, cook: 5, rest: 0,
    description: 'Ichigo daifuku de masa de arroz glutinoso, con una fresa fresca y pasta dulce de frijol rojo en el centro.',
    ingredients: ['6 fresas pequeñas', '150 g de pasta dulce de frijol rojo (anko)', '100 g de harina de arroz glutinoso (shiratamako o similar)', '20 g de azúcar', '150 ml de agua', '40 g de fécula de maíz o de papa, aproximadamente, para espolvorear'],
    steps: ['Lava y seca bien las fresas. Retira las hojas. Divide el anko en 6 porciones de 25 g y envuelve cada fresa con una, dejando la punta libre si lo deseas.', 'Mezcla la harina de arroz glutinoso y el azúcar en un recipiente apto para microondas. Añade el agua poco a poco y mezcla hasta eliminar los grumos.', 'Cubre sin sellar y calienta 1 minuto a potencia alta. Remueve con una espátula húmeda. Calienta otro minuto, remueve y calienta en intervalos de 30 segundos hasta que la masa esté translúcida y elástica.', 'Espolvorea una superficie con la fécula. Vuelca la masa con cuidado, deja que se entibie lo suficiente para tocarla y divídela en 6 partes. Evita incorporar demasiada fécula.', 'Aplana cada parte con las manos espolvoreadas. Coloca una fresa cubierta de anko en el centro, junta los bordes y ciérralos. Pon cada mochi con la unión hacia abajo y sirve fresco.'],
    tip: 'La harina de arroz normal no sustituye a la harina de arroz glutinoso. La masa caliente puede quemar; usa una espátula al manipularla. La potencia del microondas cambia el tiempo de cocción.', source: 'https://www.justonecookbook.com/strawberry-daifuku/'
  },
  {
    id: 'purin', name: 'Purin japonés', category: 'postres', yield: '5 porciones', prep: 15, cook: 45, rest: 150, restLabel: 'Enfriado y refrigeración',
    description: 'Flan japonés de huevo y leche, cocido suavemente al baño María y terminado con caramelo.',
    ingredients: ['70 g de azúcar para el caramelo', '15 ml de agua para el caramelo', '15 ml de agua caliente para el caramelo', '400 ml de leche entera', '100 ml de crema de leche para batir, sin azúcar', '3 huevos grandes', '70 g de azúcar para la crema', '2,5 ml de extracto de vainilla', '1 litro de agua caliente, aproximadamente, para el baño María'],
    steps: ['Precalienta el horno a 150 °C. Prepara 5 moldes individuales resistentes al horno y calienta el agua del baño María.', 'Calienta los 70 g de azúcar del caramelo con 15 ml de agua en un cazo, sin remover con cuchara. Gira suavemente el cazo hasta que tome color ámbar. Retira del fuego y añade con mucho cuidado el agua caliente, poco a poco, porque salpica. Reparte el caramelo en los moldes.', 'Calienta la leche y la crema con la vainilla sin que hiervan. Bate suavemente los huevos con los 70 g de azúcar restantes. Incorpora poco a poco la leche tibia y cuela la mezcla.', 'Reparte la crema en los moldes. Ponlos en una fuente profunda y añade agua caliente hasta llegar a la mitad de su altura. Hornea 30 a 40 minutos, hasta que los bordes estén firmes y el centro tiemble ligeramente.', 'Retira los moldes del baño María con cuidado. Déjalos enfriar brevemente y refrigéralos al menos 2 horas. Pasa un cuchillo fino por el borde y vuelca cada purin sobre un plato.'],
    tip: 'No batas con fuerza para evitar burbujas. Puedes sustituir la crema por la misma cantidad de leche entera. El caramelo alcanza una temperatura muy alta.', source: 'https://www.justonecookbook.com/custard-pudding/'
  },
  {
    id: 'teriyaki', name: 'Pollo teriyaki', category: 'principales', yield: '2 porciones', prep: 10, cook: 15, rest: 0,
    description: 'Pollo dorado con una salsa de soya y mirin que se reduce en la sartén.',
    ingredients: ['350 g de muslos de pollo deshuesados', '30 ml de salsa de soya', '30 ml de mirin', '30 ml de sake de cocina', '10 g de azúcar', '5 ml de aceite vegetal'],
    steps: ['Iguala el grosor de los filetes de pollo. Mezcla la soya, el mirin, el sake y el azúcar en un recipiente.', 'Calienta el aceite a fuego medio. Dora el pollo unos 4 a 5 minutos por lado, según el grosor.', 'Añade la salsa y cocina a fuego medio-bajo unos minutos, girando el pollo, hasta que la salsa reduzca y el centro del pollo alcance 74 °C.', 'Retira el pollo, córtalo en tiras y sirve con la salsa de la sartén.'],
    tip: 'Si no tienes mirin ni sake, prueba una variante con 45 ml de agua y 10 g de miel en lugar de ambos. El sabor será diferente.', source: 'https://japan.recipetineats.com/teriyaki-chicken/'
  },
  {
    id: 'yakimeshi', name: 'Yakimeshi de jamón', category: 'principales', yield: '2 porciones ligeras', prep: 5, cook: 10, rest: 0,
    description: 'Arroz salteado al estilo japonés con huevo, jamón y cebollín.',
    ingredients: ['330 g de arroz japonés cocido y refrigerado', '1 huevo', '50 g de jamón en cubos', '1 cebollín', '10 ml de salsa de soya', '15 ml de aceite vegetal', '1 pizca de pimienta'],
    steps: ['Pica el jamón y el cebollín. Bate el huevo y separa los granos de arroz con un tenedor.', 'Calienta la mitad del aceite en una sartén amplia. Cocina el huevo y remueve hasta que cuaje.', 'Añade el resto del aceite, el jamón y el arroz. Saltea 3 a 5 minutos, removiendo hasta que esté bien caliente.', 'Incorpora la soya y la pimienta. Mezcla y termina con el cebollín.'],
    tip: 'El tiempo supone arroz ya cocido. Enfríalo rápidamente tras cocinarlo y refrigéralo hasta usarlo.', source: 'https://www.justonecookbook.com/easy-fried-rice/'
  },
  {
    id: 'tamagoyaki', name: 'Tamagoyaki sencillo', category: 'bocados', yield: '2 acompañamientos', prep: 5, cook: 10, rest: 0,
    description: 'Tortilla japonesa enrollada en capas finas, preparada en una sartén común.',
    ingredients: ['3 huevos', '10 g de azúcar', '1 g de sal fina', '5 ml de aceite vegetal'],
    steps: ['Bate los huevos con el azúcar y la sal hasta integrar las claras.', 'Engrasa una sartén antiadherente a fuego medio-bajo. Vierte una capa fina de huevo.', 'Cuando la base cuaje, enrolla hacia un lado. Engrasa la zona libre si hace falta y vierte otra capa, levantando un poco el rollo para que pase por debajo.', 'Enrolla la nueva capa sobre la anterior. Repite hasta terminar y cocina hasta que el huevo esté cuajado.', 'Deja reposar unos minutos y corta el rollo en rodajas.'],
    tip: 'Una sartén redonda sirve. Si el huevo se dora demasiado rápido, baja el fuego.', source: 'https://www.justonecookbook.com/tamagoyaki/'
  },
  {
    id: 'sunomono', name: 'Sunomono de pepino', category: 'bocados', yield: '2 acompañamientos', prep: 15, cook: 0, rest: 0,
    description: 'Ensalada fresca de pepino y wakame con un aderezo de vinagre de arroz.',
    ingredients: ['150 g de pepino', '1,5 g de wakame seco', '30 ml de vinagre de arroz sin condimentar', '12 g de azúcar', '1 g de sal fina', '1,25 ml de salsa de soya', '3 g de sésamo tostado', 'Agua para hidratar el wakame'],
    steps: ['Cubre el wakame con agua y deja hidratar unos 5 minutos, o según el paquete. Escurre y corta si es necesario.', 'Corta el pepino en láminas finas. Mézclalo con la sal, espera 5 minutos y exprime suavemente el exceso de agua.', 'Disuelve el azúcar en el vinagre y la soya. Puedes entibiar la mezcla para facilitarlo y dejarla enfriar.', 'Combina el pepino y el wakame con el aderezo. Espolvorea el sésamo y sirve fresco.'],
    tip: 'Si no consigues wakame, puedes omitirlo y servir una ensalada de pepino con el mismo aderezo.', source: 'https://www.justonecookbook.com/sunomono-with-cucumber-and-wakame/'
  }
];

const categories = { principales: 'Platos principales', bocados: 'Bocados y acompañamientos', postres: 'Postres' };
const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const photoCredits = JSON.parse(fs.readFileSync(path.join(root, 'imagenes/fotos/creditos.json'), 'utf8'));
const image = (id) => `imagenes/fotos/${id}.jpg?v=${version}`;
const credit = (id) => photoCredits.find(photo => photo.id === id);
const total = (r) => r.prep + r.cook + r.rest;
const version = 'recetas-20261224o';
// Duraciones orientativas en segundos, asociadas a pasos concretos.
const timers = {
  onigiri: { 0: ['Remojo opcional', 900], 1: ['Cocción del arroz', 900] },
  yakisoba: { 2: ['Cebolla y zanahoria', 240], 3: ['Salteado de fideos', 180], 4: ['Mezcla con la salsa', 60] },
  dorayaki: { 2: ['Reposo de la masa', 900], 3: ['Segundo lado de cada tortita', 30] },
  'curry-japones': { 1: ['Cebolla', 600], 2: ['Cocción del curry', 1500], 4: ['Harina en la mantequilla', 180], 6: ['Espesar la salsa', 480] },
  'mochi-fresa': { 2: ['Primer calentamiento', 60] },
  purin: { 3: ['Horneado al baño María', 2400], 4: ['Refrigeración mínima', 7200] },
  teriyaki: { 1: ['Primer lado del pollo', 300] },
  yakimeshi: { 2: ['Salteado del arroz', 300] },
  tamagoyaki: {},
  sunomono: { 0: ['Hidratación del wakame', 300], 1: ['Reposo del pepino', 300] }
};
const nav = (active = '') => `<header class="site-header">${active === 'inicio' ? '<span class="brand">' : '<a class="brand" href="index.html" aria-label="Sarand, inicio">'}<span class="brand-name">sarand<span>.</span></span><span class="brand-note">un recetario para compartir</span>${active === 'inicio' ? '</span>' : '</a>'}<nav aria-label="Navegación principal">${active === 'recetas' ? '<span class="nav-current" aria-current="page">Recetas</span>' : '<a href="recetas.html">Recetas</a>'}${active === 'dedicatoria' ? '<span class="nav-current" aria-current="page">Dedicatoria</span>' : '<a href="dedicatoria.html">Dedicatoria</a>'}</nav></header>`;
const footer = '<footer class="site-footer"><span class="footer-brand">sarand<span>.</span></span><p>Un viaje de sabores para compartir.</p><a class="photo-credits-link" href="creditos-fotografias.html">Créditos de fotografías</a></footer>';
const documentPage = (title, description, body, active = '') => `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#faf1e4"><meta name="description" content="${escape(description)}"><title>${escape(title)} | Sarand</title><link rel="stylesheet" href="css/estilos.css?v=${version}"><script src="js/principal.js?v=${version}" defer></script></head>
<body><a class="skip-link" href="#contenido">Saltar al contenido</a>${nav(active)}${body}${footer}</body></html>\n`;
const illustration = (r, className = '') => `<img class="food-image ${className}" src="${image(r.id)}" alt="Fotografía de ${escape(r.name)}" loading="lazy">`;
const photoCredit = (r) => {
  const p = credit(r.id);
  if (p.license === 'CC0') return 'Imagen referencial.';
  return `Foto de <a href="${p.source}">${escape(p.author)}</a> · <a href="${p.licenseUrl}">${p.license}</a>. Versión reducida para web.`;
};
const cooking = (r) => `<section class="steps-section"><div class="section-heading"><div><p class="eyebrow">A TU RITMO</p><h2>Preparación</h2></div><button class="button" type="button" data-start-cooking>Empezar el modo de cocina</button></div><ol class="recipe-steps">${r.steps.map((s, i) => `<li${timers[r.id]?.[i] ? ` data-timer-label="${escape(timers[r.id][i][0])}" data-timer-seconds="${timers[r.id][i][1]}"` : ''}>${escape(s)}</li>`).join('')}</ol><section class="cooking-mode panel" hidden aria-label="Modo de cocina"><div class="cooking-top"><p class="eyebrow">MODO DE COCINA</p><span class="cooking-count" data-cooking-count></span></div><progress max="${r.steps.length}" value="1" data-cooking-progress aria-label="Progreso de la receta"></progress><p class="cooking-step" data-cooking-step aria-live="polite"></p><div class="cooking-controls"><button type="button" class="button button-secondary" data-cooking-prev>← Anterior</button><button type="button" class="button" data-cooking-next>Siguiente →</button></div><button type="button" class="text-link cooking-exit" data-cooking-exit>Salir del modo cocina</button></section></section>`;
for (const r of recipes) {
  const visual = `<figure class="detail-photo"><a class="photo-link" href="${image(r.id)}" data-photo-viewer aria-label="Ampliar foto de ${escape(r.name)}">${illustration(r)}</a><figcaption>${photoCredit(r)}</figcaption></figure>`;
  const body = `<main id="contenido" class="section-wrap detail-page"><header class="detail-heading"><p class="eyebrow">${categories[r.category].toUpperCase()}</p><h1 class="page-title">${escape(r.name)}</h1><p class="page-lead">${escape(r.description)}</p><div class="recipe-meta"><span>${r.yield}</span><span>${total(r)} min en total</span><span>Fácil</span></div></header><div class="detail-layout">${visual}<section class="ingredients panel" data-base-yield="${r.id === 'onigiri' ? 5 : parseInt(r.yield, 10)}"><p class="eyebrow">ANTES DE EMPEZAR</p><h2>Ingredientes</h2><ul>${r.ingredients.map(s => `<li>${escape(s)}</li>`).join('')}</ul><p class="tip"><strong>Consejo.</strong> ${escape(r.tip)}</p></section></div><div class="time-breakdown"><span>Preparación ${r.prep} min</span><span>Cocción ${r.cook} min</span>${r.rest ? `<span>${r.restLabel || 'Reposo'} ${r.rest} min</span>` : ''}</div>${cooking(r)}<p class="recipe-source">Adaptación casera basada en <a href="${r.source}" target="_blank" rel="noopener noreferrer">${r.source.includes('recipetineats') ? 'RecipeTin Japan' : r.source.includes('marionskitchen') ? "Marion's Kitchen" : 'Just One Cookbook'}↗</a>${r.extraSource ? ` · <a href="${r.extraSource}" target="_blank" rel="noopener noreferrer">Just One Cookbook ↗</a>` : ''}</p></main>`;
  fs.writeFileSync(path.join(root, `${r.id}.html`), documentPage(r.name, r.description, body));
}
const card = (r) => `<article class="recipe-card catalog-card" data-category="${r.category}" data-search="${escape(r.ingredients.join(' '))}"><div class="catalog-image">${illustration(r)}</div><div class="recipe-content"><p class="eyebrow">${categories[r.category].toUpperCase()} · ${total(r)} MIN</p><h2>${escape(r.name)}</h2><p class="recipe-intro">${escape(r.description)}</p><a class="button recipe-link" href="${r.id}.html">Ver receta<span class="sr-only"> de ${escape(r.name)}</span> →</a></div></article>`;
const catalog = `<main id="contenido" class="section-wrap catalog-page"><section class="page-intro" aria-labelledby="page-title"><p class="eyebrow">EL RECETARIO / 01</p><h1 class="page-title" id="page-title">¿Qué cocinamos hoy?</h1><p class="page-lead">Busca por nombre o ingrediente y elige una categoría.</p></section><section class="recipe-browser" aria-label="Buscar y filtrar recetas"><label class="search-label" for="recipe-search">Buscar recetas o ingredientes</label><div class="search-row"><input id="recipe-search" type="search" placeholder="Ej. arroz, salmón, fideos…" autocomplete="off"><button class="clear-search" id="clear-search" type="button" hidden>Limpiar</button></div><div class="filter-bar" role="group" aria-label="Filtrar recetas por categoría"><button type="button" data-filter="todas" aria-pressed="true">Todas</button>${Object.entries(categories).map(([id, label]) => `<button type="button" data-filter="${id}" aria-pressed="false">${label}</button>`).join('')}</div></section><p class="filter-status" id="recipe-status" role="status" aria-live="polite">Mostrando ${recipes.length} recetas.</p><div class="recipe-grid catalog-grid" id="recipe-grid">${recipes.map(card).join('\n')}</div><p class="no-results" id="no-recipes" hidden>No encontramos recetas con esa búsqueda. Prueba otra palabra o elige Todas.</p></main>`;
fs.writeFileSync(path.join(root, 'recetas.html'), documentPage('Recetas', 'Explora recetas japonesas para cocinar en casa.', catalog, 'recetas'));

// Ilustraciones de vista superior. El patrón es determinista para evitar cambios al regenerar.
let seed = 1;
function random() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
const ellipse = (x, y, rx, ry, fill, extra = '') => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
function scatter(n, make, radius = 145) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = random() * Math.PI * 2, d = Math.sqrt(random()) * radius;
    out += make(360 + Math.cos(a) * d, 238 + Math.sin(a) * d * .72, i);
  }
  return out;
}
function food(id) {
  if (id === 'yakisoba') {
    let s = '';
    for (let i = 0; i < 34; i++) {
      const x = 225 + random() * 240, y = 145 + random() * 180;
      s += `<path d="M${x.toFixed(0)} ${y.toFixed(0)} q-26 -19 2 -28 t38 13 t-12 23" fill="none" stroke="${i % 3 ? '#d29442' : '#a6662d'}" stroke-width="7" stroke-linecap="round"/>`;
    }
    return s + scatter(25, (x,y,i) => `<path d="M${x} ${y} l20 -9" stroke="${i % 2 ? '#d75c32' : '#78984c'}" stroke-width="6" stroke-linecap="round"/>`, 120);
  }
  if (id === 'dorayaki') {
    let s = '';
    for (const [x,y] of [[300,195],[425,250],[287,295]]) {
      s += ellipse(x,y+15,73,40,'#95532d') + ellipse(x,y+7,73,39,'#633729') + ellipse(x,y,73,39,'url(#cake)');
      for (let i=0;i<12;i++) s += ellipse(x-48+random()*96,y-22+random()*43,1.5,1,'#b87735');
    }
    return s;
  }
  if (id === 'teriyaki') {
    let s = ellipse(360,238,145,95,'#b9874f');
    for (let i=0;i<7;i++) {
      const x=270+i*28, y=178+Math.sin(i*.5)*12;
      s += `<g transform="translate(${x} ${y}) rotate(-13)"><rect x="-14" y="0" width="29" height="112" rx="13" fill="#85432b" stroke="#683423" stroke-width="2"/><path d="M-7 12 Q-1 45 -5 94" stroke="#d4874d" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
    }
    return s + scatter(22,(x,y) => ellipse(x,y,3,1.6,'#eee0a9'),105);
  }
  if (id === 'yakimeshi') {
    return ellipse(360,238,145,98,'#e5cc91') + scatter(210,(x,y,i) => ellipse(x,y,5,2.3,i%7===0?'#bb735c':i%5===0?'#77a15b':i%3===0?'#c89f56':'#f5e1ae',`transform="rotate(${Math.floor(random()*100-50)} ${x} ${y})"`),142);
  }
  if (id === 'tamagoyaki') {
    let s = '';
    for (let i=0;i<5;i++) {
      const x=255+i*43, y=188+i*13;
      s += `<g transform="translate(${x} ${y}) rotate(-15)"><rect width="52" height="76" rx="10" fill="url(#egg)" stroke="#a9752d" stroke-width="2"/><path d="M8 13 Q43 3 43 33 T10 63 Q1 49 12 29 T36 23" stroke="#b98734" stroke-width="3" fill="none"/></g>`;
    }
    return s;
  }
  if (id === 'sunomono') {
    let s = ellipse(360,238,145,96,'#63805a');
    s += scatter(42,(x,y) => ellipse(x,y,20,13,'#4b784e') + ellipse(x,y-2,16,10,'#a9c875') + ellipse(x,y-2,8,5,'#d3db91'),126);
    return s + scatter(40,(x,y) => ellipse(x,y,3,1.5,'#e4c477'),110);
  }
  return '';
}
for (const r of recipes.filter(r => r.id !== 'onigiri')) {
  seed = [...r.id].reduce((sum,c) => sum + c.charCodeAt(0), 0);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 480" role="img" aria-label="Ilustración de ${escape(r.name)}">
<defs><pattern id="weave" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M0 18 Q9 4 18 18 T36 18 M0 36 Q9 22 18 36 T36 36" fill="none" stroke="#c9aa83" stroke-width="1" opacity=".45"/></pattern><linearGradient id="plate" x2=".8" y2="1"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#ddd2bd"/></linearGradient><linearGradient id="cake" x2="0" y2="1"><stop stop-color="#efbc71"/><stop offset="1" stop-color="#c6873d"/></linearGradient><linearGradient id="egg" x2="1" y2="1"><stop stop-color="#ffe197"/><stop offset="1" stop-color="#e2a53e"/></linearGradient></defs>
<rect width="720" height="480" fill="#ead8bc"/><rect width="720" height="480" fill="url(#weave)"/><path d="M0 393 L175 0 H240 L65 480 H0Z" fill="#c75036" opacity=".85"/>
<ellipse cx="364" cy="257" rx="225" ry="161" fill="#715941" opacity=".22"/><ellipse cx="360" cy="238" rx="225" ry="161" fill="url(#plate)" stroke="#25334a" stroke-width="5"/><ellipse cx="360" cy="238" rx="207" ry="146" fill="none" stroke="#bfab88" stroke-width="2"/><ellipse cx="360" cy="238" rx="181" ry="126" fill="#f6ebd6" stroke="#bca889" stroke-width="2"/>
${food(r.id)}<path d="M562 70 l83 124 M573 65 l84 124" stroke="#813b2e" stroke-width="6" stroke-linecap="round"/><path d="M562 70 l83 124 M573 65 l84 124" stroke="#b95b36" stroke-width="2" stroke-linecap="round"/>
</svg>`;
  fs.writeFileSync(path.join(root, 'imagenes', `${r.id}.svg`), svg);
}
const creditPage = `<main id="contenido" class="section-wrap credits-page"><section class="page-intro"><p class="eyebrow">SARAND / FOTOGRAFÍAS</p><h1 class="page-title">Créditos de fotografías</h1><p class="page-lead">Las fotos ilustran los platos y pueden presentar ingredientes distintos de las versiones de Sarand. Se han reducido para la web y se recortan visualmente según la pantalla.</p></section><ul class="credits-list">${recipes.map(r => { const p=credit(r.id); return `<li><strong>${escape(r.name)}</strong> · ${escape(p.author)} · <a href="${p.source}">Archivo original</a> · <a href="${p.licenseUrl}">${p.license}</a></li>`; }).join('')}</ul></main>`;
fs.writeFileSync(path.join(root, 'creditos-fotografias.html'), documentPage('Créditos de fotografías', 'Autores y licencias de las fotografías de Sarand.', creditPage).replace('<a class="photo-credits-link" href="creditos-fotografias.html">Créditos de fotografías</a>', ''));
// Conserva la portada y actualiza las tarjetas destacadas.
const indexPath = path.join(root, 'index.html');
let home = fs.readFileSync(indexPath, 'utf8').replace(/(?:multi-20261224[a-z]|recetas-20261224[a-z])/g, version);
const featuredCard = r => `<a class="home-card" href="${r.id}.html">${illustration(r)}<span class="card-number">${categories[r.category].toUpperCase()}</span><h3>${escape(r.name)}</h3><p>${escape(r.description)}</p><span class="card-arrow">Ver receta →</span></a>`;
const featured = `<!-- featured-recipes:start --><div class="home-cards" data-featured-cards>${recipes.slice(0, 3).map(featuredCard).join('')}</div><template id="featured-recipes">${recipes.map(featuredCard).join('')}</template><div class="featured-controls" data-featured-controls hidden><button type="button" data-featured-prev>← Anteriores</button><span data-featured-position></span><button type="button" data-featured-next>Siguientes →</button><button type="button" data-featured-pause aria-pressed="false">Pausar rotación</button><span class="sr-only" data-featured-announcement aria-live="polite"></span></div><!-- featured-recipes:end -->`;
const existingFeatured = /<!-- featured-recipes:start -->[\s\S]*?<!-- featured-recipes:end -->/;
home = home.replace(existingFeatured.test(home) ? existingFeatured : /<div class="home-cards">[\s\S]*?<\/div>/, featured).replace(/<footer class="site-footer">[\s\S]*?<\/footer>/, footer);
fs.writeFileSync(indexPath, home);
for (const file of ['dedicatoria.html']) {
  const p = path.join(root, file);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/(?:multi|recetas)-20261224[a-z]/g, version).replace(/<footer class="site-footer">[\s\S]*?<\/footer>/, footer));
}
