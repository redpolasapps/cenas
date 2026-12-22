// Lo genera scripts/expandir.mjs a partir del plan de Claude. Ver AGENTE.md
window.MENU_DATA = {
  "actualizado": "2026-12-22T05:54:24+01:00",
  "plan": "2026-12-22.json",
  "hoy": {
    "fecha": "2026-12-22",
    "cole": {},
    "consejo": "Hoy no hay cole (vacaciones de Navidad), así que no sé qué ha comido al mediodía: para cenar conviene legumbre, pescado o huevo, con mucha verdura y poco hidrato.",
    "explicacion": "Empiezan las vacaciones y de esta semana solo tengo el menú del lunes, que fue pollo asado con patatas. Por eso las cenas de hoy siguen sumando lo que aún falta: legumbre (albóndigas de garbanzos, ensalada templada de lentejas y unos sloppy joes con lentejas escondidas), pescado blanco con el rape y huevo, siempre con verdura. Y para quien tenga ganas de cocinar, un solomillo ibérico de fiesta.",
    "cenas": [
      {
        "id": "crema-de-coliflor-y-parmesano-con-jamon",
        "titulo": "Crema suave de coliflor y parmesano con taquitos de jamón",
        "subtitulo": "Cremosa, templada y sin sabor fuerte",
        "cocina": "Mediterránea",
        "imagen": "crema",
        "peques": true,
        "healthy": true,
        "gourmet": false,
        "tiempo": 25,
        "dificultad": "Fácil",
        "raciones": 3,
        "plato": {
          "verdura": 60,
          "proteina": 25,
          "hidratos": 15
        },
        "porque": "Una crema suave y ligera de verdura, con jamón para la proteína: perfecta para una noche tranquila de vacaciones.",
        "truco": "Añade un quesito suave o un poco de leche al triturar para que la textura quede como una papilla fina y dulce.",
        "etiquetas": [
          "crema",
          "coliflor",
          "healthy",
          "jamón"
        ],
        "foto": "https://images.pexels.com/photos/19367737/pexels-photo-19367737.jpeg?auto=compress&cs=tinysrgb&w=600",
        "fotoCredito": "Pexels",
        "fotosUrl": "",
        "ingredientes": [
          "500 g de coliflor limpia cortada en ramilletes",
          "1 patata pequeña (100 g)",
          "1 puerro mediano (solo la parte blanca, unos 100 g)",
          "2 cucharadas de aceite de oliva virgen extra",
          "500 ml de caldo de verduras suave",
          "1 pizca de sal",
          "1 quesito suave en porciones",
          "40 g de queso parmesano rallado",
          "60 g de taquitos pequeños de jamón serrano"
        ],
        "pasos": [
          {
            "icono": "lavar",
            "texto": "Lava la coliflor y el puerro bajo el grifo. Pela la patata.",
            "usa": [
              "500 g de coliflor limpia cortada en ramilletes",
              "1 patata pequeña (100 g)",
              "1 puerro mediano (solo la parte blanca, unos 100 g)"
            ]
          },
          {
            "icono": "cortar",
            "texto": "Corta la parte blanca del puerro en rodajas finas y la patata en dados pequeños de unos 2 cm sobre la tabla de cortar.",
            "usa": [
              "1 patata pequeña (100 g)",
              "1 puerro mediano (solo la parte blanca, unos 100 g)"
            ]
          },
          {
            "icono": "olla",
            "texto": "En una olla mediana, calienta 1 cucharada de aceite a fuego suave y pocha el puerro (cocinar despacio sin que tome color oscuro) durante 3 minutos.",
            "usa": [
              "1 cucharada de aceite de oliva virgen extra",
              "1 puerro mediano (solo la parte blanca, unos 100 g)"
            ],
            "fuego": "suave",
            "min": 3
          },
          {
            "icono": "olla",
            "texto": "Añade a la olla los ramilletes de coliflor, la patata troceada, el caldo de verduras suave y la pizca de sal. Tapa y cocina a fuego medio hasta que la verdura esté muy blanda.",
            "usa": [
              "500 g de coliflor limpia cortada en ramilletes",
              "1 patata pequeña (100 g)",
              "500 ml de caldo de verduras suave",
              "1 pizca de sal"
            ],
            "fuego": "medio",
            "min": 15,
            "consejo": "Pincha la patata con la punta de un cuchillo: si entra sin resistencia, ya está lista."
          },
          {
            "icono": "sarten",
            "texto": "Mientras cuece la verdura, pon una sartén pequeña a fuego medio con la otra cucharada de aceite y saltea los taquitos de jamón 2 minutos hasta que cambien de color; resérvalos en un plato.",
            "usa": [
              "1 cucharada de aceite de oliva virgen extra",
              "60 g de taquitos pequeños de jamón serrano"
            ],
            "fuego": "medio",
            "min": 2
          },
          {
            "icono": "mezclar",
            "texto": "Retira la olla del fuego, añade el queso parmesano rallado y el quesito suave, y tritura todo con la batidora de mano hasta lograr una textura muy fina y sin grumos.",
            "usa": [
              "1 quesito suave en porciones",
              "40 g de queso parmesano rallado"
            ],
            "consejo": "Si queda demasiado espesa para el niño, puedes añadir un chorrito de leche tibia para aligerarla."
          },
          {
            "icono": "emplatar",
            "texto": "Sirve la crema tibia en boles y coloca por encima los taquitos de jamón crujiente, picando muy finita la porción que vaya al plato del peque.",
            "usa": [
              "60 g de taquitos pequeños de jamón serrano"
            ]
          }
        ]
      },
      {
        "id": "albondigas-garbanzos-tomate-horno",
        "titulo": "Albóndigas de garbanzos",
        "subtitulo": "Al horno, en salsa de tomate suave",
        "cocina": "Mediterránea",
        "imagen": "garbanzos",
        "peques": true,
        "healthy": false,
        "gourmet": false,
        "airfryer": false,
        "rapida": false,
        "tiempo": 30,
        "dificultad": "Fácil",
        "raciones": 3,
        "plato": {
          "verdura": 40,
          "proteina": 30,
          "hidratos": 30
        },
        "porque": "Legumbre en formato albóndiga, que los peques aceptan bien, para seguir sumando legumbre esta semana.",
        "truco": "Llámalas 'albóndigas mágicas' y que él ayude a hacer las bolitas con las manos.",
        "etiquetas": [
          "Legumbre",
          "Horno"
        ],
        "foto": "",
        "fotoCredito": "",
        "fotosUrl": "",
        "ingredientes": [
          "400 g de garbanzos cocidos (1 bote grande escurrido)",
          "1 zanahoria grande (100 g)",
          "1 huevo M",
          "40 g de pan rallado (3 cucharadas soperas)",
          "1 ramita de perejil fresco picado",
          "1/4 cucharadita de comino molido",
          "1 cebolla mediana (150 g)",
          "400 g de tomate triturado en conserva",
          "3 cucharadas de aceite de oliva virgen extra",
          "200 g de judías verdes redondas",
          "1 pizca de sal"
        ],
        "pasos": [
          {
            "icono": "horno",
            "texto": "Precalienta el horno a 200 ºC con calor arriba y abajo. Cubre la bandeja del horno con papel vegetal para que no se peguen las albóndigas."
          },
          {
            "icono": "cortar",
            "texto": "Lava la zanahoria y con un rallador pásala por el lado fino. Pica la cebolla muy finita con el cuchillo. Pica el perejil fresco.",
            "usa": [
              "1 zanahoria grande (100 g)",
              "1 cebolla mediana (150 g)",
              "1 ramita de perejil fresco picado"
            ]
          },
          {
            "icono": "mezclar",
            "texto": "En un bol grande, pon los garbanzos bien escurridos y chafalos con un tenedor hasta tener una pasta. Añade la zanahoria rallada, el huevo, el pan rallado, el perejil picado, el comino molido y una pizca de sal. Mezcla todo con una cuchara hasta formar una masa homogénea.",
            "usa": [
              "400 g de garbanzos cocidos (1 bote grande escurrido)",
              "1 zanahoria grande (100 g)",
              "1 huevo M",
              "40 g de pan rallado (3 cucharadas soperas)",
              "1 ramita de perejil fresco picado",
              "1/4 cucharadita de comino molido",
              "1 pizca de sal"
            ],
            "consejo": "Si notas la masa demasiado húmeda para formar bolitas, puedes añadir una cucharada extra de pan rallado."
          },
          {
            "icono": "mezclar",
            "texto": "Pídele a tu hijo que se lave las manos y te ayude a hacer las 'albóndigas mágicas'. Coged porciones pequeñas de masa y rodadlas entre las palmas hasta formar unas 12 bolitas del tamaño de una nuez. Id colocándolas en la bandeja de horno."
          },
          {
            "icono": "horno",
            "texto": "Mete la bandeja al horno a 200 ºC durante 15 minutos hasta que las albóndigas estén doraditas por fuera y firmes al tacto.",
            "min": 15
          },
          {
            "icono": "olla",
            "texto": "Mientras se hornean, pon las judías verdes limpias a cocer en una olla pequeña con agua hirviendo y una pizca de sal durante 10 minutos hasta que estén tiernas. Escurre y reserva.",
            "usa": [
              "200 g de judías verdes redondas",
              "1 pizca de sal"
            ],
            "fuego": "medio",
            "min": 10
          },
          {
            "icono": "sarten",
            "texto": "En una sartén grande, echa 2 cucharadas de aceite de oliva y pon a pochar la cebolla (cocinar a fuego suave hasta que esté blandita y transparente). Añade el tomate triturado y una pizca de sal, y cocina a fuego medio 5 minutos moviendo con cuchara de palo.",
            "usa": [
              "1 cebolla mediana (150 g)",
              "400 g de tomate triturado en conserva",
              "2 cucharadas de aceite de oliva virgen extra",
              "1 pizca de sal"
            ],
            "fuego": "medio",
            "min": 5,
            "consejo": "Tapa la sartén si el tomate salpica al hervir."
          },
          {
            "icono": "sarten",
            "texto": "Saca las albóndigas del horno e introdúcelas con cuidado en la sartén con la salsa de tomate. Cocina todo junto a fuego suave 5 minutos para que absorban el sabor.",
            "fuego": "suave",
            "min": 5
          },
          {
            "icono": "emplatar",
            "texto": "Sirve las albóndigas bañadas en salsa junto a las judías verdes. Para la ración del niño, preséntalas como 'albóndigas mágicas', ponle 3 o 4 bolitas con salsa suave y las judías verdes cortadas en trocitos pequeños fáciles de pinchar."
          }
        ]
      },
      {
        "id": "brochetas-rape-calabacin-airfryer-yogur",
        "titulo": "Brochetas de rape y calabacín en air fryer",
        "subtitulo": "Con salsa de yogur y limón",
        "cocina": "Mediterránea",
        "imagen": "pescado",
        "peques": false,
        "healthy": true,
        "gourmet": false,
        "airfryer": true,
        "rapida": false,
        "tiempo": 25,
        "dificultad": "Fácil",
        "raciones": 3,
        "plato": {
          "verdura": 50,
          "proteina": 42,
          "hidratos": 8
        },
        "porque": "Pescado blanco sin espinas y verdura, casi sin hidrato, para sumar pescado a la semana.",
        "truco": "Sácale los tacos de la brocheta en el plato y que los moje en la salsa de yogur como si fuera un juego.",
        "etiquetas": [
          "Pescado",
          "Air fryer"
        ],
        "foto": "",
        "fotoCredito": "",
        "fotosUrl": "",
        "ingredientes": [
          "450 g de cola de rape limpia (sin piel ni espinas)",
          "1 calabacín mediano (unos 200 g)",
          "1 pimiento rojo mediano (unos 150 g)",
          "1 limón entero (para zumo)",
          "2 cucharadas de aceite de oliva virgen extra",
          "1/2 cucharadita de pimentón dulce",
          "1 yogur natural sin azúcar (125 g)",
          "1 cucharadita de perejil fresco o eneldo picado",
          "150 g de lechuga limpia variada",
          "1 zanahoria mediana (unos 80 g)",
          "1 pizca de sal"
        ],
        "pasos": [
          {
            "icono": "cortar",
            "texto": "Revisa bien los 450 g de rape pasando los dedos para asegurar que no quede ninguna espina ni restos de telilla blanca. Córtalo con un cuchillo afilado en dados de unos 3 cm de grosor.",
            "usa": [
              "450 g de cola de rape limpia (sin piel ni espinas)"
            ]
          },
          {
            "icono": "mezclar",
            "texto": "Coloca los dados de pescado en un bol hondo. Añade 1 cucharada de aceite de oliva virgen extra, el zumo de medio limón, media cucharadita de pimentón dulce y una pizca ligera de sal; remueve bien y deja reposar 10 minutos para que coja sabor.",
            "usa": [
              "1 cucharada de aceite de oliva virgen extra",
              "1/2 limón entero (para zumo)",
              "1/2 cucharadita de pimentón dulce",
              "1 pizca de sal"
            ],
            "min": 10
          },
          {
            "icono": "cortar",
            "texto": "Enciende la freidora de aire y precaliéntala a 190 °C durante 3 minutos. Lava el calabacín y el pimiento rojo; corta el calabacín en rodajas gruesas de 1,5 cm y el pimiento en cuadrados de unos 3 cm.",
            "usa": [
              "1 calabacín mediano (unos 200 g)",
              "1 pimiento rojo mediano (unos 150 g)"
            ],
            "min": 3,
            "consejo": "Corta las verduras de un tamaño similar al pescado para que todo se cocine al mismo tiempo."
          },
          {
            "icono": "mezclar",
            "texto": "Ensarta en brochetas cortas (adecuadas al tamaño de tu cesta) alternando un trozo de pimiento, un taco de rape marinado y una rodaja de calabacín hasta completar unas 4 o 6 brochetas."
          },
          {
            "icono": "airfryer",
            "texto": "Coloca las brochetas dentro del cestillo de la air fryer en una sola capa sin amontonar y cocínalas a 190 °C durante 10 a 12 minutos, dándoles la vuelta a mitad del tiempo (hacia el minuto 6) para que se doren de forma pareja.",
            "min": 11,
            "consejo": "Sabrás que el rape está en su punto cuando pase de translúcido a blanco opaco y se separe fácilmente con un tenedor."
          },
          {
            "icono": "mezclar",
            "texto": "Prepara la salsa vertiendo en un cuenco pequeño 1 yogur natural, el zumo del medio limón restante y 1 cucharadita de perejil picado, batiendo con una cuchara hasta obtener una crema homogénea.",
            "usa": [
              "1 yogur natural sin azúcar (125 g)",
              "1/2 limón entero (para zumo)",
              "1 cucharadita de perejil fresco o eneldo picado"
            ]
          },
          {
            "icono": "mezclar",
            "texto": "Pela y ralla la zanahoria con un rallador de cocina; ponla en una ensaladera junto con los 150 g de lechuga limpia y alíñala con 1 cucharada de aceite de oliva virgen extra.",
            "usa": [
              "1 zanahoria mediana (unos 80 g)",
              "150 g de lechuga limpia variada",
              "1 cucharada de aceite de oliva virgen extra"
            ]
          },
          {
            "icono": "emplatar",
            "texto": "Sirve las brochetas recién hechas junto a la ensalada y el cuenco de salsa. Para el niño de 4 años, retira los trozos del palo de la brocheta, déjalos en su plato y anímale a mojar los dados de pescado y verdura directamente en la salsa de yogur.",
            "consejo": "Quitar el pincho antes de dárselo al niño evita cualquier riesgo de pinchazo involuntario."
          }
        ]
      },
      {
        "id": "ensalada-templada-lentejas-pimiento-huevo",
        "titulo": "Ensalada templada de lentejas con pimiento asado y huevo",
        "subtitulo": "Con zanahoria, pepino y vinagreta suave",
        "cocina": "Mediterránea",
        "imagen": "garbanzos",
        "peques": false,
        "healthy": true,
        "gourmet": false,
        "airfryer": false,
        "rapida": false,
        "tiempo": 20,
        "dificultad": "Fácil",
        "raciones": 3,
        "plato": {
          "verdura": 45,
          "proteina": 35,
          "hidratos": 20
        },
        "porque": "Legumbre y huevo juntos, con mucha verdura y sin pan, pasta ni patata.",
        "truco": "Sírvele las lentejas templadas con el huevo picado por encima como si fuera 'nieve' y la verdura en trocitos muy pequeños.",
        "etiquetas": [
          "Legumbre",
          "Huevo",
          "Sartén"
        ],
        "foto": "",
        "fotoCredito": "",
        "fotosUrl": "",
        "ingredientes": [
          "400 g de lentejas cocidas en conserva (1 bote escurrido)",
          "3 huevos medianos",
          "1/2 cebolleta fresca (unos 50 g)",
          "2 pimientos rojos asados en conserva (unos 150 g)",
          "1 zanahoria mediana (unos 80 g)",
          "1/2 pepino mediano (unos 100 g)",
          "3 cucharadas de aceite de oliva virgen extra",
          "1 cucharadita de vinagre de manzana suave",
          "1 pizca de sal"
        ],
        "pasos": [
          {
            "icono": "olla",
            "texto": "Pon los 3 huevos en un cazo pequeño cubiertos con agua fría; lleva a ebullición a fuego medio y, cuando el agua empiece a hervir con fuerza, cuenta exactamente 10 minutos de cocción.",
            "usa": [
              "3 huevos medianos"
            ],
            "fuego": "medio",
            "min": 10,
            "consejo": "Al terminar los 10 minutos, pásalos enseguida a un bol con agua muy fría para frenar la cocción y pelarlos más fácilmente."
          },
          {
            "icono": "lavar",
            "texto": "Vuelca las lentejas en un colador grande y lávalas bajo el grifo con agua fría hasta que deje de salir espuma del líquido de conserva; déjalas escurrir bien un par de minutos.",
            "usa": [
              "400 g de lentejas cocidas en conserva (1 bote escurrido)"
            ]
          },
          {
            "icono": "cortar",
            "texto": "Pela y pica la media cebolleta en trocitos muy pequeños. Pela la zanahoria y rállala con la parte fina del rallador. Pela el medio pepino y córtalo en dados diminutos de medio centímetro.",
            "usa": [
              "1/2 cebolleta fresca (unos 50 g)",
              "1 zanahoria mediana (unos 80 g)",
              "1/2 pepino mediano (unos 100 g)"
            ]
          },
          {
            "icono": "cortar",
            "texto": "Saca los 2 pimientos asados del bote, escúrrelos sobre una tabla y córtalos en tiras finas de unos 2 o 3 cm de largo para que sean fáciles de masticar.",
            "usa": [
              "2 pimientos rojos asados en conserva (unos 150 g)"
            ]
          },
          {
            "icono": "sarten",
            "texto": "Calienta 1 cucharada de aceite de oliva en una sartén amplia a fuego medio. Añade la cebolleta picada y sofríela (cocinar suavemente hasta que quede transparente y tierna) durante 2 minutos; incorpora las lentejas escurridas y remueve todo junto durante 3 o 4 minutos para que tomen calor.",
            "usa": [
              "1 cucharada de aceite de oliva virgen extra"
            ],
            "fuego": "medio",
            "min": 4
          },
          {
            "icono": "cortar",
            "texto": "Pela los huevos ya templados y pícalos finos sobre la tabla de cortar utilizando un cuchillo."
          },
          {
            "icono": "mezclar",
            "texto": "Prepara la vinagreta en una taza batiendo con un tenedor 2 cucharadas de aceite de oliva virgen extra, 1 cucharadita de vinagre suave de manzana y una pizca de sal hasta que espese un poco.",
            "usa": [
              "2 cucharadas de aceite de oliva virgen extra",
              "1 cucharadita de vinagre de manzana suave",
              "1 pizca de sal"
            ]
          },
          {
            "icono": "emplatar",
            "texto": "Pasa las lentejas templadas a una fuente y mézclalas con las tiras de pimiento, la zanahoria rallada, el pepino y la vinagreta. Para el niño, sírvele su ración templada y esparce el huevo picado por encima como si fuera nieve sobre la verdura."
          }
        ]
      },
      {
        "id": "sloppy-joes-pavo-lentejas-panecillo",
        "titulo": "Sloppy joes de pavo y lentejas",
        "subtitulo": "En panecillo con ensalada de col y zanahoria",
        "cocina": "Americana",
        "imagen": "hamburguesa",
        "peques": true,
        "healthy": false,
        "gourmet": false,
        "airfryer": false,
        "rapida": false,
        "tiempo": 30,
        "dificultad": "Fácil",
        "raciones": 3,
        "plato": {
          "verdura": 35,
          "proteina": 35,
          "hidratos": 30
        },
        "porque": "Un capricho americano casero con lentejas y verdura escondidas en la salsa: legumbre sin que se note.",
        "truco": "Tritura la verdura en la salsa y deja que él monte su panecillo con una cuchara.",
        "etiquetas": [
          "Pavo",
          "Legumbre",
          "Sartén",
          "Americano"
        ],
        "foto": "https://images.unsplash.com/photo-1584946763491-4b3f703b0bd3?ixid=M3wxMTQxMzk5fDB8MXxzZWFyY2h8NHx8c2xvcHB5JTIwam9lJTIwc2FuZHdpY2h8ZW58MXwwfHx8MTc5NzkxNTE5M3ww&ixlib=rb-4.1.0&fm=jpg&q=70&w=600&h=400&fit=crop",
        "fotoCredito": "The Fry Family Food Co. / Unsplash",
        "fotosUrl": "",
        "ingredientes": [
          "300 g de carne picada de pavo",
          "200 g de lentejas cocidas en conserva (escurridas)",
          "1 cebolla mediana (unos 120 g)",
          "2 zanahorias medianas (unos 160 g en total)",
          "1/2 pimiento rojo (unos 70 g)",
          "300 g de tomate triturado en conserva",
          "1 cucharada de ketchup (unos 15 g)",
          "1 cucharadita de pimentón dulce",
          "2 cucharadas de aceite de oliva virgen extra",
          "150 g de col blanca (repollo)",
          "1 yogur natural sin azúcar (125 g)",
          "4 panecillos pequeños redondos suaves",
          "1 pizca de sal"
        ],
        "pasos": [
          {
            "icono": "cortar",
            "texto": "Pela la cebolla y 1 zanahoria. Lava el medio pimiento rojo y retira las semillas y partes blancas del interior; pica las tres verduras con el cuchillo en daditos lo más pequeños posible.",
            "usa": [
              "1 cebolla mediana (unos 120 g)",
              "1 zanahoria mediana (unos 80 g)",
              "1/2 pimiento rojo (unos 70 g)"
            ]
          },
          {
            "icono": "sarten",
            "texto": "Calienta 2 cucharadas de aceite de oliva en una sartén grande a fuego medio. Añade la cebolla, la zanahoria y el pimiento picados, y sofríelos durante 5 minutos removiendo con frecuencia hasta que la verdura esté tierna y no cruja.",
            "usa": [
              "2 cucharadas de aceite de oliva virgen extra"
            ],
            "fuego": "medio",
            "min": 5
          },
          {
            "icono": "sarten",
            "texto": "Incorpora los 300 g de carne picada de pavo a la sartén; sube ligeramente a fuego medio-fuerte y cocínala durante 4 minutos rompiendo los trozos grandes con una cuchara de madera hasta que cambie de color rosado a blanquecino.",
            "usa": [
              "300 g de carne picada de pavo"
            ],
            "fuego": "medio",
            "min": 4
          },
          {
            "icono": "mezclar",
            "texto": "Coloca los 200 g de lentejas cocidas escurridas en un plato hondo y aplástalas con la ayuda de un tenedor hasta formar una pasta rugosa antes de añadirlas a la sartén.",
            "usa": [
              "200 g de lentejas cocidas en conserva (escurridas)"
            ]
          },
          {
            "icono": "mezclar",
            "texto": "Añade a la sartén las lentejas chafadas, los 300 g de tomate triturado, 1 cucharada de ketchup, 1 cucharadita de pimentón dulce y una pizca suave de sal; remueve bien todo.",
            "usa": [
              "300 g de tomate triturado en conserva",
              "1 cucharada de ketchup (unos 15 g)",
              "1 cucharadita de pimentón dulce",
              "1 pizca de sal"
            ]
          },
          {
            "icono": "sarten",
            "texto": "Baja a fuego suave y deja cocer la mezcla destapada durante 10 minutos, removiendo de vez en cuando, hasta que el tomate reduzca y quede una salsa espesa y jugosa sin líquido suelto.",
            "fuego": "suave",
            "min": 10,
            "consejo": "Para los niños que rechacen ver trocitos de verdura, puedes pasar unas cucharadas de este guiso por la batidora y volver a integrarlo."
          },
          {
            "icono": "mezclar",
            "texto": "Corta la col blanca en juliana (tiras finísimas como hilos) y ralla la otra zanahoria. En un cuenco, mezcla ambas verduras con el yogur natural para formar una ensalada fresca y suave.",
            "usa": [
              "150 g de col blanca (repollo)",
              "1 zanahoria mediana (unos 80 g)",
              "1 yogur natural sin azúcar (125 g)"
            ]
          },
          {
            "icono": "sarten",
            "texto": "Corta los 4 panecillos por la mitad y tuéstalos durante 1 o 2 minutos en una tostadora o sartén limpia para que no se ablanden con la salsa.",
            "usa": [
              "4 panecillos pequeños redondos suaves"
            ],
            "min": 2
          },
          {
            "icono": "emplatar",
            "texto": "Rellena los panecillos con dos o tres cucharadas colmadas del relleno caliente de pavo y lentejas, y acompáñalos con la ensalada de col. Para el niño, déjale la base de su panecillo abierta para que él mismo lo rellene con una cuchara a modo de juego."
          }
        ],
        "fotoAutorUrl": "https://unsplash.com/@fryfamilyfoodco?utm_source=cenas_en_casa&utm_medium=referral",
        "fotoFuenteUrl": "https://unsplash.com/?utm_source=cenas_en_casa&utm_medium=referral"
      },
      {
        "id": "solomillo-iberico-mostaza-miel-pure-chirivia",
        "titulo": "Solomillo ibérico glaseado con mostaza y miel",
        "subtitulo": "Con puré de chirivía y judías verdes",
        "cocina": "Española",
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
          "verdura": 40,
          "proteina": 35,
          "hidratos": 25
        },
        "porque": "Un plato de fiesta para estos días de Navidad: carne jugosa, un glaseado brillante y un puré suave y dulce.",
        "truco": "Al niño sírvele los medallones sin glaseado (o con muy poco) y el puré en un montoncito con forma de nube.",
        "etiquetas": [
          "Cerdo ibérico",
          "Horno",
          "Capricho"
        ],
        "foto": "",
        "fotoCredito": "",
        "fotosUrl": "",
        "ingredientes": [
          "1 solomillo de cerdo ibérico (unos 500 g)",
          "3 chirivías medianas (unos 300 g)",
          "1 patata pequeña (unos 100 g)",
          "250 g de judías verdes redondas",
          "1 diente de ajo",
          "1 cucharada de mostaza suave (sin grano, 15 g)",
          "1 cucharada de miel (20 g)",
          "3 cucharadas de aceite de oliva virgen extra (30 ml)",
          "15 g de mantequilla",
          "50 ml de leche entera",
          "1 pizca de sal"
        ],
        "pasos": [
          {
            "icono": "cortar",
            "texto": "Precalienta el horno a 180 °C con calor arriba y abajo. Pela las chirivías y la patata, y córtalas en dados medianos (de unos 2 o 3 centímetros) para que se cocinen más rápido.",
            "usa": [
              "3 chirivías medianas (unos 300 g)",
              "1 patata pequeña (unos 100 g)"
            ]
          },
          {
            "icono": "olla",
            "texto": "Mete los trozos de chirivía y patata en una olla, cúbrelos totalmente con agua y añade una pizca muy pequeña de sal. Pon la olla a fuego medio y deja que hierva durante 20 minutos.",
            "usa": [
              "1 pizca de sal"
            ],
            "fuego": "medio",
            "min": 20,
            "consejo": "Para comprobar que están listas, pínchalas con la punta de un cuchillo: debe entrar con total suavidad sin hacer fuerza."
          },
          {
            "icono": "olla",
            "texto": "Lava las judías verdes y córtales las puntas con una tijera o cuchillo. Ponlas en otra olla con agua hirviendo a fuego fuerte durante 8 minutos. Después, escúrrelas y resérvalas.",
            "usa": [
              "250 g de judías verdes redondas"
            ],
            "fuego": "fuerte",
            "min": 8
          },
          {
            "icono": "mezclar",
            "texto": "Prepara el glaseado: en un vasito o cuenco pequeño, mezcla la mostaza suave, la miel y una cucharada de aceite de oliva virgen extra. Remueve con una cucharita hasta que quede una salsa brillante y bien unida.",
            "usa": [
              "1 cucharada de mostaza suave (sin grano, 15 g)",
              "1 cucharada de miel (20 g)",
              "1 cucharada de aceite de oliva virgen extra"
            ]
          },
          {
            "icono": "sarten",
            "texto": "Pon una sartén amplia a fuego fuerte con una cucharada de aceite. Cuando esté bien caliente, coloca el solomillo entero y dóralo (séllalo) durante 1 minuto por cada uno de sus cuatro lados para que quede bien cerrado y no pierda sus jugos.",
            "usa": [
              "1 solomillo de cerdo ibérico (unos 500 g)",
              "1 cucharada de aceite de oliva virgen extra"
            ],
            "fuego": "fuerte",
            "min": 4
          },
          {
            "icono": "horno",
            "texto": "Pasa el solomillo a una bandeja de horno y píntalo por encima con la salsa de mostaza y miel con la ayuda de una cuchara o pincel. Hornea a 180 °C (con calor arriba y abajo) durante 12-15 minutos.",
            "min": 14,
            "consejo": "Al sacarlo del horno, déjalo reposar 5 minutos tapado con un plato o papel antes de cortarlo; así la carne se mantendrá muy jugosa."
          },
          {
            "icono": "mezclar",
            "texto": "Escurre el agua de la chirivía y la patata. Añade a la misma olla la mantequilla y la leche, y tritúralo todo con la batidora de mano hasta lograr un puré fino, cremoso y sin grumos.",
            "usa": [
              "15 g de mantequilla",
              "50 ml de leche entera"
            ]
          },
          {
            "icono": "sarten",
            "texto": "Pela el diente de ajo y córtalo en láminas finas. Calienta una cucharada de aceite en una sartén a fuego medio, echa el ajo durante 1 minuto y añade las judías verdes cocidas para saltearlas durante 2 minutos más.",
            "usa": [
              "1 diente de ajo",
              "1 cucharada de aceite de oliva virgen extra"
            ],
            "fuego": "medio",
            "min": 3,
            "consejo": "Vigila el ajo de cerca: si se pone demasiado dorado o marrón, amargará el salteado."
          },
          {
            "icono": "emplatar",
            "texto": "Corta el solomillo en medallones. Sirve en la base de los platos el puré de chirivía, coloca los medallones encima, acompaña con las judías salteadas y vierte los jugos de la bandeja sobre la carne. Para el niño, sirve el puré formando un montoncito con forma de nube y sus medallones limpios de glaseado cortaditos en bocados pequeños."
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
