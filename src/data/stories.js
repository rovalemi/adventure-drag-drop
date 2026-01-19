export const stories = {
    start: {
        id: 'start',
        title: 'EL COMIENZO DE LA AVENTURA',
        text: `La Princesa Chicle y Marceline acaban de regresar de su pequeña aventura cuando deciden emprender un viaje hacia las tierras del norte. Como sabían que iban a tener imprevistos, ambas tomaron {{gap1}} el camino. Lo que no imaginaban es que el {{gap2}} primer obstáculo sería, y que {{gap3}} necesitarían usarlo para superarlo.`,
        image: 'https://images.justwatch.com/poster/178327671/s718/hora-de-aventura.jpg',
        gaps: [
            {
                id: 'gap1',
                label: 'Hueco 1',
                options: [
                    { id: 'opt1-1', text: 'provisiones para', correctId: 'opt1-1' },
                    { id: 'opt1-2', text: 'un mapa hacia', correctId: 'opt1-2' },
                    { id: 'opt1-3', text: 'instrumentos musicales en', correctId: 'opt1-3' },
                ],
            },
            {
                id: 'gap2',
                label: 'Hueco 2',
                options: [
                    { id: 'opt2-1', text: 'Rey Hielo como', correctId: 'opt2-1' },
                    { id: 'opt2-2', text: 'Duque de las Nueces como', correctId: 'opt2-2' },
                    { id: 'opt2-3', text: 'Lemongrab como', correctId: 'opt2-3' },
                ],
            },
            {
                id: 'gap3',
                label: 'Hueco 3',
                options: [
                    { id: 'opt3-1', text: 'su inteligencia', correctId: 'opt3-1' },
                    { id: 'opt3-2', text: 'su poder musical', correctId: 'opt3-2' },
                    { id: 'opt3-3', text: 'su valentía', correctId: 'opt3-3' },
                ],
            },
        ],
        nextNodes: {
            'opt1-1_opt2-1_opt3-1': 'path1',
            'opt1-1_opt2-1_opt3-2': 'path2',
            'opt1-1_opt2-1_opt3-3': 'path3',
            'opt1-2_opt2-2_opt3-1': 'path4',
            'opt1-2_opt2-2_opt3-2': 'path5',
            'opt1-2_opt2-2_opt3-3': 'path6',
            'opt1-3_opt2-3_opt3-2': 'path7',
            default: 'path_default',
        },
    },

    path1: {
        id: 'path1',
        title: 'EL CASTILLO DE HIELO',
        text: `Gracias a las provisiones que llevaban, Marceline y la Princesa Chicle pudieron {{gap1}} ante el Rey Hielo. Usando su inteligencia, la Princesa propuso un {{gap2}} que dejó confundido al Rey Hielo, permitiéndoles {{gap3}} sin conflictos.`,
        image: 'https://i.pinimg.com/736x/d8/f8/1d/d8f81d80fe33e18a05f8cd055d95e0af.jpg',
        gaps: [
            {
                id: 'gap1',
                label: 'Hueco 1',
                options: [
                    { id: 'opt1-1', text: 'negociar', correctId: 'opt1-1' },
                    { id: 'opt1-2', text: 'compartir', correctId: 'opt1-2' },
                    { id: 'opt1-3', text: 'intercambiar', correctId: 'opt1-3' },
                ],
            },
            {
                id: 'gap2',
                label: 'Hueco 2',
                options: [
                    { id: 'opt2-1', text: 'acertijo científico', correctId: 'opt2-1' },
                    { id: 'opt2-2', text: 'juego de palabras', correctId: 'opt2-2' },
                    { id: 'opt2-3', text: 'reto matemático', correctId: 'opt2-3' },
                ],
            },
            {
                id: 'gap3',
                label: 'Hueco 3',
                options: [
                    { id: 'opt3-1', text: 'continuar su viaje', correctId: 'opt3-1' },
                    { id: 'opt3-2', text: 'explorar el castillo', correctId: 'opt3-2' },
                    { id: 'opt3-3', text: 'hacer amistad', correctId: 'opt3-3' },
                ],
            },
        ],
        nextNodes: {
            default: 'ending1',
        },
    },

    path2: {
        id: 'path2',
        title: 'MELODÍAS EN EL HIELO',
        text: `Con las provisiones listas y el bajo de Marceline en mano, las aventureras decidieron {{gap1}} una canción para el Rey Hielo. La melodía era tan {{gap2}} que el Rey Hielo comenzó a {{gap3}} junto con ellas.`,
        image: 'https://w0.peakpx.com/wallpaper/342/413/HD-wallpaper-adventure-time-finn-hora-de-aventura-jake.jpg',
        gaps: [
            {
                id: 'gap1',
                label: 'Hueco 1',
                options: [
                    { id: 'opt1-1', text: 'componer', correctId: 'opt1-1' },
                    { id: 'opt1-2', text: 'interpretar', correctId: 'opt1-2' },
                    { id: 'opt1-3', text: 'improvisar', correctId: 'opt1-3' },
                ],
            },
            {
                id: 'gap2',
                label: 'Hueco 2',
                options: [
                    { id: 'opt2-1', text: 'hermosa', correctId: 'opt2-1' },
                    { id: 'opt2-2', text: 'conmovedora', correctId: 'opt2-2' },
                    { id: 'opt2-3', text: 'hipnótica', correctId: 'opt2-3' },
                ],
            },
            {
                id: 'gap3',
                label: 'Hueco 3',
                options: [
                    { id: 'opt3-1', text: 'bailar', correctId: 'opt3-1' },
                    { id: 'opt3-2', text: 'cantar', correctId: 'opt3-2' },
                    { id: 'opt3-3', text: 'llorar de emoción', correctId: 'opt3-3' },
                ],
            },
        ],
        nextNodes: {
            default: 'ending2',
        },
    },

    path3: {
        id: 'path3',
        title: 'VALENTÍA ANTE EL PELIGRO',
        text: `Armadas con provisiones y valentía, enfrentaron al Rey Hielo directamente. La Princesa Chicle usó su {{gap1}} mientras Marceline {{gap2}} para protegerla. Juntas demostraron que {{gap3}} es más fuerte que cualquier magia de hielo.`,
        image: 'https://i.pinimg.com/736x/06/88/27/0688275ae45585d4a9fe46fc8abf3f14.jpg',
        gaps: [
            {
                id: 'gap1',
                label: 'Hueco 1',
                options: [
                    { id: 'opt1-1', text: 'ciencia', correctId: 'opt1-1' },
                    { id: 'opt1-2', text: 'magia de dulce', correctId: 'opt1-2' },
                    { id: 'opt1-3', text: 'ingenio', correctId: 'opt1-3' },
                ],
            },
            {
                id: 'gap2',
                label: 'Hueco 2',
                options: [
                    { id: 'opt2-1', text: 'volaba ágilmente', correctId: 'opt2-1' },
                    { id: 'opt2-2', text: 'usaba sus poderes vampíricos', correctId: 'opt2-2' },
                    { id: 'opt2-3', text: 'tocaba su hacha-bajo', correctId: 'opt2-3' },
                ],
            },
            {
                id: 'gap3',
                label: 'Hueco 3',
                options: [
                    { id: 'opt3-1', text: 'su amistad', correctId: 'opt3-1' },
                    { id: 'opt3-2', text: 'su determinación', correctId: 'opt3-2' },
                    { id: 'opt3-3', text: 'su trabajo en equipo', correctId: 'opt3-3' },
                ],
            },
        ],
        nextNodes: {
            default: 'ending3',
        },
    },

    path4: {
        id: 'path4',
        title: 'EL MAPA MISTERIOSO',
        text: `El mapa las guió hacia el territorio del Duque de las Nueces. Usando su inteligencia, descifraron que el Duque necesitaba {{gap1}} para resolver un problema. Le ofrecieron {{gap2}} y él les mostró {{gap3}} como agradecimiento.`,
        image: 'https://wallpapercave.com/wp/wp2854035.jpg',
        gaps: [
            {
                id: 'gap1',
                label: 'Hueco 1',
                options: [
                    { id: 'opt1-1', text: 'ayuda técnica', correctId: 'opt1-1' },
                    { id: 'opt1-2', text: 'consejo sabio', correctId: 'opt1-2' },
                    { id: 'opt1-3', text: 'nuevas nueces', correctId: 'opt1-3' },
                ],
            },
            {
                id: 'gap2',
                label: 'Hueco 2',
                options: [
                    { id: 'opt2-1', text: 'su conocimiento', correctId: 'opt2-1' },
                    { id: 'opt2-2', text: 'sus recursos', correctId: 'opt2-2' },
                    { id: 'opt2-3', text: 'su experiencia', correctId: 'opt2-3' },
                ],
            },
            {
                id: 'gap3',
                label: 'Hueco 3',
                options: [
                    { id: 'opt3-1', text: 'un atajo secreto', correctId: 'opt3-1' },
                    { id: 'opt3-2', text: 'un tesoro escondido', correctId: 'opt3-2' },
                    { id: 'opt3-3', text: 'un pasaje antiguo', correctId: 'opt3-3' },
                ],
            },
        ],
        nextNodes: {
            default: 'ending4',
        },
    },

    path5: {
        id: 'path5',
        title: 'CONCIERTO PARA EL DUQUE',
        text: `Siguiendo el mapa, llegaron al palacio del Duque. Marceline propuso {{gap1}} un espectáculo musical. El Duque, siendo un amante del arte, {{gap2}} y quedó tan {{gap3}} que les concedió paso libre.`,
        image: 'https://i.pinimg.com/474x/e5/9c/76/e59c76935ea6a8df8209b61f374ec656.jpg',
        gaps: [
            {
                id: 'gap1',
                label: 'Hueco 1',
                options: [
                    { id: 'opt1-1', text: 'organizar', correctId: 'opt1-1' },
                    { id: 'opt1-2', text: 'presentar', correctId: 'opt1-2' },
                    { id: 'opt1-3', text: 'ofrecer', correctId: 'opt1-3' },
                ],
            },
            {
                id: 'gap2',
                label: 'Hueco 2',
                options: [
                    { id: 'opt2-1', text: 'aceptó encantado', correctId: 'opt2-1' },
                    { id: 'opt2-2', text: 'aplaudió emocionado', correctId: 'opt2-2' },
                    { id: 'opt2-3', text: 'sonrió complacido', correctId: 'opt2-3' },
                ],
            },
            {
                id: 'gap3',
                label: 'Hueco 3',
                options: [
                    { id: 'opt3-1', text: 'impresionado', correctId: 'opt3-1' },
                    { id: 'opt3-2', text: 'fascinado', correctId: 'opt3-2' },
                    { id: 'opt3-3', text: 'maravillado', correctId: 'opt3-3' },
                ],
            },
        ],
        nextNodes: {
            default: 'ending5',
        },
    },

    path_default: {
        id: 'path_default',
        title: 'UN CAMINO INESPERADO',
        text: `Las decisiones tomadas llevaron a Marceline y la Princesa Chicle por un camino completamente inesperado. Descubrieron que {{gap1}} no siempre es lo más importante, sino {{gap2}} y la disposición para {{gap3}} juntas cualquier desafío.`,
        image: 'https://i.pinimg.com/736x/45/5c/ba/455cbacfc77b3a960827e16e184185f3.jpg',
        gaps: [
            {
                id: 'gap1',
                label: 'Hueco 1',
                options: [
                    { id: 'opt1-1', text: 'la planificación', correctId: 'opt1-1' },
                    { id: 'opt1-2', text: 'el poder', correctId: 'opt1-2' },
                    { id: 'opt1-3', text: 'la estrategia', correctId: 'opt1-3' },
                ],
            },
            {
                id: 'gap2',
                label: 'Hueco 2',
                options: [
                    { id: 'opt2-1', text: 'la amistad', correctId: 'opt2-1' },
                    { id: 'opt2-2', text: 'la confianza', correctId: 'opt2-2' },
                    { id: 'opt2-3', text: 'el amor', correctId: 'opt2-3' },
                ],
            },
            {
                id: 'gap3',
                label: 'Hueco 3',
                options: [
                    { id: 'opt3-1', text: 'superar', correctId: 'opt3-1' },
                    { id: 'opt3-2', text: 'enfrentar', correctId: 'opt3-2' },
                    { id: 'opt3-3', text: 'conquistar', correctId: 'opt3-3' },
                ],
            },
        ],
        nextNodes: {
            default: 'ending_default',
        },
    },

    ending1: {
        id: 'ending1',
        title: '¡VICTORIA INTELECTUAL!',
        text: `La inteligencia y preparación de nuestras heroínas triunfaron. El Rey Hielo, impresionado por su astucia, no solo las dejó pasar sino que se convirtió en un aliado inesperado. Las tierras del norte ahora están abiertas para ellas, y su aventura apenas comienza. ¡Has completado la historia!`,
        image: 'https://i.pinimg.com/564x/86/ec/39/86ec395538020ca94f03e5ac253c7768.jpg',
        gaps: [],
        isEnding: true,
    },

    ending2: {
        id: 'ending2',
        title: '¡MELODÍA VICTORIOSA!',
        text: `La música demostró ser el lenguaje universal. El Rey Hielo, conmovido por la hermosa melodía, recordó su humanidad perdida. Con lágrimas en los ojos, les agradeció por devolverle un momento de felicidad y les ofreció su amistad eterna. ¡Has completado la historia!`,
        image: 'https://wallpapers.com/images/hd/adventure-time-cartoon-phone-rt2y2srt1o09jbnf.jpg',
        gaps: [],
        isEnding: true,
    },

    ending3: {
        id: 'ending3',
        title: '¡TRIUNFO DE LA VALENTÍA!',
        text: `El coraje y el trabajo en equipo prevalecieron. Aunque la batalla fue intensa, la determinación de Marceline y la Princesa Chicle demostró que juntas son imparables. El Rey Hielo, respetando su valentía, reconoció su derrota con honor. ¡Has completado la historia!`,
        image: 'https://wallpapers.com/images/hd/adventure-time-iphone-alc905kymclino5k.jpg',
        gaps: [],
        isEnding: true,
    },

    ending4: {
        id: 'ending4',
        title: '¡SABIDURÍA RECOMPENSADA!',
        text: `El conocimiento y la generosidad abrieron puertas inesperadas. El Duque de las Nueces, agradecido por su ayuda, compartió secretos ancestrales que harán su viaje mucho más fácil. A veces, ayudar a otros es la mejor manera de ayudarse a uno mismo. ¡Has completado la historia!`,
        image: 'https://i.pinimg.com/236x/5f/71/81/5f7181ae09920a75506136cc2dc75410.jpg',
        gaps: [],
        isEnding: true,
    },

    ending5: {
        id: 'ending5',
        title: '¡ARTE Y ARMONÍA!',
        text: `El arte unió a seres completamente diferentes. El espectáculo musical no solo les ganó el favor del Duque, sino que creó un momento de belleza pura en la Tierra de Ooo. La música de Marceline será recordada en ese reino por generaciones. ¡Has completado la historia!`,
        image: 'https://wallpapers.com/images/featured/adventure-time-iphone-e555gjnhyj0ieu0y.jpg',
        gaps: [],
        isEnding: true,
    },

    ending_default: {
        id: 'ending_default',
        title: '¡AVENTURA ÚNICA!',
        text: `Cada decisión las llevó por un camino único y especial. Aunque no todo salió como esperaban, Marceline y la Princesa Chicle aprendieron que lo verdaderamente importante no es el destino, sino el viaje y las personas con las que lo compartes. Su amistad salió fortalecida de esta experiencia. ¡Has completado la historia!`,
        image: 'https://e0.pxfuel.com/wallpapers/737/539/desktop-wallpaper-gunter-blue-adventuretime-cartoon-cartoon-network-hora-de-aventura.jpg',
        gaps: [],
        isEnding: true,
    },
}

export function getNextNode(currentNodeId, selections) {
    const currentNode = stories[currentNodeId]

    if (!currentNode || !currentNode.nextNodes) {
        return null
    }

    const selectionKey = Object.keys(selections)
    .sort()
    .map(gapId => selections[gapId])
    .join('_')

    const nextNodeId = currentNode.nextNodes[selectionKey] || currentNode.nextNodes.default

    return nextNodeId ? stories[nextNodeId] : null
}
