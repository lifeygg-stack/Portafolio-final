"""
El Universo de las Preguntas · Plataforma Didáctica de Ciencias Naturales
Facultad de Educación - Universidad de Antioquia
Aplicación Streamlit para despliegue en Streamlit Community Cloud y uso local.
"""

import base64
import os
import streamlit as st
import streamlit.components.v1 as components

# Configuración principal de la página
st.set_page_config(
    page_title="El Universo de las Preguntas · Didáctica de Ciencias Naturales",
    page_icon="🌌",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Rutas base del proyecto
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
INDEX_PATH = os.path.join(BASE_DIR, "index.html")
EDITORIAL_CSS = os.path.join(BASE_DIR, "src", "styles", "editorial.css")
SIMULATORS_CSS = os.path.join(BASE_DIR, "src", "styles", "simulators.css")
BUNDLE_JS = os.path.join(BASE_DIR, "dist", "bundle.js")
CARAMELO_IMG = os.path.join(BASE_DIR, "assets", "images", "caramelo-escaso.jpg")

@st.cache_data(show_spinner=False)
def load_prepared_html(initial_view="editorial", grade_focus="all"):
    """
    Carga index.html e incrusta estilos, scripts e imágenes de forma autónoma
    para garantizar ejecución sin fallos de rutas relativas en Streamlit.
    """
    with open(INDEX_PATH, "r", encoding="utf-8") as f:
        html = f.read()

    # Incrustar estilos CSS
    with open(EDITORIAL_CSS, "r", encoding="utf-8") as f:
        css_editorial = f.read()
    with open(SIMULATORS_CSS, "r", encoding="utf-8") as f:
        css_simulators = f.read()

    combined_css = f"<style>\n{css_editorial}\n{css_simulators}\n</style>"
    html = html.replace('<link rel="stylesheet" href="src/styles/editorial.css">', combined_css)
    html = html.replace('<link rel="stylesheet" href="src/styles/simulators.css">', '')

    # Incrustar imagen en Base64
    if os.path.exists(CARAMELO_IMG):
        with open(CARAMELO_IMG, "rb") as img_f:
            b64_img = base64.b64encode(img_f.read()).decode("utf-8")
        data_uri = f"data:image/jpeg;base64,{b64_img}"
        html = html.replace('src="assets/images/caramelo-escaso.jpg"', f'src="{data_uri}"')

    # Incrustar script JS
    with open(BUNDLE_JS, "r", encoding="utf-8") as f:
        js_code = f.read()

    # Si se solicitó arrancar directamente en el laboratorio
    startup_script = ""
    if initial_view == "lab":
        startup_script = f"""
        <script>
          (function() {{
            function applyStartupView() {{
              setTimeout(() => {{
                const labBtn = document.querySelector('[data-nav-view="lab"]');
                if (labBtn) labBtn.click();
                if ('{grade_focus}' !== 'all') {{
                  const filterBtn = document.querySelector('[data-grade-tab="{grade_focus}"]');
                  if (filterBtn) filterBtn.click();
                }}
              }}, 100);
            }}
            if (document.readyState === 'loading') {{
              window.addEventListener('DOMContentLoaded', applyStartupView);
            }} else {{
              applyStartupView();
            }}
          }})();
        </script>
        """

    bundle_tag = f"<script>\n{js_code}\n</script>\n{startup_script}"
    html = html.replace('<script src="dist/bundle.js"></script>', bundle_tag)

    return html


def render_embedded_app(html_content: str, height: int = 950):
    """Renderiza el entorno HTML usando st.iframe (Streamlit actual) con respaldo legacy."""
    if hasattr(st, "iframe"):
        st.iframe(html_content, width="stretch", height=height)
    else:
        components.html(html_content, height=height, scrolling=True)


# --- PANEL LATERAL DE CONTROL DIDÁCTICO ---
with st.sidebar:
    st.markdown("### 🌌 El Universo de las Preguntas")
    st.caption("Propuesta Didáctica para Grados 9°, 10° y 11°\nLicenciatura en Ciencias Naturales · UdeA")
    st.divider()

    st.markdown("#### 🧭 Navegación del Entorno")
    vista = st.radio(
        "Seleccione el modo de trabajo:",
        [
            "Recorrido Editorial y Epistemológico",
            "Laboratorio de Simuladores (Física y Química)",
            "Matriz Pedagógica y Estándares MEN"
        ],
        index=0
    )

    st.divider()

    if vista == "Laboratorio de Simuladores (Física y Química)":
        st.markdown("#### 🎯 Filtrar por Grado Escolar")
        grado_filtro = st.selectbox(
            "Seleccione el nivel educativo:",
            ["Todos los Grados", "Grado 9° (Gases y Óptica)", "Grado 10° (Cinemática y pH)", "Grado 11° (Energía y Órbitas)"],
            index=0
        )
        filtro_map = {
            "Todos los Grados": "all",
            "Grado 9° (Gases y Óptica)": "9°",
            "Grado 10° (Cinemática y pH)": "10°",
            "Grado 11° (Energía y Órbitas)": "11°"
        }
        active_filter = filtro_map[grado_filtro]
    else:
        active_filter = "all"

    st.markdown("#### 📊 Indicadores Didácticos")
    col_m1, col_m2 = st.columns(2)
    with col_m1:
        st.metric("Simuladores", "7 activos")
    with col_m2:
        st.metric("Niveles", "9°, 10°, 11°")

    st.divider()
    st.markdown("#### 📥 Materiales del Docente")
    
    guia_didactica_md = """# Guía Didáctica: El Universo de las Preguntas
Propuesta de Transposición Didáctica para Grados 9°, 10° y 11°
Universidad de Antioquia - Ciencias Naturales y su Didáctica III

## 1. Fundamentación Epistemológica
La pregunta pedagógica es el dispositivo nuclear del aprendizaje científico.
Esta plataforma articula 4 visiones de la ciencia:
- Positivista: Recolección y contrastación de datos empíricos.
- Racionalista: Modelización deductiva y contraste de hipótesis.
- Constructivista Individual: Desestabilización de esquemas cognitivos previos.
- Constructivista Social: Negociación de significados en comunidad de indagación.

## 2. Articulación Curricular por Grados
### Grado 9°
- Leyes de los Gases Ideales (P·V = n·R·T)
- Óptica Ondulatoria y Ley de Snell (Refracción de la luz)
### Grado 10°
- Cinemática 2D: Tiro Parabólico con resistencia aerodinámica
- Equilibrio Químico: Escala de pH y neutralización ácido-base
### Grado 11°
- Conservación de la Energía Mecánica (Cinética, Potencial, Térmica)
- Mecánica Orbital Newtoniana y Gravitación Universal
"""
    st.download_button(
        label="📄 Descargar Guía Didáctica (MD)",
        data=guia_didactica_md,
        file_name="guia_didactica_ciencias_udea.md",
        mime="text/markdown",
        use_container_width=True
    )

    st.markdown("---")
    st.caption("Facultad de Educación · Universidad de Antioquia")


# --- CONTENIDO PRINCIPAL ---
if vista == "Recorrido Editorial y Epistemológico":
    html_content = load_prepared_html(initial_view="editorial")
    render_embedded_app(html_content, height=950)

elif vista == "Laboratorio de Simuladores (Física y Química)":
    html_content = load_prepared_html(initial_view="lab", grade_focus=active_filter)
    render_embedded_app(html_content, height=950)

elif vista == "Matriz Pedagógica y Estándares MEN":
    st.title("📚 Matriz Pedagógica y Curricular")
    st.subheader("Articulación con Estándares Básicos de Competencias en Ciencias Naturales (MEN Colombia)")

    st.markdown("""
    Esta propuesta didáctica transforma el aula de ciencias en una comunidad de indagación,
    articulando la simulación computacional interactiva con los procesos de formulación de preguntas investigables.
    """)

    tabs = st.tabs(["Grado 9°", "Grado 10°", "Grado 11°", "Taxonomía de Preguntas"])

    with tabs[0]:
        st.markdown("### 🔹 Grado Noveno (9°): Materia y Fenómenos Ondulatorios")
        col1, col2 = st.columns(2)
        with col1:
            st.info("""
            **Simulador 1: Leyes de los Gases Ideales**
            - **Estándar MEN:** Explico las relaciones entre presión, volumen y temperatura en gases ideales a partir del modelo cinético-molecular.
            - **Pregunta orientadora:** ¿Por qué un globo se expande al calentarse si la cantidad de aire en su interior no ha cambiado?
            - **Conceptos clave:** $P \\cdot V = n \\cdot R \\cdot T$, choques elásticos, energía cinética media.
            - **Reto de aula:** Disminuye el volumen del cilindro a la mitad a temperatura constante. ¿Qué factor multiplica a la presión manométrica?
            """)
        with col2:
            st.info("""
            **Simulador 2: Refracción y Ley de Snell**
            - **Estándar MEN:** Explico fenómenos ondulatorios como la reflexión, refracción e interferencia en situaciones cotidianas.
            - **Pregunta orientadora:** ¿Por qué un lápiz parece quebrarse cuando entra en un vaso de agua?
            - **Conceptos clave:** $n_1 \\sin(\\theta_1) = n_2 \\sin(\\theta_2)$, velocidad de fase de la luz, ángulo crítico, reflexión total interna.
            - **Reto de aula:** Halla el ángulo límite donde la luz que viaja en agua ya no puede salir al aire exterior.
            """)

    with tabs[1]:
        st.markdown("### 🔹 Grado Décimo (10°): Mecánica Clásica y Equilibrio Químico")
        col1, col2 = st.columns(2)
        with col1:
            st.info("""
            **Simulador 1: Lanzamiento de Proyectiles en 2D**
            - **Estándar MEN:** Modela el movimiento de cuerpos en dos dimensiones utilizando funciones trigonométricas y las leyes de Newton.
            - **Pregunta orientadora:** ¿Bajo qué condiciones un proyectil lanzado con menor velocidad inicial puede recorrer mayor distancia horizontal?
            - **Conceptos clave:** $X_{max} = \\frac{v_0^2 \\sin(2\\theta)}{g}$, descomposición vectorial de velocidades, arrastre aerodinámico.
            - **Reto de aula:** Compara el alcance horizontal entre un ángulo de 30° y uno de 60° con la misma rapidez de disparo. ¿Qué observas?
            """)
        with col2:
            st.info("""
            **Simulador 2: Escala de pH y Neutralización Ácido-Base**
            - **Estándar MEN:** Identifico el carácter ácido o básico de sustancias utilizando la escala de pH y modelos iónicos.
            - **Pregunta orientadora:** ¿Por qué mezclar cantidades iguales de dos líquidos corrosivos puede producir un líquido inocuo?
            - **Conceptos clave:** $pH = -\\log[H_3O^+]$, producto iónico del agua $K_w = 10^{-14}$, reacciones de neutralización estequiométrica.
            - **Reto de aula:** Agrega 5 gotas de base fuerte a 300 ml de ácido clorhídrico. Registra cómo evoluciona el color del indicador universal.
            """)

    with tabs[2]:
        st.markdown("### 🔹 Grado Undécimo (11°): Conservación de Energía y Gravitación")
        col1, col2 = st.columns(2)
        with col1:
            st.info("""
            **Simulador 1: Conservación de la Energía Mecánica**
            - **Estándar MEN:** Resuelvo problemas de sistemas conservativos y disipativos aplicando el teorema de conservación de la energía.
            - **Pregunta orientadora:** ¿Dónde queda la energía de un vagón de montaña rusa cuando se detiene por fricción?
            - **Conceptos clave:** $E_m = E_c + E_p + E_{term}$, gradiente de energía potencial, disipación por rozamiento cinético.
            - **Reto de aula:** Apaga la fricción y mide las barras de energía en la cúspide y en el valle de la pista. ¿Cuál es el valor de $E_{total}$?
            """)
        with col2:
            st.info("""
            **Simulador 2: Mecánica Orbital y Ley de Gravitación Universal**
            - **Estándar MEN:** Relaciono las leyes de Newton con los movimientos planetarios y satelitales en el sistema solar.
            - **Pregunta orientadora:** ¿Por qué la Luna no cae sobre la Tierra si la gravedad la atrae constantemente hacia ella?
            - **Conceptos clave:** $\\vec{F}_g = -G \\frac{M m}{r^2} \\hat{r}$, velocidad orbital $v_o = \\sqrt{\\frac{GM}{r}}$, aceleración centrípeta.
            - **Reto de aula:** Desactiva la gravedad en pleno vuelo orbital. ¿Qué trayectoria sigue el cuerpo satélite? (Primera Ley de Newton).
            """)

    with tabs[3]:
        st.markdown("### 🔹 Progresión Didáctica en la Formulación de Preguntas")
        st.markdown("""
        La propuesta pedagógica utiliza una taxonomía de 5 niveles que guía a los estudiantes desde la observación pasiva hasta la investigación crítica:
        """)
        st.markdown("""
        1. **Nivel 1 - Observación y Hechos:** Preguntas descriptivas sobre lo observable (*¿Qué temperatura marca el sensor al evaporarse el agua?*).
        2. **Nivel 2 - Comparación y Relación:** Preguntas que vinculan dos variables operativas (*¿En qué se diferencia el alcance a 45° con y sin fricción del aire?*).
        3. **Nivel 3 - Mecanismos y Causalidad:** Preguntas sobre causas microscópicas o físicas (*¿Por qué el gas aumenta su presión si disminuimos el volumen?*).
        4. **Nivel 4 - Hipótesis y Predicción:** Preguntas que desafían el modelo (*¿Qué pasaría con la órbita de un satélite si duplicáramos la masa del planeta central?*).
        5. **Nivel 5 - Epistémico y Crítico:** Preguntas sobre las fronteras del conocimiento y la validez de los modelos científicos.
        """)
