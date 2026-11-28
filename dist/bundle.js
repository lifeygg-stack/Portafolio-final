// El Universo de las Preguntas - Standalone Bundle
// Auto-generado a partir de la arquitectura modular en src/
(function() {
  'use strict';

// --- INICIO: src\data\chaptersData.js ---
// Datos y contenidos de los capítulos de El Universo de las Preguntas
const CHAPTERS_DATA = {
  chapter1: {
    nodes: [
      {
        id: 'obs',
        code: 'FASE 01',
        title: 'Observar',
        desc: 'Notar cómo una sombra cambia de longitud y ángulo durante el día.',
        q: '¿A qué se debe esta variación continua en la proyección de la luz?',
        pos: { x: 0, y: -180 }
      },
      {
        id: 'pre',
        code: 'FASE 02',
        title: 'Preguntar',
        desc: 'Identificar una incógnita concreta a partir del registro de lo observado.',
        q: '¿Qué relación matemática existe entre la altura del Sol y el tamaño de la sombra?',
        pos: { x: 230, y: 0 }
      },
      {
        id: 'exp',
        code: 'FASE 03',
        title: 'Experimentar',
        desc: 'Montar un gnomon, registrar la sombra a intervalos regulares y medir ángulos con un transportador.',
        q: '¿Qué variables intervienen en la medición y cómo controlamos el error experimental?',
        pos: { x: 0, y: 180 }
      },
      {
        id: 'expl',
        code: 'FASE 04',
        title: 'Explicar',
        desc: 'Vincular las mediciones con la rotación terrestre y la trigonometría básica.',
        q: '¿Cómo construimos un modelo geométrico que prediga la sombra de mañana?',
        pos: { x: -230, y: 0 }
      }
    ],
    inquiryProgression: [
      { level: 1, text: 'El agua desapareció del charco' },
      { level: 2, text: '¿El agua desapareció realmente o cambió de estado?' },
      { level: 3, text: '¿Qué ocurre con la energía cinética de las moléculas superficiales?' },
      { level: 4, text: '¿De qué factores ambientales depende la tasa de evaporación del agua?' },
      { level: 5, text: '¿Cómo diseñar un experimento controlado para cuantificar la evaporación según la temperatura y el viento?' }
    ]
  },

  chapter3: {
    faqs: [
      {
        index: '01',
        tag: 'Óptica Atmosférica',
        q: '¿Por qué el cielo no es violeta si la luz solar contiene muchas longitudes de onda?',
        a: 'La atmósfera dispersa las longitudes de onda cortas con mayor eficacia (dispersión de Rayleigh). Aunque la luz violeta se dispersa más que la azul, el Sol emite menor intensidad en el extremo violeta y los conos de la retina humana son más sensibles a la banda azul y verde.',
        deep: 'La dispersión elástica de Rayleigh varía inversamente con la cuarta potencia de la longitud de onda: I ∝ 1/λ⁴. La respuesta espectral de los fotorreceptores humanos produce la percepción dominante del azul celeste.'
      },
      {
        index: '02',
        tag: 'Termodinámica',
        q: '¿Por qué una barra metálica se siente más fría que un trozo de madera a la misma temperatura ambiental?',
        a: 'El metal conduce el calor con mayor rapidez que la madera. Al tocarlo, extrae energía térmica de la piel a una tasa superior, lo cual estimula los termorreceptores cutáneos de pérdida de calor.',
        deep: 'La piel detecta el flujo de calor por unidad de tiempo y área (q/A = -k·dT/dx), no la temperatura intrínseca del material. Como el coeficiente de conductividad térmica (k) del acero es unas 300 veces mayor que el de la madera seca, el flujo de enfriamiento es inmediato.'
      },
      {
        index: '03',
        tag: 'Ondas y Acústica',
        q: '¿Por qué vemos el relámpago antes de escuchar el trueno si ambos se originan en el mismo instante?',
        a: 'La luz y el sonido se propagan a velocidades radicalmente distintas en la atmósfera. La señal electromagnética de la luz llega casi al instante, mientras que la perturbación de presión del sonido requiere más tiempo.',
        deep: 'La velocidad de la luz en el aire es de aproximadamente 299.700 km/s, mientras que la velocidad del sonido a 20 °C es de 343 m/s. Cada 3 segundos de retraso entre relámpago y trueno equivalen a 1 kilómetro de distancia a la descarga.'
      },
      {
        index: '04',
        tag: 'Estructura Molecular',
        q: '¿Por qué el hielo flota en el agua líquida cuando la mayoría de los sólidos se hunden en sus líquidos?',
        a: 'El agua presenta una anomalía de densidad: al congelarse, los puentes de hidrógeno forman una red geométrica hexagonal abierta que separa las moléculas, haciendo que el sólido sea menos denso que el líquido a 4 °C.',
        deep: 'La densidad del hielo puro a 0 °C es de 0,917 g/cm³, comparada con 0,9998 g/cm³ del agua líquida. Según el principio de flotación de Arquímedes, la fuerza de empuje supera al peso del volumen desplazado, manteniendo el 9% del bloque sobre la superficie.'
      },
      {
        index: '05',
        tag: 'Mecánica Clásica',
        q: '¿Por qué no sentimos el movimiento de rotación de la Tierra si nos movemos a cientos de kilómetros por hora?',
        a: 'Compartimos la velocidad constante de la superficie terrestre y de la atmósfera circundante. La percepción biológica y mecánica responde a aceleraciones (cambios de velocidad o de dirección), no a una velocidad rectilínea uniforme compartida.',
        deep: 'Por el principio de relatividad galileano, las leyes de la mecánica se comportan igual en cualquier sistema de referencia inercial. Aunque la rotación implica una aceleración centrípeta hacia el eje terrestre, su magnitud en el ecuador (0,034 m/s²) es insignificante frente a la gravedad (9,8 m/s²).'
      },
      {
        index: '06',
        tag: 'Interferencia Lumínica',
        q: '¿Cómo se originan las bandas de color en la película de una burbuja de jabón?',
        a: 'La luz que incide en la burbuja se refleja en dos fronteras: la cara exterior y la cara interior de la capa de agua jabonosa. Las dos ondas reflejadas interfieren entre sí, cancelando o reforzando ciertos colores según el grosor local.',
        deep: 'Se trata del fenómeno de interferencia en películas delgadas. La condición de interferencia constructiva depende del índice de refracción (n ≈ 1,33), del espesor nanométrico de la capa (t) y del ángulo de refracción: 2·n·t·cos(θ) = (m + 1/2)·λ.'
      }
    ]
  },

  chapter4: {
    visions: [
      {
        id: 'pos',
        code: 'ENFOQUE A',
        name: 'Visión positivista',
        color: '#4DEEEA',
        cx: '23%',
        cy: '24%',
        keyword: 'Observación · Medición · Datos cuantitativos',
        def: 'Sostiene que el conocimiento científico se deriva de observaciones directas, mediciones rigurosas y la búsqueda de regularidades medibles en los datos.',
        ej: 'Medir con precisión la temperatura y la masa de agua evaporada a intervalos de 5 minutos en el laboratorio.',
        matiz: 'La ciencia no se limita a recopilar registros numéricos brutos; requiere hipótesis previas y marcos conceptuales para interpretar qué significan esos datos.',
        charco: 'Registra con instrumentos la curva de descenso del nivel del agua y la velocidad del viento circundante.'
      },
      {
        id: 'rac',
        code: 'ENFOQUE B',
        name: 'Visión racionalista',
        color: '#FFD166',
        cx: '77%',
        cy: '24%',
        keyword: 'Modelos matemáticos · Deducción · Lógica',
        def: 'Destaca el papel de las teorías, la construcción de hipótesis previas y el razonamiento lógico-matemático como punto de partida para explicar los fenómenos.',
        ej: 'Plantear la ecuación de balance térmico para calcular teóricamente el calor latente de vaporización antes de medirlo.',
        matiz: 'Las deducciones lógicas necesitan contraste empírico constante; la coherencia interna de una fórmula no basta si contradice la evidencia observable.',
        charco: 'Formula un modelo cinético donde el choque molecular explica la transferencia de energía y la tasa de escape.'
      },
      {
        id: 'con',
        code: 'ENFOQUE C',
        name: 'Visión constructivista individual',
        color: '#9B72CF',
        cx: '23%',
        cy: '76%',
        keyword: 'Esquemas mentales · Ideas previas · Reorganización',
        def: 'Enfatiza que quien aprende procesa la información mediante sus esquemas previos, transformando concepciones espontáneas en modelos científicos explicativos.',
        ej: 'Identificar que un estudiante cree que el agua desaparece de la existencia, para confrontar esa idea con el principio de conservación de la materia.',
        matiz: 'Construir explicaciones propias no valida cualquier afirmación; el conocimiento escolar debe converger con principios científicos contrastados.',
        charco: 'Transforma la intuición de "desaparición mágica" en una comprensión del cambio de fase líquido-vapor.'
      },
      {
        id: 'soc',
        code: 'ENFOQUE D',
        name: 'Visión constructivista social',
        color: '#F2F5F7',
        cx: '77%',
        cy: '76%',
        keyword: 'Comunidad científica · Diálogo · Consenso',
        def: 'Comprende la ciencia como una práctica social situada, mediada por el lenguaje, el debate entre pares, la revisión crítica y la argumentación comunitaria.',
        ej: 'Organizar una mesa redonda estudiantil donde dos equipos confrontan hipótesis alternativas sobre la evaporación con sus respectivas pruebas.',
        matiz: 'El acuerdo de un colectivo no determina por sí solo la validez física; el consenso científico se apoya en evidencias reproducibles y metodologías abiertas.',
        charco: 'Debate en equipo si la disminución del charco ocurrió por absorción del suelo o por difusión en el aire.'
      }
    ]
  },

  chapter5: {
    expeditions: [
      {
        id: 'muua',
        code: 'EXPEDICIÓN 01',
        title: 'Museo Universitario (MUUA)',
        subtitle: 'Materia, luz y conservación del patrimonio',
        text: 'La visita a un museo científico y antropológico permite examinar objetos y representaciones que convierten conceptos abstractos en piezas tangibles. Desde la perspectiva de las ciencias naturales, una exposición suscita preguntas sobre las propiedades mecánicas de los materiales cerámicos y líticos, la degradación química de pigmentos ante la radiación ultravioleta y los sistemas de iluminación necesarios para su preservación.',
        points: [
          {
            title: 'Interacción luz-materia en vitrinas',
            text: 'Analizar cómo incide la luz led fría sobre los objetos para minimizar el daño fotoquímico sin alterar la percepción del color.'
          },
          {
            title: 'Resistencia y estructura de materiales antiguos',
            text: 'Examinar por qué ciertas aleaciones metálicas o cerámicas resisten siglos bajo tierra mientras otras sufren oxidación acelerada.'
          }
        ]
      },
      {
        id: 'parque',
        code: 'EXPEDICIÓN 02',
        title: 'Parque de la Conservación',
        subtitle: 'Biomecánica, termorregulación y ecosistemas',
        text: 'El estudio de organismos vivos en espacios de conservación revela cómo los principios de la física operan en la biología. El desplazamiento animal ejemplifica palancas óseas y vectores de fuerza; el pelaje o plumaje actúa como aislante térmico en equilibrio con el entorno; y la comunicación animal utiliza la propagación de ondas mecánicas y acústicas en medios variables.',
        points: [
          {
            title: 'Biomecánica del movimiento y balance de fuerzas',
            text: 'Observar cómo la distribución de masa y el centro de gravedad determinan la estabilidad y el impulso en saltos o trepadas.'
          },
          {
            title: 'Mecanismos de termorregulación y microclimas',
            text: 'Comparar cómo reptiles y mamíferos intercambian calor por conducción con las rocas, convección con el aire o radiación solar.'
          }
        ]
      }
    ]
  },

  chapter6: {
    frontierQuestions: [
      {
        cat: 'Física Clásica y Relativista',
        code: 'FIS-01',
        color: '#4DEEEA',
        q: '¿Por qué los procesos termodinámicos macroscópicos tienen una dirección temporal definida si las leyes microscópicas son reversibles?',
        known: 'Las ecuaciones fundamentales de Newton, Maxwell y Schrödinger funcionan igual hacia adelante y hacia atrás en el tiempo. Sin embargo, en sistemas de muchas partículas, la segunda ley de la termodinámica establece que la entropía global tiende a aumentar, marcando la flecha del tiempo.',
        discuss: 'Se investiga si la flecha del tiempo surge de las condiciones de baja entropía del Big Bang o si el tiempo es una propiedad emergente del entrelazamiento cuántico.',
        hint: 'Una gota de tinta se dispersa en un vaso con agua en minutos, pero la probabilidad estadística de que las moléculas de tinta se reúnan solas en una gota es prácticamente nula.'
      },
      {
        cat: 'Química y Origen de la Vida',
        code: 'QUI-01',
        color: '#FFD166',
        q: '¿En qué punto una red de reacciones químicas pasa a considerarse un sistema vivo autónomo?',
        known: 'Conocemos cómo se sintetizan aminoácidos y nucleótidos a partir de compuestos inorgánicos, y cómo los lípidos forman vesículas espontáneas que delimitan un medio interno.',
        discuss: 'Permanece abierta la explicación exacta de cómo surgió el primer código genético autorreplicante y cómo se acopló al metabolismo energético sostenido.',
        hint: 'Un conjunto de reactivos en un matraz no está vivo, pero una bacteria unicelular sí lo está. La frontera entre química prebiótica y biología celular es una de las mayores preguntas científicas.'
      },
      {
        cat: 'Astrofísica y Cosmología',
        code: 'COS-01',
        color: '#9B72CF',
        q: '¿Cuál es la naturaleza física de la materia oscura y la energía oscura que componen el 95% del universo?',
        known: 'Las curvas de rotación de las galaxias espirales, las lentes gravitacionales y la radiación de fondo confirman la presencia de masa que no emite luz, además de una presión que acelera la expansión cósmica.',
        discuss: 'Se evalúa si la materia oscura corresponde a partículas masivas no descubiertas (como WIMPs o axiones) o si se requiere modificar la teoría de la gravedad a escalas galácticas.',
        hint: 'No vemos el aire, pero calculamos su masa y velocidad por cómo mueve las ramas de un árbol. Del mismo modo medimos la materia oscura por su atracción gravitatoria sobre estrellas visibles.'
      },
      {
        cat: 'Epistemología de la Ciencia',
        code: 'EPI-01',
        color: '#F2F5F7',
        q: '¿Puede todo fenómeno natural comprobarse mediante experimentos directos en un laboratorio?',
        known: 'El método experimental con control de variables es una herramienta central de verificación, pero ciencias como la geología, la evolución y la astrofísica estudian eventos pasados o de escala cósmica que no caben en una mesa de trabajo.',
        discuss: 'Estas disciplinas construyen validez cruzando registros geológicos, fósiles, espectrometría de luz lejana y simulaciones computacionales rigurosas.',
        hint: 'No podemos crear una estrella en el aula para verla morir, pero inferimos su ciclo de vida observando miles de estrellas en distintas fases en el cielo nocturno.'
      }
    ]
  }
};

// --- FIN: src\data\chaptersData.js ---


// --- INICIO: src\data\labData.js ---
// Datos curriculares y pedagógicos para el Laboratorio de Simuladores (Grados 9, 10 y 11)
const LAB_SIMULATORS_DATA = [
  {
    id: 'projectile',
    title: 'Tiro Parabólico y Cinemática 2D',
    grade: '10°',
    subject: 'Física',
    topic: 'Mecánica Clásica: Movimiento en dos dimensiones',
    standards: 'Estándar MEN: Modela y explica el movimiento de proyectiles a partir de la independencia de movimientos perpendiculares.',
    question: '¿Con qué ángulo de inclinación se alcanza la mayor distancia sobre el suelo cuando no hay fricción con el aire, y qué ocurre cuando se incorpora la resistencia aerodinámica?',
    variables: [
      { name: 'Ángulo (θ)', symbol: 'θ', unit: 'grados (°)', min: 10, max: 85, default: 45, step: 1 },
      { name: 'Rapidez inicial (v₀)', symbol: 'v₀', unit: 'm/s', min: 5, max: 40, default: 20, step: 1 },
      { name: 'Aceleración gravitacional (g)', symbol: 'g', unit: 'm/s²', min: 1.6, max: 24.8, default: 9.8, step: 0.2 },
      { name: 'Resistencia del aire (k)', symbol: 'k', unit: 'coef.', min: 0, max: 0.08, default: 0, step: 0.01 }
    ],
    formulas: [
      { label: 'Alcance sin fricción', math: 'R = (v₀² · sin(2θ)) / g' },
      { label: 'Altura máxima', math: 'H = (v₀² · sin²(θ)) / (2g)' },
      { label: 'Tiempo de vuelo', math: 't = (2 · v₀ · sin(θ)) / g' }
    ],
    explanation: 'El movimiento de un proyectil es la combinación de dos movimientos independientes: un movimiento rectilíneo uniforme en el eje horizontal (x) con velocidad vx = v₀·cos(θ) constante (si no hay resistencia del aire), y un movimiento uniformemente acelerado en el eje vertical (y) con aceleración constante hacia abajo debida a la gravedad: vy(t) = v₀·sin(θ) - g·t. Cuando se activa la fricción del aire, surge una fuerza opuesta al vector velocidad que reduce tanto la altura como el alcance, transformando la parábola simétrica en una curva asimétrica.',
    classroomChallenges: [
      'Dispara a 30° y luego a 60° con la misma rapidez inicial sin fricción. ¿Por qué ambos disparos caen exactamente en el mismo punto horizontal?',
      'Activa la resistencia del aire con k = 0.04. ¿El ángulo de alcance máximo sigue siendo 45° o se desplaza hacia un ángulo menor? Justifica con tus observaciones en el simulador.',
      'Compara el tiro en la Tierra (g = 9.8 m/s²) con la Luna (g = 1.6 m/s²). ¿Por qué los astronautas en la Luna podían lanzar objetos a distancias seis veces mayores?'
    ]
  },
  {
    id: 'gas-laws',
    title: 'Comportamiento de Gases y Ley de Boyle-Charles',
    grade: '9° y 10°',
    subject: 'Física y Química',
    topic: 'Termodinámica y Modelo Cinético Molecular',
    standards: 'Estándar MEN: Explica el comportamiento de los gases ideales a partir del modelo cinético-molecular y las relaciones entre presión, volumen y temperatura.',
    question: 'Si reducimos el volumen de un gas a la mitad sin cambiar su temperatura, ¿por qué la presión se duplica exactamente a nivel microscópico?',
    variables: [
      { name: 'Volumen del contenedor (V)', symbol: 'V', unit: 'litros (L)', min: 2, max: 12, default: 6, step: 0.5 },
      { name: 'Temperatura absoluta (T)', symbol: 'T', unit: 'Kelvin (K)', min: 150, max: 600, default: 300, step: 10 },
      { name: 'Cantidad de partículas (n)', symbol: 'N', unit: 'moléculas', min: 20, max: 120, default: 50, step: 5 }
    ],
    formulas: [
      { label: 'Ecuación de estado ideal', math: 'P · V = n · R · T' },
      { label: 'Ley de Boyle (T constante)', math: 'P₁ · V₁ = P₂ · V₂' },
      { label: 'Ley de Gay-Lussac (V constante)', math: 'P₁ / T₁ = P₂ / T₂' }
    ],
    explanation: 'La presión que ejerce un gas sobre las paredes del recipiente no es una propiedad estática: es el resultado de miles de millones de colisiones elásticas de las moléculas por segundo contra cada centímetro cuadrado de superficie. Al comprimir el pistón y reducir el volumen (V), las moléculas recorren distancias más cortas entre choque y choque, duplicando la frecuencia de impactos y, por ende, la presión (P). Si aumentamos la temperatura (T), la energía cinética promedio de las partículas aumenta (Ec = 3/2 k_B T), por lo que chocan con mayor rapidez y fuerza.',
    classroomChallenges: [
      'Mantén la temperatura fija en 300 K y reduce el volumen de 8 L a 4 L. Registra la presión antes y después en tu cuaderno. ¿Se cumple la ley de Boyle?',
      'Bloquea el pistón en un volumen fijo y calienta el gas de 200 K a 500 K. ¿Qué le ocurre a la aguja del manómetro y cómo se relaciona con la velocidad de las esferas en el lienzo?',
      '¿Por qué una llanta de bicicleta que se infla en clima frío marca mayor presión después de rodar en asfalto caliente al mediodía?'
    ]
  },
  {
    id: 'energy-rollercoaster',
    title: 'Conservación de la Energía Mecánica',
    grade: '10° y 11°',
    subject: 'Física',
    topic: 'Trabajo, Potencia y Principio de Conservación de la Energía',
    standards: 'Estándar MEN: Relaciona las transformaciones entre energía cinética y energía potencial en sistemas mecánicos conservativos y no conservativos.',
    question: 'En una pista con subidas, bajadas y bucles (loopings), ¿puede un vagón superar una colina más alta que el punto de partida inicial sin un motor que lo impulse?',
    variables: [
      { name: 'Altura de liberación inicial (h₀)', symbol: 'h₀', unit: 'metros (m)', min: 5, max: 35, default: 28, step: 1 },
      { name: 'Masa del carro (m)', symbol: 'm', unit: 'kg', min: 100, max: 800, default: 400, step: 50 },
      { name: 'Rozamiento mecánico (fricción)', symbol: 'μ', unit: 'coef.', min: 0, max: 0.05, default: 0, step: 0.005 }
    ],
    formulas: [
      { label: 'Energía Mecánica Total', math: 'E_mec = E_cinética + E_potencial' },
      { label: 'Energía Potencial Gravitatoria', math: 'E_p = m · g · h' },
      { label: 'Energía Cinética', math: 'E_c = 1/2 · m · v²' }
    ],
    explanation: 'En ausencia de fricción con los rieles y el aire, la energía mecánica total de un carro se conserva estrictamente: E_total = m·g·h + 1/2·m·v² = constante. En el punto más alto de la pista, la velocidad es mínima y la energía potencial gravitatoria es máxima. Al descender, la altura se convierte en rapidez: la energía potencial se transforma en energía cinética. Si se activa la fricción, parte de la energía mecánica se disipa irreversiblemente en energía térmica (calor y desgaste microscópico), reduciendo la altura alcanzable en las colinas sucesivas.',
    classroomChallenges: [
      'Suelta el carro sin fricción desde 20 metros. Observa las barras de energía en el punto más bajo (valle): ¿cuánto vale la energía potencial allí y en qué se transformó por completo?',
      'Activa la fricción al 2%. ¿Qué ocurre con la barra de energía térmica con cada ciclo del recorrido y por qué el carro termina deteniéndose en el fondo?',
      'Calcula en tu cuaderno la velocidad teórica del carro al nivel del suelo usando v = √(2·g·h) y compárala con el velocímetro digital del simulador.'
    ]
  },
  {
    id: 'ph-scale',
    title: 'Escala de pH y Neutralización Ácido-Base',
    grade: '10° y 11°',
    subject: 'Química',
    topic: 'Soluciones acuosas, equilibrio iónico y reacciones químicas',
    standards: 'Estándar MEN: Caracteriza el carácter ácido, básico o neutro de disoluciones de uso cotidiano a través de la escala logarítmica de pH y reacciones de neutralización.',
    question: '¿Qué diferencia a nivel molecular un jugo de limón de un limpiador con amoníaco, y qué ocurre al mezclarlos gota a gota?',
    variables: [
      { name: 'Sustancia inicial', symbol: 'Solución', unit: 'tipo', default: 'limon' },
      { name: 'Volumen de muestra (V)', symbol: 'V', unit: 'mililitros (mL)', min: 100, max: 800, default: 400, step: 50 },
      { name: 'Gotas de agente neutralizante', symbol: 'Titulación', unit: 'gotas', min: 0, max: 30, default: 0, step: 1 }
    ],
    formulas: [
      { label: 'Definición de pH', math: 'pH = -log₁₀[H₃O⁺]' },
      { label: 'Producto iónico del agua a 25 °C', math: 'Kw = [H₃O⁺] · [OH⁻] = 1,0 × 10⁻¹⁴' },
      { label: 'Relación con pOH', math: 'pH + pOH = 14' }
    ],
    explanation: 'El pH es una escala logarítmica que cuantifica la concentración de iones hidronio [H₃O⁺] en una disolución acuosa. Cada cambio de una unidad en la escala representa una variación de diez veces en la acidez: un pH de 3 tiene diez veces más iones H⁺ que un pH de 4 y mil veces más que un pH de 6. Las sustancias con pH menor a 7 son ácidas (donadoras de protones, como los jugos cítricos y el ácido estomacal), mientras que aquellas con pH mayor a 7 son alcalinas o básicas (captadoras de protones, como jabones y detergentes). Al agregar una base a un ácido, los iones H⁺ y OH⁻ reaccionan formando moléculas neutras de agua (H₂O) y una sal disuelta.',
    classroomChallenges: [
      'Selecciona café negro (pH ≈ 5.0) y agrega agua para diluirlo. ¿El pH sube o baja? ¿Podría la simple dilución con agua destilada hacer que una sustancia ácida cruce a pH 8?',
      'Selecciona ácido de batería (pH 1.0) y añade neutralizador alcalino gota a gota mientras observas el cambio del color del indicador universal de rojo a verde neutro.',
      'Investiga por qué la sangre humana debe mantener su pH estrictamente regulado entre 7.35 y 7.45 mediante amortiguadores químicos (sistemas tampón bicarbonato).'
    ]
  },
  {
    id: 'snell-optics',
    title: 'Refracción de la Luz y Ley de Snell',
    grade: '9° y 11°',
    subject: 'Física',
    topic: 'Óptica geométrica y comportamiento ondulatorio de la luz',
    standards: 'Estándar MEN: Explica fenómenos ondulatorios de la luz como la refracción y la reflexión total interna a partir del cambio de velocidad de propagación entre medios.',
    question: '¿Por qué un lápiz o una pajilla dentro de un vaso con agua parece quebrarse en la superficie, y cómo aprovecha este principio la fibra óptica para transmitir datos a alta velocidad?',
    variables: [
      { name: 'Ángulo incidente (θ₁)', symbol: 'θ₁', unit: 'grados (°)', min: 0, max: 85, default: 45, step: 1 },
      { name: 'Medio superior (Medio 1)', symbol: 'n₁', unit: 'índice', default: 'aire' },
      { name: 'Medio inferior (Medio 2)', symbol: 'n₂', unit: 'índice', default: 'agua' }
    ],
    formulas: [
      { label: 'Ley de Snell', math: 'n₁ · sin(θ₁) = n₂ · sin(θ₂)' },
      { label: 'Índice de refracción', math: 'n = c / v' },
      { label: 'Ángulo crítico (para n₁ > n₂)', math: 'θ_c = arcsin(n₂ / n₁)' }
    ],
    explanation: 'La luz viaja a su velocidad máxima en el vacío (c ≈ 300.000 km/s). Al ingresar en un medio material más denso como el agua (n = 1.33) o el vidrio (n = 1.50), los campos electromagnéticos interactúan con los átomos del material y la velocidad de propagación disminuye. Este cambio en la velocidad de fase obliga al frente de onda a curvarse al atravesar la frontera oblicuamente, desviando el rayo. Cuando un rayo viaja desde un medio más denso hacia uno menos denso (por ejemplo, del agua al aire) con un ángulo mayor al ángulo crítico (θ_c), ya no hay rayo refractado: toda la energía luminosa se refleja hacia el interior. Este fenómeno se denomina reflexión total interna y es el principio físico que guía la luz dentro de los cables de fibra óptica.',
    classroomChallenges: [
      'Configura el medio 1 como Vidrio (n = 1.50) y el medio 2 como Aire (n = 1.00). Incrementa el ángulo de incidencia hasta llegar a 42°. ¿Qué le ocurre al rayo que intentaba salir al aire?',
      '¿Por qué una persona parada al borde de una piscina clara ve el fondo más cerca de lo que realmente está? Haz el diagrama de rayos usando la ley de Snell.',
      'Averigua qué índice de refracción tiene el diamante (n = 2.42). ¿Por qué su bajo ángulo crítico hace que la luz quede atrapada y se refleje múltiples veces en su interior, produciendo su brillo característico?'
    ]
  }
];

// --- FIN: src\data\labData.js ---


// --- INICIO: src\components\notebook.js ---
// Gestor del Cuaderno del Explorador (Persistencia Local y Exportación)
class NotebookManager {
  constructor() {
    this.storageKey = 'universo_preguntas_notas';
    this.notes = this.loadNotes();
    this.isOpen = false;
  }

  loadNotes() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch (e) {
      console.error('Error al cargar notas:', e);
      return [];
    }
  }

  saveNote(text, tag = 'Reflexión') {
    if (!text || !text.trim()) return;
    const newNote = {
      id: Date.now(),
      text: text.trim(),
      tag,
      date: new Date().toLocaleDateString('es-CO', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    this.notes.unshift(newNote);
    this.persist();
    this.renderNotesList();
    this.updateBadge();
  }

  deleteNote(id) {
    this.notes = this.notes.filter((n) => n.id !== id);
    this.persist();
    this.renderNotesList();
    this.updateBadge();
  }

  persist() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.notes));
    } catch (e) {
      console.warn('No se pudo persistir en localStorage:', e);
    }
  }

  exportNotes() {
    if (this.notes.length === 0) {
      alert('Tu cuaderno aún no tiene anotaciones para exportar.');
      return;
    }
    const lines = [
      'CUADERNO DEL EXPLORADOR · EL UNIVERSO DE LAS PREGUNTAS',
      'Propuesta Didáctica de Ciencias Naturales (Grados 9, 10 y 11)',
      '==============================================================',
      '',
      ...this.notes.map((n, idx) => `[Registro ${idx + 1}] (${n.date} · Categoría: ${n.tag})\n${n.text}\n--------------------------------------------------------------`)
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cuaderno-de-campo-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  open() {
    this.isOpen = true;
    const panel = document.getElementById('notebook-drawer');
    if (panel) {
      panel.classList.remove('translate-x-full');
      panel.classList.add('translate-x-0');
    }
    this.renderNotesList();
  }

  close() {
    this.isOpen = false;
    const panel = document.getElementById('notebook-drawer');
    if (panel) {
      panel.classList.remove('translate-x-0');
      panel.classList.add('translate-x-full');
    }
  }

  updateBadge() {
    const badge = document.getElementById('notebook-badge-count');
    if (badge) {
      badge.textContent = this.notes.length;
      badge.style.display = this.notes.length > 0 ? 'inline-block' : 'none';
    }
  }

  renderNotesList() {
    const container = document.getElementById('notebook-notes-container');
    if (!container) return;

    if (this.notes.length === 0) {
      container.innerHTML = `
        <div class="text-center py-10 px-4 rounded-xl border border-dashed border-[#F2F5F7]/15 bg-[#07111F]/40">
          <p class="text-sm text-[#CBD5E1] font-medium mb-1">Tu bitácora no tiene registros aún</p>
          <p class="text-xs text-[#94A3B8] leading-relaxed">Guarda preguntas, hipótesis de clase o resultados de los simuladores durante tu recorrido.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.notes
      .map(
        (n) => `
        <div class="bg-[#07111F]/80 p-4 rounded-xl border border-[#9B72CF]/35 relative group transition-all hover:border-[#4DEEEA]/50">
          <div class="flex items-center justify-between mb-2">
            <span class="type-label text-[10px] text-[#9B72CF] bg-[#9B72CF]/15 px-2 py-0.5 rounded font-mono">${n.tag}</span>
            <span class="font-mono text-[11px] text-[#94A3B8]">${n.date}</span>
          </div>
          <p class="text-sm text-[#F2F5F7] leading-relaxed pr-6">${n.text}</p>
          <button onclick="window.notebookManager.deleteNote(${n.id})" class="absolute top-3 right-3 text-[#94A3B8] hover:text-red-400 p-1 transition-colors" title="Eliminar registro">
            ✕
          </button>
        </div>
      `
      )
      .join('');
  }
}

// --- FIN: src\components\notebook.js ---


// --- INICIO: src\simulators\evaporation.js ---
// Simulador de Evaporación de Agua y Física Molecular
// Corrige el reinicio abrupto de partículas, implementando un motor de física continua a 60 FPS
class EvaporationSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.isPlaying = false;
    this.temp = 50; // °C (10 a 100)
    this.wind = false;
    this.molecularView = false;
    this.waterVolume = 100; // 0 a 100 %

    // Partículas de vapor en vuelo
    this.vaporParticles = [];
    // Partículas de líquido en el charco
    this.liquidMolecules = [];
    this.initLiquidMolecules();

    this.animationFrame = null;
    this.lastTime = performance.now();

    // Redimensionamiento
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 480;
    this.canvas.height = 260;
  }

  initLiquidMolecules() {
    this.liquidMolecules = [];
    const count = 48;
    for (let i = 0; i < count; i++) {
      this.liquidMolecules.push({
        baseX: (i % 12) / 11, // Fracción 0 a 1
        row: Math.floor(i / 12),
        vx: 0,
        vy: 0,
        energy: Math.random()
      });
    }
  }

  setTemperature(newTemp) {
    this.temp = Number(newTemp);
    this.updateTelemetry();
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    return this.isPlaying;
  }

  toggleWind() {
    this.wind = !this.wind;
    return this.wind;
  }

  toggleMolecularView() {
    this.molecularView = !this.molecularView;
    return this.molecularView;
  }

  reset() {
    this.isPlaying = false;
    this.waterVolume = 100;
    this.vaporParticles = [];
    this.initLiquidMolecules();
    this.updateTelemetry();
  }

  updateTelemetry() {
    const volEl = document.getElementById('evap-telemetry-vol');
    const tempEl = document.getElementById('evap-telemetry-temp');
    const rateEl = document.getElementById('evap-telemetry-rate');
    if (volEl) volEl.textContent = `${Math.round(this.waterVolume)}%`;
    if (tempEl) tempEl.textContent = `${this.temp} °C`;
    if (rateEl) {
      const rate = ((this.temp / 100) * (this.wind ? 1.6 : 1.0)).toFixed(1);
      rateEl.textContent = `${rate} mL/min`;
    }
  }

  startLoop() {
    const loop = (currentTime) => {
      const dt = (currentTime - this.lastTime) / 1000;
      this.lastTime = currentTime;

      this.update(dt);
      this.render();

      this.animationFrame = requestAnimationFrame(loop);
    };
    this.animationFrame = requestAnimationFrame(loop);
  }

  update(dt) {
    if (this.isPlaying && this.waterVolume > 0) {
      // Reducción continua del volumen según temperatura y viento
      const evaporationRate = (this.temp / 100) * (this.wind ? 2.8 : 1.6) * dt;
      this.waterVolume = Math.max(0, this.waterVolume - evaporationRate);
      this.updateTelemetry();

      // Generar nuevas partículas de vapor desde la superficie libre
      const spawnChance = (this.temp / 100) * (this.wind ? 0.8 : 0.5);
      if (Math.random() < spawnChance && this.vaporParticles.length < 90) {
        const puddleWidth = this.canvas.width * 0.65 * (this.waterVolume / 100 + 0.3);
        const puddleCenterX = this.canvas.width * 0.5;
        const puddleY = this.canvas.height - 35 - (this.waterVolume * 0.25);

        this.vaporParticles.push({
          x: puddleCenterX + (Math.random() - 0.5) * puddleWidth * 0.85,
          y: puddleY,
          vx: (Math.random() - 0.5) * 20 + (this.wind ? 65 : 0),
          vy: -(25 + Math.random() * (this.temp * 0.8 + 20)),
          size: this.molecularView ? 3.5 : 2.5,
          opacity: 0.9,
          life: 0,
          maxLife: 2.2 + Math.random() * 1.5
        });
      }
    }

    // Actualizar partículas de vapor activas
    for (let i = this.vaporParticles.length - 1; i >= 0; i--) {
      const p = this.vaporParticles[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.opacity = Math.max(0, 0.9 * (1 - p.life / p.maxLife));

      // Dispersión lateral por turbulencia
      p.vx += (Math.random() - 0.5) * 15 * dt;

      if (p.life >= p.maxLife || p.y < 10 || p.x > this.canvas.width + 20) {
        this.vaporParticles.splice(i, 1);
      }
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Limpieza de fondo con gradiente nocturno
    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    // Fuente de radiación solar (Sol superior izquierdo)
    const sunRadius = 14 + (this.temp / 100) * 16;
    const sunX = 45;
    const sunY = 45;

    const sunGlow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, sunRadius * 2.5);
    sunGlow.addColorStop(0, '#FFD166');
    sunGlow.addColorStop(0.4, 'rgba(255, 209, 102, 0.4)');
    sunGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius * 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
    ctx.fill();

    // Líneas dinámicas de viento cuando está activo
    if (this.wind) {
      ctx.strokeStyle = 'rgba(77, 238, 234, 0.35)';
      ctx.lineWidth = 1.5;
      const now = performance.now() * 0.002;
      for (let j = 0; j < 4; j++) {
        const offset = ((now * 90 + j * 90) % (w + 100)) - 50;
        const lineY = 60 + j * 35;
        ctx.beginPath();
        ctx.moveTo(offset, lineY);
        ctx.lineTo(offset + 60, lineY);
        ctx.stroke();
      }
    }

    // Suelo
    const groundY = h - 25;
    ctx.fillStyle = '#0B1D30';
    ctx.fillRect(0, groundY, w, 25);
    ctx.strokeStyle = 'rgba(242, 245, 247, 0.12)';
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(w, groundY);
    ctx.stroke();

    // Charco de agua líquida
    if (this.waterVolume > 0) {
      const puddleFraction = this.waterVolume / 100;
      const puddleWidth = w * (0.35 + puddleFraction * 0.35);
      const puddleHeight = 8 + puddleFraction * 24;
      const centerX = w * 0.5;
      const centerY = groundY - 2;

      // Forma elíptica del charco
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, puddleWidth * 0.5, puddleHeight * 0.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(16, 42, 67, 0.85)';
      ctx.fill();

      const waterGrad = ctx.createLinearGradient(0, centerY - puddleHeight * 0.5, 0, centerY + puddleHeight * 0.5);
      waterGrad.addColorStop(0, 'rgba(77, 238, 234, 0.7)');
      waterGrad.addColorStop(1, 'rgba(77, 238, 234, 0.35)');
      ctx.fillStyle = waterGrad;
      ctx.fill();
      ctx.strokeStyle = '#4DEEEA';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // Representación molecular del agua líquida (agitación térmica)
      if (this.molecularView) {
        ctx.save();
        const thermalJitter = (this.temp / 100) * 2.2;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = 'rgba(77, 238, 234, 0.4)';
        ctx.lineWidth = 0.8;

        const leftBound = centerX - puddleWidth * 0.4;
        const spanX = puddleWidth * 0.8;

        this.liquidMolecules.forEach((mol, idx) => {
          const molX = leftBound + mol.baseX * spanX + (Math.random() - 0.5) * thermalJitter;
          const molY = centerY - (puddleHeight * 0.35) + (mol.row * 5) + (Math.random() - 0.5) * thermalJitter;

          ctx.beginPath();
          ctx.arc(molX, molY, 1.8, 0, Math.PI * 2);
          ctx.fill();

          // Puentes de hidrógeno ilustrativos con la partícula vecina
          if (idx > 0 && idx % 12 !== 0) {
            const prev = this.liquidMolecules[idx - 1];
            const prevX = leftBound + prev.baseX * spanX;
            const prevY = centerY - (puddleHeight * 0.35) + (prev.row * 5);
            ctx.beginPath();
            ctx.moveTo(molX, molY);
            ctx.lineTo(prevX, prevY);
            ctx.stroke();
          }
        });
        ctx.restore();
      }
    }

    // Partículas de vapor ascendente
    this.vaporParticles.forEach((p) => {
      ctx.save();
      ctx.fillStyle = `rgba(77, 238, 234, ${p.opacity})`;
      ctx.shadowColor = '#4DEEEA';
      ctx.shadowBlur = this.molecularView ? 6 : 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      // Si es vista molecular, dibujar la estructura H₂O básica (dos átomos de H satélites)
      if (this.molecularView) {
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x - 2.5, p.y - 1.5, 1.2, 0, Math.PI * 2);
        ctx.arc(p.x + 2.5, p.y - 1.5, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  destroy() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }
}

// --- FIN: src\simulators\evaporation.js ---


// --- INICIO: src\simulators\orbit.js ---
// Simulador de Mecánica Orbital y Ley de Gravitación Universal
// Motor continuo en tiempo real con integración numérica simpléctica y vectores dinámicos
class OrbitSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.isPlaying = true;
    this.gravityEnabled = true;
    this.showVectors = true;
    this.trailLength = 180;

    // Constante gravitacional efectiva y masa solar
    this.GM = 85000;

    // Estado del cuerpo central (Sol)
    this.sun = { x: 0, y: 0, radius: 16 };

    // Estado del planeta
    this.planet = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      radius: 6,
      mass: 1
    };

    // Historial de trayectoria
    this.trail = [];

    // Estado del apuntador (lanzador interactivo)
    this.isDragging = false;
    this.dragStart = { x: 0, y: 0 };
    this.dragCurrent = { x: 0, y: 0 };

    this.animationFrame = null;
    this.lastTime = performance.now();

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.initEvents();
    this.setPreset('circular');
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 480;
    this.canvas.height = 280;
    this.sun.x = this.canvas.width * 0.5;
    this.sun.y = this.canvas.height * 0.5;
  }

  setPreset(type) {
    this.trail = [];
    const cx = this.sun.x;
    const cy = this.sun.y;

    if (type === 'circular') {
      const r = 90;
      const v = Math.sqrt(this.GM / r);
      this.planet.x = cx + r;
      this.planet.y = cy;
      this.planet.vx = 0;
      this.planet.vy = -v;
      this.updateStatus('Órbita circular estable: la fuerza centrípeta equilibra la aceleración de la gravedad.');
    } else if (type === 'elliptic') {
      const r = 115;
      const v = Math.sqrt(this.GM / r) * 0.76;
      this.planet.x = cx + r;
      this.planet.y = cy;
      this.planet.vx = 0;
      this.planet.vy = -v;
      this.updateStatus('Órbita elíptica (Leyes de Kepler): la rapidez aumenta en el perihelio y disminuye en el afelio.');
    } else if (type === 'escape') {
      const r = 85;
      const v = Math.sqrt((2 * this.GM) / r) * 1.05;
      this.planet.x = cx + r;
      this.planet.y = cy;
      this.planet.vx = 0;
      this.planet.vy = -v;
      this.updateStatus('Velocidad de escape (trayectoria hiperbólica): la energía cinética supera la energía potencial gravitatoria.');
    } else if (type === 'fall') {
      const r = 100;
      this.planet.x = cx + r;
      this.planet.y = cy;
      this.planet.vx = 0;
      this.planet.vy = 0;
      this.updateStatus('Caída libre radial: sin velocidad tangencial, el planeta es atraído directamente al centro del Sol.');
    }

    this.updateTelemetry();
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    return this.isPlaying;
  }

  toggleGravity() {
    this.gravityEnabled = !this.gravityEnabled;
    if (!this.gravityEnabled) {
      this.updateStatus('Gravedad desactivada: el planeta continúa en línea recta con velocidad constante (Primera Ley de Newton).');
    } else {
      this.updateStatus('Gravedad restaurada: la fuerza central vuelve a curvar la trayectoria del planeta.');
    }
    return this.gravityEnabled;
  }

  toggleVectors() {
    this.showVectors = !this.showVectors;
    return this.showVectors;
  }

  updateStatus(msg) {
    const el = document.getElementById('orbit-telemetry-status');
    if (el) el.textContent = msg;
  }

  updateTelemetry() {
    const dx = this.planet.x - this.sun.x;
    const dy = this.planet.y - this.sun.y;
    const r = Math.sqrt(dx * dx + dy * dy);
    const speed = Math.sqrt(this.planet.vx * this.planet.vx + this.planet.vy * this.planet.vy);

    const distEl = document.getElementById('orbit-telemetry-dist');
    const speedEl = document.getElementById('orbit-telemetry-speed');
    const gravEl = document.getElementById('orbit-telemetry-grav');

    if (distEl) distEl.textContent = `${Math.round(r)} px`;
    if (speedEl) speedEl.textContent = `${speed.toFixed(1)} u/s`;
    if (gravEl) gravEl.textContent = this.gravityEnabled ? 'ACTIVA (1/r²)' : 'DESACTIVADA';
  }

  initEvents() {
    const getPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    const startDrag = (e) => {
      const pos = getPos(e);
      this.isDragging = true;
      this.dragStart = pos;
      this.dragCurrent = pos;
    };

    const moveDrag = (e) => {
      if (!this.isDragging) return;
      this.dragCurrent = getPos(e);
    };

    const endDrag = () => {
      if (!this.isDragging) return;
      this.isDragging = false;

      // Calcular vector de lanzamiento
      const vx = (this.dragCurrent.x - this.dragStart.x) * 0.45;
      const vy = (this.dragCurrent.y - this.dragStart.y) * 0.45;

      this.planet.x = this.dragStart.x;
      this.planet.y = this.dragStart.y;
      this.planet.vx = vx;
      this.planet.vy = vy;
      this.trail = [];
      this.updateStatus('Lanzamiento personalizado en ejecución.');
    };

    this.canvas.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', moveDrag);
    window.addEventListener('mouseup', endDrag);

    this.canvas.addEventListener('touchstart', startDrag, { passive: true });
    window.addEventListener('touchmove', moveDrag, { passive: true });
    window.addEventListener('touchend', endDrag);
  }

  startLoop() {
    const loop = (currentTime) => {
      const dt = Math.min((currentTime - this.lastTime) / 1000, 0.05);
      this.lastTime = currentTime;

      if (this.isPlaying && !this.isDragging) {
        this.stepPhysics(dt);
      }

      this.render();
      this.animationFrame = requestAnimationFrame(loop);
    };
    this.animationFrame = requestAnimationFrame(loop);
  }

  stepPhysics(dt) {
    // Sub-pasos para estabilidad numérica simpléctica
    const substeps = 4;
    const subDt = dt / substeps;

    for (let s = 0; s < substeps; s++) {
      let ax = 0;
      let ay = 0;

      if (this.gravityEnabled) {
        const dx = this.sun.x - this.planet.x;
        const dy = this.sun.y - this.planet.y;
        const distSq = dx * dx + dy * dy;
        const dist = Math.sqrt(distSq);

        if (dist > this.sun.radius * 0.8) {
          const force = this.GM / distSq;
          ax = (dx / dist) * force;
          ay = (dy / dist) * force;
        } else {
          // Colisión o cercanía extrema con el Sol
          this.planet.vx *= 0.5;
          this.planet.vy *= 0.5;
        }
      }

      // Integración simpléctica (Euler-Cromer)
      this.planet.vx += ax * subDt;
      this.planet.vy += ay * subDt;
      this.planet.x += this.planet.vx * subDt;
      this.planet.y += this.planet.vy * subDt;
    }

    // Registrar rastro de trayectoria
    this.trail.push({ x: this.planet.x, y: this.planet.y });
    if (this.trail.length > this.trailLength) {
      this.trail.shift();
    }

    this.updateTelemetry();
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Fondo
    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    // Órbita circular de referencia cuando la gravedad está activa
    if (this.gravityEnabled) {
      ctx.strokeStyle = 'rgba(77, 238, 234, 0.15)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(this.sun.x, this.sun.y, 90, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Dibujar rastro orbital
    if (this.trail.length > 1) {
      ctx.strokeStyle = '#9B72CF';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(this.trail[0].x, this.trail[0].y);
      for (let i = 1; i < this.trail.length; i++) {
        ctx.lineTo(this.trail[i].x, this.trail[i].y);
      }
      ctx.stroke();
    }

    // Dibujar Sol central
    const sunGlow = ctx.createRadialGradient(this.sun.x, this.sun.y, 4, this.sun.x, this.sun.y, 40);
    sunGlow.addColorStop(0, '#FFD166');
    sunGlow.addColorStop(0.3, 'rgba(255, 209, 102, 0.45)');
    sunGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(this.sun.x, this.sun.y, 40, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(this.sun.x, this.sun.y, this.sun.radius, 0, Math.PI * 2);
    ctx.fill();

    // Etiqueta Sol
    ctx.fillStyle = '#FFD166';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SOL', this.sun.x, this.sun.y + 28);

    // Dibujar vector de arrastre interactivo (si está apuntando)
    if (this.isDragging) {
      ctx.strokeStyle = '#FFD166';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(this.dragStart.x, this.dragStart.y);
      ctx.lineTo(this.dragCurrent.x, this.dragCurrent.y);
      ctx.stroke();

      ctx.fillStyle = '#FFD166';
      ctx.beginPath();
      ctx.arc(this.dragStart.x, this.dragStart.y, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dibujar Planeta
    const px = this.isDragging ? this.dragStart.x : this.planet.x;
    const py = this.isDragging ? this.dragStart.y : this.planet.y;

    ctx.save();
    ctx.fillStyle = '#4DEEEA';
    ctx.shadowColor = '#4DEEEA';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(px, py, this.planet.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Vectores de velocidad y fuerza gravitatoria
    if (this.showVectors && !this.isDragging) {
      // Vector Velocidad (Cian)
      ctx.strokeStyle = '#4DEEEA';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + this.planet.vx * 1.4, py + this.planet.vy * 1.4);
      ctx.stroke();

      // Vector Fuerza Gravitatoria hacia el Sol (Amarillo)
      if (this.gravityEnabled) {
        const dx = this.sun.x - px;
        const dy = this.sun.y - py;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 5) {
          const forceMag = Math.min(35, (this.GM / (dist * dist)) * 0.15);
          ctx.strokeStyle = '#FFD166';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + (dx / dist) * forceMag, py + (dy / dist) * forceMag);
          ctx.stroke();
        }
      }
    }
  }

  destroy() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }
}

// --- FIN: src\simulators\orbit.js ---


// --- INICIO: src\simulators\projectile.js ---
// Simulador de Tiro Parabólico y Balística Clásica (Física Grado 10°)
// Modela la independencia de movimientos en 2D y el impacto de la fricción del aire
class ProjectileSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // Variables de control
    this.angle = 45; // grados
    this.v0 = 20; // m/s
    this.gravity = 9.8; // m/s²
    this.airResistance = 0; // coeficiente k

    // Estado de la simulación
    this.isPlaying = false;
    this.t = 0;
    this.x = 0;
    this.y = 0;
    this.vx = 0;
    this.vy = 0;

    // Rastro del vuelo actual y tiros previos
    this.currentTrail = [];
    this.previousTrails = [];

    // Resultados calculados
    this.maxHeight = 0;
    this.maxDistance = 0;
    this.flightTime = 0;

    this.scale = 8.5; // píxeles por metro
    this.origin = { x: 45, y: 0 };

    this.animationFrame = null;
    this.lastTime = performance.now();

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.calculateTheoretical();
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 520;
    this.canvas.height = 300;
    this.origin.y = this.canvas.height - 35;
  }

  setAngle(deg) {
    this.angle = Number(deg);
    this.calculateTheoretical();
  }

  setSpeed(v) {
    this.v0 = Number(v);
    this.calculateTheoretical();
  }

  setGravity(g) {
    this.gravity = Number(g);
    this.calculateTheoretical();
  }

  setAirResistance(k) {
    this.airResistance = Number(k);
    this.calculateTheoretical();
  }

  calculateTheoretical() {
    const rad = (this.angle * Math.PI) / 180;
    const g = this.gravity;
    const v0 = this.v0;

    if (this.airResistance === 0) {
      this.flightTime = (2 * v0 * Math.sin(rad)) / g;
      this.maxHeight = (Math.pow(v0 * Math.sin(rad), 2)) / (2 * g);
      this.maxDistance = (Math.pow(v0, 2) * Math.sin(2 * rad)) / g;
    }

    this.updateTelemetry();
  }

  updateTelemetry() {
    const angleEl = document.getElementById('proj-telemetry-angle');
    const hMaxEl = document.getElementById('proj-telemetry-hmax');
    const distEl = document.getElementById('proj-telemetry-dist');
    const timeEl = document.getElementById('proj-telemetry-time');

    if (angleEl) angleEl.textContent = `${this.angle}°`;
    if (hMaxEl) hMaxEl.textContent = `${this.maxHeight.toFixed(1)} m`;
    if (distEl) distEl.textContent = `${this.maxDistance.toFixed(1)} m`;
    if (timeEl) timeEl.textContent = `${this.flightTime.toFixed(2)} s`;
  }

  fire() {
    if (this.currentTrail.length > 0) {
      this.previousTrails.push([...this.currentTrail]);
      if (this.previousTrails.length > 3) this.previousTrails.shift();
    }

    const rad = (this.angle * Math.PI) / 180;
    this.x = 0;
    this.y = 0;
    this.vx = this.v0 * Math.cos(rad);
    this.vy = this.v0 * Math.sin(rad);
    this.t = 0;
    this.currentTrail = [{ x: 0, y: 0 }];
    this.isPlaying = true;
    this.maxHeight = 0;
  }

  clear() {
    this.isPlaying = false;
    this.x = 0;
    this.y = 0;
    this.currentTrail = [];
    this.previousTrails = [];
    this.calculateTheoretical();
  }

  startLoop() {
    const loop = (currentTime) => {
      const dt = Math.min((currentTime - this.lastTime) / 1000, 0.05);
      this.lastTime = currentTime;

      if (this.isPlaying) {
        this.stepPhysics(dt);
      }

      this.render();
      this.animationFrame = requestAnimationFrame(loop);
    };
    this.animationFrame = requestAnimationFrame(loop);
  }

  stepPhysics(dt) {
    const substeps = 5;
    const subDt = dt / substeps;

    for (let s = 0; s < substeps; s++) {
      if (!this.isPlaying) break;

      const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
      // Fuerza de arrastre aerodinámico F_drag = -k * v²
      const dragX = -this.airResistance * speed * this.vx;
      const dragY = -this.airResistance * speed * this.vy;

      const ax = dragX;
      const ay = -this.gravity + dragY;

      this.vx += ax * subDt;
      this.vy += ay * subDt;
      this.x += this.vx * subDt;
      this.y += this.vy * subDt;
      this.t += subDt;

      if (this.y > this.maxHeight) {
        this.maxHeight = this.y;
      }

      // Condición de impacto contra el suelo (y <= 0)
      if (this.y <= 0 && this.t > 0.05) {
        this.y = 0;
        this.isPlaying = false;
        this.maxDistance = this.x;
        this.flightTime = this.t;
        this.updateTelemetry();
        break;
      }

      this.currentTrail.push({ x: this.x, y: this.y });
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ox = this.origin.x;
    const oy = this.origin.y;

    // Fondo
    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    // Cuadrícula métrica de referencia
    ctx.strokeStyle = 'rgba(77, 238, 234, 0.06)';
    ctx.lineWidth = 1;
    for (let xm = 0; xm * this.scale < w; xm += 10) {
      const px = ox + xm * this.scale;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, oy);
      ctx.stroke();

      if (xm > 0 && xm % 20 === 0) {
        ctx.fillStyle = '#94A3B8';
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillText(`${xm}m`, px - 8, oy + 15);
      }
    }

    // Suelo
    ctx.fillStyle = '#0B1D30';
    ctx.fillRect(0, oy, w, h - oy);
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, oy);
    ctx.lineTo(w, oy);
    ctx.stroke();

    // Trazos de disparos anteriores (atenuados)
    this.previousTrails.forEach((trail) => {
      if (trail.length > 1) {
        ctx.strokeStyle = 'rgba(155, 114, 207, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(ox + trail[0].x * this.scale, oy - trail[0].y * this.scale);
        for (let i = 1; i < trail.length; i++) {
          ctx.lineTo(ox + trail[i].x * this.scale, oy - trail[i].y * this.scale);
        }
        ctx.stroke();
      }
    });

    // Trazo del disparo actual
    if (this.currentTrail.length > 1) {
      ctx.strokeStyle = '#4DEEEA';
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ox + this.currentTrail[0].x * this.scale, oy - this.currentTrail[0].y * this.scale);
      for (let i = 1; i < this.currentTrail.length; i++) {
        ctx.lineTo(ox + this.currentTrail[i].x * this.scale, oy - this.currentTrail[i].y * this.scale);
      }
      ctx.stroke();
    }

    // Cañón lanzador
    const canonLength = 22;
    const rad = (this.angle * Math.PI) / 180;
    const cx = ox + Math.cos(rad) * canonLength;
    const cy = oy - Math.sin(rad) * canonLength;

    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(cx, cy);
    ctx.stroke();

    ctx.fillStyle = '#102A43';
    ctx.beginPath();
    ctx.arc(ox, oy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Proyectil en vuelo
    const projX = ox + this.x * this.scale;
    const projY = oy - this.y * this.scale;

    ctx.save();
    ctx.fillStyle = '#FFD166';
    ctx.shadowColor = '#FFD166';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(projX, projY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Vectores de velocidad (vx horizontal en cian, vy vertical en oro)
    if (this.isPlaying) {
      ctx.lineWidth = 1.5;
      // vx
      ctx.strokeStyle = '#4DEEEA';
      ctx.beginPath();
      ctx.moveTo(projX, projY);
      ctx.lineTo(projX + this.vx * 1.5, projY);
      ctx.stroke();

      // vy
      ctx.strokeStyle = '#FFD166';
      ctx.beginPath();
      ctx.moveTo(projX, projY);
      ctx.lineTo(projX, projY - this.vy * 1.5);
      ctx.stroke();
    }
  }

  destroy() {
    if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
  }
}

// --- FIN: src\simulators\projectile.js ---


// --- INICIO: src\simulators\gasLaws.js ---
// Simulador de Leyes de los Gases Ideales y Pistón Cinético (Física y Química 9° y 10°)
// Modela la presión como colisiones moleculares continuas según P·V = n·R·T
class GasLawsSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.volume = 6.0; // Litros (2.0 a 10.0)
    this.temp = 300; // Kelvin (150 a 600)
    this.particleCount = 50; // Moléculas
    this.pressure = 1.0; // atm

    this.particles = [];
    this.initParticles();

    this.animationFrame = null;
    this.lastTime = performance.now();

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.updatePressure();
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 520;
    this.canvas.height = 280;
  }

  initParticles() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      const speed = Math.sqrt(this.temp) * 0.45;
      const angle = Math.random() * Math.PI * 2;
      this.particles.push({
        x: 40 + Math.random() * 150,
        y: 40 + Math.random() * 180,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 3.5
      });
    }
  }

  setVolume(newVol) {
    this.volume = Number(newVol);
    this.updatePressure();
  }

  setTemp(newTemp) {
    this.temp = Number(newTemp);
    // Ajustar velocidad de las moléculas existentes según nueva energía cinética
    const speedFactor = Math.sqrt(this.temp) * 0.45;
    this.particles.forEach((p) => {
      const currentSpeed = Math.sqrt(p.vx * p.vx + p.vy * p.vy) || 1;
      p.vx = (p.vx / currentSpeed) * speedFactor;
      p.vy = (p.vy / currentSpeed) * speedFactor;
    });
    this.updatePressure();
  }

  setParticleCount(count) {
    this.particleCount = Number(count);
    this.initParticles();
    this.updatePressure();
  }

  updatePressure() {
    // P = (N * k * T) / V
    // Calibrado para que 50 partículas a 300 K en 6 L den 1.0 atm
    const k = 6.0 / (50 * 300);
    this.pressure = (this.particleCount * k * this.temp) / this.volume;

    const pressEl = document.getElementById('gas-telemetry-press');
    const volEl = document.getElementById('gas-telemetry-vol');
    const tempEl = document.getElementById('gas-telemetry-temp');
    const countEl = document.getElementById('gas-telemetry-count');

    if (pressEl) pressEl.textContent = `${this.pressure.toFixed(2)} atm`;
    if (volEl) volEl.textContent = `${this.volume.toFixed(1)} L`;
    if (tempEl) tempEl.textContent = `${this.temp} K`;
    if (countEl) countEl.textContent = `${this.particleCount}`;
  }

  startLoop() {
    const loop = (currentTime) => {
      const dt = Math.min((currentTime - this.lastTime) / 1000, 0.04);
      this.lastTime = currentTime;

      this.stepPhysics(dt);
      this.render();

      this.animationFrame = requestAnimationFrame(loop);
    };
    this.animationFrame = requestAnimationFrame(loop);
  }

  stepPhysics(dt) {
    // Dimensiones del cilindro contenedor
    const left = 35;
    const top = 35;
    const bottom = this.canvas.height - 35;
    const maxPistonWidth = this.canvas.width * 0.65;
    // Ancho del pistón proporcional al volumen (2 a 10 L)
    const right = left + (this.volume / 10) * maxPistonWidth;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.x += p.vx * dt * 4;
      p.y += p.vy * dt * 4;

      // Colisiones elásticas con las paredes fijas
      if (p.x - p.radius < left) {
        p.x = left + p.radius;
        p.vx = -p.vx;
      }
      if (p.y - p.radius < top) {
        p.y = top + p.radius;
        p.vy = -p.vy;
      }
      if (p.y + p.radius > bottom) {
        p.y = bottom - p.radius;
        p.vy = -p.vy;
      }
      // Colisión con el pistón móvil
      if (p.x + p.radius > right) {
        p.x = right - p.radius;
        p.vx = -p.vx;
      }
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    const left = 35;
    const top = 35;
    const bottom = h - 35;
    const cylinderHeight = bottom - top;
    const maxPistonWidth = w * 0.65;
    const right = left + (this.volume / 10) * maxPistonWidth;

    // Interior del cilindro (cámara de gas)
    ctx.fillStyle = 'rgba(16, 42, 67, 0.7)';
    ctx.fillRect(left, top, right - left, cylinderHeight);

    // Paredes del cilindro (vidrio/metal reforzado)
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(left + maxPistonWidth + 10, top);
    ctx.lineTo(left, top);
    ctx.lineTo(left, bottom);
    ctx.lineTo(left + maxPistonWidth + 10, bottom);
    ctx.stroke();

    // Partículas de gas
    ctx.fillStyle = '#4DEEEA';
    this.particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    // Émbolo / Pistón móvil
    ctx.fillStyle = '#FFD166';
    ctx.fillRect(right, top - 4, 12, cylinderHeight + 8);

    // Vástago de conexión del pistón
    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(right + 12, top + cylinderHeight * 0.5 - 6, 40, 12);

    // Manómetro circular a la derecha
    const gaugeX = w - 85;
    const gaugeY = 100;
    const gaugeR = 45;

    ctx.fillStyle = '#0B1D30';
    ctx.beginPath();
    ctx.arc(gaugeX, gaugeY, gaugeR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Escala del manómetro (0 a 4 atm)
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('0', gaugeX - 28, gaugeY + 15);
    ctx.fillText('2', gaugeX, gaugeY - 26);
    ctx.fillText('4', gaugeX + 28, gaugeY + 15);
    ctx.fillText('atm', gaugeX, gaugeY + 22);

    // Aguja indicadora
    const clampedP = Math.min(4, Math.max(0, this.pressure));
    const needleAngle = Math.PI * 0.75 + (clampedP / 4) * Math.PI * 1.5;
    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gaugeX, gaugeY);
    ctx.lineTo(gaugeX + Math.cos(needleAngle) * 32, gaugeY + Math.sin(needleAngle) * 32);
    ctx.stroke();

    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(gaugeX, gaugeY, 4, 0, Math.PI * 2);
    ctx.fill();

    // Tubo conector entre cámara y manómetro
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(left + (right - left) * 0.5, top);
    ctx.lineTo(left + (right - left) * 0.5, 18);
    ctx.lineTo(gaugeX, 18);
    ctx.lineTo(gaugeX, gaugeY - gaugeR);
    ctx.stroke();
  }

  destroy() {
    if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
  }
}

// --- FIN: src\simulators\gasLaws.js ---


// --- INICIO: src\simulators\energy.js ---
// Simulador de Conservación de Energía Mecánica y Pista de Montaña Rusa (Física 10° y 11°)
// Modela la transformación mutua entre Energía Cinética (Ec), Potencial (Ep) y Térmica (Eterm)
class EnergySimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    this.isPlaying = true;
    this.mass = 400; // kg
    this.friction = 0.0; // coef. 0 a 0.04
    this.gravity = 9.8; // m/s²

    // Parámetros de la pista
    this.s = 0; // Posición a lo largo de la pista (0 a 1)
    this.speed = 0; // m/s
    this.height = 25; // metros

    this.ec = 0; // Joules
    this.ep = 0;
    this.etherm = 0;
    this.etotal = 0;

    this.animationFrame = null;
    this.lastTime = performance.now();

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.initCoaster();
    this.startLoop();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 520;
    this.canvas.height = 280;
  }

  initCoaster() {
    this.s = 0.02;
    this.speed = 0;
    this.etherm = 0;
    this.updateTrackGeometry();
    this.etotal = this.ep;
    this.updateTelemetry();
  }

  setMass(m) {
    this.mass = Number(m);
    this.initCoaster();
  }

  setFriction(f) {
    this.friction = Number(f);
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    return this.isPlaying;
  }

  reset() {
    this.initCoaster();
  }

  // Función matemática de la curva de la pista
  getTrackHeight(u) {
    // Curva de montaña rusa con dos colinas y un valle profundo
    // u varía de 0 a 1
    const h1 = Math.cos(u * Math.PI * 3.5) * 10;
    const h2 = Math.sin(u * Math.PI * 2) * 6;
    const baseSlope = (1 - u) * 12;
    return Math.max(3, 14 + h1 * 0.7 + h2 * 0.5 + baseSlope);
  }

  updateTrackGeometry() {
    this.height = this.getTrackHeight(this.s);
    this.ep = this.mass * this.gravity * this.height;
    this.ec = 0.5 * this.mass * Math.pow(this.speed, 2);
    if (this.etotal === 0) this.etotal = this.ep;
  }

  updateTelemetry() {
    const ecEl = document.getElementById('energy-telemetry-ec');
    const epEl = document.getElementById('energy-telemetry-ep');
    const etotEl = document.getElementById('energy-telemetry-etot');
    const speedEl = document.getElementById('energy-telemetry-speed');

    if (ecEl) ecEl.textContent = `${Math.round(this.ec / 1000)} kJ`;
    if (epEl) epEl.textContent = `${Math.round(this.ep / 1000)} kJ`;
    if (etotEl) etotEl.textContent = `${Math.round(this.etotal / 1000)} kJ`;
    if (speedEl) speedEl.textContent = `${Math.abs(this.speed).toFixed(1)} m/s`;
  }

  startLoop() {
    const loop = (currentTime) => {
      const dt = Math.min((currentTime - this.lastTime) / 1000, 0.04);
      this.lastTime = currentTime;

      if (this.isPlaying) {
        this.stepPhysics(dt);
      }

      this.render();
      this.animationFrame = requestAnimationFrame(loop);
    };
    this.animationFrame = requestAnimationFrame(loop);
  }

  stepPhysics(dt) {
    const ds = 0.002;
    const hCurrent = this.getTrackHeight(this.s);
    const hNext = this.getTrackHeight(Math.min(1, this.s + ds));
    const slope = (hNext - hCurrent) / ds;

    // Aceleración tangencial a lo largo de la pista a_t = -g * sin(theta)
    const angle = Math.atan(slope * 0.05);
    let aTangential = -this.gravity * Math.sin(angle) * 3.2;

    // Fricción disipativa opuesta al movimiento
    if (this.friction > 0 && Math.abs(this.speed) > 0.1) {
      const frictionDecel = this.friction * this.gravity * Math.sign(this.speed) * 4.5;
      aTangential -= frictionDecel;
      this.etherm += this.friction * this.mass * this.gravity * Math.abs(this.speed) * dt;
    }

    this.speed += aTangential * dt;
    this.s += (this.speed * dt) * 0.04;

    // Rebote elástico en los extremos de la pista
    if (this.s >= 0.98) {
      this.s = 0.98;
      this.speed = -this.speed * 0.9;
    } else if (this.s <= 0.02) {
      this.s = 0.02;
      this.speed = -this.speed * 0.9;
    }

    this.updateTrackGeometry();
    this.updateTelemetry();
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    const trackLeft = 30;
    const trackRight = w - 160;
    const trackWidth = trackRight - trackLeft;
    const groundY = h - 30;

    // Dibujar postes de soporte de la pista
    ctx.strokeStyle = 'rgba(155, 114, 207, 0.25)';
    ctx.lineWidth = 1.5;
    for (let u = 0.1; u < 0.95; u += 0.12) {
      const px = trackLeft + u * trackWidth;
      const th = this.getTrackHeight(u);
      const py = groundY - th * 6.5;
      ctx.beginPath();
      ctx.moveTo(px, groundY);
      ctx.lineTo(px, py);
      ctx.stroke();
    }

    // Dibujar rieles de la pista
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let u = 0; u <= 1; u += 0.02) {
      const px = trackLeft + u * trackWidth;
      const th = this.getTrackHeight(u);
      const py = groundY - th * 6.5;
      if (u === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Carro en la posición actual
    const cartX = trackLeft + this.s * trackWidth;
    const cartY = groundY - this.height * 6.5;

    ctx.save();
    ctx.fillStyle = '#FFD166';
    ctx.shadowColor = '#FFD166';
    ctx.shadowBlur = 10;
    ctx.fillRect(cartX - 9, cartY - 10, 18, 10);

    // Ruedas
    ctx.fillStyle = '#4DEEEA';
    ctx.beginPath();
    ctx.arc(cartX - 6, cartY, 3, 0, Math.PI * 2);
    ctx.arc(cartX + 6, cartY, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Panel de Barras de Energía en tiempo real (derecha)
    const barX = w - 120;
    const barBaseY = h - 45;
    const maxBarHeight = 160;
    const totalE = Math.max(1, this.etotal);

    ctx.fillStyle = '#0B1D30';
    ctx.fillRect(barX - 15, 20, 115, h - 35);
    ctx.strokeStyle = 'rgba(77, 238, 234, 0.2)';
    ctx.lineWidth = 1;
    ctx.strokeRect(barX - 15, 20, 115, h - 35);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '10px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ENERGÍA', barX + 42, 36);

    const drawBar = (bx, label, color, value) => {
      const barH = Math.min(maxBarHeight, (value / totalE) * maxBarHeight);
      ctx.fillStyle = 'rgba(16, 42, 67, 0.6)';
      ctx.fillRect(bx, barBaseY - maxBarHeight, 18, maxBarHeight);

      ctx.fillStyle = color;
      ctx.fillRect(bx, barBaseY - barH, 18, barH);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillText(label, bx + 9, barBaseY + 12);
    };

    drawBar(barX, 'Ec', '#4DEEEA', this.ec);
    drawBar(barX + 26, 'Ep', '#9B72CF', this.ep);
    drawBar(barX + 52, 'Et', '#FFD166', this.etherm);
    drawBar(barX + 78, 'Tot', '#F2F5F7', this.ec + this.ep + this.etherm);
  }

  destroy() {
    if (this.animationFrame) cancelAnimationFrame(this.animationFrame);
  }
}

// --- FIN: src\simulators\energy.js ---


// --- INICIO: src\simulators\phScale.js ---
// Simulador de Escala de pH y Neutralización Ácido-Base (Química 10° y 11°)
// Modela la concentración de hidronios [H₃O⁺] y oxhidrilos [OH⁻] y el indicador universal
class PhScaleSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // Catálogo de sustancias cotidianas
    this.substances = {
      bateria: { name: 'Ácido de batería', basePh: 1.0, molesH: 0.1 },
      limon: { name: 'Jugo de limón', basePh: 2.4, molesH: 0.004 },
      cafe: { name: 'Café negro', basePh: 5.0, molesH: 0.00001 },
      leche: { name: 'Leche entera', basePh: 6.6, molesH: 2.5e-7 },
      agua: { name: 'Agua pura destilada', basePh: 7.0, molesH: 1e-7 },
      sangre: { name: 'Sangre humana', basePh: 7.4, molesH: 4e-8 },
      jabon: { name: 'Jabón de manos', basePh: 9.5, molesH: 3.16e-10 },
      amoniaco: { name: 'Amoníaco limpiador', basePh: 11.0, molesH: 1e-11 },
      lejia: { name: 'Lejía (NaOH)', basePh: 13.0, molesH: 1e-13 }
    };

    this.selectedKey = 'limon';
    this.volumeMl = 400; // mL
    this.dropsNeutralizer = 0; // gotas añadidas

    this.currentPh = 2.4;
    this.hConcentration = '4.0 × 10⁻³ M';
    this.ohConcentration = '2.5 × 10⁻¹² M';

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.recalculate();
    this.render();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 520;
    this.canvas.height = 280;
    this.render();
  }

  selectSubstance(key) {
    if (this.substances[key]) {
      this.selectedKey = key;
      this.dropsNeutralizer = 0;
      this.recalculate();
    }
  }

  setVolume(ml) {
    this.volumeMl = Number(ml);
    this.recalculate();
  }

  addNeutralizer(drops) {
    this.dropsNeutralizer = Number(drops);
    this.recalculate();
  }

  recalculate() {
    const sub = this.substances[this.selectedKey];
    const initialH = sub.molesH * (this.volumeMl / 1000);

    // Cada gota de neutralizador aporta 0.0002 moles de base (si pH < 7) o ácido (si pH > 7)
    let netMolesH = initialH;
    if (sub.basePh < 7) {
      netMolesH = Math.max(1e-14, initialH - this.dropsNeutralizer * 0.00015);
    } else {
      netMolesH = Math.min(1.0, initialH + this.dropsNeutralizer * 0.00015);
    }

    const molarityH = netMolesH / (this.volumeMl / 1000);
    this.currentPh = Math.max(0.1, Math.min(14.0, -Math.log10(molarityH)));
    const molarityOH = 1e-14 / molarityH;

    this.hConcentration = molarityH < 0.001 ? molarityH.toExponential(2) + ' M' : molarityH.toFixed(4) + ' M';
    this.ohConcentration = molarityOH.toExponential(2) + ' M';

    this.updateTelemetry();
    this.render();
  }

  updateTelemetry() {
    const phEl = document.getElementById('ph-telemetry-val');
    const typeEl = document.getElementById('ph-telemetry-type');
    const hEl = document.getElementById('ph-telemetry-h');
    const ohEl = document.getElementById('ph-telemetry-oh');

    if (phEl) phEl.textContent = this.currentPh.toFixed(2);
    if (typeEl) {
      if (this.currentPh < 6.8) typeEl.textContent = 'DISOLUCIÓN ÁCIDA ([H⁺] > [OH⁻])';
      else if (this.currentPh > 7.2) typeEl.textContent = 'DISOLUCIÓN BÁSICA / ALCALINA ([OH⁻] > [H⁺])';
      else typeEl.textContent = 'DISOLUCIÓN NEUTRA ([H⁺] ≈ [OH⁻])';
    }
    if (hEl) hEl.textContent = `[H₃O⁺] = ${this.hConcentration}`;
    if (ohEl) ohEl.textContent = `[OH⁻] = ${this.ohConcentration}`;
  }

  // Color del indicador universal de pH
  getUniversalColor(ph) {
    if (ph < 3) return 'rgba(239, 68, 68, 0.75)'; // Rojo
    if (ph < 5) return 'rgba(249, 115, 22, 0.75)'; // Naranja
    if (ph < 6.5) return 'rgba(234, 179, 8, 0.75)'; // Amarillo
    if (ph < 7.5) return 'rgba(34, 197, 94, 0.75)'; // Verde neutro
    if (ph < 9) return 'rgba(6, 182, 212, 0.75)'; // Turquesa
    if (ph < 11.5) return 'rgba(59, 130, 246, 0.75)'; // Azul
    return 'rgba(168, 85, 247, 0.75)'; // Púrpura intenso
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    // Vaso de precipitado (Beaker)
    const beakerX = 55;
    const beakerY = 40;
    const beakerW = 160;
    const beakerH = h - 65;

    // Altura del líquido según volumen (100 a 800 mL)
    const liquidH = (this.volumeMl / 800) * (beakerH - 25);
    const liquidY = beakerY + beakerH - liquidH;

    // Líquido con color de pH
    ctx.fillStyle = this.getUniversalColor(this.currentPh);
    ctx.fillRect(beakerX + 4, liquidY, beakerW - 8, liquidH);

    // Contorno de vidrio del vaso
    ctx.strokeStyle = 'rgba(77, 238, 234, 0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(beakerX - 8, beakerY); // Pico vertedor
    ctx.lineTo(beakerX, beakerY);
    ctx.lineTo(beakerX, beakerY + beakerH);
    ctx.lineTo(beakerX + beakerW, beakerY + beakerH);
    ctx.lineTo(beakerX + beakerW, beakerY);
    ctx.stroke();

    // Marcas de graduación del vaso (200, 400, 600 mL)
    ctx.strokeStyle = 'rgba(242, 245, 247, 0.35)';
    ctx.lineWidth = 1;
    [200, 400, 600].forEach((v) => {
      const my = beakerY + beakerH - (v / 800) * (beakerH - 25);
      ctx.beginPath();
      ctx.moveTo(beakerX + 4, my);
      ctx.lineTo(beakerX + 22, my);
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.fillText(`${v}ml`, beakerX + 26, my + 3);
    });

    // Sensor de pH sumergido
    const probeX = beakerX + beakerW * 0.55;
    const probeY = beakerY + 15;
    const probeH = beakerH * 0.75;

    ctx.fillStyle = '#94A3B8';
    ctx.fillRect(probeX - 4, probeY - 15, 8, probeH);
    ctx.fillStyle = '#4DEEEA';
    ctx.beginPath();
    ctx.arc(probeX, probeY + probeH, 5, 0, Math.PI * 2);
    ctx.fill();

    // Medidor digital de pH (derecha)
    const meterX = w - 195;
    const meterY = 40;
    const meterW = 165;
    const meterH = 95;

    ctx.fillStyle = '#0B1D30';
    ctx.fillRect(meterX, meterY, meterW, meterH);
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(meterX, meterY, meterW, meterH);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '10px "Space Grotesk", sans-serif';
    ctx.fillText('SENSOR DIGITAL DE pH', meterX + 15, meterY + 22);

    ctx.fillStyle = '#4DEEEA';
    ctx.font = '32px "JetBrains Mono", monospace';
    ctx.fillText(this.currentPh.toFixed(2), meterX + 15, meterY + 62);

    // Cable del sensor
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(probeX, probeY - 15);
    ctx.bezierCurveTo(probeX + 20, 10, meterX - 20, 20, meterX, meterY + 20);
    ctx.stroke();

    // Barra de referencia de la escala (0 a 14) en la parte inferior derecha
    const scaleX = w - 195;
    const scaleY = 175;
    const scaleW = 165;
    const scaleH = 14;

    const grad = ctx.createLinearGradient(scaleX, 0, scaleX + scaleW, 0);
    grad.addColorStop(0, '#EF4444');
    grad.addColorStop(0.25, '#F97316');
    grad.addColorStop(0.5, '#22C55E');
    grad.addColorStop(0.75, '#3B82F6');
    grad.addColorStop(1, '#A855F7');
    ctx.fillStyle = grad;
    ctx.fillRect(scaleX, scaleY, scaleW, scaleH);

    // Marcador del pH actual en la barra
    const markerX = scaleX + (this.currentPh / 14) * scaleW;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(markerX, scaleY - 3);
    ctx.lineTo(markerX - 4, scaleY - 9);
    ctx.lineTo(markerX + 4, scaleY - 9);
    ctx.fill();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '8px "JetBrains Mono", monospace';
    ctx.fillText('0 (Ácido)', scaleX, scaleY + 24);
    ctx.fillText('7 (Neutro)', scaleX + 55, scaleY + 24);
    ctx.fillText('14 (Base)', scaleX + 115, scaleY + 24);
  }
}

// --- FIN: src\simulators\phScale.js ---


// --- INICIO: src\simulators\snellOptics.js ---
// Simulador de Refracción de la Luz y Ley de Snell (Física 9° y 11°)
// Modela la refracción, reflexión y reflexión interna total según n₁·sin(θ₁) = n₂·sin(θ₂)
class SnellOpticsSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // Catálogo de medios ópticos
    this.media = {
      aire: { name: 'Aire', n: 1.00, color: 'rgba(7, 17, 31, 0.4)' },
      agua: { name: 'Agua', n: 1.33, color: 'rgba(77, 238, 234, 0.15)' },
      vidrio: { name: 'Vidrio Crown', n: 1.52, color: 'rgba(155, 114, 207, 0.22)' },
      diamante: { name: 'Diamante', n: 2.42, color: 'rgba(255, 209, 102, 0.25)' }
    };

    this.medium1Key = 'aire';
    this.medium2Key = 'agua';
    this.theta1Deg = 45; // Ángulo incidente respecto a la normal (grados)

    this.theta2Deg = 0;
    this.criticalAngleDeg = null;
    this.isTotalReflection = false;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.recalculate();
    this.render();
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.canvas.width = rect.width || 520;
    this.canvas.height = 280;
    this.render();
  }

  setAngle(deg) {
    this.theta1Deg = Number(deg);
    this.recalculate();
  }

  setMedium1(key) {
    if (this.media[key]) {
      this.medium1Key = key;
      this.recalculate();
    }
  }

  setMedium2(key) {
    if (this.media[key]) {
      this.medium2Key = key;
      this.recalculate();
    }
  }

  recalculate() {
    const n1 = this.media[this.medium1Key].n;
    const n2 = this.media[this.medium2Key].n;
    const theta1Rad = (this.theta1Deg * Math.PI) / 180;

    // Ángulo crítico para reflexión total interna (cuando n1 > n2)
    if (n1 > n2) {
      this.criticalAngleDeg = (Math.asin(n2 / n1) * 180) / Math.PI;
    } else {
      this.criticalAngleDeg = null;
    }

    const sinTheta2 = (n1 / n2) * Math.sin(theta1Rad);

    if (sinTheta2 > 1.0) {
      // Reflexión total interna
      this.isTotalReflection = true;
      this.theta2Deg = null;
    } else {
      this.isTotalReflection = false;
      this.theta2Deg = (Math.asin(sinTheta2) * 180) / Math.PI;
    }

    this.updateTelemetry();
    this.render();
  }

  updateTelemetry() {
    const theta1El = document.getElementById('snell-telemetry-t1');
    const theta2El = document.getElementById('snell-telemetry-t2');
    const n1El = document.getElementById('snell-telemetry-n1');
    const n2El = document.getElementById('snell-telemetry-n2');
    const statusEl = document.getElementById('snell-telemetry-status');

    if (theta1El) theta1El.textContent = `${this.theta1Deg}°`;
    if (theta2El) {
      theta2El.textContent = this.isTotalReflection ? 'NO REFRACTA (RTI)' : `${this.theta2Deg.toFixed(1)}°`;
    }
    if (n1El) n1El.textContent = `${this.media[this.medium1Key].name} (n = ${this.media[this.medium1Key].n})`;
    if (n2El) n2El.textContent = `${this.media[this.medium2Key].name} (n = ${this.media[this.medium2Key].n})`;

    if (statusEl) {
      if (this.isTotalReflection) {
        statusEl.textContent = `REFLEXIÓN TOTAL INTERNA: θ₁ (${this.theta1Deg}°) > θ_crítico (${this.criticalAngleDeg.toFixed(1)}°)`;
      } else if (this.criticalAngleDeg) {
        statusEl.textContent = `Ángulo crítico del medio = ${this.criticalAngleDeg.toFixed(1)}°`;
      } else {
        statusEl.textContent = `La luz pasa a un medio ópticamente más denso y se desvía hacia la normal.`;
      }
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;

    ctx.fillStyle = '#07111F';
    ctx.fillRect(0, 0, w, h);

    // Fondo del Medio 1 (superior)
    ctx.fillStyle = this.media[this.medium1Key].color;
    ctx.fillRect(0, 0, w, cy);

    // Fondo del Medio 2 (inferior)
    ctx.fillStyle = this.media[this.medium2Key].color;
    ctx.fillRect(0, cy, w, cy);

    // Línea de frontera horizontal entre medios
    ctx.strokeStyle = '#4DEEEA';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.stroke();

    // Línea normal vertical punteada
    ctx.strokeStyle = 'rgba(255, 209, 102, 0.5)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, 15);
    ctx.lineTo(cx, h - 15);
    ctx.stroke();
    ctx.setLineDash([]);

    // Etiquetas de los medios
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '10px "Space Grotesk", sans-serif';
    ctx.fillText(`${this.media[this.medium1Key].name} (n₁ = ${this.media[this.medium1Key].n})`, 20, 28);
    ctx.fillText(`${this.media[this.medium2Key].name} (n₂ = ${this.media[this.medium2Key].n})`, 20, cy + 24);

    // Rayo incidente (origen en el cuadrante superior izquierdo)
    const rayLength = 120;
    const theta1Rad = (this.theta1Deg * Math.PI) / 180;
    const incX = cx - Math.sin(theta1Rad) * rayLength;
    const incY = cy - Math.cos(theta1Rad) * rayLength;

    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#FFD166';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(incX, incY);
    ctx.lineTo(cx, cy);
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Rayo reflejado (cuadrante superior derecho, ángulo igual a theta1)
    const refX = cx + Math.sin(theta1Rad) * rayLength;
    const refY = cy - Math.cos(theta1Rad) * rayLength;

    const refOpacity = this.isTotalReflection ? 1.0 : 0.35;
    ctx.strokeStyle = `rgba(255, 209, 102, ${refOpacity})`;
    ctx.lineWidth = this.isTotalReflection ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(refX, refY);
    ctx.stroke();

    // Rayo refractado (en el medio 2 inferior) si no hay reflexión total
    if (!this.isTotalReflection && this.theta2Deg !== null) {
      const theta2Rad = (this.theta2Deg * Math.PI) / 180;
      const refrX = cx + Math.sin(theta2Rad) * rayLength;
      const refrY = cy + Math.cos(theta2Rad) * rayLength;

      ctx.strokeStyle = '#4DEEEA';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#4DEEEA';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(refrX, refrY);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Arco del ángulo refractado theta2
      ctx.strokeStyle = '#4DEEEA';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 32, Math.PI * 0.5, Math.PI * 0.5 + theta2Rad);
      ctx.stroke();
    }

    // Arco del ángulo incidente theta1
    ctx.strokeStyle = '#FFD166';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 32, Math.PI * 1.5 - theta1Rad, Math.PI * 1.5);
    ctx.stroke();

    // Punto central de incidencia
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

// --- FIN: src\simulators\snellOptics.js ---


// --- INICIO: src\app.js ---
// Controlador Principal de la Aplicación Web: El Universo de las Preguntas
// Gestiona el recorrido editorial, las subpáginas y los laboratorios de simulación










class AppController {
  constructor() {
    this.currentView = 'editorial'; // 'editorial' o 'lab'
    this.activeLabSim = 'projectile';
    this.selectedGradeFilter = 'all';

    this.notebook = new NotebookManager();
    window.notebookManager = this.notebook;

    this.simulators = {};
  }

  init() {
    this.setupNavigation();
    this.setupProgressBar();
    this.setupEditorialChapters();
    this.setupInitialSimulators();
    this.setupLabView();
    this.notebook.updateBadge();
  }

  // Barra de progreso de lectura superior
  setupProgressBar() {
    const bar = document.getElementById('top-reading-progress');
    if (!bar) return;

    window.addEventListener('scroll', () => {
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalH > 0 ? (window.scrollY / totalH) * 100 : 0;
      bar.style.width = `${progress}%`;
    });
  }

  // Enrutamiento de vistas entre el Recorrido Editorial y el Laboratorio de Grados 9°-11°
  setupNavigation() {
    const navEditorialBtns = document.querySelectorAll('[data-nav-view="editorial"]');
    const navLabBtns = document.querySelectorAll('[data-nav-view="lab"]');

    navEditorialBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchView('editorial');
      });
    });

    navLabBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchView('lab');
      });
    });

    // Botón del cuaderno
    const openNotebookBtn = document.getElementById('open-notebook-btn');
    const closeNotebookBtn = document.getElementById('close-notebook-btn');
    const saveNoteBtn = document.getElementById('save-new-note-btn');
    const exportNotesBtn = document.getElementById('export-notes-btn');

    if (openNotebookBtn) openNotebookBtn.addEventListener('click', () => this.notebook.open());
    if (closeNotebookBtn) closeNotebookBtn.addEventListener('click', () => this.notebook.close());
    if (exportNotesBtn) exportNotesBtn.addEventListener('click', () => this.notebook.exportNotes());

    if (saveNoteBtn) {
      saveNoteBtn.addEventListener('click', () => {
        const input = document.getElementById('notebook-new-note-input');
        if (input && input.value.trim()) {
          this.notebook.saveNote(input.value, 'Reflexión');
          input.value = '';
        }
      });
    }
  }

  switchView(viewName) {
    this.currentView = viewName;
    const editorialView = document.getElementById('view-editorial');
    const labView = document.getElementById('view-laboratory');

    if (viewName === 'lab') {
      if (editorialView) editorialView.classList.add('hidden');
      if (labView) labView.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.initLabSimulators();
    } else {
      if (labView) labView.classList.add('hidden');
      if (editorialView) editorialView.classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // Inicialización de simuladores del capítulo III
  setupInitialSimulators() {
    // 1. Evaporación
    const evapSim = new EvaporationSimulator('evaporation-canvas');
    this.simulators.evaporation = evapSim;

    const evapPlayBtn = document.getElementById('evap-play-btn');
    const evapResetBtn = document.getElementById('evap-reset-btn');
    const evapWindBtn = document.getElementById('evap-wind-btn');
    const evapMolBtn = document.getElementById('evap-mol-btn');
    const evapTempInput = document.getElementById('evap-temp-slider');

    if (evapPlayBtn) {
      evapPlayBtn.addEventListener('click', () => {
        const playing = evapSim.togglePlay();
        evapPlayBtn.innerHTML = playing ? '❚❚ Pausar' : '▶ Iniciar';
      });
    }
    if (evapResetBtn) evapResetBtn.addEventListener('click', () => evapSim.reset());
    if (evapWindBtn) {
      evapWindBtn.addEventListener('click', () => {
        const wind = evapSim.toggleWind();
        evapWindBtn.classList.toggle('border-[#4DEEEA]', wind);
        evapWindBtn.classList.toggle('text-[#4DEEEA]', wind);
      });
    }
    if (evapMolBtn) {
      evapMolBtn.addEventListener('click', () => {
        const mol = evapSim.toggleMolecularView();
        evapMolBtn.classList.toggle('border-[#9B72CF]', mol);
        evapMolBtn.classList.toggle('text-[#9B72CF]', mol);
      });
    }
    if (evapTempInput) {
      evapTempInput.addEventListener('input', (e) => evapSim.setTemperature(e.target.value));
    }

    // 2. Órbitas
    const orbitSim = new OrbitSimulator('orbit-canvas');
    this.simulators.orbit = orbitSim;

    const orbitGravityBtn = document.getElementById('orbit-gravity-btn');
    const orbitVectorsBtn = document.getElementById('orbit-vectors-btn');
    const orbitResetBtn = document.getElementById('orbit-reset-btn');

    if (orbitGravityBtn) {
      orbitGravityBtn.addEventListener('click', () => {
        const active = orbitSim.toggleGravity();
        orbitGravityBtn.textContent = active ? 'Desactivar gravedad (Inercia pura)' : 'Restaurar gravedad central';
        orbitGravityBtn.classList.toggle('bg-[#FFD166]', !active);
        orbitGravityBtn.classList.toggle('text-[#07111F]', !active);
      });
    }

    if (orbitVectorsBtn) {
      orbitVectorsBtn.addEventListener('click', () => {
        orbitSim.toggleVectors();
      });
    }

    if (orbitResetBtn) {
      orbitResetBtn.addEventListener('click', () => orbitSim.setPreset('circular'));
    }

    document.querySelectorAll('[data-orbit-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = btn.getAttribute('data-orbit-preset');
        orbitSim.setPreset(preset);
      });
    });
  }

  // Configuración de los 6 capítulos editoriales
  setupEditorialChapters() {
    // Capítulo 1: Nodos de Indagación
    const nodeDetails = document.getElementById('cap1-node-details');
    const nodes = CHAPTERS_DATA.chapter1.nodes;

    document.querySelectorAll('[data-node-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-node-id');
        const node = nodes.find((n) => n.id === id);
        if (node && nodeDetails) {
          nodeDetails.innerHTML = `
            <div class="border-b border-[#F2F5F7]/10 pb-4 mb-4">
              <span class="type-label text-[#4DEEEA] block mb-1">${node.code} · Acción Epistémica</span>
              <h3 class="font-display text-2xl font-bold text-[#F2F5F7]">${node.title}</h3>
            </div>
            <p class="type-body text-[#F2F5F7] mb-4">${node.desc}</p>
            <div class="scientific-explanation-box p-4 border-l-4 border-l-[#FFD166]">
              <span class="type-label text-[#FFD166] block mb-1">Pregunta Orientadora</span>
              <p class="font-display text-base text-[#F2F5F7] font-medium">${node.q}</p>
            </div>
          `;
        }
      });
    });

    // Capítulo 1: Ciclo de preguntas
    let progressionIdx = 0;
    const progressionList = CHAPTERS_DATA.chapter1.inquiryProgression;
    const progTextEl = document.getElementById('inquiry-progression-text');
    const progNextBtn = document.getElementById('inquiry-progression-btn');

    if (progNextBtn && progTextEl) {
      progNextBtn.addEventListener('click', () => {
        progressionIdx = (progressionIdx + 1) % progressionList.length;
        progTextEl.textContent = `“${progressionList[progressionIdx].text}”`;
        const stepEl = document.getElementById('inquiry-step-indicator');
        if (stepEl) stepEl.textContent = `NIVEL: 0${progressionIdx + 1} / 0${progressionList.length}`;
      });
    }

    // Capítulo 2: Reflexión pedagógica
    const toggleCarameloReflBtn = document.getElementById('toggle-caramelo-reflection-btn');
    const carameloBox = document.getElementById('caramelo-reflection-box');
    if (toggleCarameloReflBtn && carameloBox) {
      toggleCarameloReflBtn.addEventListener('click', () => {
        carameloBox.classList.toggle('hidden');
        toggleCarameloReflBtn.textContent = carameloBox.classList.contains('hidden')
          ? 'Explorar la reflexión pedagógica'
          : 'Ocultar reflexión pedagógica';
      });
    }

    // Capítulo 3: FAQs Acordeón
    document.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const content = btn.nextElementSibling;
        const arrow = btn.querySelector('.faq-arrow');
        if (content) {
          content.classList.toggle('hidden');
          if (arrow) arrow.classList.toggle('rotate-180');
        }
      });
    });

    // Capítulo 4: Visiones de la ciencia
    const visions = CHAPTERS_DATA.chapter4.visions;
    const visionDetails = document.getElementById('vision-details-panel');

    document.querySelectorAll('[data-vision-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const vid = btn.getAttribute('data-vision-id');
        const v = visions.find((item) => item.id === vid);
        if (v && visionDetails) {
          visionDetails.innerHTML = `
            <div class="glass-card p-6 border-t-4" style="border-top-color: ${v.color}">
              <span class="type-label block mb-1" style="color: ${v.color}">${v.code} · ${v.keyword}</span>
              <h3 class="font-display text-2xl font-bold text-[#F2F5F7] mb-3">${v.name}</h3>
              <p class="type-body text-[#F2F5F7] mb-4">${v.def}</p>
              <div class="bg-[#07111F]/80 p-4 rounded-xl border-l-4 mb-4" style="border-left-color: ${v.color}">
                <span class="type-label text-[10px] text-[#94A3B8] block mb-1">Ejemplo Práctico</span>
                <p class="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">${v.ej}</p>
              </div>
              <div class="bg-[#FFD166]/10 p-4 rounded-xl border border-[#FFD166]/30 text-xs text-[#E2E8F0]">
                <strong class="text-[#FFD166] block mb-1">Matiz Epistemológico:</strong> ${v.matiz}
              </div>
            </div>
          `;
        }
      });
    });

    // Capítulo 6: Preguntas Abiertas
    const frontierQuestions = CHAPTERS_DATA.chapter6.frontierQuestions;
    const modal = document.getElementById('frontier-modal');
    const modalContent = document.getElementById('frontier-modal-content');
    const closeModalBtn = document.getElementById('close-frontier-modal-btn');

    document.querySelectorAll('[data-frontier-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const code = card.getAttribute('data-frontier-id');
        const q = frontierQuestions.find((item) => item.code === code);
        if (q && modal && modalContent) {
          modalContent.innerHTML = `
            <div class="flex items-center gap-2 mb-3">
              <span class="type-label px-2.5 py-0.5 rounded bg-[#07111F]" style="color: ${q.color}">${q.cat}</span>
              <span class="font-mono text-xs text-[#94A3B8]">EXPEDIENTE ${q.code}</span>
            </div>
            <h3 class="font-display text-2xl font-bold text-[#F2F5F7] mb-5 leading-tight">${q.q}</h3>
            <div class="space-y-4">
              <div class="scientific-explanation-box p-4">
                <span class="type-label text-[#4DEEEA] block mb-1">Lo que sabemos</span>
                <p class="text-sm text-[#E2E8F0] leading-relaxed">${q.known}</p>
              </div>
              <div class="bg-[#07111F]/80 border border-[#FFD166]/30 rounded-xl p-4">
                <span class="type-label text-[#FFD166] block mb-1">Lo que discutimos hoy</span>
                <p class="text-sm text-[#E2E8F0] leading-relaxed">${q.discuss}</p>
              </div>
              <div class="bg-[#102A43]/60 p-4 rounded-xl border-l-4 border-[#9B72CF]">
                <span class="type-label text-[#9B72CF] block mb-1">Pista de análisis</span>
                <p class="text-xs sm:text-sm text-[#CBD5E1] italic leading-relaxed">${q.hint}</p>
              </div>
              <div class="pt-3">
                <label class="type-label text-[#F2F5F7] block mb-2">Mi hipótesis personal de indagación</label>
                <textarea id="modal-hypothesis-input" class="w-full bg-[#07111F] border border-[#4DEEEA]/30 rounded-xl p-3 text-sm focus:outline-none focus:border-[#4DEEEA] resize-none text-[#F2F5F7]" rows="3" placeholder="Plantea tu explicación fundamentada..."></textarea>
                <button id="save-hypothesis-modal-btn" class="mt-3 bg-[#4DEEEA] text-[#07111F] font-display font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl hover:bg-[#3bc2be] transition-colors">
                  Guardar en mi Cuaderno
                </button>
              </div>
            </div>
          `;
          modal.classList.remove('hidden');

          const saveBtn = document.getElementById('save-hypothesis-modal-btn');
          if (saveBtn) {
            saveBtn.addEventListener('click', () => {
              const input = document.getElementById('modal-hypothesis-input');
              if (input && input.value.trim()) {
                this.notebook.saveNote(`[${q.cat}] ${q.q} — Mi hipótesis: ${input.value.trim()}`, 'Hipótesis');
                modal.classList.add('hidden');
                this.notebook.open();
              }
            });
          }
        }
      });
    });

    if (closeModalBtn && modal) {
      closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
    }
  }

  // Inicialización de la subpágina del Laboratorio
  setupLabView() {
    const gradeTabs = document.querySelectorAll('[data-grade-tab]');
    gradeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        gradeTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        this.selectedGradeFilter = tab.getAttribute('data-grade-tab');
        this.filterLabSimulators();
      });
    });

    // Botones de selección de simulador del laboratorio
    document.querySelectorAll('[data-select-lab-sim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const simId = btn.getAttribute('data-select-lab-sim');
        this.selectLabSimulator(simId);
      });
    });
  }

  filterLabSimulators() {
    const cards = document.querySelectorAll('[data-lab-sim-card]');
    let activeVisible = false;
    let firstVisibleId = null;

    cards.forEach((card) => {
      const grade = card.getAttribute('data-lab-grade') || '';
      const simId = card.getAttribute('data-select-lab-sim');
      const matches = this.selectedGradeFilter === 'all' || grade.includes(this.selectedGradeFilter);

      if (matches) {
        card.style.display = 'block';
        if (!firstVisibleId) firstVisibleId = simId;
        if (simId === this.activeLabSim) activeVisible = true;
      } else {
        card.style.display = 'none';
      }
    });

    if (!activeVisible && firstVisibleId) {
      this.selectLabSimulator(firstVisibleId);
    }
  }

  selectLabSimulator(simId) {
    this.activeLabSim = simId;
    document.querySelectorAll('.lab-sim-panel').forEach((panel) => {
      panel.classList.add('hidden');
    });

    const activePanel = document.getElementById(`lab-panel-${simId}`);
    if (activePanel) {
      activePanel.classList.remove('hidden');
    }

    // Actualizar botones de selector
    document.querySelectorAll('[data-select-lab-sim]').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-select-lab-sim') === simId;
      btn.classList.toggle('border-[#4DEEEA]', isCurrent);
      btn.classList.toggle('bg-[#102A43]', isCurrent);
    });

    this.initSpecificLabSimulator(simId);
  }

  initLabSimulators() {
    this.selectLabSimulator(this.activeLabSim);
  }

  initSpecificLabSimulator(simId) {
    if (simId === 'projectile' && !this.simulators.projectile) {
      const sim = new ProjectileSimulator('projectile-canvas');
      this.simulators.projectile = sim;

      const fireBtn = document.getElementById('proj-fire-btn');
      const clearBtn = document.getElementById('proj-clear-btn');
      const angleInput = document.getElementById('proj-angle-slider');
      const speedInput = document.getElementById('proj-speed-slider');
      const gravInput = document.getElementById('proj-grav-slider');
      const dragInput = document.getElementById('proj-drag-slider');

      if (fireBtn) fireBtn.addEventListener('click', () => sim.fire());
      if (clearBtn) clearBtn.addEventListener('click', () => sim.clear());
      if (angleInput) angleInput.addEventListener('input', (e) => sim.setAngle(e.target.value));
      if (speedInput) speedInput.addEventListener('input', (e) => sim.setSpeed(e.target.value));
      if (gravInput) gravInput.addEventListener('input', (e) => sim.setGravity(e.target.value));
      if (dragInput) dragInput.addEventListener('input', (e) => sim.setAirResistance(e.target.value));
    } else if (simId === 'gas-laws' && !this.simulators.gasLaws) {
      const sim = new GasLawsSimulator('gas-canvas');
      this.simulators.gasLaws = sim;

      const volInput = document.getElementById('gas-vol-slider');
      const tempInput = document.getElementById('gas-temp-slider');
      const countInput = document.getElementById('gas-count-slider');

      if (volInput) volInput.addEventListener('input', (e) => sim.setVolume(e.target.value));
      if (tempInput) tempInput.addEventListener('input', (e) => sim.setTemp(e.target.value));
      if (countInput) countInput.addEventListener('input', (e) => sim.setParticleCount(e.target.value));
    } else if (simId === 'energy-rollercoaster' && !this.simulators.energy) {
      const sim = new EnergySimulator('energy-canvas');
      this.simulators.energy = sim;

      const playBtn = document.getElementById('energy-play-btn');
      const resetBtn = document.getElementById('energy-reset-btn');
      const massInput = document.getElementById('energy-mass-slider');
      const frictInput = document.getElementById('energy-friction-slider');

      if (playBtn) {
        playBtn.addEventListener('click', () => {
          const playing = sim.togglePlay();
          playBtn.innerHTML = playing ? '❚❚ Pausar' : '▶ Reanudar';
        });
      }
      if (resetBtn) resetBtn.addEventListener('click', () => sim.reset());
      if (massInput) massInput.addEventListener('input', (e) => sim.setMass(e.target.value));
      if (frictInput) frictInput.addEventListener('input', (e) => sim.setFriction(e.target.value));
    } else if (simId === 'ph-scale' && !this.simulators.phScale) {
      const sim = new PhScaleSimulator('ph-canvas');
      this.simulators.phScale = sim;

      const subSelect = document.getElementById('ph-substance-select');
      const volInput = document.getElementById('ph-vol-slider');
      const dropsInput = document.getElementById('ph-drops-slider');

      if (subSelect) subSelect.addEventListener('change', (e) => sim.selectSubstance(e.target.value));
      if (volInput) volInput.addEventListener('input', (e) => sim.setVolume(e.target.value));
      if (dropsInput) dropsInput.addEventListener('input', (e) => sim.addNeutralizer(e.target.value));
    } else if (simId === 'snell-optics' && !this.simulators.snell) {
      const sim = new SnellOpticsSimulator('snell-canvas');
      this.simulators.snell = sim;

      const angleInput = document.getElementById('snell-angle-slider');
      const m1Select = document.getElementById('snell-m1-select');
      const m2Select = document.getElementById('snell-m2-select');

      if (angleInput) angleInput.addEventListener('input', (e) => sim.setAngle(e.target.value));
      if (m1Select) m1Select.addEventListener('change', (e) => sim.setMedium1(e.target.value));
      if (m2Select) m2Select.addEventListener('change', (e) => sim.setMedium2(e.target.value));
    }
  }
}

// Inicializar la aplicación cuando el DOM esté listo o inmediatamente si ya cargó
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const app = new AppController();
    app.init();
  });
} else {
  const app = new AppController();
  app.init();
}

// --- FIN: src\app.js ---

})();