// Lo genera scripts/expandir.mjs a partir del plan de Claude. Ver AGENTE.md
window.MENU_DATA = {
 "actualizado": "2026-12-27T06:11:17+01:00",
 "plan": "2026-12-27.json",
 "hoy": {
  "fecha": "2026-12-27",
  "cole": {},
  "consejo": "Hoy es domingo y no hay cole; si a mediodía ha habido carne (albóndigas, costillas o fricandó), conviene cenar pescado, legumbre o verdura, ligero y con poco hidrato.",
  "explicacion": "Es domingo de vacaciones, así que hoy no contamos el equilibrio del cole. Están las dos cenas del plan del fin de semana (la crema de tomate con sándwich de queso para el peque y el suflé de capricho) y cuatro nuevas para compensar la comida de domingo: merluza con samfaina y barquitas de berenjena con atún para cenar ligero con pescado, un empedrat templado de alubias muy de aquí y una crema de brócoli con quesito que el niño se toma sin protestar.",
  "cenas": [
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
    "porque": "Es la cena de domingo del plan del fin de semana y un formato que al peque le encanta.",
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
    "id": "merluza-samfaina-suave-horno",
    "titulo": "Merluza con samfaina suave",
    "subtitulo": "Pisto catalán de berenjena, calabacín y pimiento",
    "cocina": "Española",
    "imagen": "pescado",
    "peques": false,
    "healthy": true,
    "gourmet": false,
    "airfryer": false,
    "rapida": false,
    "tiempo": 30,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 55,
     "proteina": 40,
     "hidratos": 5
    },
    "porque": "Pescado blanco con mucha verdura y casi sin hidrato, justo lo que pide una cena después de la comida de domingo.",
    "truco": "Tritúrale un par de cucharadas de samfaina como salsa y pon encima la merluza en lascas.",
    "etiquetas": [
     "Pescado",
     "Sartén",
     "Horno",
     "Healthy"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "500 g de lomos de merluza sin piel ni espinas",
     "1 cebolla mediana (150 g)",
     "1 pimiento rojo pequeño (100 g)",
     "1 berenjena pequeña (150 g)",
     "1 calabacín pequeño (150 g)",
     "200 g de tomate triturado",
     "3 cucharadas de aceite de oliva virgen extra",
     "1 pizca de sal"
    ],
    "pasos": [
     {
      "icono": "horno",
      "texto": "Enciende el horno a 200 °C con calor arriba y abajo para que esté caliente cuando toque hornear el pescado."
     },
     {
      "icono": "cortar",
      "texto": "Pela la cebolla. Lava el pimiento, la berenjena y el calabacín (no hace falta pelarlo). Corta todas las verduras en daditos muy pequeños, de medio centímetro.",
      "usa": [
       "1 cebolla mediana (150 g)",
       "1 pimiento rojo pequeño (100 g)",
       "1 berenjena pequeña (150 g)",
       "1 calabacín pequeño (150 g)"
      ],
      "consejo": "Cortarlas pequeñas ayuda a que se cocinen antes y queden muy suaves para el niño."
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén amplia a fuego medio-suave con el aceite de oliva. Añade la cebolla, el pimiento, la berenjena, el calabacín y una pizca suave de sal. Cocina removiendo de vez en cuando durante unos 15 o 18 minutos hasta que todo esté muy tierno y blandito (pochar).",
      "usa": [
       "3 cucharadas de aceite de oliva virgen extra",
       "1 pizca de sal"
      ],
      "fuego": "suave",
      "min": 16,
      "consejo": "Si notas que se doran demasiado rápido o se pegan, baja el fuego un punto y tapa la sartén."
     },
     {
      "icono": "sarten",
      "texto": "Añade el tomate triturado a la sartén, mezcla bien con las verduras y deja cocinar todo junto a fuego medio-suave durante 5 minutos para que espese.",
      "usa": [
       "200 g de tomate triturado"
      ],
      "fuego": "suave",
      "min": 5
     },
     {
      "icono": "horno",
      "texto": "Pasa la samfaina al fondo de una fuente apta para horno. Coloca encima los lomos de merluza limpios, asegurándote de que no tengan ninguna espina.",
      "usa": [
       "500 g de lomos de merluza sin piel ni espinas"
      ],
      "consejo": "Pasa los dedos por la merluza para comprobar al tacto que no queda ninguna espina oculta."
     },
     {
      "icono": "horno",
      "texto": "Mete la fuente en el horno precalentado a 200 °C con calor arriba y abajo durante 8 a 10 minutos.",
      "min": 9,
      "consejo": "Sabrás que el pescado está listo si al pinchar con un tenedor la carne se separa sola en lascas blancas y jugosas."
     },
     {
      "icono": "emplatar",
      "texto": "Para los mayores, sirve la samfaina con un lomo de merluza encima. Para el niño de 4 años, tritura con la batidora 2 o 3 cucharadas de samfaina hasta formar una salsa suave, y desmenuza su ración de merluza en lasquitas sin espinas sobre la salsa."
     }
    ]
   },
   {
    "id": "barquitas-berenjena-atun-tomate-airfryer",
    "titulo": "Barquitas de berenjena con atún",
    "subtitulo": "Gratinadas en air fryer con tomate y mozzarella",
    "cocina": "Mediterránea",
    "imagen": "generico",
    "peques": true,
    "healthy": true,
    "gourmet": false,
    "airfryer": true,
    "rapida": false,
    "tiempo": 30,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 50,
     "proteina": 40,
     "hidratos": 10
    },
    "porque": "Verdura y pescado en un formato divertido, sin apenas hidrato.",
    "truco": "Que él rellene las barquitas con la cuchara y ponga la mozzarella por encima.",
    "etiquetas": [
     "Pescado",
     "Air fryer",
     "Verdura",
     "Healthy"
    ],
    "foto": "https://images.pexels.com/photos/29040190/pexels-photo-29040190.jpeg?auto=compress&cs=tinysrgb&w=600",
    "fotoCredito": "Pexels",
    "fotosUrl": "",
    "ingredientes": [
     "2 berenjenas medianas (unos 500 g en total)",
     "2 cucharaditas de aceite de oliva virgen extra",
     "1 cebolla pequeña (80 g)",
     "2 latas de atún en aceite de oliva o al natural (120 g escurridas)",
     "4 cucharadas de tomate frito suave (60 g)",
     "60 g de queso mozzarella rallado"
    ],
    "pasos": [
     {
      "icono": "cortar",
      "texto": "Lava las berenjenas, sécalas y córtalas por la mitad a lo largo. Haz cortes en la pulpa en forma de cuadrícula con la punta del cuchillo, con cuidado de no romper la piel exterior.",
      "usa": [
       "2 berenjenas medianas (unos 500 g en total)"
      ]
     },
     {
      "icono": "airfryer",
      "texto": "Pinta la carne de las berenjenas con una cucharadita de aceite de oliva. Colócalas en la cesta de la freidora de aire con la pulpa hacia arriba y cocínalas a 180 °C durante 13 minutos.",
      "usa": [
       "1 cucharadita de aceite de oliva virgen extra"
      ],
      "min": 13,
      "consejo": "Estarán listas cuando pinches el centro con un tenedor y la carne se sienta completamente blanda."
     },
     {
      "icono": "sarten",
      "texto": "Mientras tanto, pica la cebolla muy finita. Pon una sartén a fuego medio con la otra cucharadita de aceite y pocha la cebolla (cocínala despacio hasta que quede transparente y blanda) durante unos 5 minutos.",
      "usa": [
       "1 cebolla pequeña (80 g)",
       "1 cucharadita de aceite de oliva virgen extra"
      ],
      "fuego": "medio",
      "min": 5
     },
     {
      "icono": "cortar",
      "texto": "Saca las berenjenas de la air fryer con cuidado de no quemarte. Con una cuchara sopera, retira la pulpa dejando un borde fino para que las pieles mantengan su forma de 'barquita'.",
      "consejo": "Deja enfriar 2 minutos antes de manipularlas para no quemarte los dedos."
     },
     {
      "icono": "mezclar",
      "texto": "Pica la pulpa que has sacado sobre una tabla. En un bol, mézclala con la cebolla pochada, las dos latas de atún bien escurridas y las 4 cucharadas de tomate frito suave.",
      "usa": [
       "2 latas de atún en aceite de oliva o al natural (120 g escurridas)",
       "4 cucharadas de tomate frito suave (60 g)"
      ]
     },
     {
      "icono": "mezclar",
      "texto": "Rellena los huecos de las barquitas con la mezcla de atún y verdura usando una cuchara. Cubre cada barquita con la mozzarella rallada.",
      "usa": [
       "60 g de queso mozzarella rallado"
      ],
      "consejo": "¡Aquí puede ayudarte el peque! Le encantará rellenar los barquitos y espolvorear el queso por encima."
     },
     {
      "icono": "airfryer",
      "texto": "Coloca las barquitas rellenas en la cesta de la air fryer sin amontonarlas y cocínalas a 180 °C durante 5 o 6 minutos.",
      "min": 6,
      "consejo": "Estarán listas cuando el queso esté completamente fundido y con un bonito tono dorado."
     },
     {
      "icono": "emplatar",
      "texto": "Saca las barquitas de la freidora con ayuda de una espátula. Para el niño, puedes cortarle su barquita en bocaditos templados y fáciles de pinchar con el tenedor."
     }
    ]
   },
   {
    "id": "empedrat-templado-alubias-huevo-pimiento",
    "titulo": "Empedrat templado de alubias",
    "subtitulo": "Con huevo duro, pimiento asado y tomate",
    "cocina": "Española",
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
     "verdura": 45,
     "proteina": 35,
     "hidratos": 20
    },
    "porque": "Legumbre ligera, sin carne, para equilibrar el domingo con algo muy de aquí.",
    "truco": "Sírvele las alubias, el huevo y el pimiento en montoncitos separados en el plato para que elija.",
    "etiquetas": [
     "Legumbre",
     "Huevo",
     "Verdura"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "2 botes de alubias blancas cocidas (800 g peso escurrido)",
     "3 huevos medianos",
     "150 g de pimiento rojo asado en tiras (de bote o conserva)",
     "1 tomate maduro mediano (120 g)",
     "1/2 cebolleta pequeña (40 g)",
     "40 g de aceitunas negras sin hueso",
     "3 cucharadas de aceite de oliva virgen extra",
     "1 cucharadita de vinagre suave de manzana",
     "1 pizca de sal"
    ],
    "pasos": [
     {
      "icono": "olla",
      "texto": "Pon un cazo con agua a calentar a fuego fuerte. Cuando rompa a hervir, introduce los 3 huevos con cuidado y cuécelos durante 10 minutos a fuego medio. Al terminar, refréscalos bajo el grifo con agua fría y pélalos.",
      "usa": [
       "3 huevos medianos"
      ],
      "fuego": "medio",
      "min": 10,
      "consejo": "Ponerlos bajo agua fría corta la cocción enseguida y hace que la cáscara salga con mucha facilidad."
     },
     {
      "icono": "lavar",
      "texto": "Vuelca los botes de alubias en un escurridor y lávalas bajo el grifo con agua fría para quitarles el líquido de conserva. Deja que escurran bien el agua.",
      "usa": [
       "2 botes de alubias blancas cocidas (800 g peso escurrido)"
      ]
     },
     {
      "icono": "cortar",
      "texto": "Pela el tomate maduro y córtalo en daditos pequeños. Pica la cebolleta muy fina. Corta las aceitunas negras sin hueso en rodajitas o trozos pequeños, asegurándote de que no quede ningún fragmento duro.",
      "usa": [
       "1 tomate maduro mediano (120 g)",
       "1/2 cebolleta pequeña (40 g)",
       "40 g de aceitunas negras sin hueso"
      ],
      "consejo": "Para los niños de 4 años es esencial trocear bien las aceitunas para evitar cualquier atragantamiento."
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén grande a fuego suave con 1 cucharada de aceite de oliva. Añade las alubias bien escurridas y remueve despacio durante 2 o 3 minutos solo para que pierdan el frío y se templen.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra"
      ],
      "fuego": "suave",
      "min": 3,
      "consejo": "Remueve con suavidad para que las alubias no se rompan ni se hagan puré."
     },
     {
      "icono": "mezclar",
      "texto": "Pasa las alubias templadas a una ensaladera amplia. Añade las tiras de pimiento rojo asado, el tomate en dados, la cebolleta picada y las aceitunas troceadas.",
      "usa": [
       "150 g de pimiento rojo asado en tiras (de bote o conserva)"
      ]
     },
     {
      "icono": "mezclar",
      "texto": "En un vasito, mezcla las 2 cucharadas restantes de aceite de oliva, la cucharadita de vinagre suave y una pizca de sal. Vierte el aliño sobre la ensalada templada y mezcla todo con suavidad.",
      "usa": [
       "2 cucharadas de aceite de oliva virgen extra",
       "1 cucharadita de vinagre suave de manzana",
       "1 pizca de sal"
      ]
     },
     {
      "icono": "cortar",
      "texto": "Corta los huevos cocidos en cuatro cuartos a lo largo."
     },
     {
      "icono": "emplatar",
      "texto": "Para los platos de los mayores, reparte la ensalada con los cuartos de huevo por encima. Para el niño de 4 años, sirve en su plato tres montoncitos separados: uno de alubias templadas, otro de huevo en trocitos y otro de tiras tiernas de pimiento asado."
     }
    ]
   },
   {
    "id": "crema-brocoli-puerro-quesito-york",
    "titulo": "Crema de brócoli y puerro con quesito",
    "subtitulo": "Con taquitos de jamón york",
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
     "verdura": 65,
     "proteina": 25,
     "hidratos": 10
    },
    "porque": "Mucha verdura en una crema suave y reconfortante, con un poco de proteína.",
    "truco": "Que él eche los taquitos de york por encima y lo haga 'nevar' con un poco de queso rallado.",
    "etiquetas": [
     "Verdura",
     "Olla",
     "Peques",
     "Healthy"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "1 brócoli grande (500 g)",
     "1 puerro (120 g)",
     "1 patata pequeña (100 g)",
     "600 ml de caldo de verduras bajo en sal",
     "1 pizca pequeña de sal",
     "3 quesitos en porciones (45 g)",
     "2 cucharadas de aceite de oliva virgen extra (20 ml)",
     "100 g de jamón york en taquitos pequeños",
     "20 g de queso rallado suave"
    ],
    "pasos": [
     {
      "icono": "cortar",
      "texto": "Lava bien el brócoli y el puerro bajo el grifo. Corta el brócoli separando los arbolitos pequeños y desecha la base leñosa del tallo. Retira la parte verde oscura y las raíces del puerro, límpialo de posibles restos de tierra y córtalo en rodajas finas. Pela la patata y córtala en dados de unos 2 centímetros.",
      "usa": [
       "1 brócoli grande (500 g)",
       "1 puerro (120 g)",
       "1 patata pequeña (100 g)"
      ]
     },
     {
      "icono": "olla",
      "texto": "Coloca los ramilletes de brócoli, las rodajas de puerro y los dados de patata en una olla mediana. Vierte el caldo de verduras por encima hasta cubrir las verduras y añade una pizca pequeña de sal.",
      "usa": [
       "600 ml de caldo de verduras bajo en sal",
       "1 pizca pequeña de sal"
      ]
     },
     {
      "icono": "olla",
      "texto": "Pon la olla al fuego. Cuando empiece a hervir y salgan burbujas grandes, baja a fuego medio, tapa la olla y deja cocer durante 15 minutos.",
      "fuego": "medio",
      "min": 15,
      "consejo": "Para saber si está listo, pincha la patata con la punta de un cuchillo: debe entrar con total facilidad y sin resistencia."
     },
     {
      "icono": "mezclar",
      "texto": "Apaga el fuego, retira la olla a una superficie segura y añade los 3 quesitos junto con 1 cucharada de aceite de oliva virgen extra.",
      "usa": [
       "3 quesitos en porciones (45 g)",
       "1 cucharada de aceite de oliva virgen extra (10 ml)"
      ]
     },
     {
      "icono": "mezclar",
      "texto": "Introduce la batidora de mano en el fondo de la olla y tritura todo a máxima potencia con movimientos suaves durante 2 minutos, hasta obtener una crema muy lisa, sin hebras ni grumos.",
      "min": 2,
      "consejo": "Si a tu peque le gusta más líquida, puedes añadir un chorrito más de caldo o un poco de leche tibia y volver a batir unos segundos."
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén pequeña a fuego medio con 1 cucharada de aceite de oliva virgen extra. Añade los taquitos de jamón york y saltea removiendo con una espátula durante 1 o 2 minutos, hasta que estén ligeramente templados y doraditos.",
      "usa": [
       "100 g de jamón york en taquitos pequeños",
       "1 cucharada de aceite de oliva virgen extra (10 ml)"
      ],
      "fuego": "medio",
      "min": 2
     },
     {
      "icono": "emplatar",
      "texto": "Reparte la crema caliente o templada en tres cuencos. Deja que el niño participe echando los taquitos de jamón york por encima de su plato y espolvoreando el queso rallado para que parezca que está nevando.",
      "usa": [
       "20 g de queso rallado suave"
      ],
      "consejo": "Comprueba siempre la temperatura de la crema probándola antes de servirla al niño para evitar que se queme."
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
    "porque": "Es la cena de capricho de domingo del plan del fin de semana.",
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
