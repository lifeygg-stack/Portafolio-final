// Datos curriculares y pedagógicos para el Laboratorio de Simuladores (Grados 9, 10 y 11)

export const LAB_SIMULATORS_DATA = [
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
