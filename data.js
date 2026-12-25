// Lo genera scripts/expandir.mjs a partir del plan de Claude. Ver AGENTE.md
window.MENU_DATA = {
 "actualizado": "2026-12-25T06:09:17+01:00",
 "plan": "2026-12-25.json",
 "hoy": {
  "fecha": "2026-12-25",
  "cole": {},
  "consejo": "Hoy es Navidad y no hay cole, así que no sé qué ha comido al mediodía; después de la comida de fiesta conviene una cena ligera, con mucha verdura, algo de pescado, huevo o legumbre y poco hidrato.",
  "explicacion": "Es Navidad y seguimos de vacaciones: de esta semana solo tengo el menú del lunes (pollo asado con patatas), así que no fuerzo las cuentas. Después de la comida de Navidad las cenas van ligeras: una crema de calabacín con quesito, un revuelto exprés de trigueros, salmón con puré de coliflor y unas hamburguesitas de merluza en air fryer para el peque, más una ensalada templada de garbanzos para sumar legumbre. Y si aún quedan ganas de fiesta, un solomillo relleno de ciruelas y manzana.",
  "cenas": [
   {
    "id": "crema-calabacin-quesito-tostas",
    "titulo": "Crema de calabacín con quesito",
    "subtitulo": "Con tostas de pan y huevo duro picado",
    "cocina": "Casera",
    "imagen": "crema",
    "peques": true,
    "healthy": true,
    "gourmet": false,
    "airfryer": false,
    "rapida": false,
    "tiempo": 25,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 60,
     "proteina": 25,
     "hidratos": 15
    },
    "porque": "Cena suavísima y reconfortante tras la comida de Navidad, que el peque se toma sin rechistar.",
    "truco": "Que él eche el huevo picado y los trocitos de tosta por encima como si fueran 'tropezones'.",
    "etiquetas": [
     "Verdura",
     "Olla",
     "Peques"
    ],
    "foto": "https://images.pexels.com/photos/5644942/pexels-photo-5644942.jpeg?auto=compress&cs=tinysrgb&w=600",
    "fotoCredito": "Pexels",
    "fotosUrl": "",
    "ingredientes": [
     "500 g de calabacín (2 unidades medianas)",
     "150 g de puerro (1 unidad grande)",
     "100 g de patata (1 unidad pequeña)",
     "45 g de quesitos en porciones (3 unidades)",
     "120 g de huevo (2 huevos L)",
     "50 g de pan de molde o baguette",
     "30 ml de aceite de oliva virgen extra (2 cucharadas)",
     "400 ml de agua",
     "2 g de sal (1 pizca)"
    ],
    "pasos": [
     {
      "icono": "lavar",
      "texto": "Lava bien los calabacines y el puerro bajo el grifo con agua fría para quitar la tierra. Pónlos a escurrir sobre un paño limpio.",
      "usa": [
       "500 g de calabacín (2 unidades medianas)",
       "150 g de puerro (1 unidad grande)"
      ]
     },
     {
      "icono": "cortar",
      "texto": "Corta los extremos del calabacín y trocéalo con piel en rodajas gruesas de unos 2 cm. Pela la patata y córtala en dados. Retira la parte verde oscura del puerro y la primera capa, y córtalo en rodajas finas.",
      "usa": [
       "500 g de calabacín (2 unidades medianas)",
       "150 g de puerro (1 unidad grande)",
       "100 g de patata (1 unidad pequeña)"
      ]
     },
     {
      "icono": "olla",
      "texto": "En una olla a fuego medio, añade 2 cucharadas de aceite de oliva y rehoga (cocinar suavemente sin dorar) el puerro y la patata durante 4 minutos removiendo con una cuchara de madera.",
      "usa": [
       "150 g de puerro (1 unidad grande)",
       "100 g de patata (1 unidad pequeña)",
       "30 ml de aceite de oliva virgen extra (2 cucharadas)"
      ],
      "fuego": "medio",
      "min": 4,
      "consejo": "El puerro debe quedar tierno y transparente, nunca quemado o marrón."
     },
     {
      "icono": "olla",
      "texto": "Añade el calabacín a la olla, vierte los 400 ml de agua y una pizca de sal. Tapa la olla y cocina a fuego medio durante 15 minutos. Al mismo tiempo, pon los 2 huevos a cocer en un cazo con agua hirviendo durante 10 minutos.",
      "usa": [
       "500 g de calabacín (2 unidades medianas)",
       "120 g de huevo (2 huevos L)",
       "400 ml de agua",
       "2 g de sal (1 pizca)"
      ],
      "fuego": "medio",
      "min": 15
     },
     {
      "icono": "cortar",
      "texto": "Tuesta las 2 rodajas de pan en una tostadora o sartén y córtalas en dados pequeños de 1 cm para hacer las tostas. Enfría los huevos cocidos en agua fría, pélalos y picalos finamente con un cuchillo.",
      "usa": [
       "120 g de huevo (2 huevos L)",
       "50 g de pan de molde o baguette"
      ]
     },
     {
      "icono": "mezclar",
      "texto": "Retira la olla del fuego. Añade los 3 quesitos y tritura todo con la batidora de mano dentro de la olla hasta conseguir una crema fina y sin grumos.",
      "usa": [
       "45 g de quesitos en porciones (3 unidades)"
      ],
      "consejo": "Si pinchas la patata con un tenedor y se deshace easily, ya puedes triturar."
     },
     {
      "icono": "emplatar",
      "texto": "Sirve la crema tibia en platos hondos. Deja que el niño participe echando su parte de huevo picado y dados de pan tostado por encima como si fueran 'tropezones'."
     }
    ]
   },
   {
    "id": "revuelto-esparragos-trigueros-jamon-rapido",
    "titulo": "Revuelto exprés de trigueros y jamón",
    "subtitulo": "Con tomate rallado y pan integral",
    "cocina": "Española",
    "imagen": "tortilla",
    "peques": false,
    "healthy": true,
    "gourmet": false,
    "airfryer": false,
    "rapida": true,
    "tiempo": 12,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 45,
     "proteina": 40,
     "hidratos": 15
    },
    "porque": "Lista en 12 minutos para una noche de cansancio tras el día de fiesta: huevo y verdura, casi sin hidrato.",
    "truco": "Córtale los trigueros en trocitos muy pequeños (solo las puntas tiernas) y deja que él eche el jamón picado por encima.",
    "etiquetas": [
     "Huevo",
     "Sartén",
     "Súper rápida"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "1 manojo de espárragos trigueros (250 g)",
     "2 cucharadas de aceite de oliva virgen extra (20 ml)",
     "5 huevos medianos",
     "50 g de jamón en taquitos",
     "1 pizca de sal (1 g)",
     "2 tomates medianos maduros (250 g)",
     "3 rebanadas de pan integral (90 g)"
    ],
    "pasos": [
     {
      "icono": "cortar",
      "texto": "Lava los espárragos y desecha la parte baja del tallo doblándolos con las manos (se romperán solos justo por donde empieza la parte tierna). Corta el resto en rodajitas de unos 2 cm, reservando las puntitas tiernas para el plato del peque.",
      "usa": [
       "1 manojo de espárragos trigueros (250 g)"
      ],
      "min": 2,
      "consejo": "Si al doblar el espárrago no se parte fácil, corta esa parte dura y quédate solo con la mitad superior que es suave."
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén a fuego medio con 1 cucharada de aceite de oliva y añade todos los espárragos troceados. Cocínalos removiendo de vez en cuando durante 4 a 5 minutos, hasta que tomen color verde intenso y estén blanditos.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra (10 ml)"
      ],
      "fuego": "medio",
      "min": 5,
      "consejo": "Pínchalos con la punta de un tenedor; si entra sin resistencia, ya están listos para el huevo."
     },
     {
      "icono": "sarten",
      "texto": "Bate en un cuenco los 5 huevos con una pizca de sal. Baja el fuego de la sartén a suave, vierte los huevos batidos junto con los 50 g de jamón en taquitos y remueve continuamente con una espátula durante 2 o 3 minutos para que cuaje lentamente y quede cremoso y jugoso.",
      "usa": [
       "5 huevos medianos",
       "1 pizca de sal (1 g)",
       "50 g de jamón en taquitos"
      ],
      "fuego": "suave",
      "min": 3,
      "consejo": "Retira la sartén del fuego cuando el huevo aún se vea húmedo y brillante; el calor residual terminará de cuajarlo sin secarlo."
     },
     {
      "icono": "mezclar",
      "texto": "Ralla los 2 tomates con un rallador sobre un cuenco, añade la cucharada restante de aceite de oliva y mezcla bien. Tuesta las 3 rebanadas de pan integral en la tostadora.",
      "usa": [
       "2 tomates medianos maduros (250 g)",
       "1 cucharada de aceite de oliva virgen extra (10 ml)",
       "3 rebanadas de pan integral (90 g)"
      ],
      "min": 2
     },
     {
      "icono": "emplatar",
      "texto": "Unta las tostadas con el tomate rallado y sirve el revuelto recién hecho a su lado. Para el niño, separa su ración con las puntas tiernas de los espárragos bien partiditas y deja que él mismo añada un puñadito de taquitos de jamón por encima."
     }
    ]
   },
   {
    "id": "salmon-plancha-pure-coliflor-judias",
    "titulo": "Salmón a la plancha con puré de coliflor",
    "subtitulo": "Con judías verdes salteadas",
    "cocina": "Mediterránea",
    "imagen": "pescado",
    "peques": false,
    "healthy": true,
    "gourmet": false,
    "airfryer": false,
    "rapida": false,
    "tiempo": 25,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 50,
     "proteina": 40,
     "hidratos": 10
    },
    "porque": "Pescado azul con mucha verdura y un puré cremoso sin patata: ligero y saciante después de la comida de Navidad.",
    "truco": "Desmenúzale el salmón sobre el puré de coliflor, que parece puré de patata, y sírvele las judías cortadas cortitas.",
    "etiquetas": [
     "Pescado",
     "Sartén",
     "Healthy"
    ],
    "foto": "https://images.pexels.com/photos/34759946/pexels-photo-34759946.jpeg?auto=compress&cs=tinysrgb&w=600",
    "fotoCredito": "Pexels",
    "fotosUrl": "",
    "ingredientes": [
     "450 g de lomos de salmón sin piel ni espinas (3 piezas de 150 g)",
     "500 g de coliflor en ramilletes",
     "250 g de judías verdes limpias",
     "50 ml de leche entera",
     "30 g de queso rallado suave",
     "1 diente de ajo",
     "3 cucharadas de aceite de oliva virgen extra (30 ml)",
     "1 pizca de sal (1 g)",
     "1/2 limón (zumo)"
    ],
    "pasos": [
     {
      "icono": "olla",
      "texto": "Llena una olla con abundante agua, añade media pizca de sal y ponla a calentar a fuego fuerte hasta que rompa a hervir. Corta las judías verdes en trozos medianos y separa la coliflor en arbolitos pequeños.",
      "usa": [
       "500 g de coliflor en ramilletes",
       "250 g de judías verdes limpias",
       "media pizca de sal (0.5 g)"
      ],
      "fuego": "fuerte",
      "min": 4
     },
     {
      "icono": "olla",
      "texto": "Echa la coliflor y las judías verdes al agua hirviendo y déjalas cocer a fuego medio durante 12 minutos. Comprueba que ambas verduras estén muy tiernas pinchándolas con un tenedor y después escúrrelas bien separando la coliflor de las judías.",
      "fuego": "medio",
      "min": 12,
      "consejo": "Escurre muy bien la coliflor en un colador para que el puré no quede aguado."
     },
     {
      "icono": "mezclar",
      "texto": "Coloca la coliflor cocida en el vaso de la batidora junto con los 50 ml de leche, 1 cucharada de aceite de oliva y los 30 g de queso rallado suave. Tritura todo durante 1 minuto a máxima potencia hasta lograr una crema suave y sin grumos parecida al puré de patata.",
      "usa": [
       "50 ml de leche entera",
       "1 cucharada de aceite de oliva virgen extra (10 ml)",
       "30 g de queso rallado suave"
      ],
      "min": 2
     },
     {
      "icono": "sarten",
      "texto": "Pela y pica el diente de ajo muy fino. Calienta 1 cucharada de aceite de oliva en una sartén a fuego medio, añade el ajo picado y, en cuanto empiece a bailar sin dorarse demasiado, añade las judías verdes escurridas y saltéalas durante 3 minutos.",
      "usa": [
       "1 diente de ajo",
       "1 cucharada de aceite de oliva virgen extra (10 ml)"
      ],
      "fuego": "medio",
      "min": 3
     },
     {
      "icono": "cortar",
      "texto": "Revisa los lomos de salmón pasando la yema de los dedos por su superficie para confirmar al 100% que no quede ninguna espina, y ponles una pizca suave de sal.",
      "usa": [
       "450 g de lomos de salmón sin piel ni espinas (3 piezas de 150 g)",
       "media pizca de sal (0.5 g)"
      ],
      "min": 2,
      "consejo": "Si notas algo duro con el dedo, retíralo fácilmente con unas pinzas de cocina."
     },
     {
      "icono": "sarten",
      "texto": "Calienta la última cucharada de aceite en una sartén o plancha a fuego medio. Coloca los lomos de salmón y cocínalos durante 3 o 4 minutos por un lado; dales la vuelta con cuidado, riega con el zumo de medio limón y cocina otros 3 minutos por el otro lado.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra (10 ml)",
       "1/2 limón (zumo)"
      ],
      "fuego": "medio",
      "min": 7,
      "consejo": "Sabrás que el salmón está listo cuando el centro cambie de color translúcido a un tono rosa claro opaco."
     },
     {
      "icono": "emplatar",
      "texto": "Sirve en cada plato dos buenas cucharadas de puré de coliflor cremoso, las judías verdes salteadas y el lomo de salmón encima. Para el peque, desmenuza su lomo sobre el puré asegurándote de que esté templado y córtale las judías en trocitos muy pequeños para que se las coma fácil con la cuchara."
     }
    ]
   },
   {
    "id": "hamburguesitas-merluza-zanahoria-airfryer",
    "titulo": "Hamburguesitas de merluza y zanahoria",
    "subtitulo": "En air fryer, con ensalada y mayonesa de yogur",
    "cocina": "Casera",
    "imagen": "hamburguesa",
    "peques": true,
    "healthy": false,
    "gourmet": false,
    "airfryer": true,
    "rapida": false,
    "tiempo": 25,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 35,
     "proteina": 40,
     "hidratos": 25
    },
    "porque": "Pescado blanco en un formato que el peque acepta siempre, con la zanahoria escondida dentro.",
    "truco": "Hazle las suyas tamaño moneda grande y que las moje en la salsa de yogur; la zanahoria rallada no se nota.",
    "etiquetas": [
     "Pescado",
     "Air fryer",
     "Peques"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "400 g de lomos de merluza sin piel ni espinas (descongelados)",
     "1 zanahoria mediana (100 g)",
     "1 huevo mediano",
     "3 cucharadas de pan rallado (30 g)",
     "1 cucharadita de perejil picado",
     "1 pizca de sal (1 g)",
     "1 cucharadita de aceite de oliva virgen extra (5 ml)",
     "1 yogur natural sin azúcar (125 g)",
     "1 cucharadita de zumo de limón (5 ml)",
     "100 g de lechuga limpia",
     "1 tomate mediano (150 g)"
    ],
    "pasos": [
     {
      "icono": "cortar",
      "texto": "Seca muy bien los lomos de merluza descongelados con papel absorbente para retirar todo el exceso de agua. Pela la zanahoria y rállala con la parte más fina del rallador para que quede casi hecha puré.",
      "usa": [
       "400 g de lomos de merluza sin piel ni espinas (descongelados)",
       "1 zanahoria mediana (100 g)"
      ],
      "min": 4,
      "consejo": "Secar bien el pescado es el truco para que las hamburguesitas no se deshagan al manipularlas."
     },
     {
      "icono": "mezclar",
      "texto": "Pica la merluza muy pequeñita a cuchillo o dale dos toques rápidos en una picadora hasta que tenga textura de carne picada. En un bol amplio, junta la merluza con la zanahoria rallada, 1 huevo batido, las 3 cucharadas de pan rallado, el perejil picado y una pizca suave de sal.",
      "usa": [
       "1 huevo mediano",
       "3 cucharadas de pan rallado (30 g)",
       "1 cucharadita de perejil picado",
       "1 pizca de sal (1 g)"
      ],
      "min": 3
     },
     {
      "icono": "mezclar",
      "texto": "Mezcla todo con un tenedor hasta obtener una masa uniforme. Divide la masa con las manos formando unas 6 hamburguesitas del tamaño de la palma de la mano para los adultos, y 3 o 4 pequeñitas del tamaño de una moneda grande para el niño. Píntalas por encima con la cucharadita de aceite de oliva (o un toque de spray).",
      "usa": [
       "1 cucharadita de aceite de oliva virgen extra (5 ml)"
      ],
      "min": 3,
      "consejo": "Humedece ligeramente tus manos con agua para que la masa no se te pegue al darle forma."
     },
     {
      "icono": "airfryer",
      "texto": "Precalienta la freidora de aire a 190 °C durante 3 minutos. Pasado ese tiempo, coloca las hamburguesitas en la cesta en una sola capa sin amontonar para que el aire circule bien.",
      "min": 3
     },
     {
      "icono": "airfryer",
      "texto": "Cocina las hamburguesitas en la freidora de aire a 190 °C durante 11 minutos en total, abriendo la cesta en el minuto 6 para darles la vuelta con cuidado usando una espátula.",
      "min": 11,
      "consejo": "Estarán listas cuando se vean doraditas por fuera y firmes al tacto."
     },
     {
      "icono": "mezclar",
      "texto": "Mientras se cocinan, prepara la salsa mezclando en un cuenco el yogur natural con la cucharadita de zumo de limón. En una fuente, corta la lechuga en tiritas y el tomate en dados pequeños y limpios de semillas.",
      "usa": [
       "1 yogur natural sin azúcar (125 g)",
       "1 cucharadita de zumo de limón (5 ml)",
       "100 g de lechuga limpia",
       "1 tomate mediano (150 g)"
      ],
      "min": 4
     },
     {
      "icono": "emplatar",
      "texto": "Emplaza las hamburguesitas acompañadas de la ensalada fresca y la salsa de yogur. Para el niño, sirve sus mini hamburguesitas templadas junto a un cuenco pequeño de salsa para que él mismo pueda mojarlas como si fueran nuggets."
     }
    ]
   },
   {
    "id": "ensalada-templada-garbanzos-pollo-pimiento",
    "titulo": "Ensalada templada de garbanzos y pollo",
    "subtitulo": "Con pimiento asado y espinacas",
    "cocina": "Mediterránea",
    "imagen": "garbanzos",
    "peques": false,
    "healthy": false,
    "gourmet": false,
    "airfryer": false,
    "rapida": false,
    "tiempo": 20,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 40,
     "proteina": 35,
     "hidratos": 25
    },
    "porque": "Suma legumbre a una semana de vacaciones con un plato templado y ligero.",
    "truco": "Sírvele los garbanzos, el pollo y el pimiento por montoncitos separados en su plato, para que elija el orden.",
    "etiquetas": [
     "Legumbre",
     "Pollo",
     "Sartén"
    ],
    "foto": "https://images.unsplash.com/photo-1688923130941-889a41f4439c?ixid=M3wxMTQxMzk5fDB8MXxzZWFyY2h8Mnx8Y2hpY2twZWElMjBjaGlja2VuJTIwc2FsYWR8ZW58MXwwfHx8MTc5ODE3NDgzOHww&ixlib=rb-4.1.0&fm=jpg&q=70&w=600&h=400&fit=crop",
    "fotoCredito": "Imad 786 / Unsplash",
    "fotosUrl": "",
    "ingredientes": [
     "400 g de garbanzos cocidos en conserva (1 bote)",
     "300 g de pechuga de pollo limpia sin espinas ni huesos",
     "100 g de pimiento rojo asado en conserva (en tiras)",
     "60 g de espinacas baby frescas",
     "3 cucharadas de aceite de oliva virgen extra (30 ml)",
     "1/2 cucharadita de pimentón dulce (2 g)",
     "1/4 cucharadita de comino molido (1 g)",
     "2 cucharadas de zumo de limón (20 ml)",
     "1 pizca de sal (2 g)"
    ],
    "pasos": [
     {
      "icono": "lavar",
      "texto": "Lava y prepara los ingredientes principales. Escurre el bote de garbanzos cocidos (400 g) en un colador y lávalos con agua fría bajo el grifo. Lava también las espinacas baby (60 g) y sécalas con papel absorbente.",
      "usa": [
       "400 g de garbanzos cocidos en conserva (1 bote)",
       "60 g de espinacas baby frescas"
      ]
     },
     {
      "icono": "cortar",
      "texto": "Corta la pechuga de pollo limpia (300 g) en dados pequeños de unos 2 cm sobre una tabla de cortar. Si las tiras de pimiento rojo asado (100 g) son muy largas, córtalas por la mitad para que sean más fáciles de comer.",
      "usa": [
       "300 g de pechuga de pollo limpia sin espinas ni huesos",
       "100 g de pimiento rojo asado en conserva (en tiras)"
      ]
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén grande a fuego medio con 1 cucharada de aceite de oliva (10 ml). Añade los dados de pollo con una pizca de sal (1 g) y cocínalos durante 6 minutos, moviendo de vez en cuando, hasta que estén doraditos por fuera y bien hechos por dentro. Retira el pollo a un plato.",
      "usa": [
       "300 g de pechuga de pollo limpia sin espinas ni huesos",
       "1 cucharada de aceite de oliva virgen extra (10 ml)",
       "1 pizca de sal (1 g)"
      ],
      "fuego": "medio",
      "min": 6,
      "consejo": "Para saber si el pollo está hecho, corta un dado por la mitad: no debe verse nada rosado en el centro."
     },
     {
      "icono": "sarten",
      "texto": "En la misma sartén, añade otra cucharada de aceite de oliva (10 ml), los garbanzos bien escurridos (400 g) y 1/2 cucharadita de pimentón dulce (2 g). Saltea a fuego medio durante 4 minutos moviendo suavemente para que los garbanzos se calienten y cojan sabor.",
      "usa": [
       "400 g de garbanzos cocidos en conserva (1 bote)",
       "1 cucharada de aceite de oliva virgen extra (10 ml)",
       "1/2 cucharadita de pimentón dulce (2 g)"
      ],
      "fuego": "medio",
      "min": 4,
      "consejo": "No dejes el pimentón a fuego muy fuerte sin mover, porque si se quema amarga."
     },
     {
      "icono": "mezclar",
      "texto": "Prepara el aliño templado mezclando en un cuenco pequeño 1 cucharada de aceite de oliva (10 ml), 2 cucharadas de zumo de limón (20 ml) y 1/4 cucharadita de comino molido (1 g) con ayuda de un tenedor hasta que quede bien integrado.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra (10 ml)",
       "2 cucharadas de zumo de limón (20 ml)",
       "1/4 cucharadita de comino molido (1 g)"
      ]
     },
     {
      "icono": "mezclar",
      "texto": "En un bol o ensaladera grande, coloca las espinacas baby (60 g), el pimiento rojo asado (100 g), el pollo dorado y los garbanzos calientes. Vierte el aliño por encima y mezcla con cuidado; el calor de los garbanzos ablandará ligeramente las espinacas.",
      "usa": [
       "60 g de espinacas baby frescas",
       "100 g de pimiento rojo asado en conserva (en tiras)"
      ]
     },
     {
      "icono": "emplatar",
      "texto": "Sirve la ensalada templada en los platos. Para el niño de 4 años, pon en su plato los garbanzos, los dados de pollo y el pimiento por montoncitos separados sin mezclar, para que él mismo elija cómo comerlo."
     }
    ],
    "fotoAutorUrl": "https://unsplash.com/@imad8321?utm_source=cenas_en_casa&utm_medium=referral",
    "fotoFuenteUrl": "https://unsplash.com/?utm_source=cenas_en_casa&utm_medium=referral"
   },
   {
    "id": "solomillo-cerdo-relleno-ciruelas-manzana",
    "titulo": "Solomillo de cerdo relleno de ciruelas y manzana",
    "subtitulo": "Con salsa de manzana y calabaza asada",
    "cocina": "Española",
    "imagen": "generico",
    "peques": false,
    "healthy": false,
    "gourmet": true,
    "airfryer": false,
    "rapida": false,
    "tiempo": 55,
    "dificultad": "Media",
    "raciones": 3,
    "plato": {
     "verdura": 40,
     "proteina": 40,
     "hidratos": 20
    },
    "porque": "Un capricho de Navidad con sabores dulces y tradicionales, para quien aún tenga ganas de fiesta.",
    "truco": "Sírvele medallones finos sin relleno o con la ciruela muy picada, y la salsa de manzana aparte para mojar.",
    "etiquetas": [
     "Cerdo",
     "Horno",
     "Capricho",
     "Navidad"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "600 g de solomillo de cerdo entero",
     "50 g de ciruelas pasas sin hueso",
     "2 manzanas medianas (300 g en total)",
     "300 g de calabaza limpia sin piel ni semillas",
     "1 cebolla mediana (150 g)",
     "100 ml de zumo de manzana natural",
     "3 cucharadas de aceite de oliva virgen extra (30 ml)",
     "1 pizca de sal (2 g)",
     "Hilo de cocina para atar"
    ],
    "pasos": [
     {
      "icono": "horno",
      "texto": "Precalienta el horno a 180 °C con calor arriba y abajo. Corta 300 g de calabaza en dados de 2 cm y la cebolla (150 g) en tiras finas. Distribúyelas en una bandeja para horno con 1 cucharada de aceite de oliva (10 ml) y una pizca de sal (1 g).",
      "usa": [
       "300 g de calabaza limpia sin piel ni semillas",
       "1 cebolla mediana (150 g)",
       "1 cucharada de aceite de oliva virgen extra (10 ml)",
       "1 pizca de sal (1 g)"
      ]
     },
     {
      "icono": "sarten",
      "texto": "Pela y corta 1 manzana (150 g) en dados muy pequeños. Pica también muy finas las ciruelas pasas sin hueso (50 g). En una sartén con 1 cucharada de aceite (10 ml), saltea la manzana y las ciruelas a fuego medio durante 4 minutos hasta que la manzana esté tierna. Reserva en un plato.",
      "usa": [
       "1 manzana mediana (150 g)",
       "50 g de ciruelas pasas sin hueso",
       "1 cucharada de aceite de oliva virgen extra (10 ml)"
      ],
      "fuego": "medio",
      "min": 4
     },
     {
      "icono": "cortar",
      "texto": "Pon el solomillo de cerdo (600 g) sobre una tabla limpia. Con un cuchillo afilado, haz un corte a lo largo sin llegar al final para abrirlo a lo largo como si fuera un libro. Coloca el relleno de manzana y ciruela en el centro.",
      "usa": [
       "600 g de solomillo de cerdo entero"
      ]
     },
     {
      "icono": "envolver",
      "texto": "Cierra el solomillo enrollándolo sobre sí mismo para que el relleno quede atrapado en el interior. Átalo bien a lo largo con hilo de cocina haciendo nudos firmes para que no se abra durante la cocción."
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén grande a fuego fuerte con 1 cucharada de aceite de oliva (10 ml). Marca el solomillo atado dorándolo durante 3 minutos por cada lado (marcar: dorar la superficie exterior a fuego fuerte para sellar sus jugos).",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra (10 ml)"
      ],
      "fuego": "fuerte",
      "min": 3
     },
     {
      "icono": "horno",
      "texto": "Coloca el solomillo dorado en la bandeja del horno, justo encima de la cama de calabaza y cebolla. Hornea a 180 °C con calor arriba y abajo durante 25 minutos.",
      "min": 25,
      "consejo": "Pincha el centro de la carne con un palillo: si el jugo sale transparente y no rosado, está listo."
     },
     {
      "icono": "sarten",
      "texto": "Saca la bandeja del horno y pasa el solomillo a una tabla para que me repose 5 minutos. Vierte los jugos que hayan quedado en la bandeja en una sartén a fuego medio, añade 100 ml de zumo de manzana y cocina 4 minutos para reducir la salsa (reducir: hervir un líquido para que pierda agua y quede más denso).",
      "usa": [
       "100 ml de zumo de manzana natural"
      ],
      "fuego": "medio",
      "min": 4
     },
     {
      "icono": "cortar",
      "texto": "Retira el hilo de cocina con cuidado usando unas tijeras. Corta el solomillo en medallones (rodajas de 1,5 cm de grosor). Pela y corta la otra manzana (150 g) en gajos finos si quieres acompañar.",
      "usa": [
       "1 manzana mediana (150 g)"
      ]
     },
     {
      "icono": "emplatar",
      "texto": "Sirve en los platos los medallones de solomillo junto con la calabaza asada y riega con la salsa de manzana. Para el niño de 4 años, sírvele medallones muy finitos sin ciruelas enteras y ponle la salsa en un cuenco pequeño para que moje."
     }
    ]
   }
  ]
 },
 "finde": {
  "fechas": "Sábado 26 y domingo 27 de diciembre",
  "hasta": "2026-12-27",
  "comidas": [
   {
    "dia": "Sábado",
    "momento": "Comida",
    "fecha": "2026-12-26",
    "opciones": [
     {
      "id": "canelones-san-esteban-ternera-cerdo-bechamel",
      "titulo": "Canelones de San Esteban",
      "subtitulo": "Rellenos de ternera y cerdo, con bechamel gratinada",
      "cocina": "Española",
      "imagen": "pasta",
      "peques": true,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 60,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 20,
       "proteina": 35,
       "hidratos": 45
      },
      "porque": "El plato de toda la vida para el 26 de diciembre en Barcelona, y una buena forma de aprovechar la carne que sobre de Navidad.",
      "truco": "Córtale el canelón en rodajas y deja que él espolvoree el queso antes de gratinar.",
      "etiquetas": [
       "Carne",
       "Horno",
       "Fin de semana"
      ],
      "foto": "https://images.unsplash.com/photo-1710024893503-2c91534d284a?ixid=M3wxMTQxMzk5fDB8MXxzZWFyY2h8Mnx8Y2FubmVsbG9uaSUyMGJlY2hhbWVsfGVufDF8MHx8fDE3OTc4Mjk3ODN8MA&ixlib=rb-4.1.0&fm=jpg&q=70&w=600&h=400&fit=crop",
      "fotoCredito": "Rafael Rodrigues / Unsplash",
      "fotosUrl": "",
      "ingredientes": [
       "12 placas de canelón",
       "200 g de carne picada de ternera",
       "200 g de carne picada de cerdo",
       "1 cebolla mediana (150 g)",
       "1 zanahoria mediana (100 g)",
       "2 cucharadas de tomate triturado (30 g)",
       "2 cucharadas de aceite de oliva virgen extra",
       "40 g de mantequilla",
       "40 g de harina de trigo",
       "600 ml de leche entera templada",
       "60 g de queso rallado suave",
       "1 pizca de sal (1 g)"
      ],
      "pasos": [
       {
        "icono": "olla",
        "texto": "Poner una olla grande con abundante agua a hervir a fuego fuerte. Cuando hierva con fuerza, echar las 12 placas de canelón una a una y cocer durante 10 minutos (o el tiempo indicado en su paquete).",
        "usa": [
         "12 placas de canelón"
        ],
        "fuego": "fuerte",
        "min": 10
       },
       {
        "icono": "cortar",
        "texto": "Sacar las placas de pasta con una espumadera con cuidado de no romperlas y extenderlas sobre un paño de cocina limpio y seco para que no se peguen entre sí."
       },
       {
        "icono": "cortar",
        "texto": "Pelar la cebolla y la zanahoria. Picarlas en trocitos muy pequeños sobre una tabla.",
        "usa": [
         "1 cebolla mediana (150 g)",
         "1 zanahoria mediana (100 g)"
        ]
       },
       {
        "icono": "sarten",
        "texto": "Calentar 2 cucharadas de aceite de oliva en una sartén a fuego medio y sofreír la cebolla y la zanahoria durante 7 minutos hasta que queden blanditas.",
        "usa": [
         "1 cebolla mediana (150 g)",
         "1 zanahoria mediana (100 g)",
         "2 cucharadas de aceite de oliva virgen extra"
        ],
        "fuego": "medio",
        "min": 7
       },
       {
        "icono": "sarten",
        "texto": "Incorporar la carne picada de ternera y de cerdo junto con 1 pizca de sal a la sartén. Cocinar a fuego medio durante 8 minutos, separando la carne continuamente con la cuchara para que no queden bolas grandes.",
        "usa": [
         "200 g de carne picada de ternera",
         "200 g de carne picada de cerdo",
         "1 pizca de sal (1 g)"
        ],
        "fuego": "medio",
        "min": 8
       },
       {
        "icono": "mezclar",
        "texto": "Añadir las 2 cucharadas de tomate triturado a la carne, remover y dejar cocinar 2 minutos. Pasar todo el sofrito al vaso de la batidora o procesador y triturar ligeramente hasta lograr una textura fina y sin tropezones duros.",
        "usa": [
         "2 cucharadas de tomate triturado (30 g)"
        ],
        "min": 2,
        "consejo": "Triturar la carne ayuda a que los niños la coman de forma suave y agradable."
       },
       {
        "icono": "olla",
        "texto": "Para hacer la bechamel: en una cazuela a fuego suave, derretir la mantequilla, añadir la harina y remover con varillas durante 1 minuto para tostarla. Verter la leche templada poco a poco sin dejar de remover con las varillas durante 6 minutos hasta que espese y no tenga grumos.",
        "usa": [
         "40 g de mantequilla",
         "40 g de harina de trigo",
         "600 ml de leche entera templada"
        ],
        "fuego": "suave",
        "min": 7,
        "consejo": "Si la leche está templada y remueves constantemente desde el fondo, nunca saldrán grumos."
       },
       {
        "icono": "envolver",
        "texto": "Repartir dos cucharadas del relleno de carne sobre cada placa de pasta, enrollar los canelones formando tubos y colocarlos bien juntos en una fuente apta para horno."
       },
       {
        "icono": "emplatar",
        "texto": "Cubrir por completo los canelones con toda la salsa bechamel caliente."
       },
       {
        "icono": "mezclar",
        "texto": "Animar al niño a que ayude espolvoreando los 60 g de queso rallado suave por toda la superficie de la fuente con sus manitas limpias.",
        "usa": [
         "60 g de queso rallado suave"
        ]
       },
       {
        "icono": "horno",
        "texto": "Meter la fuente en el horno precalentado a 220 °C con calor arriba y abajo (o función gratinar) durante 10 minutos, hasta que el queso esté fundido y dorado por encima.",
        "min": 10
       },
       {
        "icono": "emplatar",
        "texto": "Dejar reposar 5 minutos para no quemarse. Cortar los canelones del niño en rodajitas pequeñas transversales y servir templado."
       }
      ],
      "fotoAutorUrl": "https://unsplash.com/@rrodriguesim?utm_source=cenas_en_casa&utm_medium=referral",
      "fotoFuenteUrl": "https://unsplash.com/?utm_source=cenas_en_casa&utm_medium=referral"
     },
     {
      "id": "arroz-horno-valenciano-garbanzos-costilla",
      "titulo": "Arroz al horno con garbanzos y costilla",
      "subtitulo": "Con tomate, patata y ajos asados",
      "cocina": "Española",
      "imagen": "arroz",
      "peques": false,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 60,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 25,
       "proteina": 30,
       "hidratos": 45
      },
      "porque": "Un arroz de cazuela que se hace casi solo en el horno, perfecto para un sábado tranquilo.",
      "truco": "Aparta su ración con los garbanzos y la carne de costilla deshuesada y desmenuzada, sin ningún hueso.",
      "etiquetas": [
       "Arroz",
       "Horno",
       "Fin de semana"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "250 g de arroz redondo",
       "300 g de costilla de cerdo troceada",
       "200 g de garbanzos cocidos de bote (enjuagados y escurridos)",
       "1 patata mediana (150 g)",
       "2 tomates maduros medianos (unos 300 g)",
       "1 cabeza de ajos entera",
       "600 ml de caldo de carne o cocido caliente (bajo en sal)",
       "3 cucharadas de aceite de oliva virgen extra (45 ml)",
       "1 cucharadita de pimentón dulce (opcional)",
       "1 pizca suave de sal"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Precalienta el horno a 200 °C con calor arriba y abajo. Pela la patata y córtala en rodajas de medio centímetro de grosor. Ralla uno de los tomates y corta el otro tomate en rodajas finas. Quita las pieles secas exteriores de la cabeza de ajos y lávala entera bajo el grifo.",
        "usa": [
         "1 patata mediana (150 g)",
         "2 tomates maduros medianos (unos 300 g)",
         "1 cabeza de ajos entera"
        ]
       },
       {
        "icono": "sarten",
        "texto": "En una cazuela de barro o sartén honda apta para el horno, pon 2 cucharadas de aceite de oliva a fuego medio. Añade las rodajas de patata y dóralas durante 5 minutos, dándoles la vuelta a mitad de tiempo. Retira las patatas a un plato y resérvalas.",
        "usa": [
         "1 patata mediana (150 g)",
         "2 cucharadas de aceite de oliva virgen extra (30 ml)"
        ],
        "fuego": "medio",
        "min": 5,
        "consejo": "No hace falta que la patata se haga del todo por dentro ahora, solo que coja un tono ligeramente dorado."
       },
       {
        "icono": "sarten",
        "texto": "En la misma cazuela, añade 1 cucharada de aceite y coloca la cabeza de ajos en el centro junto con los trozos de costilla y una pizca suave de sal. Cocina a fuego medio durante 15 minutos removiendo la carne para que se dore bien por todos los lados.",
        "usa": [
         "300 g de costilla de cerdo troceada",
         "1 cabeza de ajos entera",
         "1 cucharada de aceite de oliva virgen extra (15 ml)",
         "1 pizca suave de sal"
        ],
        "fuego": "medio",
        "min": 15,
        "consejo": "Dora bien la costilla para que suelte sus jugos en el fondo de la cazuela."
       },
       {
        "icono": "sarten",
        "texto": "Aparta un poco la carne a los lados de la cazuela y añade en el centro el tomate rallado y la cucharadita de pimentón dulce. Sofríe: cocina a fuego suave durante 3 minutos removiendo sin parar para que el tomate reduzca y el pimentón no se queme.",
        "usa": [
         "1 tomate maduro rallado",
         "1 cucharadita de pimentón dulce (opcional)"
        ],
        "fuego": "suave",
        "min": 3
       },
       {
        "icono": "mezclar",
        "texto": "Añade los 250 g de arroz redondo y los 200 g de garbanzos cocidos bien escurridos. Remueve todo junto con la carne a fuego medio durante 1 minuto para nacarar el arroz (impregnar los granos con la grasa del sofrito para que no se pasen).",
        "usa": [
         "250 g de arroz redondo",
         "200 g de garbanzos cocidos de bote (enjuagados y escurridos)"
        ],
        "fuego": "medio",
        "min": 1
       },
       {
        "icono": "olla",
        "texto": "Vierte los 600 ml de caldo muy caliente y distribuye el arroz de forma uniforme por la base. Coloca encima las rodajas de patata doradas y las rodajas de tomate crudo de forma repartida. Deja que rompa a hervir en el fuego durante 1 minuto.",
        "usa": [
         "600 ml de caldo de carne o cocido caliente (bajo en sal)",
         "rodajas de tomate reservadas",
         "rodajas de patata reservadas"
        ],
        "fuego": "fuerte",
        "min": 1,
        "consejo": "El caldo debe estar casi hirviendo al echarlo para no cortar la cocción del arroz."
       },
       {
        "icono": "horno",
        "texto": "Lleva con cuidado la cazuela al horno precalentado a 200 °C, colocándola a media altura. Hornea durante 20 a 25 minutos con calor arriba y abajo, hasta que el arroz haya absorbido todo el caldo y la superficie esté seca y doradita.",
        "min": 22,
        "consejo": "Sabrás que está listo si pinchas en el centro y no queda líquido en el fondo."
       },
       {
        "icono": "emplatar",
        "texto": "Saca del horno y deja reposar 5 minutos. Sirve las raciones de los adultos con su patata, costilla y tomate. Para el niño de 4 años, sirve una porción de arroz con garbanzos y patata tierna, deshuesa completamente su trozo de costilla retirando cualquier huesito o cartílago y desmenuza bien la carne limpia en trocitos pequeños antes de servir.",
        "consejo": "Asegúrate de revisar con los dedos la carne del pequeño para cerciorarte de que no quede ningún fragmento de hueso suelto."
       }
      ]
     },
     {
      "id": "zarzuela-pescado-marisco-suave",
      "titulo": "Zarzuela de pescado y marisco",
      "subtitulo": "Con sofrito de tomate y picada de almendra",
      "cocina": "Mediterránea",
      "imagen": "pescado",
      "peques": false,
      "healthy": false,
      "gourmet": true,
      "airfryer": false,
      "rapida": false,
      "tiempo": 60,
      "dificultad": "Media",
      "raciones": 3,
      "plato": {
       "verdura": 30,
       "proteina": 55,
       "hidratos": 15
      },
      "porque": "Un clásico catalán de fiesta, para lucirse en la mesa.",
      "truco": "Sírvele solo pescado blanco desmenuzado y langostino pelado en trocitos, con pan para mojar en la salsa.",
      "etiquetas": [
       "Pescado",
       "Marisco",
       "Capricho"
      ],
      "foto": "https://images.unsplash.com/photo-1611464357429-a34ac648a5e9?ixid=M3wxMTQxMzk5fDB8MXxzZWFyY2h8MXx8c2VhZm9vZCUyMHN0ZXd8ZW58MXwwfHx8MTc5NzgyOTc4NHww&ixlib=rb-4.1.0&fm=jpg&q=70&w=600&h=400&fit=crop",
      "fotoCredito": "Crystal Jo / Unsplash",
      "fotosUrl": "",
      "ingredientes": [
       "300 g de rape limpio en dados y sin espinas",
       "300 g de lomos de merluza sin espinas",
       "9 langostinos crudos",
       "300 g de mejillones limpios",
       "1 cebolla mediana (150 g)",
       "300 g de tomate triturado",
       "400 ml de caldo de pescado bajo en sal",
       "30 g de almendras tostadas sin sal (muy trituradas)",
       "1 diente de ajo",
       "3 ramitas de perejil fresco",
       "3 cucharadas de aceite de oliva virgen extra (45 ml)",
       "1 pizca suave de sal"
      ],
      "pasos": [
       {
        "icono": "olla",
        "texto": "Pon los mejillones limpios en una olla pequeña sin agua ni aceite, tapa la olla y calienta a fuego fuerte durante 3 o 4 minutos hasta que el vapor los abra. Retíralos del fuego, deshecha cualquiera que siga cerrado, quítales una valva (concha) a los que se hayan abierto y cuela el juguito que soltaron para guardarlo.",
        "usa": [
         "300 g de mejillones limpios"
        ],
        "fuego": "fuerte",
        "min": 4,
        "consejo": "Tira a la basura directamente los mejillones que no se abran tras la cocción."
       },
       {
        "icono": "mezclar",
        "texto": "Pela el diente de ajo y lávate las manos. En un mortero o con una picadora eléctrica, tritura el diente de ajo con las hojitas de perejil y las almendras tostadas hasta lograr una pasta fina y uniforme, completamente libre de tropezones duros.",
        "usa": [
         "30 g de almendras tostadas sin sal (muy trituradas)",
         "1 diente de ajo",
         "3 ramitas de perejil fresco"
        ],
        "consejo": "Para la seguridad del niño, es fundamental que la almendra quede reducida a polvo o pasta y no queden trozos enteros."
       },
       {
        "icono": "cortar",
        "texto": "Pela la cebolla y córtala en trocitos muy pequeños (brunoise). Corta los lomos de merluza sin espinas en trozos medianos parecidos a los dados de rape.",
        "usa": [
         "1 cebolla mediana (150 g)",
         "300 g de lomos de merluza sin espinas"
        ]
       },
       {
        "icono": "sarten",
        "texto": "En una cazuela ancha, calienta las 3 cucharadas de aceite a fuego medio. Añade la cebolla picada y póchala: cocínala despacio a fuego suave durante 7 minutos hasta que esté tierna y transparente.",
        "usa": [
         "1 cebolla mediana (150 g)",
         "3 cucharadas de aceite de oliva virgen extra (45 ml)"
        ],
        "fuego": "suave",
        "min": 7
       },
       {
        "icono": "sarten",
        "texto": "Añade los 300 g de tomate triturado y una pizca suave de sal a la cebolla pochada. Remueve y cocina a fuego suave durante 8 minutos hasta que el tomate cambie a un color más oscuro y pierda el agua.",
        "usa": [
         "300 g de tomate triturado",
         "1 pizca suave de sal"
        ],
        "fuego": "suave",
        "min": 8
       },
       {
        "icono": "olla",
        "texto": "Vierte los 400 ml de caldo de pescado caliente, un par de cucharadas del jugo colado de los mejillones y la picada de almendra, ajo y perejil. Remueve bien para disolver la pasta y deja que hierva suavemente durante 5 minutos para que la salsa ligue y espese.",
        "usa": [
         "400 ml de caldo de pescado bajo en sal",
         "picada triturada de almendra, ajo y perejil"
        ],
        "fuego": "medio",
        "min": 5
       },
       {
        "icono": "olla",
        "texto": "Incorpora los dados de rape sin espinas a la salsa y cocina a fuego medio durante 3 minutos. Añade a continuación los trozos de merluza y los 9 langostinos enteros, tapa la cazuela y cocina a fuego suave durante 4 minutos más.",
        "usa": [
         "300 g de rape limpio en dados y sin espinas",
         "300 g de lomos de merluza sin espinas",
         "9 langostinos crudos"
        ],
        "fuego": "suave",
        "min": 7,
        "consejo": "No remuevas con cuchara para no romper la merluza; simplemente mueve la cazuela por las asas con suavidad."
       },
       {
        "icono": "olla",
        "texto": "Coloca los mejillones con su media concha por encima del guiso, apaga el fuego y deja reposar la cazuela tapada durante 2 minutos para que todo tome calor y sabor.",
        "usa": [
         "mejillones abiertos reservados"
        ],
        "min": 2
       },
       {
        "icono": "emplatar",
        "texto": "Sirve en platos hondos. Para los adultos, reparte el pescado, los mejillones con concha y los langostinos con su salsa. Para el niño de 4 años, sirve en su plato solo trozos de merluza y rape bien desmenuzados y revisados sin espinas, junto con 2 langostinos completamente pelados y cortados en rodajitas pequeñas, salseando con un poco de caldo y pan tierno para mojar."
       }
      ],
      "fotoAutorUrl": "https://unsplash.com/@crystalsjo?utm_source=cenas_en_casa&utm_medium=referral",
      "fotoFuenteUrl": "https://unsplash.com/?utm_source=cenas_en_casa&utm_medium=referral"
     }
    ]
   },
   {
    "dia": "Sábado",
    "momento": "Cena",
    "fecha": "2026-12-26",
    "opciones": [
     {
      "id": "calzone-york-mozzarella-espinacas",
      "titulo": "Calzone de york, mozzarella y espinacas",
      "subtitulo": "Con salsa de tomate para mojar",
      "cocina": "Italiana",
      "imagen": "pizza",
      "peques": true,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 35,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 25,
       "proteina": 30,
       "hidratos": 45
      },
      "porque": "Una pizza cerrada, divertida y fácil para cenar delante de una peli.",
      "truco": "Hazle un mini calzone para él solo y que cierre los bordes apretando con un tenedor.",
      "etiquetas": [
       "Pizza",
       "Horno",
       "Peques"
      ],
      "foto": "https://images.unsplash.com/photo-1753656681797-3234c89d6d4d?ixid=M3wxMTQxMzk5fDB8MXxzZWFyY2h8MXx8Y2Fsem9uZSUyMHBpenphfGVufDF8MHx8fDE3OTc4Mjk3ODR8MA&ixlib=rb-4.1.0&fm=jpg&q=70&w=600&h=400&fit=crop",
      "fotoCredito": "bahareh moradian / Unsplash",
      "fotosUrl": "",
      "ingredientes": [
       "1 lámina de masa de pizza refrigerada (aprox. 260 g)",
       "150 g de espinacas frescas",
       "120 g de jamón cocido en tiras o dados finos",
       "180 g de queso mozzarella rallado (bajo en humedad)",
       "200 g de tomate triturado",
       "1 huevo mediano",
       "2 cucharadas de aceite de oliva virgen extra (30 ml)",
       "1 pizca de orégano seco",
       "1 pizca suave de sal"
      ],
      "pasos": [
       {
        "icono": "olla",
        "texto": "Precalienta el horno a 220 °C con calor arriba y abajo. En un cazo pequeño, calienta 1 cucharada de aceite de oliva a fuego medio, añade los 200 g de tomate triturado, una pizca de orégano y una pizca suave de sal, y deja cocinar a fuego suave durante 10 minutos hasta que espese; resérvalo templado para mojar después.",
        "usa": [
         "200 g de tomate triturado",
         "1 cucharada de aceite de oliva virgen extra (15 ml)",
         "1 pizca de orégano seco",
         "1 pizca suave de sal"
        ],
        "fuego": "suave",
        "min": 10
       },
       {
        "icono": "sarten",
        "texto": "Lava las espinacas frescas. En una sartén con 1 cucharada de aceite a fuego medio, saltea las espinacas durante 3 minutos removiendo hasta que encojan por completo. Pásalas a un colador y presiona con una cuchara para escurrir bien todo el líquido.",
        "usa": [
         "150 g de espinacas frescas",
         "1 cucharada de aceite de oliva virgen extra (15 ml)"
        ],
        "fuego": "medio",
        "min": 3,
        "consejo": "Escurre muy bien las espinacas para que no humedezcan la masa y quede crujiente."
       },
       {
        "icono": "cortar",
        "texto": "Desenrolla la masa de pizza sobre una tabla limpia y divídela en 3 partes iguales cortándola con un cuchillo o cortapizzas, formando 3 círculos (puedes hacer uno un poquito más pequeño para el niño).",
        "usa": [
         "1 lámina de masa de pizza refrigerada (aprox. 260 g)"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "Reparte sobre una de las mitades de cada círculo las espinacas muy bien escurridas, los 120 g de jamón cocido y los 180 g de mozzarella rallada, dejando un borde libre de 1 centímetro en todo el contorno.",
        "usa": [
         "120 g de jamón cocido en tiras o dados finos",
         "180 g de queso mozzarella rallado (bajo en humedad)",
         "espinacas cocinadas y escurridas"
        ]
       },
       {
        "icono": "envolver",
        "texto": "Dobla la otra mitad de la masa por encima del relleno formando una media luna. Presiona bien los bordes con los dedos y luego séllalos marcando con las puntas de un tenedor para que el queso no se escape al derretirse (el niño de 4 años puede ayudarte apretando el tenedor en su calzone).",
        "consejo": "Asegúrate de que los bordes quedan bien pegados para que no se salga el queso derretido en el horno."
       },
       {
        "icono": "mezclar",
        "texto": "Bate el huevo en un bol pequeño y pinta la superficie de los calzones con una brocha de cocina. Con la punta de un cuchillo, haz un corte pequeño de medio centímetro en la parte superior de cada calzone para que salga el vapor mientras se hornea.",
        "usa": [
         "1 huevo mediano"
        ]
       },
       {
        "icono": "horno",
        "texto": "Coloca los 3 calzones sobre una bandeja de horno forrada con papel vegetal a media altura. Hornea a 220 °C con calor arriba y abajo durante 14 a 16 minutos, hasta que la masa esté dorada y crujiente.",
        "min": 15,
        "consejo": "Sabrás que están listos cuando adquieran un color dorado brillante y uniforme."
       },
       {
        "icono": "emplatar",
        "texto": "Saca la bandeja del horno y deja templar los calzones durante al menos 6 o 7 minutos, ya que el queso y las espinacas del interior guardan mucho vapor y queman. Corta el mini calzone del niño por la mitad para comprobar que esté tibio y sírvelo con cuenquitos individuales de la salsa de tomate casera para mojar.",
        "consejo": "Comprueba siempre la temperatura del relleno antes de dejar que el niño lo muerda."
       }
      ],
      "fotoAutorUrl": "https://unsplash.com/@bahar_mr?utm_source=cenas_en_casa&utm_medium=referral",
      "fotoFuenteUrl": "https://unsplash.com/?utm_source=cenas_en_casa&utm_medium=referral"
     },
     {
      "id": "ramen-suave-pollo-huevo-casero",
      "titulo": "Ramen suave de pollo y huevo",
      "subtitulo": "Con fideos, maíz y zanahoria",
      "cocina": "Japonesa",
      "imagen": "sopa",
      "peques": false,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 35,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 30,
       "proteina": 35,
       "hidratos": 35
      },
      "porque": "Un bol calentito y diferente, ideal después de los platos fuertes de Navidad.",
      "truco": "Sírvele los fideos cortados y con poco caldo, y que elija él los ingredientes de encima.",
      "etiquetas": [
       "Pollo",
       "Olla",
       "Japonés"
      ],
      "foto": "https://images.pexels.com/photos/27219790/pexels-photo-27219790.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "1 litro de caldo de pollo bajo en sal",
       "1 cucharada de salsa de soja",
       "1 rodaja fina de jengibre fresco",
       "2 pechugas de pollo enteras (aprox. 400 g)",
       "3 huevos",
       "200 g de fideos para ramen o noodles de trigo",
       "2 zanahorias medianas",
       "100 g de maíz dulce en grano escurrido",
       "100 g de espinacas frescas baby"
      ],
      "pasos": [
       {
        "icono": "olla",
        "texto": "Pon los 3 huevos en un cazo pequeño cubiertos de agua fría y llévalos a ebullición a fuego medio-fuerte. Deja cocer 10 minutos, luego escúrrelos y pásalos por agua muy fría para frenar la cocción.",
        "usa": [
         "3 huevos"
        ],
        "fuego": "medio",
        "min": 10,
        "consejo": "Ponerlos en agua fría con hielo al sacarlos ayuda a que se pelen mucho más fácilmente sin romperse."
       },
       {
        "icono": "olla",
        "texto": "En una olla amplia, echa el litro de caldo de pollo bajo en sal, la cucharada de salsa de soja y la rodaja de jengibre. Enciende a fuego medio hasta que empiece a hervir suavemente.",
        "usa": [
         "1 litro de caldo de pollo bajo en sal",
         "1 cucharada de salsa de soja",
         "1 rodaja fina de jengibre fresco"
        ],
        "fuego": "medio",
        "min": 4
       },
       {
        "icono": "olla",
        "texto": "Introduce las 2 pechugas de pollo limpias en el caldo hirviendo, tapa la olla y baja a fuego suave. Deja cocinar durante 13 minutos hasta que el pollo esté totalmente cocido y tierno por dentro.",
        "usa": [
         "2 pechugas de pollo enteras (aprox. 400 g)"
        ],
        "fuego": "suave",
        "min": 13,
        "consejo": "Corta la pechuga más gruesa por el centro: no debe verse carne rosada, sino completamente blanca."
       },
       {
        "icono": "cortar",
        "texto": "Pela las zanahorias y córtalas en tiritas muy finas (juliana) para que queden tiernas pero crujientes. Lava las espinacas y escurre los 100 g de maíz.",
        "usa": [
         "2 zanahorias medianas",
         "100 g de espinacas frescas baby",
         "100 g de maíz dulce en grano escurrido"
        ]
       },
       {
        "icono": "cortar",
        "texto": "Saca las pechugas cocidas a una tabla y retira la rodaja de jengibre del caldo con una cuchara para desecharla. Corta el pollo en filetes finos."
       },
       {
        "icono": "olla",
        "texto": "Con el caldo hirviendo a fuego medio, añade los 200 g de fideos y las hojas de espinaca. Cocina durante 3 minutos hasta que los fideos estén tiernos y la espinaca se haya reducido.",
        "usa": [
         "200 g de fideos para ramen o noodles de trigo"
        ],
        "fuego": "medio",
        "min": 3
       },
       {
        "icono": "cortar",
        "texto": "Pela los huevos duros con cuidado y córtalos por la mitad a lo largo."
       },
       {
        "icono": "emplatar",
        "texto": "Sirve en los boles el caldo con los fideos y las espinacas. Coloca encima el pollo fileteado, el maíz, la zanahoria y medio huevo. Para el peque, sirve con muy poquito caldo templado, córtale los fideos con tijeras y deja que elija los ingredientes que quiere ponerse por encima."
       }
      ]
     },
     {
      "id": "tatin-puerros-queso-cabra",
      "titulo": "Tatin de puerros y queso de cabra",
      "subtitulo": "Con ensalada verde y manzana",
      "cocina": "Mediterránea",
      "imagen": "generico",
      "peques": false,
      "healthy": false,
      "gourmet": true,
      "airfryer": false,
      "rapida": false,
      "tiempo": 55,
      "dificultad": "Media",
      "raciones": 3,
      "plato": {
       "verdura": 45,
       "proteina": 20,
       "hidratos": 35
      },
      "porque": "Una tarta salada dorada y vistosa, con el puerro muy dulce y tierno.",
      "truco": "Cambia el queso de cabra de su parte por mozzarella y dale la manzana en láminas finas.",
      "etiquetas": [
       "Verdura",
       "Horno",
       "Capricho"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "4 puerros grandes (solo la parte blanca)",
       "30 g de mantequilla",
       "1 cucharadita de miel",
       "4 cucharadas de agua",
       "70 g de queso de rulo de cabra pasteurizado",
       "40 g de queso mozzarella rallado o en lonchas",
       "1 lámina redonda de masa de hojaldre refrigerada",
       "100 g de hojas verdes variadas para ensalada",
       "1 manzana dulce",
       "1 cucharada de aceite de oliva virgen extra",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Precalienta el horno a 200 °C con calor arriba y abajo. Lava muy bien los puerros retirando la tierra y corta solo la parte blanca en rodajas gruesas o cilindros de unos 3 cm.",
        "usa": [
         "4 puerros grandes (solo la parte blanca)"
        ]
       },
       {
        "icono": "sarten",
        "texto": "En una sartén grande, pon los 30 g de mantequilla a derretir a fuego medio. Añade la cucharadita de miel, las 4 cucharadas de agua y coloca los trozos de puerro tumbados.",
        "usa": [
         "30 g de mantequilla",
         "1 cucharadita de miel",
         "4 cucharadas de agua"
        ],
        "fuego": "medio",
        "min": 2
       },
       {
        "icono": "sarten",
        "texto": "Tapa la sartén y cocina a fuego suave durante 15 minutos, dándoles la vuelta a mitad de tiempo, hasta que los puerros estén bien tiernos y ligeramente caramelizados.",
        "fuego": "suave",
        "min": 15,
        "consejo": "Pincha un trozo con un tenedor: debe entrar suavemente sin resistencia."
       },
       {
        "icono": "envolver",
        "texto": "En un molde redondo apto para horno de unos 22 cm, coloca los cilindros de puerro de pie, apretados unos contra otros hasta cubrir todo el fondo."
       },
       {
        "icono": "cortar",
        "texto": "Corta el queso de cabra en rodajas. Colócalas sobre dos tercios de la tarta para los adultos, y en el tercio restante pon la mozzarella para la porción del niño.",
        "usa": [
         "70 g de queso de rulo de cabra pasteurizado",
         "40 g de queso mozzarella rallado o en lonchas"
        ]
       },
       {
        "icono": "envolver",
        "texto": "Desenrolla el hojaldre y colócalo sobre el queso y los puerros. Remete bien los bordes hacia dentro del molde por los lados y pincha toda la superficie de la masa varias veces con un tenedor para que no se infle en exceso.",
        "usa": [
         "1 lámina redonda de masa de hojaldre refrigerada"
        ]
       },
       {
        "icono": "horno",
        "texto": "Hornea a 200 °C arriba y abajo durante 25 a 30 minutos, hasta que el hojaldre adquiera un color dorado uniforme y textura crujiente.",
        "min": 28,
        "consejo": "Vigila hacia el minuto 25 para que no se dore de más."
       },
       {
        "icono": "mezclar",
        "texto": "Mientras se hornea, lava las hojas verdes. Pela y descorazona la manzana y córtala en láminas muy finas para evitar cualquier riesgo de atragantamiento infantil. Mezcla todo en una ensaladera con 1 cucharada de aceite de oliva y una pizca de sal.",
        "usa": [
         "100 g de hojas verdes variadas para ensalada",
         "1 manzana dulce",
         "1 cucharada de aceite de oliva virgen extra",
         "1 pizca de sal"
        ]
       },
       {
        "icono": "emplatar",
        "texto": "Saca la tatin del horno y déjala reposar 5 minutos. Con cuidado y usando manoplas, coloca un plato llano grande encima del molde y dale la vuelta con un movimiento firme y seguro. Sirve las porciones (la de mozzarella para el peque) acompañadas de la ensalada de manzana."
       }
      ]
     }
    ]
   },
   {
    "dia": "Domingo",
    "momento": "Comida",
    "fecha": "2026-12-27",
    "opciones": [
     {
      "id": "espaguetis-albondiguitas-ternera-tomate",
      "titulo": "Espaguetis con albondiguitas",
      "subtitulo": "En salsa de tomate con verduras escondidas",
      "cocina": "Italiana",
      "imagen": "pasta",
      "peques": true,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 45,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 25,
       "proteina": 30,
       "hidratos": 45
      },
      "porque": "Un plato de domingo que gusta a grandes y pequeños.",
      "truco": "Tritura las verduras en la salsa, córtale los espaguetis y que él dé forma a las bolitas.",
      "etiquetas": [
       "Pasta",
       "Carne",
       "Olla"
      ],
      "foto": "https://images.pexels.com/photos/12720645/pexels-photo-12720645.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "240 g de espaguetis",
       "350 g de carne picada de ternera",
       "1 huevo mediano",
       "40 g de pan rallado",
       "1 cebolla mediana",
       "1 zanahoria mediana",
       "½ calabacín mediano",
       "500 g de tomate triturado en conserva",
       "2 cucharadas de aceite de oliva virgen extra",
       "1 pizca suave de sal",
       "30 g de queso parmesano rallado"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Pela y pica en trozos medianos la cebolla y la zanahoria. Lava el medio calabacín y córtalo también en trozos.",
        "usa": [
         "1 cebolla mediana",
         "1 zanahoria mediana",
         "½ calabacín mediano"
        ]
       },
       {
        "icono": "olla",
        "texto": "En una cazuela con 1 cucharada de aceite de oliva a fuego medio, rehoga la cebolla, la zanahoria y el calabacín durante 5 minutos. Añade los 500 g de tomate triturado y media pizca de sal, tapa y deja cocer a fuego suave durante 15 minutos.",
        "usa": [
         "1 cucharada de aceite de oliva virgen extra",
         "500 g de tomate triturado en conserva",
         "1 pizca suave de sal"
        ],
        "fuego": "suave",
        "min": 15
       },
       {
        "icono": "mezclar",
        "texto": "Tritura la salsa directamente en la cazuela con una batidora de mano hasta que quede una textura lisa, suave y sin ningún trocito visible de verdura.",
        "consejo": "Asegúrate de triturar muy fino para que los peques disfruten de la verdura sin verla."
       },
       {
        "icono": "mezclar",
        "texto": "En un bol hondo, junta los 350 g de ternera picada, el huevo entero, los 40 g de pan rallado y un poquito de sal. Mezcla con un tenedor y luego forma con las manos bolitas pequeñas de unos 2 a 3 cm (aquí el niño puede ayudar a amasar y dar forma con sus manos limpias).",
        "usa": [
         "350 g de carne picada de ternera",
         "1 huevo mediano",
         "40 g de pan rallado"
        ]
       },
       {
        "icono": "sarten",
        "texto": "Calienta 1 cucharada de aceite de oliva en una sartén a fuego medio-fuerte y añade las albondiguitas. Ruédalas con una espátula durante 3 minutos hasta que se doren ligeramente por fuera.",
        "usa": [
         "1 cucharada de aceite de oliva virgen extra"
        ],
        "fuego": "medio",
        "min": 3
       },
       {
        "icono": "olla",
        "texto": "Pasa las albondiguitas doradas a la cazuela con la salsa de tomate triturada. Cocina todo junto a fuego suave durante 10 minutos para que terminen de hacerse por dentro y absorban el sabor.",
        "fuego": "suave",
        "min": 10
       },
       {
        "icono": "olla",
        "texto": "Mientras se cocinan las albóndigas, pon a hervir agua con una pizca de sal en una olla grande. Cuando hierva a borbotones a fuego fuerte, echa los 240 g de espaguetis y cuécelos 9 minutos. Escúrrelos bien.",
        "usa": [
         "240 g de espaguetis"
        ],
        "fuego": "fuerte",
        "min": 9
       },
       {
        "icono": "emplatar",
        "texto": "Sirve la pasta con la salsa y las albóndigas, espolvoreando el parmesano rallado. Para el plato del peque, corta los espaguetis con tijeras en trozos pequeños y parte sus albóndigas en 3 o 4 trocitos para facilitarle la masticación.",
        "usa": [
         "30 g de queso parmesano rallado"
        ]
       }
      ]
     },
     {
      "id": "costillas-barbacoa-horno-boniato-col",
      "titulo": "Costillas a la barbacoa al horno",
      "subtitulo": "Con boniato asado y ensalada de col",
      "cocina": "Americana",
      "imagen": "generico",
      "peques": false,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 60,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 30,
       "proteina": 35,
       "hidratos": 35
      },
      "porque": "Comida americana de domingo, tierna y sin tener que encender la barbacoa.",
      "truco": "Deshuésale la carne, revisa que no quede ningún huesecito y sírvesela con bastones de boniato.",
      "etiquetas": [
       "Cerdo",
       "Horno",
       "Americano"
      ],
      "foto": "https://images.pexels.com/photos/37081054/pexels-photo-37081054.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "1 kg de costillas de cerdo cortadas en tiras",
       "1 litro de agua",
       "120 ml de salsa barbacoa suave (sin picante)",
       "2 boniatos medianos (450 g)",
       "2 cucharadas de aceite de oliva virgen extra (30 ml)",
       "1/4 de col lisa (200 g)",
       "1 zanahoria mediana (100 g)",
       "1 yogur natural sin azúcar (125 g)",
       "1 cucharada de zumo de limón (15 ml)",
       "1 pizca suave de sal"
      ],
      "pasos": [
       {
        "icono": "olla",
        "texto": "Poner 1 kg de costillas en una olla amplia con 1 litro de agua y una pizca suave de sal. Llevar a ebullición a fuego fuerte, bajar a fuego suave, tapar y cocer durante 30 minutos para que queden tiernas.",
        "usa": [
         "1 kg de costillas de cerdo cortadas en tiras",
         "1 litro de agua",
         "1 pizca suave de sal"
        ],
        "fuego": "suave",
        "min": 30
       },
       {
        "icono": "cortar",
        "texto": "Pelar 2 boniatos y cortarlos en bastones alargados de 1 cm de grosor (parecidos a patatas fritas). Ponerlos en un bol y mezclarlos bien con 2 cucharadas de aceite de oliva y una pizca suave de sal.",
        "usa": [
         "2 boniatos medianos (450 g)",
         "2 cucharadas de aceite de oliva virgen extra (30 ml)",
         "1 pizca suave de sal"
        ]
       },
       {
        "icono": "horno",
        "texto": "Precalentar el horno a 210 °C con calor arriba y abajo. Colocar los bastones de boniato repartidos en una bandeja de horno cubierta con papel vegetal, evitando que queden amontonados."
       },
       {
        "icono": "olla",
        "texto": "Sacar las costillas de la olla con unas pinzas y secarlas con papel de cocina para retirar el exceso de agua y que la salsa se adhiera bien."
       },
       {
        "icono": "mezclar",
        "texto": "Colocar las tiras de costilla en una segunda bandeja de horno con papel vegetal. Pintar toda la superficie con la mitad de la salsa barbacoa suave (60 ml) usando una cuchara o un pincel.",
        "usa": [
         "60 ml de salsa barbacoa suave (sin picante)"
        ]
       },
       {
        "icono": "horno",
        "texto": "Introducir las dos bandejas en el horno a 210 °C con calor arriba y abajo (las costillas en la parte media y los boniatos abajo) y hornear durante 12 minutos.",
        "min": 12
       },
       {
        "icono": "horno",
        "texto": "Abrir el horno con cuidado, dar la vuelta a las costillas y pintarlas con los otros 60 ml de salsa barbacoa; remover también los boniatos con una espátula. Hornear todo otros 12 minutos hasta que la carne esté caramelizada y el boniato tierno.",
        "usa": [
         "60 ml de salsa barbacoa suave (sin picante)"
        ],
        "min": 12,
        "consejo": "Pincha un bastón de boniato con un tenedor: si entra suave sin resistencia, ya están listos."
       },
       {
        "icono": "mezclar",
        "texto": "Mientras tanto, rallar muy fino 1/4 de col y 1 zanahoria pelada con un rallador. En un cuenco, mezclar 1 yogur natural con 1 cucharada de zumo de limón y una pizca de sal, y revolverlo con la verdura rallada.",
        "usa": [
         "1/4 de col lisa (200 g)",
         "1 zanahoria mediana (100 g)",
         "1 yogur natural sin azúcar (125 g)",
         "1 cucharada de zumo de limón (15 ml)",
         "1 pizca suave de sal"
        ]
       },
       {
        "icono": "emplatar",
        "texto": "Servir las costillas acompañadas de los bastones de boniato y la ensalada de col. Para el niño de 4 años, retira el hueso de su ración con las manos, desmenuza la carne comprobando que no quede ningún cartílago ni huesecillo y dásela junto con los bastoncitos de boniato templados."
       }
      ]
     },
     {
      "id": "fricando-ternera-setas",
      "titulo": "Fricandó de ternera con setas",
      "subtitulo": "Con salsa de verduras y picada fina",
      "cocina": "Española",
      "imagen": "generico",
      "peques": false,
      "healthy": false,
      "gourmet": true,
      "airfryer": false,
      "rapida": false,
      "tiempo": 60,
      "dificultad": "Media",
      "raciones": 3,
      "plato": {
       "verdura": 30,
       "proteina": 45,
       "hidratos": 25
      },
      "porque": "El guiso catalán de domingo por excelencia, con una salsa para mojar pan.",
      "truco": "Córtale la carne en tiritas muy pequeñas y dale la salsa triturada aparte, sin setas si no le gustan.",
      "etiquetas": [
       "Ternera",
       "Olla",
       "Capricho"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "500 g de filetes muy finos de ternera (llata o tapa)",
       "3 cucharadas de harina de trigo (45 g)",
       "4 cucharadas de aceite de oliva virgen extra (60 ml)",
       "1 cebolla mediana (150 g)",
       "1 zanahoria mediana (100 g)",
       "200 g de tomate triturado",
       "250 g de setas de cultivo o champiñones",
       "500 ml de caldo de carne suave",
       "25 g de almendras tostadas sin sal",
       "1 diente de ajo",
       "1 pizca de sal",
       "1 barra de pan (para acompañar)"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Pelar y picar la cebolla y la zanahoria en trocitos muy pequeños. Limpiar 250 g de setas con un paño húmedo para quitarles la tierra y cortarlas en láminas medianas.",
        "usa": [
         "1 cebolla mediana (150 g)",
         "1 zanahoria mediana (100 g)",
         "250 g de setas de cultivo o champiñones"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "Poner 500 g de filetes de ternera en un plato, sazonar con una pizca suave de sal y pasarlos por 3 cucharadas de harina, sacudiendo con las manos para dejar solo una capa finita.",
        "usa": [
         "500 g de filetes muy finos de ternera (llata o tapa)",
         "3 cucharadas de harina de trigo (45 g)",
         "1 pizca de sal"
        ]
       },
       {
        "icono": "sarten",
        "texto": "En una cazuela ancha, calentar 3 cucharadas de aceite a fuego medio-fuerte. Dorar los filetes durante 1 minuto por cada lado solo para sellarlos (que cambien de color) y retirarlos a un plato.",
        "usa": [
         "3 cucharadas de aceite de oliva virgen extra (45 ml)"
        ],
        "fuego": "medio",
        "min": 3
       },
       {
        "icono": "olla",
        "texto": "En la misma cazuela a fuego suave, añadir 1 cucharada más de aceite, la cebolla y la zanahoria picadas. Pochar (cocinar despacio hasta que la verdura esté muy blanda y transparente) durante 10 minutos removiendo con cuchara de madera.",
        "usa": [
         "1 cucharada de aceite de oliva virgen extra (15 ml)"
        ],
        "fuego": "suave",
        "min": 10
       },
       {
        "icono": "olla",
        "texto": "Añadir 200 g de tomate triturado a la cazuela. Remover y cocinar a fuego medio durante 5 minutos hasta que el tomate pierda el agua y quede un sofrito espeso.",
        "usa": [
         "200 g de tomate triturado"
        ],
        "fuego": "medio",
        "min": 5
       },
       {
        "icono": "olla",
        "texto": "Incorporar los filetes de ternera dorados, las setas laminadas y verter 500 ml de caldo de carne caliente. Remover suavemente, tapar la cazuela y guisar a fuego suave durante 35 minutos.",
        "usa": [
         "500 ml de caldo de carne suave"
        ],
        "fuego": "suave",
        "min": 35,
        "consejo": "Si durante la cocción ves que la salsa se queda muy seca, añade medio vasito de agua caliente o más caldo."
       },
       {
        "icono": "mezclar",
        "texto": "En un mortero o con la batidora, triturar 1 diente de ajo pelado con 25 g de almendras tostadas y 2 cucharadas del caldo del guiso hasta lograr una pasta completamente suave y sin trocitos duros.",
        "usa": [
         "1 diente de ajo",
         "25 g de almendras tostadas sin sal"
        ],
        "consejo": "Asegúrate de que la almendra quede hecha papilla para evitar riesgos de atragantamiento con el niño."
       },
       {
        "icono": "olla",
        "texto": "Verter la pasta de almendra y ajo en la cazuela, remover para que se disuelva en la salsa y dejar cocer todo destapado a fuego suave durante 5 minutos para que espese.",
        "fuego": "suave",
        "min": 5
       },
       {
        "icono": "emplatar",
        "texto": "Servir el fricandó caliente con pan en la mesa. Para el peque de 4 años, corta la ternera en tiritas muy menudas y sírvele la salsa bien triturada y colada por encima, apartando las setas si no le gusta su textura.",
        "usa": [
         "1 barra de pan (para acompañar)"
        ]
       }
      ]
     }
    ]
   },
   {
    "dia": "Domingo",
    "momento": "Cena",
    "fecha": "2026-12-27",
    "opciones": [
     {
      "id": "crema-tomate-asado-sandwich-queso",
      "titulo": "Crema de tomate con sándwich de queso",
      "subtitulo": "El clásico americano para mojar",
      "cocina": "Americana",
      "imagen": "crema",
      "peques": true,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 35,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 45,
       "proteina": 20,
       "hidratos": 35
      },
      "porque": "Calentita, fácil y muy de domingo por la noche.",
      "truco": "Corta el sándwich en tiras para que las moje en la crema como si fueran cucharas.",
      "etiquetas": [
       "Verdura",
       "Horno",
       "Peques"
      ],
      "foto": "https://images.pexels.com/photos/33706245/pexels-photo-33706245.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "1 kg de tomates maduros (tipo pera o en rama)",
       "1 cebolla mediana (150 g)",
       "1 zanahoria mediana (100 g)",
       "2 cucharadas de aceite de oliva virgen extra (30 ml)",
       "250 ml de caldo de verduras caliente",
       "1 pizca suave de sal",
       "6 rebanadas de pan de molde integral",
       "150 g de queso que funda bien (tipo gouda o havarti rallado)",
       "1 cucharada de mantequilla o aceite (15 g, para dorar)"
      ],
      "pasos": [
       {
        "icono": "horno",
        "texto": "Precalentar el horno a 200 °C con calor arriba y abajo."
       },
       {
        "icono": "cortar",
        "texto": "Lavar 1 kg de tomates y cortarlos por la mitad. Pelar 1 cebolla y 1 zanahoria y cortarlas en rodajas finas (de medio centímetro de grosor).",
        "usa": [
         "1 kg de tomates maduros (tipo pera o en rama)",
         "1 cebolla mediana (150 g)",
         "1 zanahoria mediana (100 g)"
        ]
       },
       {
        "icono": "horno",
        "texto": "Poner los tomates boca arriba, la cebolla y la zanahoria en una bandeja de horno. Regar con 2 cucharadas de aceite de oliva virgen extra y una pizca suave de sal, y hornear a 200 °C arriba y abajo durante 25 minutos.",
        "usa": [
         "2 cucharadas de aceite de oliva virgen extra (30 ml)",
         "1 pizca suave de sal"
        ],
        "min": 25,
        "consejo": "Estarán listos cuando la piel de los tomates esté arrugada y las rodajas de zanahoria blanditas al pincharlas."
       },
       {
        "icono": "mezclar",
        "texto": "Pasar las verduras asadas con todo el jugo que hayan soltado al vaso de la batidora, añadir 250 ml de caldo de verduras caliente y triturar a potencia alta durante 2 minutos hasta que quede una crema homogénea.",
        "usa": [
         "250 ml de caldo de verduras caliente"
        ],
        "min": 2
       },
       {
        "icono": "mezclar",
        "texto": "Pasar la crema triturada por un colador metálico apretando con un cucharón para retirar las pieles y pepitas que hayan quedado, dejando una textura muy fina y suave para el niño."
       },
       {
        "icono": "cortar",
        "texto": "Montar 3 sándwiches repartiendo 150 g de queso rallado entre las 6 rebanadas de pan de molde integral (50 g de queso por sándwich).",
        "usa": [
         "6 rebanadas de pan de molde integral",
         "150 g de queso que funda bien (tipo gouda o havarti rallado)"
        ]
       },
       {
        "icono": "sarten",
        "texto": "Poner media cucharada de mantequilla en una sartén grande a fuego medio-suave. Colocar los sándwiches y dorar durante 3 minutos, presionando con suavidad con una espátula para ayudar a que el queso se funda.",
        "usa": [
         "media cucharada de mantequilla o aceite (7 g, para dorar)"
        ],
        "fuego": "suave",
        "min": 3
       },
       {
        "icono": "sarten",
        "texto": "Añadir la otra media cucharada de mantequilla a la sartén, dar la vuelta a los sándwiches y dorar el otro lado durante 3 minutos más a fuego suave hasta que el pan quede crujiente y el queso completamente derretido.",
        "usa": [
         "media cucharada de mantequilla o aceite (8 g, para dorar)"
        ],
        "fuego": "suave",
        "min": 3
       },
       {
        "icono": "emplatar",
        "texto": "Servir la crema de tomate caliente en platos hondos o tazas. Para el niño de 4 años, corta su sándwich en bastones alargados de 2 cm de ancho para que los use para mojar en la crema y comprueba antes que no queme."
       }
      ]
     },
     {
      "id": "calamares-encebollados-tiernos-guisantes",
      "titulo": "Calamares encebollados con guisantes",
      "subtitulo": "Tiernos y con salsa ligera",
      "cocina": "Española",
      "imagen": "generico",
      "peques": false,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 45,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 45,
       "proteina": 45,
       "hidratos": 10
      },
      "porque": "Un plato de cuchara ligero que deja buen sabor de boca tras la comida del domingo.",
      "truco": "Corta su calamar en trocitos muy pequeños y aplasta un poco los guisantes con el tenedor.",
      "etiquetas": [
       "Marisco",
       "Sartén"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "500 g de calamar limpio",
       "3 cebollas medianas (450 g aprox.)",
       "150 g de guisantes congelados",
       "200 ml de caldo de pescado",
       "3 cucharadas de aceite de oliva virgen extra",
       "1 pizca suave de sal"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Lava bajo el grifo el calamar limpio y sécalo con papel de cocina. Córtalo sobre una tabla en tiras finas de tamaño bocado para que sea muy fácil de masticar.",
        "usa": [
         "500 g de calamar limpio"
        ]
       },
       {
        "icono": "cortar",
        "texto": "Pela las 3 cebollas y córtalas en juliana (tiras finas y alargadas de arriba abajo).",
        "usa": [
         "3 cebollas medianas (450 g aprox.)"
        ]
       },
       {
        "icono": "olla",
        "texto": "Pon una cazuela u olla ancha al fuego con 3 cucharadas de aceite de oliva a fuego medio. Añade la cebolla cortada con una pizca suave de sal.",
        "usa": [
         "3 cebollas medianas (450 g aprox.)",
         "3 cucharadas de aceite de oliva virgen extra",
         "1 pizca suave de sal"
        ],
        "fuego": "medio",
        "min": 2
       },
       {
        "icono": "olla",
        "texto": "Baja a fuego suave y deja pochar la cebolla durante unos 15 minutos, removiendo de vez en cuando, hasta que esté muy blanda, transparente y ligeramente dorada.",
        "fuego": "suave",
        "min": 15,
        "consejo": "Pochar significa cocinar despacio sin que se queme; si ves que toma color muy rápido, baja el fuego al mínimo."
       },
       {
        "icono": "olla",
        "texto": "Añade las tiras de calamar a la cazuela, sube a fuego medio y remueve durante 2 minutos para que cambie de color y se integre con la cebolla.",
        "usa": [
         "500 g de calamar limpio"
        ],
        "fuego": "medio",
        "min": 2
       },
       {
        "icono": "olla",
        "texto": "Vierte los 200 ml de caldo de pescado. Tapa la cazuela, baja a fuego suave y deja guisar despacio durante 20 minutos.",
        "usa": [
         "200 ml de caldo de pescado"
        ],
        "fuego": "suave",
        "min": 20,
        "consejo": "Sabrás que el calamar está listo cuando al pincharlo con un tenedor notes que entra con total suavidad."
       },
       {
        "icono": "olla",
        "texto": "Destapa la cazuela e incorpora directamente los 150 g de guisantes congelados. Remueve suavemente y cocina tapado a fuego suave durante los últimos 6 minutos.",
        "usa": [
         "150 g de guisantes congelados"
        ],
        "fuego": "suave",
        "min": 6
       },
       {
        "icono": "emplatar",
        "texto": "Sirve en platos hondos los calamares con su cebolla tierna y guisantes. Para el niño de 4 años, corta las tiras de calamar en trocitos muy pequeños y aplasta un poco los guisantes con el tenedor para facilitar la deglución."
       }
      ]
     },
     {
      "id": "souffle-queso-espinacas",
      "titulo": "Suflé de queso y espinacas",
      "subtitulo": "Con ensalada de tomate y rúcula",
      "cocina": "Mediterránea",
      "imagen": "generico",
      "peques": false,
      "healthy": false,
      "gourmet": true,
      "airfryer": false,
      "rapida": false,
      "tiempo": 50,
      "dificultad": "Media",
      "raciones": 3,
      "plato": {
       "verdura": 35,
       "proteina": 40,
       "hidratos": 25
      },
      "porque": "Un final de fin de semana especial con huevos, queso y poco más.",
      "truco": "Hornéale el suyo en un molde pequeño y miradlo subir juntos a través del cristal del horno.",
      "etiquetas": [
       "Huevo",
       "Horno",
       "Capricho"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "4 huevos medianos",
       "40 g de mantequilla (y un poco extra para untar los moldes)",
       "40 g de harina de trigo",
       "300 ml de leche entera",
       "100 g de queso gruyer rallado",
       "150 g de espinacas cocidas",
       "2 tomates medianos",
       "50 g de hojas de rúcula",
       "1 cucharada de aceite de oliva virgen extra",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "horno",
        "texto": "Precalienta el horno a 190 °C con calor arriba y abajo. Unta el interior de 3 o 4 moldes individuales tipo ramequín con un poco de mantequilla usando los dedos o un pincel de cocina.",
        "usa": [
         "40 g de mantequilla (y un poco extra para untar los moldes)"
        ]
       },
       {
        "icono": "cortar",
        "texto": "Escurre muy bien las espinacas cocidas apretándolas con las manos o un colador para quitar todo el agua sobrante. Córtalas muy finitas sobre una tabla con un cuchillo.",
        "usa": [
         "150 g de espinacas cocidas"
        ],
        "consejo": "Quitar bien el agua es clave para que el suflé no quede aguado."
       },
       {
        "icono": "mezclar",
        "texto": "Separa con cuidado las 4 claras de las 4 yemas en dos boles diferentes, vigilando que no caiga nada de yema en el bol de las claras.",
        "usa": [
         "4 huevos medianos"
        ]
       },
       {
        "icono": "olla",
        "texto": "En un cazo a fuego suave, derrite los 40 g de mantequilla. Añade los 40 g de harina y remueve con una cuchara de madera durante 1 minuto para cocinarla sin que se dore.",
        "usa": [
         "40 g de mantequilla (y un poco extra para untar los moldes)",
         "40 g de harina de trigo"
        ],
        "fuego": "suave",
        "min": 2
       },
       {
        "icono": "olla",
        "texto": "Vierte los 300 ml de leche poco a poco mientras remueves con unas varillas para evitar grumos. Cocina a fuego medio unos 3 o 4 minutos hasta obtener una bechamel espesa. Retira del fuego y deja templar 5 minutos.",
        "usa": [
         "300 ml de leche entera"
        ],
        "fuego": "medio",
        "min": 4
       },
       {
        "icono": "mezclar",
        "texto": "Añade a la bechamel templada las 4 yemas de huevo una a una removiendo bien, luego los 100 g de queso gruyer rallado, las espinacas bien picadas y una pizca suave de sal. Mezcla todo bien.",
        "usa": [
         "4 huevos medianos",
         "100 g de queso gruyer rallado",
         "150 g de espinacas cocidas",
         "1 pizca de sal"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "Bate las 4 claras a punto de nieve con una batidora de varillas o a mano hasta que formen picos firmes y al dar la vuelta al bol no se caigan.",
        "usa": [
         "4 huevos medianos"
        ],
        "consejo": "El punto de nieve se logra batiendo enérgicamente hasta que las claras parezcan espuma espesa y brillante."
       },
       {
        "icono": "envolver",
        "texto": "Incorpora las claras a la mezcla de bechamel en tres tandas, usando una espátula de cocina y haciendo movimientos suaves y envolventes de abajo a arriba para que no pierda aire."
       },
       {
        "icono": "horno",
        "texto": "Reparte la mezcla en los moldes individuales llenándolos hasta unas tres cuartas partes. Hornea a 190 °C con calor arriba y abajo durante 20-25 minutos sin abrir el horno bajo ningún concepto.",
        "min": 22,
        "consejo": "No abras el horno durante la cocción o el aire frío hará que los suflés se bajen de golpe. Estarán listos cuando hayan subido y se vean dorados y firmes."
       },
       {
        "icono": "cortar",
        "texto": "Lava y corta los 2 tomates en trocitos pequeños, y mézclalos en un bol con los 50 g de rúcula y 1 cucharada de aceite de oliva.",
        "usa": [
         "2 tomates medianos",
         "50 g de hojas de rúcula",
         "1 cucharada de aceite de oliva virgen extra"
        ]
       },
       {
        "icono": "emplatar",
        "texto": "Sirve los suflés de inmediato directamente en sus moldes acompañados de la ensalada de tomate. Para el niño, sirve su molde templado y deja que disfrute viéndolo recién salido del horno; comprueba la temperatura antes de que coma."
       }
      ]
     }
    ]
   }
  ],
  "compra": []
 }
};
