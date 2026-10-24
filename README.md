PA03 · Ecología del paisaje y biodiversidad de
plantas<small><br>Biogeografía<br>Universidad Autónoma de Santo Domingo
(UASD)</small>
================
José-Ramón Martínez-Batlle
2026-10-17

<!-- README.md y README.html se generan a partir de README.Rmd. Edita README.Rmd. -->

Versión HTML (quizá más legible),
[aquí](https://biogeografia-master.github.io/ecologia-paisaje-biodiversidad-plantas/README.html)

# Fecha/hora de entrega

**VER PORTAL DE LA ASIGNATURA.**

# Propósito

Estudiar la composición y configuración de los paisajes municipales
dominicanos, y sus asociaciones con la riqueza observada y la
composición florística de registros de presencia de GBIF. La pregunta
debe apoyarse en Forman y Godron (1986), Forman (1995), y desarrollos
posteriores de ecología del paisaje, como McGarigal y Marks (1995),
Fahrig (2003), Turner y Gardner (2015), Fahrig (2013), Haddad et al.
(2015), Hesselbarth et al. (2019), entre otros. El producto final es un
**minimanuscrito reproducible**, no una colección de mapas.

Por la costumbre que hemos tenido en prácticas anteriores, aclaro que en
ésta particularmente **no utilizaremos H3 en ninguna etapa.** Los
insumos de cobertura serán **ráster categóricos** obtenidos, por ti,
mediante Google Earth Engine (GEE). Las unidades de análisis de
biodiversidad serán ventanas cuadradas regulares, definidas en metros.

# Objetivos

1.  Interpretar el mosaico parche–corredor–matriz y distinguir
    composición de configuración.
2.  Obtener y auditar coberturas ráster de GEE.
3.  Comparar descriptivamente los paisajes de tres municipios y realizar
    análisis de biodiversidad e inferencia exploratoria con ventanas
    espaciales dentro de **cada uno de los tres municipios**.
4.  Reproducir y comparar al menos cuatro métricas homologables en R y
    QGIS.
5.  Analizar asociaciones entre riqueza observada, composición
    florística y estructura paisajística sin confundir registro con
    abundancia ni ausencia de registro con ausencia biológica.
6.  Auditar críticamente las herramientas, la escala y el apoyo de IA.

# Organización espacial y selección

Selecciona **tres municipios dominicanos** mediante sorteo reproducible
(semilla registrada, universo de municipios documentado, sin reemplazo).
Aclaro que tres municipios **no** constituyen muestra suficiente para
modelar inferencialmente relaciones paisaje–riqueza, así que a la hora
extrapolar resultados o extraer conclusiones, es importante permear la
redacción con la mayor cautela posible.

Los límites municipales ya están proporcionados en
`datos/entrada/datos_por_municipio/<codigo_nombre>/municipio_<nombre>.gpkg`,
por ejemplo,
`datos/entrada/datos_por_municipio/021302_constanza/municipio_constanza.gpkg`;
documenta su procedencia (Oficina Nacional de Estadística 2021) y
verifica topología. Los estudiantes cargarán en GEE una geometría
municipal por municipio (Shapefile subido a asset de Google Earth
Engine); usarán el **mismo CRS métrico, tamaño de celda y alineación**
en los análisis comparados. Para los análisis en R se aconseja usar
WGS84 UTM 19N (EPSG:32619), pero ten presente que cada fuente en GEE, u
otros proveedores, podría usar otro sistema. Lo importante es que para
calcular distancias y áreas no uses coordenadas geográficas.

# Mandatos obligatorios

1.  **Pregunta e hipótesis.** Formular una pregunta biogeográfica
    falsable; citar a Forman y Godron, Forman, Turner/Gardner,
    McGarigal, Fahrig y literatura metodológica actual.
2.  **Sorteo.** Registrar lista de municipios candidatos, semilla y tres
    municipios sorteados. Anuncia tu elección en el foro y verifica que
    nadie haya elegido tu set de municipios antes que tú, en cuyo caso
    deberás elegir un nuevo set.
3.  **GEE.** Crear o utilizar un proyecto elegible de Earth Engine para
    uso no comercial; obtener ESA WorldCover 2021 v200 (10 m;
    `ESA/WorldCover/v200`) para cada municipio **y una franja exterior
    de 1 km**. Exportar GeoTIFF de banda `Map` con clases enteras, sin
    convertir a RGB; conservar el script JavaScript y los metadatos para
    incluirlo al final del manuscrito en la sección de reproducibilidad.
    El uso de Dynamic World/NDVI es ampliación, no sustitución.
4.  **Preparación.** Revisar CRS, resolución, extensión, origen de
    cuadrícula, categorías, NoData y límites; documentar el tratamiento
    de celdas fronterizas. Usar vecino más cercano para ráster
    categóricos.
5.  **Interpretación.** Delimitar clases de hábitat de interés, matriz,
    parches y posibles corredores; distinguir inferencia estructural de
    conectividad funcional.
6.  **Métricas en R.** Calcular métricas de composición (PLAND, SHDI),
    parches (NP, PD), bordes (ED), dominancia (LPI) y, si es pertinente,
    forma/aislamiento, mediante `landscapemetrics`.
7.  **Repetición en QGIS.** Instalar y probar LecoS; calcular **al menos
    cuatro métricas con definición verdaderamente homologable** a las de
    R, incluyendo medidas de clase y paisaje cuando sea posible. Si
    LecoS no implementa alguna de las cuatro con la misma definición,
    elegir sustituta documentada o implementar el cálculo explícito en
    QGIS con calculadora ráster/estadística zonal/Python y demostrarlo.
    No inventar equivalencias.
8.  **Comparación.** Entregar tabla por municipio, clase, nivel,
    unidades, definición, vecindad 4/8, valor R, valor QGIS, diferencia
    absoluta y diferencia relativa cuando el denominador no sea cero,
    describir y auditar las discrepancias numéricas (no aplicar pruebas
    de significación a diferencias deterministas entre programas).
    Explicar discrepancias por máscara, borde, vecindad, unidades,
    redondeo o implementación.
9.  **GBIF.** Usar registros de Plantae con coordenadas, fecha, taxón y
    origen; registrar consulta, fecha y DOI de descarga cuando
    corresponda. Comprobar que no existan duplicados, coordenadas
    sospechosas, registros sin taxonomía fiable y observaciones fuera
    del municipio (es recomendable hacerlo en QGIS). Documentar
    decisiones; no interpretar número de registros como abundancia. La
    fuente de los registros de ocurrencia es GBIF (GBIF.org User 2026),
    y los archivos se encuentran en
    `datos/entrada/datos_por_municipio/<codigo_nombre>/gbif_flora_<nombre>.csv`,
    por ejemplo,
    `datos/entrada/datos_por_municipio/021302_constanza/gbif_flora_constanza.csv`.
10. **Ventanas espaciales.** Crear cuadrícula cuadrada de 1×1 km o 2×2
    km (o justificar otra escala); intersectar con municipio y fijar
    criterio de superficie mínima; calcular por ventana métricas de
    paisaje y riqueza observada, intensidad de registro y matriz de
    presencia/ausencia de especies.
11. **Ecología numérica.** Explorar riqueza vs. PLAND/PD/ED u otras
    variables justificadas; comprobar colinealidad, autocorrelación y
    cobertura de registros. Si los datos lo permiten, ajustar modelo de
    conteo apropiado; interpretar resultados como asociaciones, no
    causalidad. Comparar ED y SHDI entre municipios mediante
    Kruskal–Wallis y contrastes posteriores por pares (Wilcoxon con
    ajuste Holm), como inferencia exploratoria; evaluar Moran global por
    municipio y métrica antes de interpretar los valores p.
12. **Sensibilidad.** Discutir al menos una decisión de escala,
    definición de hábitat o vecindad. No inferir ausencia de plantas en
    ventanas sin registros.
13. **Comunicación.** Entregar minimanuscrito (4–8 páginas de texto
    principal, referencias y anexos aparte), presentación y defensa;
    conservar scripts, datos derivados y metadatos necesarios para
    reproducir resultados.
14. **Auditoría IA.** Durante la defensa, demostrar al menos un error,
    limitación o afirmación no verificada de IA y cómo se comprobó. Si
    no se utilizó IA, declararlo.

# Productos mínimos

- Manuscrito, basado en el archivo `plantilla.Rmd`.
- `plantilla.Rmd` compilado, que ejecuta `analisis.Rmd` como cuaderno
  hijo y muestra resultados de los tres municipios; código común, sin
  duplicaciones. Es imprescindible que ejecutes el código del cuaderno
  `analisis.Rmd` antes de redactar tu manuscrito; consulta una demo de
  prueba del cuaderno de análisis, tejida en HTML, [en este
  enlace](https://biogeografia-master.github.io/ecologia-paisaje-biodiversidad-plantas/analisis.html).
- Script `exportar_worldcover_desde_gee.js` adaptado y evidencia de las
  tareas exportadas.
- GeoTIFF por municipio, límites vectoriales y tabla de procedencia.
- Proyecto QGIS `.qgz` del estudiante y CSV exportado de LecoS; cuatro
  comparaciones R–QGIS comprobables.
- Tabla por ventana, mapas, boxplots, resultados de Kruskal–Wallis,
  comparaciones por pares y Moran, además del análisis exploratorio de
  riqueza GBIF.
- Presentación, defensa y registro de auditoría de IA.

# Evaluación (100 %)

| Criterio                                                                          | Puntos |
|:----------------------------------------------------------------------------------|-------:|
| Manuscrito, introducción: pregunta, hipótesis y fundamentación                    |     15 |
| Manuscrito, metodología y resultados: GEE, GBIF, metadatos y calidad de datos     |     15 |
| Manuscrito, metodología y resultados: métricas, homologación y comparación R–QGIS |     20 |
| Manuscrito, metodología y resultados: Ecología numérica y control de sesgos       |     20 |
| Discusión, escala e incertidumbre                                                 |     15 |
| Reproducibilidad, defensa y auditoría IA                                          |     15 |

# Glosario de métricas y alcance de la inferencia

Las métricas son **descriptores del patrón espacial**, no indicadores
universales de calidad ecológica. Las métricas de **clase** se calculan
para una cobertura específica; las de **paisaje** resumen el mosaico
completo.

| Sigla  | Nombre                                | Nivel y unidad habitual         | Interpretación y precaución                                              |
|:-------|:--------------------------------------|:--------------------------------|:-------------------------------------------------------------------------|
| PLAND  | Porcentaje del paisaje                | Clase; %                        | Proporción ocupada por una clase; mide **composición**, no conectividad. |
| NP     | Número de parches                     | Clase o paisaje; conteo         | Depende de resolución, área y vecindad.                                  |
| PD     | Densidad de parches                   | Clase o paisaje; parches/100 ha | Normaliza NP por superficie; sensible a escala.                          |
| ED     | Densidad de bordes                    | Clase o paisaje; m/ha           | Depende de reglas para bordes externos y NoData.                         |
| LPI    | Índice de parche mayor                | Paisaje; %                      | Porcentaje de superficie del mayor parche.                               |
| SHDI   | Diversidad de Shannon                 | Paisaje; adimensional           | Diversidad de **coberturas**, no de especies.                            |
| AI     | Índice de agregación                  | Clase/paisaje; %                | Configuración y adyacencia entre celdas.                                 |
| ENN_MN | Distancia media al vecino más cercano | Clase; m                        | Aislamiento geométrico, no dispersión real.                              |

**Clases WorldCover empleadas.** Se conserva la clasificación original
de ESA WorldCover 2021 (banda `Map`, códigos 10, 20, 30, 40, 50, 60, 70,
80, 90, 95 y 100). **PLAND, NP y PD se calculan para cada clase por
separado** (por ejemplo, cobertura arbórea = **10**; manglar = **95**);
**ED, LPI y SHDI resumen todas las clases válidas del mosaico**. La
tabla completa de categorías, con sus colores oficiales, y las figuras
didácticas que explican los índices están en `analisis.Rmd`. No combinar
clases sin una hipótesis y reclasificación documentadas. Consulta una
demo de prueba del cuaderno de análisis, tejida en HTML, [en este
enlace](https://biogeografia-master.github.io/ecologia-paisaje-biodiversidad-plantas/analisis.html)

Seis métricas obligatorias (PLAND, NP, PD, ED, LPI y SHDI) constituyen
un **núcleo suficiente** para una práctica introductoria; AI y ENN_MN
son ampliaciones justificadas, no un requisito de acumular índices. Para
la comparación R–QGIS se seleccionan **cuatro métricas verdaderamente
equivalentes**, verificando nivel, unidades, vecindad y definición de
borde. Los contrastes inferenciales se aplican a relaciones ecológicas
con replicación espacial adecuada, **no** a diferencias de software. Se
deben informar tamaños de efecto, incertidumbre y diagnóstico de
supuestos; las ventanas vecinas pueden presentar autocorrelación
espacial.

## Ejecución integrada

El único código R ejecutable está en **`analisis.Rmd`**, el cual se
puede abrir y ejecutar por bloques o tejer independientemente (consulta
una demo de prueba del cuaderno de análisis, tejida en HTML, [en este
enlace](https://biogeografia-master.github.io/ecologia-paisaje-biodiversidad-plantas/analisis.html)).
Por otro lado, `plantilla.Rmd` incorpora el cuaderno `analisis.Rmd` como
“hijo” mediante `knitr::knit_child()`. **No hay parámetros YAML, ni
scripts R externos, ni modo sintético.** El estudiante debe completar
`set.seed()` en el bloque `sorteo-y-shapefile` y descargar los tres TIFF
reales de GEE antes de tejer el manuscrito. La compilación del README no
instala paquetes ni ejecuta análisis.

# Datos entregados y estructura del repositorio

Los insumos **reales** de la práctica se encuentran en
`datos/entrada/datos_por_municipio/`, con una carpeta por municipio.
Cada una contiene `gbif_flora_<nombre>.csv` (presencias de plantas) y
`municipio_<nombre>.gpkg` (límite). El inventario completo está en
`datos/entrada/catalogo_municipios.csv`. Cualquier columna residual
procedente de prácticas anteriores se excluye del análisis.

- `README.Rmd`: **única fuente de mandatos, instrucciones, evaluación y
  procedimientos**; sus salidas HTML/PDF son copias de lectura.
- `plantilla.Rmd`: **plantilla obligatoria para redactar el
  minimanuscrito científico**, distinta del cuaderno de análisis.
  Conservar su estructura APA 7 y adaptar título, resumen, métodos,
  resultados, discusión y bibliografía. La salida PDF debe generarse
  nuevamente desde la plantilla actual.
- `analisis.Rmd`: único cuaderno con **todo** el código R: inventario,
  sorteo, exportación Shapefile, limpieza GBIF, ráster, métricas,
  ventanas, modelos, ordenación y comparación QGIS. Consulta una demo de
  prueba del cuaderno de análisis, tejida en HTML, [en este
  enlace](https://biogeografia-master.github.io/ecologia-paisaje-biodiversidad-plantas/analisis.html)
- `datos/procesados/municipios_sorteados.csv`: lo genera el bloque de
  sorteo; se lee automáticamente en el bloque de análisis.
- `exportar_worldcover_desde_gee.js`: script de exportación por
  municipio.
- `qgis/resultados_lecos.csv`: plantilla vacía para registrar métricas
  QGIS reales y compararlas automáticamente con R.
- `datos/procesados/`: salidas ráster, geometrías de trabajo y tablas
  derivadas.
- `resultados/`: tablas y figuras reproducibles.

# Procedimiento detallado (únicas instrucciones oficiales)

## 1. Preparar R y el proyecto

Acepta la práctica y abre tu copia local del repo en RStudio. **Todo el
código R** se encuentra en `analisis.Rmd`. Consulta una demo de prueba
del cuaderno de análisis, tejida en HTML, [en este
enlace](https://biogeografia-master.github.io/ecologia-paisaje-biodiversidad-plantas/analisis.html).

## 2. Sortear tres municipios y crear el Shapefile

Abrir el archivo `analisis.Rmd`, completar `set.seed()` con **un entero
de 100 a 999999** en el bloque `sorteo-y-shapefile` y ejecutarlo. El
cuaderno escribe `datos/procesados/municipios_sorteados.csv` y
`datos/procesados/tres_municipios.shp` (junto con `.shx`, `.dbf`,
`.prj`). Registrar la semilla y los tres municipios en el manuscrito. El
bloque `ejecutar-analisis` recupera los municipios directamente de ese
CSV.

**No subir únicamente el `.shp`:** seleccionar todos los componentes del
Shapefile al crear el asset de GEE. Si cambia el sorteo, sustituir
también el asset y los GeoTIFF correspondientes.

## 3. Obtener acceso no comercial a Google Earth Engine

1.  Entrar en [Earth Engine](https://earthengine.google.com/) con cuenta
    Google e iniciar el proceso de registro en [registro de Earth
    Engine](https://code.earthengine.google.com/register).
2.  Crear o seleccionar un proyecto de **Google Cloud** en [Cloud
    Console](https://console.cloud.google.com/), con identificador
    propio, y habilitar **Earth Engine API** para ese proyecto cuando se
    solicite.
3.  En el registro de Earth Engine, declarar correctamente el **uso no
    comercial educativo/investigador**, seleccionar la modalidad
    gratuita elegible (*Community*, si aparece con ese nombre en el
    formulario vigente), y completar la verificación requerida. No
    declarar uso comercial como académico. Las condiciones, cuotas y
    pantallas pueden cambiar: seguir las indicaciones oficiales
    mostradas al registrarse.
4.  Seleccionar el proyecto registrado en [Earth Engine Code
    Editor](https://code.earthengine.google.com/). Verificar que el
    editor permita ejecutar un ejemplo antes de intentar exportaciones.
5.  **Subir el límite a GEE.** Generar primero el Shapefile en
    `datos/procesados/tres_municipios.*` (lo cual incluye `.shp`,
    `.shx`, `.dbf` y `.prj`) con el código R anterior (Shapefile en
    EPSG:4326). Abrir el [Code
    Editor](https://code.earthengine.google.com/), ir a **Assets → NEW →
    Table upload**, seleccionar el Shapefile (archivo `.shp` y todos los
    asociados que tengan el nombre `tres_municipios`) y definir un
    nombre de asset, por ejemplo `tres_municipios`. Iniciar **UPLOAD** y
    esperar a que finalice la tarea de ingesta. Copiar el identificador
    completo del asset, del tipo
    `projects/MI_PROYECTO/assets/tres_municipios`, en la variable
    `ASSET` del JavaScript. Verificar que el asset contiene las
    propiedades de texto `codigo` (seis dígitos, con ceros iniciales) y
    `carpeta` (por ejemplo `021302_constanza`), y que cada código
    aparece exactamente una vez. **No subir directamente el GPKG**:
    convertirlo previamente a un formato admitido pues GEE no admite
    GeoPackage.
6.  **Verificar el municipio y su buffer.** El JavaScript dibuja el
    **límite municipal en rojo** y el **límite exterior del buffer de 1
    km en amarillo discontinuo**. El buffer se calcula en metros
    mediante `geometry.buffer(1000, 10)`; no debe calcularse en grados.
    Comprobar visualmente que el municipio está dentro del buffer y que
    las geometrías no están desplazadas. El GeoTIFF exportado cubre
    municipio **más** franja exterior de 1 km, mientras que las métricas
    municipales y las presencias se recortan al **límite original sin
    buffer** en R y QGIS. No confundir el área de descarga con la unidad
    de análisis.
7.  **Exportar y nombrar.** Editar `IDS` con los tres códigos
    seleccionados y completar el objeto `nombres` del JS con sus
    carpetas (`codigo_nombre`). Ejecutar el script y comprobar las
    coincidencias impresas (una por municipio). Iniciar las tareas en
    **Tasks**, descargar los TIFF de Google Drive y guardarlos en
    `datos/procesados/` con nombres exactos como
    `worldcover_2021_021302_constanza.tif`. Registrar proyecto, asset,
    fecha, parámetros, CRS y nombre de archivo; no publicar
    credenciales.

## 4. Preparar cobertura y controlar calidad

Usar `ESA/WorldCover/v200`, banda `Map` (2021, 10 m nominales). Para
comparabilidad mantener categorías originales, CRS proyectado en metros,
tamaño de píxel, regla de borde, máscara y conectividad. Comprobar
alineación de cuadrícula entre exportaciones; remuestrear únicamente con
**vecino más cercano** si es necesario. Nunca usar RGB o interpolación
bilineal para clases. Guardar tabla de clases y proporciones, porcentaje
NoData y capturas de los parámetros.

## 5. Ejecutar el cuaderno R y calcular métricas

Tras exportar y descargar los tres GeoTIFF de WorldCover, guardarlos
como `datos/procesados/worldcover_2021_<codigo_nombre>.tif` (exactamente
el nombre indicado por el CSV del sorteo). Lee el cuaderno
`analisis.Rmd` y, luego de leerlo detenidamente y haber elegido una
semilla de reproducibilidad (más detalles en el cuaderno), ejecuta el
código del cuaderno. No se requieren archivos de demostración. El bloque
`motor-analitico` dicho cuaderno contiene las funciones y cálculos, y
produce ráster enmascarados `worldcover_municipio_<codigo_nombre>.tif`.
Estos últimos, no los TIFF con buffer, son los insumos de QGIS.

## 6. QGIS: comparación reproducible con R

1.  Abrir QGIS 3.x. En **Complementos → Administrar e instalar
    complementos**, buscar **LecoS** e instalarlo; comprobar que
    funciona con la versión local. Registrar versiones de QGIS, GDAL y
    LecoS.
2.  Añadir **cada uno** de los tres ráster
    `datos/procesados/worldcover_municipio_*.tif` producidos por R (no
    los TIFF con buffer), y su `municipio_*.gpkg`. En propiedades del
    ráster comprobar CRS proyectado, 10 m nominales, resolución efectiva
    tras reproyección, NoData, valores enteros y clases.
3.  Abrir LecoS y seleccionar el ráster categórico. Ejecutar las
    métricas equivalentes de **clase** y **paisaje**, indicando vecindad
    8 cuando la herramienta permita configurarla. No equiparar métricas
    de distinto nivel. Seleccionar al menos cuatro métricas homologables
    entre las disponibles; anotar fórmula, unidades y tratamiento del
    borde.
4.  Si LecoS no permite alguna métrica, implementar una alternativa
    **explícita** con herramientas nativas de QGIS y documentar el
    procedimiento; no rellenar valores aproximados como si fueran
    equivalentes.
5.  Exportar valores reales al CSV `qgis/resultados_lecos.csv`, con
    columnas `municipio,nivel,clase,metrica,valor_qgis`; por ejemplo,
    `nivel=paisaje`, `clase` vacío y `metrica=shdi`. Para PLAND de la
    clase bosque usar `nivel=clase`, `clase=10`, `metrica=pland` (no
    confundir clase 10 con 20: árboles frente a matorral). Usar los
    códigos **ESA originales**: 10 árboles, 20 matorral, 30 herbáceas,
    40 cultivos, 50 construido, 60 suelo desnudo, 70 nieve/hielo, 80
    agua, 90 humedales herbáceos, 95 manglares y 100 musgos/líquenes.
6.  Ejecutar de nuevo `ejecutar-analisis`. El cuaderno cotejará valores
    de R y QGIS por municipio, nivel, clase y métrica. Revisar
    diferencias absolutas y relativas y causas (NoData, bordes,
    vecindad, escala, unidades). Entregar el proyecto QGIS `.qgz` y una
    tabla de equivalencia auditada.

**Inferencia:** no se aplican pruebas de hipótesis a diferencias
deterministas entre dos programas que calculan la misma definición. Se
describen discrepancias, se comprueban tolerancias y se busca su causa.
Para comparar municipios, se realizan Kruskal–Wallis exploratorios de ED
y SHDI sobre **ventanas**, con Wilcoxon por pares ajustado por Holm y
Moran global por municipio, pero no inferir a toda RD a partir de tres
municipios seleccionados. Las ventanas cercanas no son réplicas
independientes: Moran ayuda a diagnosticar la dependencia, pero no la
corrige en Kruskal–Wallis. Interpretar sus p-valores solo
exploratoriamente; registrar esfuerzo de GBIF y superficie de ventanas.

## 7. GBIF, ventanas y ecología numérica

Los resultados inferenciales y sus tablas se generan íntegramente en
`analisis.Rmd`; no se requiere ejecutar scripts R externos. Los boxplots
usan mayor anchura (`fig.width=11`) para evitar superposición de
municipios.

Los CSV municipales son **insumos de presencia**, no censos. Revisar
campos `especie`, `scientificName`, `decimalLongitude`,
`decimalLatitude`, `coordinateUncertaintyInMeters`, `occurrenceID`,
`eventDate`, `basisOfRecord` y, cuando exista, `hex_id` (ignorar).
Auditar duplicados, fechas, coordenadas sospechosas, incertidumbre,
identificación y puntos fuera del límite. Registrar número inicial/final
y decisiones de exclusión. La limpieza inicial del ejemplo no sustituye
CoordinateCleaner ni una revisión taxonómica.

Construir ventanas cuadradas regulares de 1–2 km, recortadas por límite
municipal y con criterio explícito de superficie mínima. Asociar riqueza
observada y número de registros a cada ventana; las ventanas sin
registros **no representan ausencias confirmadas**. Calcular métricas
por ventana con máscara correcta (no simplemente el rectángulo de
extensión), analizar colinealidad, intensidad de registros,
autocorrelación (Moran global con vecindad reina) y escala. Si los datos
lo permiten, modelo exploratorio de conteos si procede. No se requiere
NMDS: las matrices florísticas pueden ser demasiado dispersas. Aplicar
Kruskal–Wallis a ED y SHDI, comparaciones por pares con ajuste Holm y
Moran global sobre ventanas contiguas; discutir supuestos y
limitaciones. Las ventanas proporcionan replicación espacial dentro de
cada municipio, pero no son observaciones independientes por defecto:
comprobar autocorrelación, esfuerzo de registro y pseudorreplicación;
tres municipios no permiten inferencia poblacional sobre todos los
municipios dominicanos.

## 8. Redactar y defender el minimanuscrito con `plantilla.Rmd`

**Obligatorio usar `plantilla.Rmd` como punto de partida del manuscrito
científico** (4–8 páginas de texto principal, sin contar
referencias/anexos). Sustituir todos los textos de ejemplo, ajustar
título/resumen/palabras clave, introducir hipótesis, métodos
replicables, tablas y figuras producidas por código, resultados con
magnitudes y unidades, discusión fundamentada en Forman y autores
posteriores, limitaciones y bibliografía. Mantener APA 7 cuando sea
técnicamente viable; documentar cualquier ajuste requerido por la
instalación LaTeX. El manuscrito **ejecuta** el cuaderno hijo mediante
`knitr::knit_child()`; los cálculos residen en `analisis.Rmd`,
compartido por ambos. No se copian y pegan cálculos entre archivos. En
la defensa se debe identificar un error o limitación de IA, o declarar
no uso.

## 9. Compilar el mandato

**No existen otros documentos normativos** en este repositorio: las
salidas HTML/PDF de `README.Rmd` son representaciones del mismo mandato.
Los scripts contienen comentarios técnicos de ejecución, no mandatos
alternativos.

# Bibliografía de partida

Forman y Godron (1986); Forman (1995); McGarigal y Marks (1995); Turner
y Gardner (2015); Fahrig (2003, 2013); Haddad et al. (2015); Hesselbarth
et al. (2019). Véase `bibliografia.bib`.

# Avisos científicos

WorldCover v200 representa **2021**, no una serie temporal. Su
comparación con registros GBIF de otras fechas requiere cautela.
WorldCover 2020 v100 y 2021 v200 **no** deben diferenciarse ingenuamente
para inferir cambio real, porque cambió también el algoritmo. Los
resultados de LecoS y `landscapemetrics` no son intercambiables sin
verificar definiciones. La cuadrícula y el tamaño de ventana influyen en
las métricas, debido al problema de la escala y al problema de la unidad
de área modificable (MAUP), que consiste en una estrategia clave de
mitigación que busca utilizar el nivel más detallado y desagregado
posible de captación de datos para reducir el sesgo estadístico
provocado por la agregación artificial de límites; para más información,
ver Wong (2009). Un dato GBIF de presencia no equivale a un censo ni a
abundancia.

# Referencias

<div id="refs" class="references csl-bib-body hanging-indent"
entry-spacing="0">

<div id="ref-fahrig_2003" class="csl-entry">

Fahrig, Lenore. 2003. «Effects of Habitat Fragmentation on
Biodiversity». *Annual Review of Ecology, Evolution, and Systematics*
34: 487-515. <https://doi.org/10.1146/annurev.ecolsys.34.011802.132419>.

</div>

<div id="ref-fahrig_2013" class="csl-entry">

———. 2013. «Rethinking Patch Size and Isolation Effects: The Habitat
Amount Hypothesis». *Journal of Biogeography* 40: 1649-63.
<https://doi.org/10.1111/jbi.12130>.

</div>

<div id="ref-forman_1995" class="csl-entry">

Forman, Richard T. T. 1995. *Land Mosaics: The Ecology of Landscapes and
Regions*. Cambridge University Press.

</div>

<div id="ref-forman_godron_1986" class="csl-entry">

Forman, Richard T. T., y Michel Godron. 1986. *Landscape Ecology*.
Wiley.

</div>

<div id="ref-gbiforg_user_occurrence_2026" class="csl-entry">

GBIF.org User. 2026. «Occurrence Download». The Global Biodiversity
Information Facility. <https://doi.org/10.15468/DL.J9PWMZ>.

</div>

<div id="ref-haddad_2015" class="csl-entry">

Haddad, Nick M. et al. 2015. «Habitat Fragmentation and Its Lasting
Impact on Earth’s Ecosystems». *Science Advances* 1 (2): e1500052.
<https://doi.org/10.1126/sciadv.1500052>.

</div>

<div id="ref-hesselbarth_2019" class="csl-entry">

Hesselbarth, Maximilian H. K. et al. 2019. «landscapemetrics: An
Open-Source R Tool to Calculate Landscape Metrics». *Ecography* 42:
1648-57. <https://doi.org/10.1111/ecog.04617>.

</div>

<div id="ref-mcgarigal_marks_1995" class="csl-entry">

McGarigal, Kevin, y Barbara J. Marks. 1995. «FRAGSTATS: Spatial Pattern
Analysis Program for Quantifying Landscape Structure». USDA Forest
Service.

</div>

<div id="ref-one2021_division_territorial" class="csl-entry">

Oficina Nacional de Estadística. 2021. «División Territorial 2021».
Ministerio de Economía, Planificación y Desarrollo, República
Dominicana.
<http://www.one.gob.do/publicaciones/2021/division-territorial-2021/?altTemplate=publicacionOnline>.

</div>

<div id="ref-turner_gardner_2015" class="csl-entry">

Turner, Monica G., y Robert H. Gardner. 2015. *Landscape Ecology in
Theory and Practice: Pattern and Process*. Springer.

</div>

<div id="ref-WONG2009169" class="csl-entry">

Wong, D. W. 2009. «Modifiable Areal Unit Problem». En *International
Encyclopedia of Human Geography*, editado por Rob Kitchin y Nigel
Thrift, 169-74. Oxford: Elsevier.
https://doi.org/<https://doi.org/10.1016/B978-008044910-4.00475-2>.

</div>

</div>
