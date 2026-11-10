# El Universo de las Preguntas

Plataforma didáctica interactiva de ciencias naturales y su didáctica diseñada para la formulación de preguntas investigables y el modelamiento computacional en los grados 9°, 10° y 11° de educación secundaria y media.

Proyecto desarrollado para el curso **Ciencias Naturales y su Didáctica III** de la Universidad de Antioquia (UdeA).

---

## Estructura del Repositorio

El código original ha sido desacoplado en una arquitectura modular limpia, separando datos, estilos, motores de simulación numérica y componentes de interfaz:

```text
el-universo-de-las-preguntas/
├── assets/
│   └── images/
│       └── caramelo-escaso.jpg         # Imagen fotográfica extraída del caso de estudio
├── dist/
│   └── bundle.js                       # Empaquetado compilado para ejecución autónoma
├── scripts/
│   └── build_bundle.py                 # Script de compilación y empaquetado sin dependencias npm
├── src/
│   ├── app.js                          # Controlador principal y enrutador de vistas
│   ├── components/
│   │   └── notebook.js                 # Cuaderno del explorador con persistencia en localStorage
│   ├── data/
│   │   ├── chaptersData.js             # Ciclo de indagación, taxonomía de preguntas y matriz epistemológica
│   │   └── labData.js                  # Estándares MEN, ecuaciones y retos didácticos por grado
│   ├── simulators/
│   │   ├── energy.js                   # Conservación de energía mecánica (Grados 10°-11°)
│   │   ├── evaporation.js              # Evaporación molecular y Maxwell-Boltzmann (Capítulo 2)
│   │   ├── gasLaws.js                  # Leyes de los gases ideales P·V=n·R·T (Grados 9°-10°)
│   │   ├── orbit.js                    # Mecánica orbital y gravitación de Newton (Capítulo 3 y Grado 11°)
│   │   ├── phScale.js                  # Escala de pH y neutralización ácido-base (Grados 10°-11°)
│   │   ├── projectile.js               # Cinemática 2D de proyectiles con arrastre (Grado 10°)
│   │   └── snellOptics.js              # Refracción de la luz y reflexión total interna (Grados 9° y 11°)
│   └── styles/
│       ├── editorial.css               # Tipografía, rejilla cósmica y superficies de lectura
│       └── simulators.css              # Controles interactivos, telemetría y lienzos de simulación
├── .gitignore                          # Exclusiones de control de versiones
├── .streamlit/
│   └── config.toml                     # Configuración del servidor y paleta visual en Streamlit
├── app.py                              # Punto de entrada para ejecución y despliegue en Streamlit
├── index.html                          # Punto de entrada web independiente
└── requirements.txt                    # Dependencias de Python (streamlit>=1.35.0)
```

---

## Correcciones Técnicas en los Simuladores

1. **Simulador de Evaporación Molecular (`src/simulators/evaporation.js`):**
   - Se eliminó el reinicio cíclico del árbol DOM que destruía las partículas cada 100 ms.
   - Se implementó un bucle de animación a 60 FPS en HTML5 Canvas con distribución de velocidades de Maxwell-Boltzmann, escape interfacial de moléculas de alta energía cinética y deriva por viento.

2. **Simulador de Mecánica Orbital (`src/simulators/orbit.js`):**
   - Se reemplazó el arreglo de 1200 posiciones precalculadas que detenía la animación tras 2 segundos.
   - Se implementó integración numérica simpléctica en tiempo real (Euler-Cromer) para garantizar la conservación del momento angular y la estabilidad de órbitas elípticas.
   - Se añadieron vectores dinámicos de velocidad tangencial y fuerza gravitatoria, interactividad de arrastre para fijar condiciones iniciales y un conmutador de gravedad para demostrar la Primera Ley de Newton (Inercia).

---

## Laboratorio de Física y Química para Grados 9°, 10° y 11°

El proyecto cuenta con un espacio de laboratorio interactivo accesible desde la barra de navegación superior. Cada simulador responde a los Estándares Básicos de Competencias del Ministerio de Educación Nacional (MEN) de Colombia:

| Grado | Disciplina | Simulador | Conceptos Clave | Ecuaciones / Modelos |
|---|---|---|---|---|
| **9°** | Química / Física | Leyes de los Gases Ideales | Presión, volumen, temperatura, teoría cinética. | $P \cdot V = n \cdot R \cdot T$ |
| **9°** | Física Óptica | Refracción y Ley de Snell | Índice de refracción, ángulo crítico, reflexión total. | $n_1 \sin\theta_1 = n_2 \sin\theta_2$ |
| **10°** | Física Mecánica | Lanzamiento de Proyectiles | Cinemática 2D, alcance máximo, resistencia del aire. | $X_{max} = \frac{v_0^2 \sin(2\theta)}{g}$ |
| **10°** | Química | Escala de pH y Neutralización | Acidez, basicidad, iones hidronio, neutralización. | $pH = -\log[H_3O^+]$ |
| **11°** | Física | Conservación de la Energía | Energía cinética, energía potencial, disipación térmica. | $E_m = E_c + E_p + E_{term}$ |
| **11°** | Física Gravitacional | Mecánica Orbital | Gravitación universal, velocidad de escape, inercia. | $F_g = G \frac{M m}{r^2}$ |

---

## Formas de Ejecución

### Opción 1: Ejecutar mediante Streamlit (Recomendado para el despliegue)

1. Crear y activar un entorno virtual de Python:
   ```bash
   python -m venv venv
   # En Windows PowerShell:
   .\venv\Scripts\Activate.ps1
   # En Linux / macOS:
   source venv/bin/activate
   ```

2. Instalar las dependencias:
   ```bash
   pip install -r requirements.txt
   ```

3. Iniciar la aplicación Streamlit:
   ```bash
   streamlit run app.py
   ```
   La aplicación se abrirá automáticamente en `http://localhost:8501`.

### Opción 2: Abrir como Página Web Estática

- **Directamente en el navegador:** Haz doble clic en el archivo `index.html`.
- **Servidor local rápido:**
  ```bash
  python -m http.server 8000
  ```
  Abre `http://localhost:8000` en tu navegador.

---

## Cómo Subir el Proyecto a GitHub y Streamlit Community Cloud

### Paso 1: Crear el repositorio en GitHub
1. Ingresa a [GitHub](https://github.com) y crea un nuevo repositorio llamado `el-universo-de-las-preguntas`.
2. Déjalo público y no agregues README ni .gitignore (ya están creados localmente).

### Paso 2: Vincular y subir desde tu terminal
Ejecuta los siguientes comandos en la carpeta raíz del proyecto:

```bash
git remote add origin https://github.com/TU_USUARIO/el-universo-de-las-preguntas.git
git add .
git commit -m "feat: plataforma didáctica modular con simuladores y laboratorio 9-11"
git push -u origin main
```

*(Reemplaza `TU_USUARIO` por tu nombre de usuario de GitHub).*

### Paso 3: Desplegar en Streamlit Community Cloud
1. Entra a [share.streamlit.io](https://share.streamlit.io) e inicia sesión con tu cuenta de GitHub.
2. Haz clic en el botón **New app**.
3. Selecciona el repositorio `TU_USUARIO/el-universo-de-las-preguntas`.
4. En **Branch**, selecciona `main`.
5. En **Main file path**, escribe `app.py`.
6. Haz clic en **Deploy!**.

Tu aplicación quedará publicada en un enlace web público accesible para estudiantes y docentes.

---

## Modificación del Código Fuente

Los archivos de trabajo pedagógico y visual se encuentran en la carpeta `src/`. Cuando realices cambios en los archivos de `src/`, ejecuta el script de empaquetado para actualizar el archivo distribuible:

```bash
python scripts/build_bundle.py
```

Esto recompila `dist/bundle.js` manteniendo la sincronización entre el código modular y el entorno de despliegue.
