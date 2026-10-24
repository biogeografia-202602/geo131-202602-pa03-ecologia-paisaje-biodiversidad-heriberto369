// PA03 · ESA WorldCover 2021 · límite municipal y buffer EXTERIOR 1 km.
// Lee al README y al cuaderno de análisis para una explicación
// sobre cómo subir los municipios a Google Earth Engine
// El asset debe contener campo `codigo` (texto de seis dígitos) y `carpeta`.
// NOTA: DEBES REEMPLAZAR POR LA RUTA DE TUS ASSETS EN LA SIGUIENTE LÍNEA
var ASSET = 'projects/REEMPLAZAR_PROYECTO/assets/tres_municipios';
// Sustituye los tres vacíos por TUS códigos de seis dígitos (con ceros iniciales).
// EJEMPLO de sintaxis (NO usar si no salieron sorteados): ['021302','010901','060402']
var IDS = ['','',''];
// El bucle exporta los tres códigos del sorteo; no usar municipios del ejemplo.
var CRS = 'EPSG:32619'; // Revisar zona UTM del municipio
var BUFFER_METROS = 1000;
var fc = ee.FeatureCollection(ASSET);
var wc = ee.ImageCollection('ESA/WorldCover/v200').first().select('Map').toUint8();
print('Municipios disponibles en asset:', fc.aggregate_array('codigo'));
// Paleta oficial ESA WorldCover 2021: las clases NO son números consecutivos.
var CLASES = [10,20,30,40,50,60,70,80,90,95,100];
var COLORES = ['006400','ffbb22','ffff4c','f096ff','fa0000',
               'b4b4b4','f0f0f0','0064c8','0096a0','00cf75','fae6a0'];
// Remap 0..10 solo para VISUALIZACIÓN. Exportar siempre wc original (banda Map).
var visual = wc.remap(CLASES, ee.List.sequence(0,10));
Map.addLayer(visual, {min:0,max:10,palette:COLORES}, 'ESA WorldCover 2021 · colores oficiales', true);
IDS.forEach(function(id) {
  var seleccion = fc.filter(ee.Filter.eq('codigo', id));
  print('Coincidencias '+id+' (debe ser 1):', seleccion.size());
  // Si no es exactamente 1, corregir el asset/ID antes de ejecutar Tasks.
  var municipio = seleccion.geometry();
  // Buffer geométrico de 1000 m; incluye interior y franja exterior.
  var regionDescarga = municipio.buffer(BUFFER_METROS, 10);
  Map.addLayer(ee.FeatureCollection([ee.Feature(municipio)]).style({
    color:'e53935',fillColor:'00000000',width:3
  }), {}, 'Límite municipal '+id, true);
  Map.addLayer(ee.FeatureCollection([ee.Feature(regionDescarga)]).style({
    color:'ffd600',fillColor:'00000000',width:2,lineType:'dashed'
  }), {}, 'Límite + buffer 1 km '+id, true);
  var carpeta = ee.String(ee.Feature(seleccion.first()).get('carpeta'));
  print('Carpeta esperada para '+id, carpeta);
  // Earth Engine Export necesita un prefijo literal del lado cliente.
  // Mantener el nombre de carpeta exacto para que R encuentre el archivo.
  // En este ejemplo se define la correspondencia explícitamente.
  // Completar SOLO con TUS municipios sorteados.
  // Ejemplo de sintaxis (no copiar salvo que coincida tu sorteo):
  // '021302':'021302_constanza', '010901':'010901_moca', '011807':'011807_sosua'
  // La clave es el código de seis dígitos; el valor es el nombre EXACTO
  // de la carpeta municipal del CSV municipios_sorteados.csv.
  var nombres = {
    '': '' // BORRAR este ejemplo vacío y escribir tres correspondencias
  };
  if (!nombres[id]) throw new Error('Añadir código y nombre de carpeta a nombres: '+id);
  Export.image.toDrive({
    image:wc.clip(regionDescarga),
    description:'worldcover_2021_'+nombres[id],
    folder:'PA03',
    fileNamePrefix:'worldcover_2021_'+nombres[id],
    region:regionDescarga,
    crs:CRS,
    scale:10,
    maxPixels:1e13,
    fileFormat:'GeoTIFF',
    formatOptions:{cloudOptimized:true}
  });
  Map.centerObject(regionDescarga,10);
});
// Tras descargar, copiar cada TIFF a datos/procesados/.
// La franja de 1 km es CONTEXTO; el cuaderno R recorta y enmascara al municipio.
// Evitar interpolación bilineal: los valores de WorldCover son categorías.
