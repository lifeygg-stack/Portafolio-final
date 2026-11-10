// Datos y contenidos de los capítulos de El Universo de las Preguntas

export const CHAPTERS_DATA = {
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
