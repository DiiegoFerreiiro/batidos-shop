import fs from 'fs';
const out = process.cwd();
// [nombre, categoria, color, color2, ingredientes, precio, oferta, destacado, kcal, vegano, sinLactosa, descripcion]
const d = [
['Fresa Cremosa','Frutales','#ff6b8b','#ffc2d1',['Fresa','Yogur natural','Miel'],4.5,null,true,210,false,false,'Clásico batido de fresas frescas con yogur cremoso y un toque de miel.'],
['Plátano y Avena','Energéticos','#f7d046','#fff2b0',['Plátano','Avena','Leche de almendras','Canela'],4.8,null,true,260,true,true,'Saciante y energético: plátano maduro, copos de avena y canela.'],
['Verde Detox','Detox','#7bc96f','#d6f5c9',['Espinacas','Manzana verde','Pepino','Limón','Jengibre'],5.2,4.5,true,120,true,true,'Espinacas, manzana y pepino con limón y jengibre para empezar el día ligero.'],
['Mango Tropical','Frutales','#ffa630','#ffe0a8',['Mango','Piña','Leche de coco'],5.0,null,true,230,true,true,'Un viaje al trópico con mango, piña y leche de coco.'],
['Proteína Chocolate','Proteicos','#6b4226','#c9a27e',['Cacao puro','Proteína de suero','Plátano','Leche'],5.9,5.2,true,310,false,false,'Ideal tras entrenar: cacao puro, proteína y plátano.'],
['Arándanos y Vainilla','Frutales','#6a4fb3','#cbbcf2',['Arándanos','Vainilla','Yogur griego'],5.4,null,true,200,false,false,'Antioxidante y suave, con arándanos y un toque de vainilla.'],
['Piña Colada Sin Alcohol','Frutales','#f5e663','#fffbd1',['Piña','Coco','Hielo'],4.9,null,true,240,true,true,'La piña colada de siempre, sin alcohol y apta para todos.'],
['Melocotón y Jengibre','Frutales','#ffb88c','#ffe3d1',['Melocotón','Jengibre','Naranja'],4.7,null,false,170,true,true,'Melocotón dulce con un punto picante de jengibre.'],
['Sandía Fresca','Refrescantes','#ff5c7a','#ffd1da',['Sandía','Menta','Lima'],4.2,null,false,110,true,true,'El batido más refrescante del verano con sandía, menta y lima.'],
['Menta y Chocolate','Refrescantes','#5ec4a8','#d1f5ea',['Menta','Cacao','Leche de avena'],5.1,null,false,220,true,true,'Combinación fresca y golosa con hojas de menta y cacao.'],
['Café Frío Cremoso','Energéticos','#8b5a3c','#e0c4ae',['Café','Leche','Hielo','Caramelo'],4.6,null,false,190,false,false,'Café frío batido con leche y un chorrito de caramelo.'],
['Açaí Power','Superfoods','#4a2c6d','#c9b2e6',['Açaí','Frutos rojos','Plátano','Granola'],6.5,5.9,true,280,true,true,'Bol bebible con açaí, frutos rojos y un toque de granola.'],
['Kiwi y Manzana','Detox','#9ed84a','#e4f7bd',['Kiwi','Manzana verde','Lima'],4.4,null,false,130,true,true,'Vitamina C a raudales con kiwi, manzana y lima.'],
['Zanahoria y Naranja','Detox','#ff8c32','#ffd9b0',['Zanahoria','Naranja','Cúrcuma'],4.3,null,false,140,true,true,'Zanahoria, naranja y cúrcuma para una piel radiante.'],
['Cacahuete y Plátano','Proteicos','#d9a066','#f4dcbc',['Mantequilla de cacahuete','Plátano','Leche','Avena'],5.7,null,false,340,false,false,'Cremoso y proteico con mantequilla de cacahuete.'],
['Frutos Rojos','Frutales','#d62f55','#f7b6c4',['Frambuesa','Mora','Fresa','Yogur'],5.3,null,false,190,false,false,'Frambuesas, moras y fresas en un batido intenso.'],
['Coco y Lima','Refrescantes','#e8f5e0','#ffffff',['Coco','Lima','Hielo','Menta'],4.8,null,false,200,true,true,'Refrescante y ligero con coco y un toque de lima.'],
['Superverde Spirulina','Superfoods','#3f8f5a','#b6e3c4',['Espirulina','Plátano','Piña','Espinacas'],6.2,null,false,150,true,true,'Un chute de nutrientes con espirulina y espinacas.'],
['Tarta de Queso y Fresa','Postres','#ffb3c6','#fff0f4',['Queso crema','Fresa','Galleta','Leche'],6.0,5.4,false,380,false,false,'Un postre en vaso con sabor a tarta de queso y fresa.'],
['Galleta Oreo','Postres','#4b4b4b','#e6e6e6',['Galleta de chocolate','Helado de vainilla','Leche'],6.2,null,false,420,false,false,'Para los golosos: galletas de chocolate y helado de vainilla.'],
['Dátiles y Canela','Energéticos','#a0674b','#e8cdbd',['Dátiles','Leche de avena','Canela','Plátano'],5.0,null,false,250,true,true,'Dulce natural a base de dátiles, canela y plátano.'],
['Pera y Jengibre','Detox','#c8d96f','#f0f5c4',['Pera','Jengibre','Limón','Apio'],4.5,null,false,125,true,true,'Pera jugosa, apio y jengibre para depurar.'],
['Maracuyá Sunrise','Frutales','#ffcc29','#ff8f5a',['Maracuyá','Naranja','Granadina'],5.2,null,false,185,true,true,'Degradado de maracuyá y naranja con un toque de granadina.'],
['Matcha Latte','Superfoods','#8fb86b','#e6f2d6',['Té matcha','Leche de avena','Miel de agave'],5.8,null,false,160,true,true,'Matcha ceremonial con leche de avena, frío y espumoso.'],
];
const products = d.map((x,i)=>{
  const id = i+1, n = String(id).padStart(2,'0');
  const [nombre,categoria,c1,c2,ingredientes,precio,oferta,dest,kcal,vegano,sl,desc]=x;
  const slug = nombre.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
  const p = {id,nombre,descripcion:desc,descripcionLarga:desc+' Preparado al momento con ingredientes naturales, sin conservantes ni colorantes artificiales.',precio,destacado:dest,categoria,tamanoMl:id%3===0?500:400,calorias:kcal,ingredientes,vegano,sinLactosa:sl,stock:5+(id*7)%20,imagen:`/images/batido-${n}.svg`};
  if(oferta) p.precioOferta=oferta;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${nombre}">
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="#fff"/></linearGradient>
<linearGradient id="dr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></linearGradient></defs>
<rect width="400" height="400" fill="url(#bg)"/>
<circle cx="320" cy="80" r="60" fill="${c1}" opacity=".18"/><circle cx="70" cy="320" r="80" fill="${c1}" opacity=".12"/>
<path d="M175 40l20 70" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M175 40l20 70" stroke="${c1}" stroke-width="6" stroke-linecap="round"/>
<path d="M105 105h190l-24 235a24 24 0 0 1-24 22h-94a24 24 0 0 1-24-22z" fill="#ffffff" opacity=".55" stroke="#fff" stroke-width="4"/>
<path d="M114 140h172l-20 198a16 16 0 0 1-16 14h-100a16 16 0 0 1-16-14z" fill="url(#dr)"/>
<ellipse cx="200" cy="140" rx="86" ry="12" fill="${c2}"/>
<ellipse cx="200" cy="108" rx="98" ry="14" fill="#fff" opacity=".9"/>
<path d="M140 190q10-12 20 0M240 210q10-12 20 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
</svg>`;
  fs.writeFileSync(`${out}/public/images/batido-${n}.svg`,svg);
  return p;
});
fs.writeFileSync(`${out}/src/data/products.json`,JSON.stringify(products,null,2)+'\n');
console.log(products.length, products.filter(p=>p.destacado).length);