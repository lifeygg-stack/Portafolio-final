"""
Script de empaquetado para generar dist/bundle.js a partir de los módulos en src/.
Permite que la aplicación funcione tanto de forma modular (ES Modules)
como empaquetada para Streamlit y apertura directa local (file://).
"""

import os
import re

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(BASE_DIR, 'src')
DIST_DIR = os.path.join(BASE_DIR, 'dist')

MODULE_FILES = [
    os.path.join(SRC_DIR, 'data', 'chaptersData.js'),
    os.path.join(SRC_DIR, 'data', 'labData.js'),
    os.path.join(SRC_DIR, 'components', 'notebook.js'),
    os.path.join(SRC_DIR, 'simulators', 'evaporation.js'),
    os.path.join(SRC_DIR, 'simulators', 'orbit.js'),
    os.path.join(SRC_DIR, 'simulators', 'projectile.js'),
    os.path.join(SRC_DIR, 'simulators', 'gasLaws.js'),
    os.path.join(SRC_DIR, 'simulators', 'energy.js'),
    os.path.join(SRC_DIR, 'simulators', 'phScale.js'),
    os.path.join(SRC_DIR, 'simulators', 'snellOptics.js'),
    os.path.join(SRC_DIR, 'app.js'),
]

def build():
    os.makedirs(DIST_DIR, exist_ok=True)
    bundle_parts = [
        "// El Universo de las Preguntas - Standalone Bundle",
        "// Auto-generado a partir de la arquitectura modular en src/",
        "(function() {",
        "  'use strict';",
    ]

    for file_path in MODULE_FILES:
        rel_path = os.path.relpath(file_path, BASE_DIR)
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()

        # Eliminar sentencias import
        content = re.sub(r'^\s*import\s+.*?from\s+[\'"].*?[\'"];?\s*$', '', content, flags=re.MULTILINE)
        # Reemplazar export const / export class / export function por declaraciones globales
        content = re.sub(r'^\s*export\s+const\s+', 'const ', content, flags=re.MULTILINE)
        content = re.sub(r'^\s*export\s+class\s+', 'class ', content, flags=re.MULTILINE)
        content = re.sub(r'^\s*export\s+function\s+', 'function ', content, flags=re.MULTILINE)
        content = re.sub(r'^\s*export\s+default\s+', '', content, flags=re.MULTILINE)

        bundle_parts.append(f"\n// --- INICIO: {rel_path} ---")
        bundle_parts.append(content)
        bundle_parts.append(f"// --- FIN: {rel_path} ---\n")

    bundle_parts.append("})();")
    bundle_code = "\n".join(bundle_parts)

    out_file = os.path.join(DIST_DIR, 'bundle.js')
    with open(out_file, 'w', encoding='utf-8') as f:
        f.write(bundle_code)
    print(f"Bundle generado exitosamente en {out_file} ({len(bundle_code)} bytes)")

if __name__ == '__main__':
    build()
