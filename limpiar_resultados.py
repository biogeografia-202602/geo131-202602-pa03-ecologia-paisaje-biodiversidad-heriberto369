#!/usr/bin/env python3
"""Limpieza segura de productos de PA03. Por defecto, solo muestra cambios.
Uso: python3 limpiar_resultados.py          (simulacion)
     python3 limpiar_resultados.py --aplicar (borrado real)
"""
from pathlib import Path
import argparse

BASE = Path(__file__).resolve().parent
p = argparse.ArgumentParser(description=__doc__)
p.add_argument('--aplicar', action='store_true', help='Borrar los resultados enumerados')
a = p.parse_args()

# SOLO productos conocidos; nunca datos/entrada, archivos fuente ni TIFF de GEE.
carpetas = [BASE/'resultados'/'figuras', BASE/'resultados'/'mapas',
            BASE/'resultados'/'tablas']
archivos = []
for carpeta in carpetas:
    if carpeta.exists():
        archivos.extend(f for f in carpeta.rglob('*') if f.is_file() and f.name != '.gitkeep')
procesados = BASE/'datos'/'procesados'
if procesados.exists():
    for patron in ('municipios_sorteados.csv', 'tres_municipios.*',
                   'worldcover_municipio_*.tif', 'worldcover_municipio_*.tif.aux.xml'):
        archivos.extend(f for f in procesados.glob(patron) if f.is_file())
# Se conserva deliberadamente worldcover_2021_*.tif: descargas de GEE costosas.
for nombre in ('plantilla.html', 'README.pdf'):
    f = BASE/nombre
    if f.is_file(): archivos.append(f)
for f in BASE.glob('*.utf8.md'): archivos.append(f)
for f in BASE.glob('*.knit.md'): archivos.append(f)
archivos = sorted(set(archivos))
if not archivos:
    print('No hay productos generados que limpiar.')
else:
    for f in archivos:
        print(('BORRAR' if a.aplicar else 'SIMULAR'), f.relative_to(BASE))
    if a.aplicar:
        for f in archivos: f.unlink()
        print(f'Eliminados {len(archivos)} archivos. Datos originales conservados.')
    else:
        print(f'{len(archivos)} archivos identificados; no se ha borrado nada.')
        print('Para ejecutar: python3 limpiar_resultados.py --aplicar')
