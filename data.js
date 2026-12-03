// Lo genera scripts/expandir.mjs a partir del plan de Claude. Ver AGENTE.md
window.MENU_DATA = {
 "actualizado": "2026-12-03T06:11:01+01:00",
 "plan": "2026-12-03.json",
 "hoy": {
  "fecha": "2026-12-03",
  "cole": {
   "platos": [
    "Crema de pastanagues amb oli d'alfàbrega",
    "Tallarines amb bolonyesa vegetal i formatge mozzarella",
    "Enciam i ceba",
    "Iogurt"
   ]
  },
  "consejo": "Al mediodía ha comido crema de zanahoria y tallarines con boloñesa vegetal: mucho hidrato y poca proteína animal, así que esta noche mejor pescado, huevo o legumbre con verdura y poca pasta o pan.",
  "explicacion": "Hoy en el cole ha tocado crema de zanahoria y tallarines con boloñesa vegetal, un día con bastante hidrato. La semana lleva 1 de legumbre, 1 de pescado, 1 de huevo y 1 de carne roja, y mañana viene merluza, así que en casa conviene sumar pescado y legumbre con poco hidrato. Hay corvina con trigueros y lentejas salteadas como opciones ligeras, la tortilla de calabacín y unas hamburguesitas de salmón para el peque, tsukune de pollo en air fryer para variar y presa ibérica con romesco suave de capricho.",
  "cenas": [
   {
    "id": "tortilla-de-calabacin-y-queso-suave",
    "titulo": "Tortilla francesa jugosa de calabacín rallado y queso fresco",
    "subtitulo": "Esponjosa y suave para una cena ligera",
    "cocina": "Española",
    "imagen": "tortilla",
    "peques": true,
    "healthy": true,
    "gourmet": false,
    "tiempo": 20,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 50,
     "proteina": 35,
     "hidratos": 15
    },
    "porque": "Huevo con verdura escondida y nada de hidrato, justo lo que pide un mediodía de pasta.",
    "truco": "Ralla el calabacín muy fino para que se deshaga con el huevo batido y el peque casi no note la textura.",
    "etiquetas": [
     "tortilla",
     "calabacín",
     "huevo",
     "peques"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "1 calabacín mediano (250 g)",
     "5 huevos medianos",
     "100 g de queso fresco de Burgos",
     "2 cucharadas de aceite de oliva virgen extra",
     "1 pizca de sal"
    ],
    "pasos": [
     {
      "icono": "lavar",
      "texto": "Lava bien el calabacín bajo el grifo de agua fría frotando la piel con las manos.",
      "usa": [
       "1 calabacín mediano (250 g)"
      ]
     },
     {
      "icono": "cortar",
      "texto": "Ralla el calabacín por el lado fino del rallador y corta el queso fresco en daditos pequeños de 1 cm.",
      "usa": [
       "1 calabacín mediano (250 g)",
       "100 g de queso fresco de Burgos"
      ],
      "consejo": "Rallarlo tan fino hará que al cocinarse se funda con el huevo y casi no se aprecie la textura vegetal."
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén antiadherente a fuego suave con 1 cucharada de aceite de oliva, echa el calabacín rallado con la pizca de sal y póchalo removiendo hasta que esté bien tierno.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra",
       "1 calabacín mediano (250 g)",
       "1 pizca de sal"
      ],
      "fuego": "suave",
      "min": 7,
      "consejo": "Si suelta mucho líquido, déjalo un minuto más hasta que se evapore casi por completo."
     },
     {
      "icono": "mezclar",
      "texto": "Casca los huevos en un bol amplio y bátelos con un tenedor durante 1 minuto hasta que hagan un poco de espuma.",
      "usa": [
       "5 huevos medianos"
      ]
     },
     {
      "icono": "mezclar",
      "texto": "Agrega al bol con los huevos el calabacín pochado templado y los dados de queso fresco, removiendo con una cuchara para que quede homogéneo.",
      "usa": [
       "100 g de queso fresco de Burgos"
      ]
     },
     {
      "icono": "sarten",
      "texto": "Añade la otra cucharada de aceite a la sartén a fuego suave-medio, vierte la mezcla y cocina 2 minutos; con ayuda de un plato llano da la vuelta a la tortilla y cuájala otros 2 minutos por el otro lado.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra"
      ],
      "fuego": "suave",
      "min": 4,
      "consejo": "Para que quede jugosa y tierna para el niño, no la dejes resecar; los bordes deben estar cuajados y el centro esponjoso."
     },
     {
      "icono": "emplatar",
      "texto": "Desliza la tortilla sobre un plato, córtala en cuñas o cuadraditos fáciles de pinchar con el tenedor y sírvela templada."
     }
    ]
   },
   {
    "id": "corvina-plancha-trigueros-calabacin",
    "titulo": "Corvina a la plancha con trigueros y calabacín",
    "subtitulo": "Con aceite de limón y perejil",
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
    "porque": "Pescado blanco ligero con mucha verdura para equilibrar la pasta del mediodía.",
    "truco": "Desmígale la corvina en trocitos y ponle el calabacín en rodajitas finas para que moje en el aceite de limón.",
    "etiquetas": [
     "Pescado",
     "Plancha"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "3 lomos de corvina sin espinas (unos 450 g)",
     "1 manojo de espárragos trigueros (250 g)",
     "2 calabacines medianos (500 g)",
     "1 limón",
     "1 cucharada de perejil fresco picado",
     "5 cucharadas de aceite de oliva virgen extra",
     "2 pizcas de sal"
    ],
    "pasos": [
     {
      "icono": "lavar",
      "texto": "Saca la corvina de la nevera 10 minutos antes. Sécala bien con papel de cocina por los dos lados y pasa los dedos por la carne para comprobar que no queda ninguna espina; si notas alguna, quítala con unas pinzas.",
      "usa": [
       "3 lomos de corvina sin espinas (unos 450 g)"
      ],
      "consejo": "Pídele en la pescadería que te la limpien y te quiten las espinas: te ahorras trabajo."
     },
     {
      "icono": "cortar",
      "texto": "Lava los trigueros y parte el final duro de cada uno doblándolo con las manos: se rompe solo por donde empieza a estar tierno. Lava los calabacines, quítales las puntas y córtalos en rodajas de medio centímetro.",
      "usa": [
       "1 manojo de espárragos trigueros (250 g)",
       "2 calabacines medianos (500 g)"
      ]
     },
     {
      "icono": "mezclar",
      "texto": "Prepara el aliño en un vaso: exprime medio limón, añade 3 cucharadas de aceite y el perejil picado, y bátelo con un tenedor hasta que se mezcle.",
      "usa": [
       "½ limón",
       "3 cucharadas de aceite de oliva virgen extra",
       "1 cucharada de perejil fresco picado"
      ]
     },
     {
      "icono": "sarten",
      "texto": "Calienta una sartén grande o plancha con 1 cucharada de aceite. Pon las rodajas de calabacín y los trigueros en una sola capa, con una pizca de sal, y déjalos sin mover 3 minutos; dales la vuelta y hazlos 3 minutos más.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra",
       "1 pizca de sal"
      ],
      "fuego": "medio",
      "min": 7,
      "consejo": "Si no caben todos, hazlos en dos tandas: amontonados se cuecen en vez de dorarse."
     },
     {
      "icono": "emplatar",
      "texto": "Pasa la verdura a una fuente y tápala con un plato para que no se enfríe. Limpia la sartén con papel de cocina."
     },
     {
      "icono": "sarten",
      "texto": "Vuelve a calentar la sartén con 1 cucharada de aceite. Pon la corvina con la piel hacia abajo y una pizca de sal. Apriétala suavemente con una espátula los primeros segundos para que no se encoja y déjala 4 minutos sin moverla.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra",
       "1 pizca de sal"
      ],
      "fuego": "medio",
      "min": 4,
      "consejo": "La piel está lista cuando se ve dorada y crujiente y el pescado se ha vuelto blanco casi hasta arriba."
     },
     {
      "icono": "sarten",
      "texto": "Dale la vuelta con cuidado y hazla 1 o 2 minutos más por el otro lado.",
      "fuego": "medio",
      "min": 2,
      "consejo": "Está hecha cuando la carne se separa en láminas al apretarla con un tenedor."
     },
     {
      "icono": "emplatar",
      "texto": "Sirve cada lomo sobre la verdura y riégalo con el aliño de limón. Corta el otro medio limón en gajos para quien quiera más. Al peque, desmígale el pescado en trocitos y ponle el calabacín al lado para que moje en el aliño.",
      "usa": [
       "½ limón"
      ]
     }
    ]
   },
   {
    "id": "hamburguesitas-salmon-calabacin",
    "titulo": "Hamburguesitas de salmón y calabacín",
    "subtitulo": "Con ensalada de lechuga y zanahoria rallada",
    "cocina": "Casera",
    "imagen": "hamburguesa",
    "peques": true,
    "healthy": false,
    "gourmet": false,
    "airfryer": false,
    "rapida": false,
    "tiempo": 25,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 40,
     "proteina": 40,
     "hidratos": 20
    },
    "porque": "Otra ración de pescado de la semana en un formato que los niños aceptan sin problema.",
    "truco": "Hazle una del tamaño de una galleta y que la moje en yogur con unas gotas de limón.",
    "etiquetas": [
     "Pescado",
     "Sartén"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "400 g de salmón fresco sin piel ni espinas",
     "1 calabacín pequeño (200 g)",
     "1 cebolleta",
     "4 cucharadas de pan rallado",
     "1 cucharada de perejil o eneldo picado",
     "1 pizca de sal",
     "2 cucharadas de aceite de oliva",
     "1 yogur natural",
     "½ limón",
     "1 lechuga pequeña",
     "2 zanahorias"
    ],
    "pasos": [
     {
      "icono": "cortar",
      "texto": "Lava el calabacín y rállalo por el lado grueso del rallador. Ponlo en un colador o en un paño limpio y apriétalo con las manos para sacarle todo el agua que puedas.",
      "usa": [
       "1 calabacín pequeño (200 g)"
      ],
      "consejo": "Si no lo escurres bien, las hamburguesas quedan blandas y se rompen."
     },
     {
      "icono": "cortar",
      "texto": "Pica la cebolleta muy fina. Corta el salmón en tiras y luego en daditos muy pequeños con un cuchillo bien afilado, hasta que quede casi como carne picada. Pasa los dedos para comprobar que no queda ninguna espina.",
      "usa": [
       "1 cebolleta",
       "400 g de salmón fresco sin piel ni espinas"
      ]
     },
     {
      "icono": "mezclar",
      "texto": "En un bol, mezcla el salmón, el calabacín, la cebolleta, el pan rallado, el perejil y la sal. Amasa con las manos hasta que se quede todo unido.",
      "usa": [
       "4 cucharadas de pan rallado",
       "1 cucharada de perejil o eneldo picado",
       "1 pizca de sal"
      ],
      "consejo": "Si la masa está muy blanda, añade otra cucharada de pan rallado."
     },
     {
      "icono": "envolver",
      "texto": "Con las manos un poco mojadas, haz bolitas del tamaño de una nuez grande y aplástalas hasta que tengan un dedo de grosor. Saldrán unas 9 hamburguesitas. Déjalas 10 minutos en la nevera para que cojan cuerpo.",
      "min": 10
     },
     {
      "icono": "mezclar",
      "texto": "Mientras, prepara la salsa mezclando el yogur con el zumo de medio limón. Lava la lechuga y córtala en tiras, pela y ralla las zanahorias, y mézclalas en una ensaladera.",
      "usa": [
       "1 yogur natural",
       "½ limón",
       "1 lechuga pequeña",
       "2 zanahorias"
      ]
     },
     {
      "icono": "sarten",
      "texto": "Calienta el aceite en una sartén antiadherente. Pon las hamburguesitas separadas y dóralas 3 o 4 minutos por cada lado, dándoles la vuelta con cuidado con una espátula.",
      "usa": [
       "2 cucharadas de aceite de oliva"
      ],
      "fuego": "medio",
      "min": 8,
      "consejo": "Están hechas cuando por dentro el salmón ya no está brillante ni rosado oscuro."
     },
     {
      "icono": "emplatar",
      "texto": "Sirve las hamburguesitas con la ensalada y la salsa de yogur en un cuenco para mojar. Al peque, hazle una pequeña como una galleta y que la moje él en el yogur."
     }
    ]
   },
   {
    "id": "lentejas-salteadas-calabaza-espinacas",
    "titulo": "Lentejas salteadas con calabaza y espinacas",
    "subtitulo": "Con queso fresco desmigado",
    "cocina": "Mediterránea",
    "imagen": "garbanzos",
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
     "proteina": 35,
     "hidratos": 15
    },
    "porque": "Suma legumbre a la semana con mucha verdura y sin pasta ni arroz.",
    "truco": "Que él desmigue el queso fresco por encima; la calabaza en dados muy pequeños queda dulce y le gusta.",
    "etiquetas": [
     "Legumbre",
     "Sartén"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "2 botes de lentejas pardinas cocidas (800 g en total, unos 500 g escurridas)",
     "1 cebolla",
     "300 g de calabaza pelada",
     "100 g de espinacas baby",
     "100 g de queso fresco",
     "3 cucharadas de aceite de oliva",
     "½ cucharadita de comino molido",
     "½ cucharadita de pimentón dulce",
     "1 pizca de sal",
     "3 cucharadas de agua"
    ],
    "pasos": [
     {
      "icono": "lavar",
      "texto": "Echa las lentejas en un colador y lávalas bajo el grifo hasta que deje de salir espuma. Déjalas escurrir.",
      "usa": [
       "2 botes de lentejas pardinas cocidas (800 g en total, unos 500 g escurridas)"
      ],
      "consejo": "Así les quitas el líquido del bote, que lleva sal y sabe a conserva."
     },
     {
      "icono": "cortar",
      "texto": "Pela la cebolla y pícala fina. Corta la calabaza en dados pequeños, de 1 cm más o menos.",
      "usa": [
       "1 cebolla",
       "300 g de calabaza pelada"
      ],
      "consejo": "Cuanto más pequeños los dados, antes se ablandan."
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén grande con 2 cucharadas de aceite. Añade la cebolla y cocínala removiendo de vez en cuando hasta que esté blandita y transparente, sin dorarse.",
      "usa": [
       "2 cucharadas de aceite de oliva",
       "1 cebolla"
      ],
      "fuego": "suave",
      "min": 6
     },
     {
      "icono": "sarten",
      "texto": "Añade la calabaza, la sal y 3 cucharadas de agua. Tapa la sartén y deja que se haga, removiendo una vez a mitad.",
      "usa": [
       "300 g de calabaza pelada",
       "1 pizca de sal",
       "3 cucharadas de agua"
      ],
      "fuego": "medio",
      "min": 8,
      "consejo": "Está lista cuando un tenedor entra fácil en los dados."
     },
     {
      "icono": "sarten",
      "texto": "Destapa, espolvorea el comino y el pimentón y remueve 10 segundos. Enseguida añade las lentejas y saltéalas con cuidado, para que no se rompan, durante 3 minutos.",
      "usa": [
       "½ cucharadita de comino molido",
       "½ cucharadita de pimentón dulce",
       "2 botes de lentejas pardinas cocidas"
      ],
      "fuego": "medio",
      "min": 3,
      "consejo": "El pimentón se quema muy rápido: añade las lentejas justo después."
     },
     {
      "icono": "sarten",
      "texto": "Añade las espinacas por encima y remueve hasta que se arruguen y se mezclen con las lentejas.",
      "usa": [
       "100 g de espinacas baby"
      ],
      "fuego": "medio",
      "min": 2
     },
     {
      "icono": "emplatar",
      "texto": "Sirve en platos hondos, desmiga el queso fresco por encima y riega con 1 cucharada de aceite en crudo. Que el peque desmigue su propio queso.",
      "usa": [
       "100 g de queso fresco",
       "1 cucharada de aceite de oliva"
      ]
     }
    ]
   },
   {
    "id": "tsukune-pollo-airfryer-verduras",
    "titulo": "Tsukune de pollo en air fryer",
    "subtitulo": "Brochetas japonesas con verduras salteadas",
    "cocina": "Japonesa",
    "imagen": "pollo-horno",
    "peques": true,
    "healthy": false,
    "gourmet": false,
    "airfryer": true,
    "rapida": false,
    "tiempo": 30,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 40,
     "proteina": 40,
     "hidratos": 20
    },
    "porque": "Carne blanca en albóndigas jugosas, sin freír, para variar con algo japonés sencillo.",
    "truco": "Quítale el palillo y sírvele las bolitas con la salsa aparte para mojar.",
    "etiquetas": [
     "Pollo",
     "Air fryer",
     "Japonés"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "500 g de carne picada de pollo (mejor de contramuslo)",
     "1 cebolleta",
     "1 cucharadita de jengibre fresco rallado",
     "2 cucharadas de pan rallado",
     "1 pizca de sal",
     "2 cucharadas de salsa de soja baja en sal",
     "1 cucharada de miel",
     "1 cabeza de brócoli (400 g)",
     "2 zanahorias",
     "1 cucharada de aceite de oliva",
     "1 cucharadita de aceite en spray o aceite de oliva",
     "6 palillos de brocheta cortos",
     "150 g de arroz blanco (opcional)"
    ],
    "pasos": [
     {
      "icono": "lavar",
      "texto": "Si vas a poner arroz, ponlo a cocer en una olla con el doble de agua y una pizca de sal según el paquete. Pon los palillos de brocheta en un vaso con agua para que no se quemen.",
      "usa": [
       "150 g de arroz blanco (opcional)",
       "6 palillos de brocheta cortos"
      ]
     },
     {
      "icono": "cortar",
      "texto": "Pica la cebolleta muy, muy fina. Pela un trocito de jengibre y rállalo por el lado fino del rallador.",
      "usa": [
       "1 cebolleta",
       "1 cucharadita de jengibre fresco rallado"
      ],
      "consejo": "Solo una cucharadita: da un toque fresco sin picar."
     },
     {
      "icono": "mezclar",
      "texto": "En un bol, mezcla la carne de pollo con la cebolleta, el jengibre, el pan rallado y la sal. Amasa con la mano un par de minutos hasta que la masa quede pegajosa.",
      "usa": [
       "500 g de carne picada de pollo (mejor de contramuslo)",
       "2 cucharadas de pan rallado",
       "1 pizca de sal"
      ]
     },
     {
      "icono": "envolver",
      "texto": "Con las manos mojadas, haz 12 albóndigas alargadas como un dedo gordo y pincha 2 en cada palillo. Mientras, mezcla en un vaso la soja y la miel para la salsa.",
      "usa": [
       "2 cucharadas de salsa de soja baja en sal",
       "1 cucharada de miel"
      ]
     },
     {
      "icono": "airfryer",
      "texto": "Precalienta la air fryer a 190 °C durante 3 minutos. Rocía la cesta y las brochetas con un poco de aceite en spray y colócalas sin que se toquen. Cocínalas a 190 °C y dales la vuelta a mitad.",
      "usa": [
       "1 cucharadita de aceite en spray o aceite de oliva"
      ],
      "min": 12,
      "consejo": "Si no caben todas, hazlas en dos tandas: sin amontonar se doran mejor."
     },
     {
      "icono": "airfryer",
      "texto": "Pinta las brochetas con la salsa de soja y miel por todos los lados y ponlas 2 minutos más a 190 °C para que se glaseen.",
      "min": 2,
      "consejo": "Están hechas cuando por dentro ya no están rosadas."
     },
     {
      "icono": "sarten",
      "texto": "Mientras se hacen, corta el brócoli en arbolitos pequeños y la zanahoria pelada en rodajas finas. Saltéalos en una sartén con 1 cucharada de aceite y 3 cucharadas de agua, tapados los primeros 4 minutos.",
      "usa": [
       "1 cabeza de brócoli (400 g)",
       "2 zanahorias",
       "1 cucharada de aceite de oliva"
      ],
      "fuego": "medio",
      "min": 7,
      "consejo": "El brócoli está listo cuando está verde intenso y tierno pero no deshecho."
     },
     {
      "icono": "emplatar",
      "texto": "Sirve las brochetas con las verduras y, si lo has hecho, un poco de arroz. Al peque, quítale el palillo y ponle las bolitas con la salsa que sobre en un cuenquito para mojar."
     }
    ]
   },
   {
    "id": "presa-iberica-romesco-alcachofas",
    "titulo": "Presa ibérica con romesco suave y alcachofas",
    "subtitulo": "Alcachofas confitadas y pimientos asados",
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
     "verdura": 45,
     "proteina": 40,
     "hidratos": 15
    },
    "porque": "Un capricho catalán de temporada, con mucha verdura y sin pasta ni patata después de un mediodía de hidrato.",
    "truco": "Córtale la presa en tiras finas y sírvele el romesco aparte para mojar; las alcachofas, solo los corazones tiernos.",
    "etiquetas": [
     "Cerdo",
     "Plancha",
     "Capricho"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "600 g de presa ibérica en una pieza",
     "2 tomates maduros",
     "2 pimientos rojos",
     "1 cabeza de ajos",
     "40 g de almendra tostada molida",
     "1 rebanada de pan del día anterior",
     "1 cucharada de vinagre de Jerez",
     "6 alcachofas",
     "1 limón",
     "250 ml de aceite de oliva",
     "2 pizcas de sal"
    ],
    "pasos": [
     {
      "icono": "horno",
      "texto": "Precalienta el horno a 200 °C, arriba y abajo. Pon en una bandeja los tomates enteros, los pimientos enteros y la cabeza de ajos con un chorrito de aceite. Ásalos dándoles la vuelta a mitad.",
      "usa": [
       "2 tomates maduros",
       "2 pimientos rojos",
       "1 cabeza de ajos",
       "1 cucharada de aceite de oliva"
      ],
      "min": 35,
      "consejo": "Los pimientos están cuando la piel está arrugada y algo tostada."
     },
     {
      "icono": "cortar",
      "texto": "Mientras, prepara las alcachofas: quítales las hojas de fuera hasta que salgan las amarillas tiernas, corta las puntas y el tallo, y pártelas en cuartos. Ve metiéndolas en un bol con agua y el zumo de medio limón para que no se pongan negras.",
      "usa": [
       "6 alcachofas",
       "½ limón"
      ],
      "consejo": "Si tienen pelillos en el centro, quítalos con una cucharilla."
     },
     {
      "icono": "olla",
      "texto": "Seca las alcachofas y ponlas en un cazo pequeño cubiertas de aceite. Cocínalas a fuego muy suave, sin que el aceite llegue a hervir, hasta que estén tiernas.",
      "usa": [
       "200 ml de aceite de oliva"
      ],
      "fuego": "suave",
      "min": 20,
      "consejo": "Deben burbujear muy poquito. Están listas cuando un cuchillo entra sin resistencia."
     },
     {
      "icono": "sarten",
      "texto": "Fríe la rebanada de pan en una sartén con 1 cucharada de aceite hasta que esté dorada por los dos lados.",
      "usa": [
       "1 rebanada de pan del día anterior",
       "1 cucharada de aceite de oliva"
      ],
      "fuego": "medio",
      "min": 2
     },
     {
      "icono": "mezclar",
      "texto": "Saca la verdura del horno y deja que se temple. Pela los pimientos, quítales las semillas y guarda la mitad en tiras para servir. Pela los tomates y aprieta 4 dientes de ajo para sacar la carne. Tritura el tomate, la otra mitad del pimiento, los ajos, el pan frito, la almendra molida, el vinagre, 3 cucharadas de aceite y una pizca de sal hasta que quede una salsa muy fina.",
      "usa": [
       "40 g de almendra tostada molida",
       "1 cucharada de vinagre de Jerez",
       "3 cucharadas de aceite de oliva",
       "1 pizca de sal"
      ],
      "consejo": "Tritúrala bien, sin grumos, para que sea apta para el peque."
     },
     {
      "icono": "sarten",
      "texto": "Saca la presa 15 minutos antes de la nevera y sécala con papel. Calienta una plancha o sartén muy caliente sin aceite y pon la presa con una pizca de sal. Hazla 4 o 5 minutos por cada lado sin moverla.",
      "usa": [
       "600 g de presa ibérica en una pieza",
       "1 pizca de sal"
      ],
      "fuego": "fuerte",
      "min": 10,
      "consejo": "Por dentro debe quedar rosada y jugosa. Para el peque puedes dejar un trozo 2 minutos más."
     },
     {
      "icono": "cortar",
      "texto": "Deja reposar la presa 5 minutos sobre una tabla y córtala en tiras de un dedo de ancho, en contra de la veta de la carne.",
      "min": 5,
      "consejo": "El reposo hace que el jugo se quede dentro y no se escape al cortarla."
     },
     {
      "icono": "emplatar",
      "texto": "Pon una base de romesco en cada plato, encima las tiras de presa y al lado las alcachofas escurridas y las tiras de pimiento asado. Al peque, corta la presa en tiras finas y sírvele el romesco aparte para mojar, con los corazones de alcachofa más tiernos."
     }
    ]
   }
  ]
 },
 "finde": {
  "fechas": "Sábado 5 y domingo 6 de diciembre",
  "hasta": "2026-12-06",
  "comidas": [
   {
    "dia": "Sábado",
    "momento": "Comida",
    "fecha": "2026-12-05",
    "opciones": [
     {
      "id": "pollo-ajillo-suave-patatas",
      "titulo": "Pollo al ajillo suave",
      "subtitulo": "Con patatas al horno y pimiento",
      "cocina": "Española",
      "imagen": "pollo-horno",
      "peques": false,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 45,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 30,
       "proteina": 40,
       "hidratos": 30
      },
      "porque": "Un clásico de sábado, sin picante y con el ajo suave.",
      "truco": "Deshuesa y corta su parte en trocitos y sírvele las patatas aparte.",
      "etiquetas": [
       "Carne blanca",
       "Sartén",
       "Horno"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "600 g de contramuslos de pollo sin piel ni hueso",
       "600 g de patatas (4 unidades)",
       "200 g de pimiento rojo (1 pimiento)",
       "6 dientes de ajo",
       "1 hoja de laurel",
       "75 ml de vino blanco",
       "150 ml de caldo de pollo bajo en sal",
       "40 ml de aceite de oliva virgen extra",
       "2 g de sal"
      ],
      "pasos": [
       {
        "icono": "horno",
        "texto": "Precalienta el horno a 200 °C con calor arriba y abajo. Pela las patatas y cortalas en gajos gruesos. Lava el pimiento, quítale las semillas y córtalo en tiras anchas. Coloca todo en una bandeja de horno con la mitad del aceite de oliva y un gramo de sal.",
        "usa": [
         "600 g de patatas (4 unidades)",
         "200 g de pimiento rojo (1 pimiento)",
         "20 ml de aceite de oliva virgen extra",
         "2 g de sal"
        ],
        "min": 5,
        "consejo": "Procura que los gajos de patata tengan un tamaño similar para que se cocinen al mismo tiempo."
       },
       {
        "icono": "horno",
        "texto": "Mete la bandeja al horno a 200 °C durante 35 minutos hasta que las patatas estén tiernas y doradas.",
        "min": 35,
        "consejo": "Comprueba que las patatas están hechas pinchándolas con un tenedor; debe entrar suavemente."
       },
       {
        "icono": "cortar",
        "texto": "Mientras se hornean las patatas, corta los contramuslos de pollo en trozos de unos 3-4 cm de tamaño y añádeles una pizca de sal.",
        "usa": [
         "600 g de contramuslos de pollo sin piel ni hueso"
        ],
        "min": 5
       },
       {
        "icono": "olla",
        "texto": "En una cazuela ancha, pon los 20 ml restantes de aceite de oliva y los dientes de ajo enteros con piel pero chafados con la palma de la mano. Calienta a fuego suave durante 3 minutos sin que el ajo se queme.",
        "usa": [
         "40 ml de aceite de oliva virgen extra",
         "6 dientes de ajo"
        ],
        "fuego": "suave",
        "min": 3,
        "consejo": "Chafar el ajo significa aplastarlo ligeramente con la hoja de un cuchillo ancho o con la mano para que suelte aroma sin deshacerse."
       },
       {
        "icono": "olla",
        "texto": "Añade los trozos de pollo a la cazuela y sube a fuego medio. Doralos bien durante 8 minutos moviéndolos de vez en cuando.",
        "usa": [
         "600 g de contramuslos de pollo sin piel ni hueso"
        ],
        "fuego": "medio",
        "min": 8
       },
       {
        "icono": "olla",
        "texto": "Vierte el vino blanco en la cazuela y deja cocinar a fuego medio durante 3 minutos para que se evapore el alcohol.",
        "usa": [
         "75 ml de vino blanco"
        ],
        "fuego": "medio",
        "min": 3
       },
       {
        "icono": "olla",
        "texto": "Añade el caldo de pollo y la hoja de laurel. Tapa la cazuela, baja el fuego a suave y deja cocinar durante 15 minutos hasta que la carne esté muy tierna.",
        "usa": [
         "150 ml de caldo de pollo bajo en sal",
         "1 hoja de laurel"
        ],
        "fuego": "suave",
        "min": 15
       },
       {
        "icono": "emplatar",
        "texto": "Sirve el pollo en los platos. Para el niño de 4 años, corta su ración de pollo en trocitos muy pequeños sin hueso y pon las patatas y el pimiento al lado en su propio plato para que los vea separados."
       }
      ]
     },
     {
      "id": "lasana-carne-verdura-escondida",
      "titulo": "Lasaña de carne con verdura escondida",
      "subtitulo": "Con zanahoria y calabacín en la salsa",
      "cocina": "Italiana",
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
       "verdura": 30,
       "proteina": 35,
       "hidratos": 35
      },
      "porque": "La lasaña la come todo el mundo y lleva verdura sin que se note.",
      "truco": "Que él ponga la última capa de queso antes de meterla al horno.",
      "etiquetas": [
       "Carne",
       "Horno",
       "Pasta"
      ],
      "foto": "https://images.pexels.com/photos/5949900/pexels-photo-5949900.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "400 g de carne picada mixta (ternera y cerdo)",
       "100 g de zanahoria (1 unidad)",
       "120 g de calabacín (1/2 unidad)",
       "80 g de cebolla (1 unidad pequeña)",
       "400 g de tomate triturado",
       "9 placas de lasaña precocidas",
       "400 ml de salsa bechamel ligera",
       "150 g de queso mozzarella rallado",
       "30 ml de aceite de oliva virgen extra",
       "2 g de sal"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Pela la cebolla y pícala en trocitos muy pequeños. Pela la zanahoria y lávala junto al calabacín. Ralla la zanahoria y el calabacín muy finos con un rallador de queso para escondérselos en la salsa.",
        "usa": [
         "100 g de zanahoria (1 unidad)",
         "120 g de calabacín (1/2 unidad)",
         "80 g de cebolla (1 unidad pequeña)"
        ],
        "min": 7
       },
       {
        "icono": "sarten",
        "texto": "En una sartén grande, pon el aceite de oliva y calienta a fuego suave. Añade la cebolla, la zanahoria y el calabacín rallados con un gramo de sal, y pocha durante 8 minutos. Pochar es cocinar suavemente hasta que la verdura esté transparente y muy blanda.",
        "usa": [
         "30 ml de aceite de oliva virgen extra",
         "100 g de zanahoria (1 unidad)",
         "120 g de calabacín (1/2 unidad)",
         "80 g de cebolla (1 unidad pequeña)",
         "2 g de sal"
        ],
        "fuego": "suave",
        "min": 8
       },
       {
        "icono": "sarten",
        "texto": "Añade la carne picada mixta a la sartén. Sube a fuego medio y cocina durante 6 minutos removiendo con una cuchara de madera para deshacer los grumos de carne.",
        "usa": [
         "400 g de carne picada mixta (ternera y cerdo)"
        ],
        "fuego": "medio",
        "min": 6
       },
       {
        "icono": "sarten",
        "texto": "Incorpora el tomate triturado. Baja a fuego suave y deja cocinar la salsa boloñesa durante 15 minutos hasta que reduzca y espese. Precalienta el horno a 190 °C con calor arriba y abajo.",
        "usa": [
         "400 g de tomate triturado"
        ],
        "fuego": "suave",
        "min": 15
       },
       {
        "icono": "mezclar",
        "texto": "En una fuente rectangular apta para horno, pon un chorrito de salsa bechamel en el fondo. Coloca 3 placas de lasaña, una capa de carne boloñesa y un poco de bechamel. Repite este orden dos veces más.",
        "usa": [
         "9 placas de lasaña precocidas",
         "400 ml de salsa bechamel ligera"
        ],
        "min": 5
       },
       {
        "icono": "mezclar",
        "texto": "Cubre la última capa de la lasaña con el resto de la salsa bechamel. Pide a tu hijo de 4 años que reparta todo el queso mozzarella rallado por encima con sus manos limpias.",
        "usa": [
         "150 g de queso mozzarella rallado"
        ],
        "min": 2,
        "consejo": "Involucrar al niño en este paso le hará ilusión y facilitará que pruebe luego la lasaña."
       },
       {
        "icono": "horno",
        "texto": "Mete la fuente en el horno precalentado a 190 °C durante 30 minutos hasta que el queso esté dorado y burbujeante.",
        "min": 30
       },
       {
        "icono": "emplatar",
        "texto": "Saca la lasaña del horno, déjala reposar 5 minutos para que no queme y corta las raciones para servir. Comprueba que el plato del niño esté a temperatura templada antes de dárselo.",
        "min": 5
       }
      ]
     },
     {
      "id": "arroz-meloso-rape-langostinos",
      "titulo": "Arroz meloso de rape y langostinos",
      "subtitulo": "Con sofrito de tomate y un toque de azafrán",
      "cocina": "Española",
      "imagen": "arroz",
      "peques": false,
      "healthy": false,
      "gourmet": true,
      "airfryer": false,
      "rapida": false,
      "tiempo": 55,
      "dificultad": "Media",
      "raciones": 3,
      "plato": {
       "verdura": 25,
       "proteina": 40,
       "hidratos": 35
      },
      "porque": "Arroz de capricho para el sábado, con pescado sin espinas.",
      "truco": "Pela sus langostinos y quita cualquier hueso del rape antes de servirle.",
      "etiquetas": [
       "Pescado",
       "Marisco",
       "Arroz"
      ],
      "foto": "https://images.pexels.com/photos/32629172/pexels-photo-32629172.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "250 g de arroz bomba",
       "300 g de lomo de rape sin espinas",
       "200 g de langostinos crudos pelados",
       "120 g de cebolla (1 unidad mediana)",
       "50 g de pimiento verde (1/2 unidad)",
       "150 g de tomate maduro rallado (2 tomates)",
       "900 ml de caldo de pescado bajo en sal",
       "1 pizca de hebras de azafrán",
       "30 ml de aceite de oliva virgen extra",
       "2 g de sal"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Pela la cebolla y pídela muy fina. Lava el pimiento verde y córtalo en daditos pequeños. Ralla los tomates. Revisa el lomo de rape asegurándote de que no tenga ninguna espina y córtalo en dados de 2 cm.",
        "usa": [
         "120 g de cebolla (1 unidad mediana)",
         "50 g de pimiento verde (1/2 unidad)",
         "150 g de tomate maduro rallado (2 tomates)",
         "300 g de lomo de rape sin espinas"
        ],
        "min": 8,
        "consejo": "Pasa siempre los dedos por el lomo de rape para notar al tacto si queda alguna espina escondida."
       },
       {
        "icono": "olla",
        "texto": "En una olla pequeña, calienta el caldo de pescado junto con la pizca de azafrán a fuego suave sin que llegue a hervir fuerte.",
        "usa": [
         "900 ml de caldo de pescado bajo en sal",
         "1 pizca de hebras de azafrán"
        ],
        "fuego": "suave",
        "min": 5
       },
       {
        "icono": "sarten",
        "texto": "En una cazuela ancha o paellera, pon el aceite de oliva a fuego suave. Añade la cebolla y el pimiento verde con un gramo de sal y sofríe durante 8 minutos hasta que se ablanden.",
        "usa": [
         "30 ml de aceite de oliva virgen extra",
         "120 g de cebolla (1 unidad mediana)",
         "50 g de pimiento verde (1/2 unidad)",
         "2 g de sal"
        ],
        "fuego": "suave",
        "min": 8
       },
       {
        "icono": "sarten",
        "texto": "Agrega el tomate rallado al sofrito, sube a fuego medio y cocina durante 5 minutos mezclando bien hasta que el tomate pierda el agua.",
        "usa": [
         "150 g de tomate maduro rallado (2 tomates)"
        ],
        "fuego": "medio",
        "min": 5
       },
       {
        "icono": "sarten",
        "texto": "Añade el arroz bomba y remueve durante 2 minutos a fuego medio para nacarar el arroz. Nacarar significa rehogar los granos de arroz en el sofrito hasta que se vuelvan ligeramente transparentes.",
        "usa": [
         "250 g de arroz bomba"
        ],
        "fuego": "medio",
        "min": 2
       },
       {
        "icono": "olla",
        "texto": "Vierte todo el caldo de pescado caliente con el azafrán sobre el arroz. Cocina a fuego medio durante 12 minutos moviendo la cazuela suavemente de vez en cuando.",
        "usa": [
         "900 ml de caldo de pescado bajo en sal",
         "1 pizca de hebras de azafrán"
        ],
        "fuego": "medio",
        "min": 12
       },
       {
        "icono": "olla",
        "texto": "Incorpora los dados de rape y los langostinos pelados. Baja a fuego suave y cocina durante 4 minutos más para que el pescado se haga en su punto.",
        "usa": [
         "300 g de lomo de rape sin espinas",
         "200 g de langostinos crudos pelados"
        ],
        "fuego": "suave",
        "min": 4
       },
       {
        "icono": "emplatar",
        "texto": "Apaga el fuego, tapa la cazuela y deja reposar el arroz durante 3 minutos. Sirve el arroz meloso en los platos. Para la ración del niño, desmenuza con un tenedor sus dados de rape y corta los langostinos a la mitad longitudinalmente.",
        "min": 3
       }
      ]
     }
    ]
   },
   {
    "dia": "Sábado",
    "momento": "Cena",
    "fecha": "2026-12-05",
    "opciones": [
     {
      "id": "pizza-pollo-barbacoa-maiz",
      "titulo": "Pizza de pollo barbacoa y maíz",
      "subtitulo": "Con cebolla y mozzarella",
      "cocina": "Americana",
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
       "verdura": 20,
       "proteina": 35,
       "hidratos": 45
      },
      "porque": "Noche de pizza casera para el sábado, con proteína y algo de verdura.",
      "truco": "Que él reparta el maíz y el queso sobre la masa.",
      "etiquetas": [
       "Carne blanca",
       "Horno"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "1 masa de pizza refrigerada (260 g)",
       "4 cucharadas de tomate frito (60 g)",
       "2 cucharadas de salsa barbacoa suave (30 g)",
       "200 g de pechuga de pollo cocinada y desmigada",
       "1/2 cebolla pequeña (50 g)",
       "100 g de maíz dulce en conserva (escurrido)",
       "150 g de queso mozzarella rallado"
      ],
      "pasos": [
       {
        "icono": "horno",
        "texto": "Precalienta el horno a 220 °C con calor arriba y abajo para que esté muy caliente cuando metas la pizza."
       },
       {
        "icono": "cortar",
        "texto": "Pela la cebolla y córtala en juliana fina: trocéala a la mitad y haz cortes muy finitos en forma de tiras alargadas.",
        "usa": [
         "1/2 cebolla pequeña (50 g)"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "En un recipiente pequeño, mezcla las 4 cucharadas de tomate frito con las 2 cucharadas de salsa barbacoa suave hasta conseguir una salsa homogénea.",
        "usa": [
         "4 cucharadas de tomate frito (60 g)",
         "2 cucharadas de salsa barbacoa suave (30 g)"
        ]
       },
       {
        "icono": "horno",
        "texto": "Desenrolla la masa de pizza y colócala con su propio papel vegetal sobre una bandeja apta para horno.",
        "usa": [
         "1 masa de pizza refrigerada (260 g)"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "Extiende la mezcla de salsas sobre la masa usando el dorso de una cuchara, dejando un borde libre de unos 1 cm alrededor."
       },
       {
        "icono": "mezclar",
        "texto": "Reparte de forma uniforme el pollo desmigado y las tiras de cebolla por toda la superficie de la pizza.",
        "usa": [
         "200 g de pechuga de pollo cocinada y desmigada"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "Invita a tu hijo a repartir con sus manos el maíz dulce y el queso mozzarella rallado por encima de la pizza.",
        "usa": [
         "100 g de maíz dulce en conserva (escurrido)",
         "150 g de queso mozzarella rallado"
        ],
        "consejo": "A los niños de 4 años les encanta participar esparciendo el queso y el maíz."
       },
       {
        "icono": "horno",
        "texto": "Mete la bandeja en el horno a media altura y hornea a 220 °C durante 12 a 15 minutos.",
        "min": 13,
        "consejo": "Sabrás que está lista cuando los bordes estén dorados y el queso completamente fundido y burbujeante."
       },
       {
        "icono": "emplatar",
        "texto": "Saca la pizza del horno con cuidado de no quemarte, córtala en porciones y sirve en la mesa."
       }
      ]
     },
     {
      "id": "coca-recapte-verduras-asadas",
      "titulo": "Coca de recapte",
      "subtitulo": "Coca catalana de verduras asadas y atún",
      "cocina": "Española",
      "imagen": "pizza",
      "peques": false,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 45,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 50,
       "proteina": 20,
       "hidratos": 30
      },
      "porque": "Un clásico catalán ligero, con mucha verdura asada.",
      "truco": "Córtale una tira estrecha y ponle el atún por encima a su gusto.",
      "etiquetas": [
       "Verdura",
       "Horno",
       "Pescado"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "1 masa de coca o pizza fina (260 g)",
       "150 g de pimiento rojo asado en tiras",
       "150 g de berenjena asada en tiras",
       "100 g de cebolla asada en tiras",
       "2 latas de atún en aceite de oliva (160 g en total)",
       "2 cucharadas de aceite de oliva virgen extra (30 ml)",
       "1 pizca de sal (1 g)"
      ],
      "pasos": [
       {
        "icono": "horno",
        "texto": "Precalienta el horno a 220 °C con calor arriba y abajo para tener la temperatura adecuada."
       },
       {
        "icono": "cortar",
        "texto": "Si las verduras asadas no vienen cortadas, haz tiras alargadas y finas sobre una tabla de cortar.",
        "usa": [
         "150 g de pimiento rojo asado en tiras",
         "150 g de berenjena asada en tiras",
         "100 g de cebolla asada en tiras"
        ]
       },
       {
        "icono": "horno",
        "texto": "Estira la masa de coca bien fina sobre una bandeja de horno cubierta con papel de hornear.",
        "usa": [
         "1 masa de coca o pizza fina (260 g)"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "Coloca las tiras de pimiento, berenjena y cebolla intercaladas sobre la masa, dejando 1 cm libre en el borde, y añade una pizca de sal.",
        "usa": [
         "1 pizca de sal (1 g)"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "Abre las latas de atún, escurre parte del aceite y reparte la mitad del atún desmigado por encima de las verduras.",
        "usa": [
         "2 latas de atún en aceite de oliva (160 g en total)"
        ]
       },
       {
        "icono": "horno",
        "texto": "Introduce la coca en el horno a 220 °C y hornea durante 15 a 18 minutos.",
        "min": 16,
        "consejo": "La masa debe quedar crujiente y dorada por debajo."
       },
       {
        "icono": "emplatar",
        "texto": "Saca la coca del horno, reparte el atún restante por encima y vierte las 2 cucharadas de aceite de oliva en un hilo fino sobre toda la coca.",
        "usa": [
         "2 cucharadas de aceite de oliva virgen extra (30 ml)"
        ]
       },
       {
        "icono": "emplatar",
        "texto": "Corta una tira estrecha sin trozos grandes de verdura para el niño y ponle el atún desmenuzado por encima a su gusto."
       }
      ]
     },
     {
      "id": "magret-pato-naranja-pure-boniato",
      "titulo": "Magret de pato con salsa de naranja",
      "subtitulo": "Sobre puré de boniato",
      "cocina": "Mediterránea",
      "imagen": "generico",
      "peques": false,
      "healthy": false,
      "gourmet": true,
      "airfryer": false,
      "rapida": false,
      "tiempo": 45,
      "dificultad": "Media",
      "raciones": 3,
      "plato": {
       "verdura": 25,
       "proteina": 40,
       "hidratos": 35
      },
      "porque": "Capricho de sábado noche con un buen producto y una salsa sencilla.",
      "truco": "Corta su parte muy fina, bien hecha, con el puré y la salsa aparte.",
      "etiquetas": [
       "Carne",
       "Sartén"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "1 magret de pato (400 g)",
       "500 g de boniato",
       "20 g de mantequilla",
       "2 naranjas (150 ml de zumo)",
       "1 cucharadita de miel (10 g)",
       "100 ml de caldo de pollo bajo en sal",
       "1 pizca de sal (1 g)"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Pela 500 g de boniato, lávalo bien con agua y córtalo en dados medianos de unos 2 cm.",
        "usa": [
         "500 g de boniato"
        ]
       },
       {
        "icono": "olla",
        "texto": "Pon los dados de boniato en una olla con abundante agua y cuece a fuego medio durante 20 minutos hasta que queden muy blandos.",
        "fuego": "medio",
        "min": 20,
        "consejo": "Pincha un trozo con un tenedor: si entra sin resistencia, está listo."
       },
       {
        "icono": "mezclar",
        "texto": "Escurre el boniato, vuelve a ponerlo en el recipiente seco junto con 20 g de mantequilla y 1 pizca de sal, y aplasta con un tenedor hasta lograr un puré fino.",
        "usa": [
         "20 g de mantequilla",
         "1 pizca de sal (1 g)"
        ]
       },
       {
        "icono": "cortar",
        "texto": "Con un cuchillo bien afilado, haz cortes superficiales en forma de rombos sobre la capa de grasa del magret de pato sin llegar a cortar la carne.",
        "usa": [
         "1 magret de pato (400 g)"
        ]
       },
       {
        "icono": "sarten",
        "texto": "Coloca el magret en una sartén fría sin aceite, con la parte de la grasa tocando la sartén, y enciende el fuego a nivel medio durante 8 minutos para pochar la grasa (derretirla suavemente mientras se dora).",
        "fuego": "medio",
        "min": 8,
        "consejo": "Retira con una cuchara el exceso de grasa que se vaya acumulando en la sartén para evitar salpicaduras."
       },
       {
        "icono": "sarten",
        "texto": "Da la vuelta al magret y cocina por el lado de la carne a fuego medio durante 3 a 4 minutos. Retíralo a una tabla y déjalo reposar 5 minutos.",
        "fuego": "medio",
        "min": 4
       },
       {
        "icono": "sarten",
        "texto": "Exprime las 2 naranjas hasta obtener 150 ml de zumo. En la misma sartén sin la grasa del pato, añade el zumo, 1 cucharadita de miel y 100 ml de caldo de pollo.",
        "usa": [
         "2 naranjas (150 ml de zumo)",
         "1 cucharadita de miel (10 g)",
         "100 ml de caldo de pollo bajo en sal"
        ]
       },
       {
        "icono": "sarten",
        "texto": "Reduce la salsa cocinándola a fuego medio durante 5 minutos hasta que espese ligeramente y tome una textura almibarada.",
        "fuego": "medio",
        "min": 5
       },
       {
        "icono": "cortar",
        "texto": "Corta el magret en láminas finas. Corta la ración del niño muy fina y asegúrate de pasarla unos segundos más por la sartén si prefiere la carne bien hecha."
       },
       {
        "icono": "emplatar",
        "texto": "Sirve una base de puré de boniato, coloca encima las láminas de magret y riega con la salsa de naranja (dejando la salsa aparte para el niño)."
       }
      ]
     }
    ]
   },
   {
    "dia": "Domingo",
    "momento": "Comida",
    "fecha": "2026-12-06",
    "opciones": [
     {
      "id": "fideos-cazuela-costilla",
      "titulo": "Fideos a la cazuela con costilla",
      "subtitulo": "Con sofrito y un poco de alioli suave aparte",
      "cocina": "Española",
      "imagen": "pasta",
      "peques": false,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 55,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 25,
       "proteina": 35,
       "hidratos": 40
      },
      "porque": "Un guiso de cuchara catalán de domingo.",
      "truco": "Retira los huesos de su ración y sírvesela con la costilla deshuesada en trocitos.",
      "etiquetas": [
       "Carne",
       "Olla",
       "Pasta"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "400 g de costilla de cerdo en trozos pequeños",
       "250 g de fideos gruesos (nº 4)",
       "1 cebolla mediana (150 g)",
       "1 pimiento verde italiano (100 g)",
       "2 tomates maduros (200 g)",
       "2 dientes de ajo",
       "1 cucharadita de pimentón dulce (3 g)",
       "750 ml de caldo de carne bajo en sal",
       "3 cucharadas de aceite de oliva virgen extra (45 ml)",
       "1 pizca de sal (2 g)",
       "2 cucharadas de alioli suave (30 g)"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Pica la cebolla, el pimiento verde y los dientes de ajo en dados muy pequeños. Pela los tomates y tritúralos o pícalos muy fino.",
        "usa": [
         "1 cebolla mediana (150 g)",
         "1 pimiento verde italiano (100 g)",
         "2 dientes de ajo",
         "2 tomates maduros (200 g)"
        ]
       },
       {
        "icono": "olla",
        "texto": "En una cazuela ancha, echa el aceite de oliva a fuego fuerte. Añade los trozos de costilla con una pizca de sal y dóralos hasta que cambien de color y se pongan tostados por fuera.",
        "usa": [
         "400 g de costilla de cerdo en trozos pequeños",
         "3 cucharadas de aceite de oliva virgen extra (45 ml)",
         "1 pizca de sal (2 g)"
        ],
        "fuego": "fuerte",
        "min": 8,
        "consejo": "Dorar significa cocinar la carne por fuera a temperatura alta para sellar sus jugos sin llegar a cocinarla por completo dentro."
       },
       {
        "icono": "olla",
        "texto": "Baja a fuego suave, aparta un poco la carne hacia los lados de la cazuela y añade la cebolla, el pimiento y el ajo picados. Pocha las verduras cocinándolas a fuego suave hasta que estén blanditas y transparentes.",
        "fuego": "suave",
        "min": 10,
        "consejo": "Pochar es cocinar la verdura despacio con poco fuego para que suelte su agua sin quemarse."
       },
       {
        "icono": "olla",
        "texto": "Agrega la cucharadita de pimentón dulce, remueve 5 segundos para que no se queme e incorpora inmediatamente el tomate picado. Remueve todo junto a fuego suave hasta que el tomate reduzca su agua.",
        "usa": [
         "1 cucharadita de pimentón dulce (3 g)"
        ],
        "fuego": "suave",
        "min": 5
       },
       {
        "icono": "olla",
        "texto": "Vierte el caldo de carne en la cazuela, sube a fuego medio hasta que empiece a hervir y deja cocer para que la carne se ponga muy tierna.",
        "usa": [
         "750 ml de caldo de carne bajo en sal"
        ],
        "fuego": "medio",
        "min": 15,
        "consejo": "Comprueba que la carne empieza a ablandarse pinchando un trozo con un tenedor."
       },
       {
        "icono": "olla",
        "texto": "Añade los fideos gruesos a la cazuela repartiéndolos bien. Cuece a fuego medio removiendo de vez en cuando hasta que absorban casi todo el caldo y queden melosos.",
        "usa": [
         "250 g de fideos gruesos (nº 4)"
        ],
        "fuego": "medio",
        "min": 12,
        "consejo": "Si ves que se queda seco antes de tiempo, añade medio vaso de agua caliente."
       },
       {
        "icono": "emplatar",
        "texto": "Apaga el fuego y deja reposar 3 minutos. Para el niño de 4 años, retira los huesos de su ración y sírvele la carne bien deshuesada y desmenuzada en trocitos junto con los fideos. Los adultos pueden acompañar su plato con un poco de alioli suave aparte.",
        "usa": [
         "2 cucharadas de alioli suave (30 g)"
        ]
       }
      ]
     },
     {
      "id": "macarrones-tomate-atun-gratinados",
      "titulo": "Macarrones con tomate y atún gratinados",
      "subtitulo": "Con zanahoria rallada en la salsa",
      "cocina": "Italiana",
      "imagen": "pasta",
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
      "porque": "Los macarrones gratinados son un acierto seguro para el peque.",
      "truco": "Que él espolvoree el queso antes de gratinar.",
      "etiquetas": [
       "Pescado",
       "Pasta",
       "Horno"
      ],
      "foto": "https://images.pexels.com/photos/11889305/pexels-photo-11889305.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "250 g de macarrones",
       "1 cebolla mediana (150 g)",
       "1 zanahoria grande (100 g)",
       "400 g de tomate triturado",
       "160 g de atún en conserva (2 latas escurridas)",
       "100 g de queso rallado para gratinar",
       "2 cucharadas de aceite de oliva virgen extra (30 ml)",
       "1 pizca de sal (2 g)",
       "1,5 l de agua"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Enciende el horno a 220 °C con calor arriba y abajo para que se vaya calentando. Pica la cebolla muy finita y pela y ralla la zanahoria con un rallador de queso.",
        "usa": [
         "1 cebolla mediana (150 g)",
         "1 zanahoria grande (100 g)"
        ]
       },
       {
        "icono": "olla",
        "texto": "Pon los 1,5 litros de agua en una olla a fuego fuerte. Cuando rompa a hervir, añade la pizca de sal y los macarrones. Cuece durante el tiempo que indique el paquete (unos 9 minutos) y escúrrelos.",
        "usa": [
         "250 g de macarrones",
         "1,5 l de agua",
         "1 pizca de sal (2 g)"
        ],
        "fuego": "fuerte",
        "min": 9
       },
       {
        "icono": "sarten",
        "texto": "En una sartén grande, pon las 2 cucharadas de aceite de oliva a fuego suave. Añade la cebolla y la zanahoria rallada y pocha hasta que estén bien tiernas.",
        "usa": [
         "2 cucharadas de aceite de oliva virgen extra (30 ml)"
        ],
        "fuego": "suave",
        "min": 8,
        "consejo": "Pochar es cocinar lentamente a fuego bajo hasta que la verdura se ablande sin dorarse demasiado."
       },
       {
        "icono": "sarten",
        "texto": "Añade el tomate triturado a la sartén y cocina a fuego suave removiendo de vez en cuando. Si lo prefieres, pasa la salsa por la batidora para que quede completamente fina y sin tropezones de verdura.",
        "usa": [
         "400 g de tomate triturado"
        ],
        "fuego": "suave",
        "min": 10
       },
       {
        "icono": "mezclar",
        "texto": "Escurre el aceite de las latas de atún, desmenúzalo con un tenedor e incorpóralo a la salsa de tomate mezclando bien.",
        "usa": [
         "160 g de atún en conserva (2 latas escurridas)"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "Junta los macarrones escurridos con la salsa de tomate y atún en la sartén o en un bol grande hasta que la pasta quede bien cubierta."
       },
       {
        "icono": "mezclar",
        "texto": "Pasa los macarrones a una fuente apta para horno. Pide al niño que te ayude a espolvorear todo el queso rallado por la superficie repartiéndolo bien.",
        "usa": [
         "100 g de queso rallado para gratinar"
        ]
       },
       {
        "icono": "horno",
        "texto": "Mete la fuente en el horno precalentado a 220 °C en la parte alta. Gratina hasta que el queso esté derretido y doradito por encima.",
        "min": 9,
        "consejo": "Gratinar consiste en dorar la capa superior de los alimentos con calor fuerte directo desde arriba."
       },
       {
        "icono": "emplatar",
        "texto": "Saca la fuente del horno con cuidado de no quemarte, deja atemperar unos minutos y sirve las raciones comprobando que la pasta del niño no esté demasiado caliente."
       }
      ]
     },
     {
      "id": "paletilla-cordero-horno-patatas-romero",
      "titulo": "Paletilla de cordero al horno",
      "subtitulo": "Con patatas, cebolla y romero",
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
       "verdura": 25,
       "proteina": 45,
       "hidratos": 30
      },
      "porque": "El asado de domingo, tierno y sencillo.",
      "truco": "Sírvele la carne bien deshuesada en trocitos con patatas y su jugo.",
      "etiquetas": [
       "Carne",
       "Horno"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "1 paletilla de cordero lechal (900 g)",
       "3 patatas medianas (500 g)",
       "1 cebolla grande (200 g)",
       "2 dientes de ajo",
       "1 ramita de romero fresco",
       "100 ml de vino blanco",
       "150 ml de agua",
       "3 cucharadas de aceite de oliva virgen extra (45 ml)",
       "1 pizca de sal (2 g)"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Precalienta el horno a 180 °C con calor arriba y abajo. Pela las patatas y la cebolla y córtalas en rodajas finas de medio centímetro de grosor.",
        "usa": [
         "3 patatas medianas (500 g)",
         "1 cebolla grande (200 g)"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "En una bandeja grande para horno, coloca las rodajas de patata y cebolla haciendo una capa de base. Añade una cucharada de aceite de oliva y una pizca de sal.",
        "usa": [
         "1 cucharada de aceite de oliva virgen extra (15 ml)",
         "1 pizca de sal (2 g)"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "Pica los dientes de ajo y las hojas de romero fresco muy fino. Pincela la paletilla de cordero con 2 cucharadas de aceite de oliva y faspórala con la mezcla de ajo y romero.",
        "usa": [
         "1 paletilla de cordero lechal (900 g)",
         "2 dientes de ajo",
         "1 ramita de romero fresco",
         "2 cucharadas de aceite de oliva virgen extra (30 ml)"
        ]
       },
       {
        "icono": "horno",
        "texto": "Coloca la paletilla sobre la cama de patatas y cebolla. Vierte por el lateral de la bandeja el vino blanco y el agua cuidando de no lavar el adobo de la carne.",
        "usa": [
         "100 ml de vino blanco",
         "150 ml de agua"
        ]
       },
       {
        "icono": "horno",
        "texto": "Mete la bandeja al horno a 180 °C durante 30 minutos. Pasado ese tiempo, saca la bandeja, da la vuelta a la paletilla con cuidado y riégala con los jugos del fondo con ayuda de una cuchara.",
        "min": 30,
        "consejo": "Regar la carne con su propio jugo evita que se seque durante el horneado."
       },
       {
        "icono": "horno",
        "texto": "Hornea durante 20 minutos más a 180 °C. Tras ese tiempo, sube la temperatura del horno a 210 °C durante 10 minutos finales para que la piel quede crujiente y dorada.",
        "min": 30
       },
       {
        "icono": "emplatar",
        "texto": "Saca del horno. Para la ración del niño, desmiga la carne retirando minuciosamente todos los huesos y ternillas, y sírvela cortada en trocitos pequeños junto con las patatas asadas y un poquito del jugo.",
        "consejo": "Revisa con los dedos la carne del niño para asegurarte de que no quede ningún huesecillo suelto."
       }
      ]
     }
    ]
   },
   {
    "dia": "Domingo",
    "momento": "Cena",
    "fecha": "2026-12-06",
    "opciones": [
     {
      "id": "crema-champinones-picatostes",
      "titulo": "Crema de champiñones",
      "subtitulo": "Con picatostes al horno",
      "cocina": "Casera",
      "imagen": "crema",
      "peques": false,
      "healthy": true,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 30,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 60,
       "proteina": 20,
       "hidratos": 20
      },
      "porque": "Cena de domingo suave y caliente después del asado.",
      "truco": "Que él eche los picatostes justo antes de comérsela.",
      "etiquetas": [
       "Verdura",
       "Olla"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "400 g de champiñones limpios",
       "1 puerro grande (150 g)",
       "1 patata pequeña (100 g)",
       "500 ml de caldo de verduras",
       "50 ml de leche entera",
       "60 g de pan del día anterior",
       "3 cucharadas (30 ml) de aceite de oliva virgen extra",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Precalentar el horno a 200 °C con calor arriba y abajo. Cortar 60 g de pan del día anterior en dados pequeños de 1 cm de tamaño.",
        "usa": [
         "60 g de pan del día anterior"
        ],
        "min": 5
       },
       {
        "icono": "cortar",
        "texto": "Lavar y preparar las verduras: cortar 150 g de puerro en rodajitas finas, pelar y cascar 100 g de patata en trozos pequeños, y cortar 400 g de champiñones limpios en láminas.",
        "usa": [
         "150 g de puerro grande",
         "100 g de patata pequeña",
         "400 g de champiñones limpios"
        ],
        "min": 5
       },
       {
        "icono": "olla",
        "texto": "En una olla, calentar 2 cucharadas (20 ml) de aceite de oliva a fuego medio. Añadir el puerro y la patata para pochar: cocinar a fuego suave removiendo durante 5 minutos hasta que el puerro esté transparente y blandito.",
        "usa": [
         "150 g de puerro grande",
         "100 g de patata pequeña",
         "2 cucharadas (20 ml) de aceite de oliva virgen extra"
        ],
        "fuego": "suave",
        "min": 5,
        "consejo": "Pochar significa cocinar despacio sin subir el fuego para que la verdura se ablande sin dorarse."
       },
       {
        "icono": "olla",
        "texto": "Añadir los 400 g de champiñones laminados a la olla. Saltear a fuego medio removiendo con una cuchara de madera durante 5 minutos hasta que suelten su agua y mengüen.",
        "usa": [
         "400 g de champiñones limpios"
        ],
        "fuego": "medio",
        "min": 5
       },
       {
        "icono": "olla",
        "texto": "Vertemos los 500 ml de caldo de verduras y añadimos 1 pizca de sal. Dejar cocer a fuego medio durante 15 minutos hasta que la patata esté completamente tierna.",
        "usa": [
         "500 ml de caldo de verduras",
         "1 pizca de sal"
        ],
        "fuego": "medio",
        "min": 15,
        "consejo": "Comprueba que la patata está hecha pinchándola con la punta de un cuchillo; debe entrar muy fácil."
       },
       {
        "icono": "horno",
        "texto": "Mientras se termina de cocer la sopa, colocar los dados de pan en una bandeja de horno y rociar con 1 cucharada (10 ml) de aceite de oliva. Hornear a 200 °C durante 7 minutos hasta que estén doraditos y crujientes.",
        "usa": [
         "60 g de pan del día anterior",
         "1 cucharada (10 ml) de aceite de oliva virgen extra"
        ],
        "min": 7
       },
       {
        "icono": "mezclar",
        "texto": "Retirar la olla del fuego, añadir los 50 ml de leche entera y triturar todo muy bien con la batidora de mano hasta conseguir una crema fina y sin trozos.",
        "usa": [
         "50 ml de leche entera"
        ],
        "min": 3
       },
       {
        "icono": "emplatar",
        "texto": "Servir la crema bien caliente en cuencos. Para el niño, ponerle su ración templada y dejar que sea él quien eche los picatostes crujientes por encima justo antes de comer."
       }
      ]
     },
     {
      "id": "mini-hamburguesas-pavo-boniato",
      "titulo": "Mini hamburguesas de pavo",
      "subtitulo": "Con bastones de boniato al horno",
      "cocina": "Americana",
      "imagen": "hamburguesa",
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
       "proteina": 40,
       "hidratos": 35
      },
      "porque": "Hamburguesitas a su medida, con carne blanca.",
      "truco": "Monta la suya como un mini bocadillo con un poco de lechuga y tomate en rodajas.",
      "etiquetas": [
       "Carne blanca",
       "Horno",
       "Sartén"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "400 g de carne picada de pavo",
       "50 g de cebolla (1/2 cebolla pequeña)",
       "30 g de pan rallado",
       "300 g de boniato (1 unidad grande)",
       "2 cucharadas (20 ml) de aceite de oliva virgen extra",
       "6 panecillos pequeños para hamburguesa",
       "3 hojas de lechuga",
       "120 g de tomate (1 tomate mediano)",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Precalentar el horno a 200 °C con calor arriba y abajo. Pelar 300 g de boniato con un pelador de patatas y cortarlo en bastones de 1 cm de grosor.",
        "usa": [
         "300 g de boniato"
        ],
        "min": 5
       },
       {
        "icono": "horno",
        "texto": "Extender los bastones de boniato en una bandeja de horno, verter 1 cucharada (10 ml) de aceite de oliva y 1 pizca de sal, y mezclar con las manos. Hornear a 200 °C durante 25 minutos hasta que estén dorados por fuera y tiernos por dentro.",
        "usa": [
         "300 g de boniato",
         "1 cucharada (10 ml) de aceite de oliva virgen extra",
         "1 pizca de sal"
        ],
        "min": 25
       },
       {
        "icono": "mezclar",
        "texto": "En un bol, poner 400 g de carne picada de pavo, 50 g de cebolla rallada, 30 g de pan rallado y 1 pizca de sal. Mezclar todo con las manos y formar 6 mini hamburguesas redondas y aplastadas.",
        "usa": [
         "400 g de carne picada de pavo",
         "50 g de cebolla",
         "30 g de pan rallado",
         "1 pizca de sal"
        ],
        "min": 5
       },
       {
        "icono": "sarten",
        "texto": "Calentar 1 cucharada (10 ml) de aceite de oliva en una sartén grande a fuego medio. Colocar las 6 mini hamburguesas y cocinar durante 4 minutos sin moverlas.",
        "usa": [
         "2 cucharadas (20 ml) de aceite de oliva virgen extra"
        ],
        "fuego": "medio",
        "min": 4
       },
       {
        "icono": "sarten",
        "texto": "Dar la vuelta a las mini hamburguesas con una espátula y cocinar otros 4 minutos por el otro lado hasta que estén bien doradas y cocinadas por dentro.",
        "fuego": "medio",
        "min": 4,
        "consejo": "Asegúrate de que la carne de pavo no quede rosada en el centro cortando una ligeramente."
       },
       {
        "icono": "cortar",
        "texto": "Lavar 3 hojas de lechuga y secarlas. Cortar 120 g de tomate en rodajas finas y abrir los 6 panecillos pequeños por la mitad.",
        "usa": [
         "3 hojas de lechuga",
         "120 g de tomate",
         "6 panecillos pequeños para hamburguesa"
        ],
        "min": 3
       },
       {
        "icono": "emplatar",
        "texto": "Servir las mini hamburguesas acompañadas de los bastones de boniato al horno. Para el niño, montar la suya como un mini bocadillo colocando la mini hamburguesa, una rodajita de tomate y un trozo de lechuga dentro de su panecillo.",
        "usa": [
         "6 panecillos pequeños para hamburguesa",
         "3 hojas de lechuga",
         "120 g de tomate"
        ]
       }
      ]
     },
     {
      "id": "raviolis-setas-salsa-parmesano",
      "titulo": "Raviolis de setas con salsa de parmesano",
      "subtitulo": "Con champiñones salteados y un toque de tomillo",
      "cocina": "Italiana",
      "imagen": "pasta",
      "peques": false,
      "healthy": false,
      "gourmet": true,
      "airfryer": false,
      "rapida": false,
      "tiempo": 30,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 25,
       "proteina": 30,
       "hidratos": 45
      },
      "porque": "Capricho italiano fácil para cerrar el fin de semana.",
      "truco": "Sírvele los raviolis con un poco de mantequilla y queso, sin la salsa si no le gusta.",
      "etiquetas": [
       "Pasta",
       "Sartén"
      ],
      "foto": "https://images.pexels.com/photos/33474122/pexels-photo-33474122.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "300 g de raviolis frescos de setas",
       "150 g de setas variadas o champiñones",
       "200 ml de nata ligera para cocinar",
       "50 g de queso parmesano rallado",
       "15 g de mantequilla",
       "1 cucharada (10 ml) de aceite de oliva virgen extra",
       "1/2 cucharadita de tomillo seco",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "olla",
        "texto": "Llenar una olla grande con unos 2 litros de agua y poner a calentar a fuego fuerte hasta que comience a hervir.",
        "fuego": "fuerte",
        "min": 5
       },
       {
        "icono": "cortar",
        "texto": "Lavar 150 g de setas y cortarlas en láminas delgadas sobre una tabla de picar.",
        "usa": [
         "150 g de setas variadas o champiñones"
        ],
        "min": 3
       },
       {
        "icono": "sarten",
        "texto": "En una sartén a fuego medio, añadir 1 cucharada (10 ml) de aceite de oliva, los 150 g de setas laminadas y 1/2 cucharadita de tomillo. Saltear removiendo durante 5 minutos hasta que estén doradas y reservar en un plato.",
        "usa": [
         "150 g de setas variadas o champiñones",
         "1 cucharada (10 ml) de aceite de oliva virgen extra",
         "1/2 cucharadita de tomillo seco"
        ],
        "fuego": "medio",
        "min": 5
       },
       {
        "icono": "olla",
        "texto": "Cuando el agua de la olla rompa a hervir, añadir 1 pizca de sal y los 300 g de raviolis frescos de setas. Cocer a fuego medio durante 4 minutos. Escurrir reservando medio vaso de agua de la cocción.",
        "usa": [
         "300 g de raviolis frescos de setas",
         "1 pizca de sal"
        ],
        "fuego": "medio",
        "min": 4,
        "consejo": "La pasta fresca se cocina muy rápido; en 3-4 minutos estará 'al dente' (tierna por fuera pero firme al morder)."
       },
       {
        "icono": "sarten",
        "texto": "En la misma sartén a fuego suave, verter 200 ml de nata ligera y calentar 2 minutos. Añadir 40 g de queso parmesano rallado y remover despacio hasta formar una salsa suave e integrada.",
        "usa": [
         "200 ml de nata ligera para cocinar",
         "50 g de queso parmesano rallado"
        ],
        "fuego": "suave",
        "min": 3
       },
       {
        "icono": "mezclar",
        "texto": "Separar un plato de raviolis cocidos para el niño. Añadir el resto de raviolis a la sartén con la salsa de parmesano y mezclar con cuidado durante 1 minuto a fuego suave para que se bañen bien.",
        "usa": [
         "300 g de raviolis frescos de setas"
        ],
        "fuego": "suave",
        "min": 1
       },
       {
        "icono": "emplatar",
        "texto": "Emplatar la pasta para los adultos cubierta con la salsa de parmesano y las setas salteadas reservadas por encima. Para el niño, mezclar su plato de raviolis con 15 g de mantequilla y los 10 g restantes de queso parmesano rallado sin salsa pesada.",
        "usa": [
         "15 g de mantequilla",
         "50 g de queso parmesano rallado"
        ]
       }
      ]
     }
    ]
   }
  ],
  "compra": []
 }
};
