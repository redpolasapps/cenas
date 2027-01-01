// Lo genera scripts/expandir.mjs a partir del plan de Claude. Ver AGENTE.md
window.MENU_DATA = {
 "actualizado": "2027-01-01T06:05:38+01:00",
 "plan": "2027-01-01.json",
 "hoy": {
  "fecha": "2027-01-01",
  "cole": {},
  "consejo": "Hoy es Año Nuevo y no hay cole (además, aún no tengo el menú de enero: hay que pasárselo al agente): tras las comilonas de estos días, cenas ligeras con huevo, marisco, verdura y carne blanca, y poco hidrato.",
  "explicacion": "Seguimos de vacaciones y no tengo el menú del cole de esta semana, así que cuento solo las cenas: vamos sobrados de pescado (casi cada noche), con 3 de legumbre, 3 de huevo y ya 2 de carne roja, así que hoy nada de ternera. Después de Nochevieja propongo cosas ligeras con mucha verdura (menestra con huevo, langostinos con espárragos, revuelto rápido), dos opciones fáciles para el peque (ñoquis y arroz a la cubana) y, de capricho, un pollo a la catalana con ciruelas muy de fiesta.",
  "cenas": [
   {
    "id": "gnocchis-salteados-con-tomate-dulce-y-mozzarella",
    "titulo": "Ñoquis salteados con tomate dulce y mozzarella fundida",
    "subtitulo": "Un bocado tierno y reconfortante que gusta a todos",
    "cocina": "Italiana",
    "imagen": "pasta",
    "peques": true,
    "healthy": false,
    "gourmet": false,
    "tiempo": 20,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 40,
     "proteina": 20,
     "hidratos": 40
    },
    "porque": "Un plato suave y seguro para el peque, con tomate y queso fundido, después de varios días de pescado.",
    "truco": "Deja que la mozzarella se funda tapando la sartén al final para que cree hilos suaves que diviertan al peque.",
    "etiquetas": [
     "gnocchi",
     "pasta",
     "tomate",
     "peques"
    ],
    "foto": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Gnocchi_alla_sorrentina.jpg/960px-Gnocchi_alla_sorrentina.jpg",
    "fotoCredito": "Davide Zambelli / Wikimedia Commons (CC BY 3.0)",
    "fotosUrl": "",
    "ingredientes": [
     "500 g de ñoquis de patata",
     "1 litro de agua",
     "1 pizca de sal",
     "1 cucharada de aceite de oliva virgen extra",
     "250 g de salsa de tomate frito casero suave",
     "150 g de queso mozzarella fresca en bola"
    ],
    "pasos": [
     {
      "icono": "olla",
      "texto": "Vierte el agua y la pizca de sal en una olla mediana y ponla a calentar a fuego fuerte hasta que comience a hervir con burbujas grandes.",
      "usa": [
       "1 litro de agua",
       "1 pizca de sal"
      ],
      "fuego": "fuerte",
      "min": 5
     },
     {
      "icono": "cortar",
      "texto": "Saca la bola de mozzarella de su suero, sécala ligeramente con papel de cocina y córtala en dados pequeños de 1 cm sobre una tabla.",
      "usa": [
       "150 g de queso mozzarella fresca en bola"
      ]
     },
     {
      "icono": "olla",
      "texto": "Echa los ñoquis con cuidado en la olla con el agua hirviendo y vigílalos atentamente durante unos 2 minutos.",
      "usa": [
       "500 g de ñoquis de patata"
      ],
      "fuego": "fuerte",
      "min": 2,
      "consejo": "Sabrás que están listos exactamente cuando suban y floten en la superficie del agua."
     },
     {
      "icono": "sarten",
      "texto": "Mientras tanto, en una sartén grande calienta la cucharada de aceite y vierte la salsa de tomate frito a fuego suave para que se temple.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra",
       "250 g de salsa de tomate frito casero suave"
      ],
      "fuego": "suave",
      "min": 2
     },
     {
      "icono": "sarten",
      "texto": "Recoge los ñoquis flotantes con una espumadera o colador, escúrrelos e incorpóralos directamente a la sartén con la salsa de tomate, mezclando con cuidado para que no se rompan.",
      "fuego": "suave",
      "min": 1
     },
     {
      "icono": "sarten",
      "texto": "Reparte los dados de mozzarella por encima de los ñoquis, tapa la sartén con una tapadera y cocina a fuego suave hasta que el queso se derrita formando hilos.",
      "usa": [
       "150 g de queso mozzarella fresca en bola"
      ],
      "fuego": "suave",
      "min": 2,
      "consejo": "El vapor atrapado por la tapa fundirá el queso sin necesidad de remover ni quemar el tomate."
     },
     {
      "icono": "emplatar",
      "texto": "Sirve los ñoquis templados en platos hondos para disfrutar de los hilos de queso suave.",
      "consejo": "Comprueba con el dorso de la cuchara que no queden zonas demasiado calientes antes de servir al niño."
     }
    ]
   },
   {
    "id": "revuelto-champinones-espinacas-rapido",
    "titulo": "Revuelto rápido de champiñones y espinacas",
    "subtitulo": "Con tostada integral y tomate rallado",
    "cocina": "Casera",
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
    "porque": "La súper rápida del viernes: huevo y verdura en 10 minutos para el día de Año Nuevo.",
    "truco": "Pon su parte en una tostada cortada en tiras para que la coja con la mano.",
    "etiquetas": [
     "Huevo",
     "Sartén",
     "Rápida"
    ],
    "foto": "https://images.unsplash.com/photo-1563690449029-d6e1b8d6003d?ixid=M3wxMTQxMzk5fDB8MXxzZWFyY2h8Mnx8c2NyYW1ibGVkJTIwZWdncyUyMHNwaW5hY2glMjBtdXNocm9vbXN8ZW58MXwwfHx8MTc5NTQxMDMwM3ww&ixlib=rb-4.1.0&fm=jpg&q=70&w=600&h=400&fit=crop",
    "fotoCredito": "amirali mirhashemian / Unsplash",
    "fotosUrl": "",
    "ingredientes": [
     "5 huevos grandes",
     "200 g de champiñones laminados (1 bandeja)",
     "100 g de espinacas frescas (1 bolsa)",
     "2 tomates maduros (200 g)",
     "3 rodajas de pan integral (120 g)",
     "2 cucharadas de aceite de oliva virgen extra (30 ml)",
     "1 pizca de sal"
    ],
    "pasos": [
     {
      "icono": "mezclar",
      "texto": "Ralla los tomates maduros con un rallador en un bol. En otro bol grande, casca los 5 huevos, añade una pizca muy suave de sal y bátelos bien con un tenedor.",
      "usa": [
       "2 tomates maduros (200 g)",
       "5 huevos grandes",
       "1 pizca de sal"
      ]
     },
     {
      "icono": "mezclar",
      "texto": "Tuesta las 3 rodajas de pan integral en la tostadora. Reparte el tomate rallado sobre el pan con una cuchara y añade 1 cucharada de aceite de oliva por encima.",
      "usa": [
       "3 rodajas de pan integral (120 g)",
       "2 tomates maduros (200 g)",
       "1 cucharada de aceite de oliva virgen extra (30 ml)"
      ]
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén a fuego medio con 1 cucharada de aceite de oliva. Añade los champiñones laminados de bandeja y las espinacas de bolsa, y cocina salteando durante 4 minutos.",
      "usa": [
       "200 g de champiñones laminados (1 bandeja)",
       "100 g de espinacas frescas (1 bolsa)",
       "1 cucharada de aceite de oliva virgen extra (30 ml)"
      ],
      "fuego": "medio",
      "min": 4,
      "consejo": "Saltear significa cocinar a fuego vivo moviendo los ingredientes para que no se peguen."
     },
     {
      "icono": "sarten",
      "texto": "Baja el fuego a suave e vierte los huevos batidos en la sartén. Remueve de forma continua con una espátula de silicona durante 2 minutos hasta que el huevo cuaje jugoso.",
      "usa": [
       "5 huevos grandes"
      ],
      "fuego": "suave",
      "min": 2,
      "consejo": "Retira la sartén del fuego un poco antes de lo deseado para evitar que el huevo se seque demasiado."
     },
     {
      "icono": "emplatar",
      "texto": "Sirve el revuelto jugoso en los platos junto a las tostadas. Para el niño de 4 años, pon su parte sobre su tostada y córtala en tiras alargadas para que pueda cogerla con la mano."
     }
    ],
    "fotoAutorUrl": "https://unsplash.com/@amir_v_ali?utm_source=cenas_en_casa&utm_medium=referral",
    "fotoFuenteUrl": "https://unsplash.com/?utm_source=cenas_en_casa&utm_medium=referral"
   },
   {
    "id": "menestra-verduras-jamon-huevo-duro",
    "titulo": "Menestra de verduras con jamón",
    "subtitulo": "Con huevo duro",
    "cocina": "Española",
    "imagen": "generico",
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
     "proteina": 30,
     "hidratos": 10
    },
    "porque": "Mucha verdura y un poco de proteína para una cena ligera después de las fiestas.",
    "truco": "Sírvele las verduras en trocitos pequeños y que él pele y parta su huevo duro por encima.",
    "etiquetas": [
     "Verdura",
     "Huevo",
     "Olla"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "700 g de verduras para menestra (judías verdes, guisantes, zanahoria, alcachofa y coliflor)",
     "3 huevos grandes",
     "1 cebolla mediana (150 g)",
     "1 diente de ajo",
     "80 g de taquitos de jamón serrano",
     "3 cucharadas de aceite de oliva (30 ml)",
     "1 pizca de sal",
     "1.5 l de agua"
    ],
    "pasos": [
     {
      "icono": "olla",
      "texto": "Poner 1.5 l de agua a hervir en una cazuela pequeña. Añadir los 3 huevos enteros y cocer a fuego medio durante 10 minutos.",
      "usa": [
       "3 huevos grandes",
       "1.5 l de agua"
      ],
      "fuego": "medio",
      "min": 10,
      "consejo": "Al terminar los 10 minutos, pasa los huevos inmediatamente a un bol con agua muy fría para poder pelarlos sin dificultad."
     },
     {
      "icono": "olla",
      "texto": "En una olla grande, poner agua con 1 pizca de sal a fuego fuerte. Cuando hierva, añadir los 700 g de verduras para menestra y cocer durante 12 minutos hasta que estén al dente (tiernas pero firmes). Escurrir bien el agua.",
      "usa": [
       "700 g de verduras para menestra (judías verdes, guisantes, zanahoria, alcachofa y coliflor)",
       "1 pizca de sal"
      ],
      "fuego": "fuerte",
      "min": 12
     },
     {
      "icono": "cortar",
      "texto": "Picar la cebolla mediana en daditos muy pequeños y el diente de ajo bien finito.",
      "usa": [
       "1 cebolla mediana (150 g)",
       "1 diente de ajo"
      ]
     },
     {
      "icono": "sarten",
      "texto": "En una cazuela ancha, poner las 3 cucharadas de aceite de oliva a fuego suave. Añadir la cebolla y el ajo picados y pochar (cocinar lentamente a fuego suave hasta que la cebolla esté blanda y transparente).",
      "usa": [
       "3 cucharadas de aceite de oliva (30 ml)",
       "1 cebolla mediana (150 g)",
       "1 diente de ajo"
      ],
      "fuego": "suave",
      "min": 8
     },
     {
      "icono": "sarten",
      "texto": "Añadir los 80 g de taquitos de jamón serrano a la cazuela y remover 1 minuto a fuego medio. Incorporar los 700 g de verduras cocidas y saltear (remover todo junto suavemente) durante 4 minutos para que se mezclen los sabores.",
      "usa": [
       "80 g de taquitos de jamón serrano",
       "700 g de verduras para menestra (judías verdes, guisantes, zanahoria, alcachofa y coliflor)"
      ],
      "fuego": "medio",
      "min": 5
     },
     {
      "icono": "cortar",
      "texto": "Pelar los 3 huevos duros ya fríos y cortarlos en 4 cuartos a lo largo.",
      "usa": [
       "3 huevos grandes"
      ]
     },
     {
      "icono": "emplatar",
      "texto": "Repartir la menestra con jamón en tres platos y colocar los cuartos de huevo duro por encima. Para el niño de 4 años, corta sus verduras en trocitos muy pequeños y deja que él pelé y parta su propio huevo duro sobre su plato."
     }
    ]
   },
   {
    "id": "langostinos-airfryer-esparragos-huevo",
    "titulo": "Langostinos en air fryer con espárragos",
    "subtitulo": "Con huevo duro y limón",
    "cocina": "Mediterránea",
    "imagen": "pescado",
    "peques": false,
    "healthy": true,
    "gourmet": false,
    "airfryer": true,
    "rapida": false,
    "tiempo": 20,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 50,
     "proteina": 45,
     "hidratos": 5
    },
    "porque": "Marisco y verdura sin apenas hidrato, hecho entero en la air fryer.",
    "truco": "Pélale los langostinos del todo y que los moje en un poco de mayonesa suave con limón.",
    "etiquetas": [
     "Marisco",
     "Air fryer"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "400 g de espárragos trigueros (2 manojos)",
     "400 g de langostinos crudos pelados",
     "3 huevos grandes",
     "2 cucharadas de aceite de oliva (20 ml)",
     "1/2 cucharadita de ajo en polvo suave",
     "1 cucharadita de perejil fresco picado",
     "1 pizca de sal",
     "1 limón",
     "1.5 l de agua",
     "2 cucharadas de mayonesa suave"
    ],
    "pasos": [
     {
      "icono": "olla",
      "texto": "Poner a hervir 1.5 l de agua en un cazo pequeño a fuego medio. Añadir los 3 huevos grandes y cocer durante 10 minutos. Escurrir, enfriar con agua helada, pelar y reservar.",
      "usa": [
       "3 huevos grandes",
       "1.5 l de agua"
      ],
      "fuego": "medio",
      "min": 10
     },
     {
      "icono": "lavar",
      "texto": "Lavar los 2 manojos de espárragos trigueros y cortar la parte inferior dura del tallo doblando el espárrago con las manos (se romperá solo por el punto donde empieza a estar tierno).",
      "usa": [
       "400 g de espárragos trigueros (2 manojos)"
      ]
     },
     {
      "icono": "airfryer",
      "texto": "Precalentar la freidora de aire a 190 °C durante 3 minutos. Colocar los espárragos en la cesta sin amontonar, añadir 1 cucharada de aceite de oliva y 1 pizca de sal, y cocinar a 190 °C durante 8 minutos, sacudiendo la cesta a la mitad.",
      "usa": [
       "400 g de espárragos trigueros (2 manojos)",
       "1 cucharada de aceite de oliva (20 ml)",
       "1 pizca de sal"
      ],
      "min": 8,
      "consejo": "Sabrás que los espárragos están listos cuando al pincharlos con un tenedor en el centro estén tiernos y ligeramente dorados en las puntas."
     },
     {
      "icono": "mezclar",
      "texto": "En un bol grande, mezclar los 400 g de langostinos crudos pelados con 1 cucharada de aceite de oliva, 1/2 cucharadita de ajo en polvo suave y 1 cucharadita de perejil picado.",
      "usa": [
       "400 g de langostinos crudos pelados",
       "1 cucharada de aceite de oliva (20 ml)",
       "1/2 cucharadita de ajo en polvo suave",
       "1 cucharadita de perejil fresco picado"
      ]
     },
     {
      "icono": "airfryer",
      "texto": "Colocar los langostinos en la cesta de la air fryer en una sola capa. Cocinar a 200 °C durante 5 a 6 minutos hasta que se vuelvan rosados y firmes.",
      "usa": [
       "400 g de langostinos crudos pelados"
      ],
      "min": 6
     },
     {
      "icono": "cortar",
      "texto": "Cortar los 3 huevos duros pelados en cuartos y cortar el limón en gajos.",
      "usa": [
       "3 huevos grandes",
       "1 limón"
      ]
     },
     {
      "icono": "emplatar",
      "texto": "Servir en tres platos los espárragos y los langostinos acompañados de los cuartos de huevo y gajos de limón. Para el niño de 4 años, asegúrate de quitarle la cola a los langostinos y ponle 2 cucharadas de mayonesa suave con unas gotas de limón para mojar.",
      "usa": [
       "2 cucharadas de mayonesa suave",
       "1 limón"
      ]
     }
    ]
   },
   {
    "id": "arroz-cubana-huevo-tomate-casero",
    "titulo": "Arroz a la cubana",
    "subtitulo": "Con tomate casero y huevo",
    "cocina": "Española",
    "imagen": "arroz",
    "peques": true,
    "healthy": false,
    "gourmet": false,
    "airfryer": false,
    "rapida": false,
    "tiempo": 25,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 30,
     "proteina": 30,
     "hidratos": 40
    },
    "porque": "Un clásico que casi todos los niños se comen, con la verdura escondida en el tomate.",
    "truco": "Haz su arroz con un molde de flan para que salga como un castillo y que pinche él la yema.",
    "etiquetas": [
     "Arroz",
     "Huevo",
     "Sartén"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "200 g de arroz blanco",
     "500 ml de agua",
     "400 g de tomate triturado en conserva",
     "1 zanahoria mediana (100 g)",
     "1/2 calabacín mediano (100 g)",
     "1 cebolla pequeña (100 g)",
     "3 huevos grandes",
     "3 cucharadas de aceite de oliva (30 ml)",
     "1/2 cucharadita de sal"
    ],
    "pasos": [
     {
      "icono": "olla",
      "texto": "Poner 500 ml de agua a hervir con una pizca de sal en una olla a fuego fuerte. Al romper a hervir, añadir los 200 g de arroz blanco, bajar a fuego medio y cocer durante 15 minutos hasta que absorba el agua.",
      "usa": [
       "200 g de arroz blanco",
       "500 ml de agua",
       "1/2 cucharadita de sal"
      ],
      "fuego": "medio",
      "min": 15
     },
     {
      "icono": "cortar",
      "texto": "Lavar el medio calabacín y la zanahoria. Pelar la zanahoria. Rallar muy fino la zanahoria y el calabacín, y picar la cebolla en trocitos muy pequeños.",
      "usa": [
       "1 zanahoria mediana (100 g)",
       "1/2 calabacín mediano (100 g)",
       "1 cebolla pequeña (100 g)"
      ]
     },
     {
      "icono": "sarten",
      "texto": "En una sartén con 1 cucharada de aceite de oliva a fuego suave, añadir la cebolla, la zanahoria y el calabacín rallados. Pochar (cocinar despacio hasta que queden muy blanditos) durante 8 minutos.",
      "usa": [
       "1 cucharada de aceite de oliva (30 ml)",
       "1 cebolla pequeña (100 g)",
       "1 zanahoria mediana (100 g)",
       "1/2 calabacín mediano (100 g)"
      ],
      "fuego": "suave",
      "min": 8
     },
     {
      "icono": "mezclar",
      "texto": "Verter los 400 g de tomate triturado en la sartén con las verduras pochadas y una pizca de sal. Cocinar a fuego medio-suave durante 10 minutos. Pasar la mezcla a un vaso batidor y triturar hasta tener una salsa fina sin trozos.",
      "usa": [
       "400 g de tomate triturado en conserva",
       "1/2 cucharadita de sal"
      ],
      "fuego": "suave",
      "min": 10
     },
     {
      "icono": "sarten",
      "texto": "En una sartén antiadherente, añadir 2 cucharadas de aceite de oliva a fuego medio. Cascar los 3 huevos de uno en uno y cocinarlos a la plancha 2-3 minutos hasta que la clara esté blanca y cuajada pero la yema líquida.",
      "usa": [
       "3 huevos grandes",
       "2 cucharadas de aceite de oliva (30 ml)"
      ],
      "fuego": "medio",
      "min": 3,
      "consejo": "No utilices mucho aceite para no freírlos en exceso; basta con que la clara se dore ligeramente por abajo."
     },
     {
      "icono": "emplatar",
      "texto": "Rellenar una flanera o molde pequeño con el arroz cocido, apretar flojito y desmoldar en cada plato formando un castillo. Poner la salsa de tomate alrededor y coronar con un huevo a la plancha. Para el niño de 4 años, deja que él pinche la yema de su castillo de arroz con su tenedor."
     }
    ]
   },
   {
    "id": "pollo-catalana-ciruelas-pure-patata",
    "titulo": "Pollo a la catalana con ciruelas",
    "subtitulo": "Con puré de patata suave",
    "cocina": "Española",
    "imagen": "pollo-horno",
    "peques": false,
    "healthy": false,
    "gourmet": true,
    "airfryer": false,
    "rapida": false,
    "tiempo": 55,
    "dificultad": "Media",
    "raciones": 3,
    "plato": {
     "verdura": 30,
     "proteina": 40,
     "hidratos": 30
    },
    "porque": "Un guiso de fiesta con carne blanca para celebrar el primer día del año sin repetir ternera.",
    "truco": "Sírvele su pollo desmigado con un poco de salsa colada sobre el puré, y las ciruelas partidas en trocitos.",
    "etiquetas": [
     "Pollo",
     "Cazuela",
     "Capricho"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "6 contramuslos de pollo deshuesados (aprox. 750 g)",
     "2 cebollas medianas (aprox. 300 g)",
     "1 tomate maduro mediano (aprox. 150 g)",
     "12 ciruelas pasas sin hueso",
     "8 orejones de albaricoque",
     "100 ml de vino blanco o rancio",
     "200 ml de caldo de pollo bajo en sal",
     "600 g de patatas",
     "60 ml de leche",
     "4 cucharadas de aceite de oliva virgen extra",
     "1 pizca de sal"
    ],
    "pasos": [
     {
      "icono": "cortar",
      "texto": "Pela las cebollas y pícalas en cuadraditos muy pequeños. Ralla el tomate con un rallador apoyado en un plato hondo y desecha la piel. Corta los orejones en trozos pequeños del tamaño de un bocado.",
      "usa": [
       "2 cebollas medianas (aprox. 300 g)",
       "1 tomate maduro mediano (aprox. 150 g)",
       "8 orejones de albaricoque"
      ]
     },
     {
      "icono": "olla",
      "texto": "Pela las patatas, lávalas con agua fría y córtalas en trozos medianos similares para que se cocinen a la vez. Ponlas en una olla con agua que las cubra por completo y una pizca de sal, y calienta a fuego medio hasta que hierva.",
      "usa": [
       "600 g de patatas",
       "media pizca de sal"
      ],
      "fuego": "medio",
      "min": 20,
      "consejo": "Sabrás que están listas si al pincharlas en el centro con un tenedor o cuchillo entran y salen sin resistencia."
     },
     {
      "icono": "olla",
      "texto": "En una cazuela ancha, calienta 2 cucharadas de aceite de oliva a fuego medio-fuerte. Añade los contramuslos con media pizca de sal y dóralos durante 4 minutos por cada lado hasta que tomen buen color. Retira el pollo a un plato y resérvalo.",
      "usa": [
       "6 contramuslos de pollo deshuesados (aprox. 750 g)",
       "2 cucharadas de aceite de oliva virgen extra",
       "media pizca de sal"
      ],
      "fuego": "medio",
      "min": 8,
      "consejo": "No hace falta que se cocine por dentro en este paso, solo buscamos sellarlo para que quede dorado y jugoso."
     },
     {
      "icono": "olla",
      "texto": "En la misma cazuela y aprovechando el jugo del pollo, añade 1 cucharada de aceite y la cebolla picada. Pocha a fuego suave removiendo con una cuchara de madera durante 10 minutos, hasta que esté blandita, transparente y empiece a verse dorada.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra"
      ],
      "fuego": "suave",
      "min": 10
     },
     {
      "icono": "olla",
      "texto": "Añade el tomate rallado a la cazuela y cocina durante 3 minutos. Después vierte el vino y deja hervir a fuego fuerte durante 2 o 3 minutos para que el alcohol se evapore por completo.",
      "usa": [
       "100 ml de vino blanco o rancio"
      ],
      "fuego": "fuerte",
      "min": 5,
      "consejo": "Sabrás que el alcohol se ha evaporado cuando deje de salir vapor con olor penetrante a vino y huela a salsa suave."
     },
     {
      "icono": "olla",
      "texto": "Regresa el pollo a la cazuela con el jugo que haya soltado en el plato. Incorpora el caldo de pollo, las ciruelas pasas enteras y los orejones troceados. Tapa la cazuela y deja guisar a fuego suave durante 25 minutos.",
      "usa": [
       "200 ml de caldo de pollo bajo en sal",
       "12 ciruelas pasas sin hueso"
      ],
      "fuego": "suave",
      "min": 25,
      "consejo": "Si ves que la salsa se reduce demasiado antes de tiempo, añade 3 o 4 cucharadas más de agua o caldo."
     },
     {
      "icono": "mezclar",
      "texto": "Escurre bien el agua de las patatas ya cocidas y colócalas en un bol hondo. Machácalas en caliente con un tenedor mientras añades la leche y 1 cucharada de aceite de oliva, mezclando hasta conseguir un puré suave y sin grumos.",
      "usa": [
       "60 ml de leche",
       "1 cucharada de aceite de oliva virgen extra"
      ],
      "consejo": "Si el puré queda algo espeso para el gusto del niño, añade una o dos cucharaditas más de leche tibia."
     },
     {
      "icono": "emplatar",
      "texto": "Sirve para los adultos dos piezas de pollo con ciruelas, orejones, salsa por encima y el puré al lado. Para el niño de 4 años, desmiga su contramuslo retirando cualquier resto de ternilla, corta sus ciruelas en trocitos pequeños y baña su puré con un poquito de salsa colada."
     }
    ]
   }
  ]
 },
 "finde": {
  "fechas": "Sábado 2 y domingo 3 de enero",
  "hasta": "2027-01-03",
  "comidas": [
   {
    "dia": "Sábado",
    "momento": "Comida",
    "fecha": "2027-01-02",
    "opciones": [
     {
      "id": "arroz-meloso-pollo-verduras",
      "imagen": "arroz",
      "foto": "https://images.pexels.com/photos/21822134/pexels-photo-21822134.jpeg?auto=compress&cs=tinysrgb&w=800",
      "fotoCredito": "Andres Alaniz / Pexels",
      "titulo": "Arroz meloso de pollo y verduras",
      "subtitulo": "Con judía verde, zanahoria y guisantes",
      "tiempo": 45,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 40,
       "proteina": 30,
       "hidratos": 30
      },
      "porque": "Un arroz de sábado que le gusta a todos, también al peque.",
      "etiquetas": [
       "Pollo",
       "Arroz",
       "Olla"
      ],
      "cocina": "Española",
      "peques": true,
      "gourmet": false,
      "truco": "Sírvele su ración más caldosa y templada, con los guisantes a la vista para que los busque.",
      "ingredientes": [
       "250 g de arroz redondo",
       "400 g de contramuslo de pollo deshuesado",
       "150 g de judía verde",
       "2 zanahorias",
       "100 g de guisantes",
       "1 tomate maduro",
       "1 l de caldo de pollo bajo en sal",
       "Azafrán o colorante",
       "Aceite de oliva"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Trocea el pollo y las verduras en trozos pequeños."
       },
       {
        "icono": "olla",
        "texto": "Dora el pollo en la cazuela con aceite.",
        "min": 6
       },
       {
        "icono": "olla",
        "texto": "Añade la judía, la zanahoria y el tomate rallado y sofríe.",
        "min": 6
       },
       {
        "icono": "olla",
        "texto": "Echa el arroz, el caldo caliente y el azafrán.",
        "min": 18
       },
       {
        "icono": "olla",
        "texto": "Añade los guisantes al final y deja reposar tapado.",
        "min": 4
       },
       {
        "icono": "emplatar",
        "texto": "Sirve meloso en platos hondos."
       }
      ],
      "fotosUrl": ""
     },
     {
      "id": "pastel-carne-pure-patata-verduras",
      "titulo": "Pastel de carne y puré gratinado",
      "subtitulo": "Carne picada con verduritas bajo un puré de patata",
      "cocina": "Casera",
      "imagen": "generico",
      "peques": true,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 55,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 30,
       "proteina": 35,
       "hidratos": 35
      },
      "porque": "Plato de cuchara de fin de semana, completo y al horno.",
      "truco": "Que él reparta el queso por encima del puré antes de gratinar.",
      "etiquetas": [
       "Carne",
       "Horno",
       "Peques"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "400 g de carne picada mixta",
       "700 g de patatas",
       "1 cebolla",
       "1 zanahoria",
       "100 g de guisantes congelados",
       "200 g de tomate triturado",
       "150 ml de leche",
       "20 g de mantequilla",
       "60 g de queso rallado",
       "2 cucharadas de aceite de oliva",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "olla",
        "texto": "Pela las patatas, córtalas en trozos y cuécelas en agua con una pizca de sal hasta que estén muy tiernas.",
        "usa": [
         "700 g de patatas",
         "1 pizca de sal"
        ],
        "fuego": "medio",
        "min": 20,
        "consejo": "Están listas cuando un cuchillo entra sin resistencia."
       },
       {
        "icono": "cortar",
        "texto": "Mientras, pica la cebolla en trocitos pequeños y pela y ralla la zanahoria.",
        "usa": [
         "1 cebolla",
         "1 zanahoria"
        ]
       },
       {
        "icono": "sarten",
        "texto": "En una sartén grande a fuego medio con el aceite, pocha la cebolla y la zanahoria hasta que estén blanditas.",
        "usa": [
         "2 cucharadas de aceite de oliva",
         "1 cebolla",
         "1 zanahoria"
        ],
        "fuego": "medio",
        "min": 6
       },
       {
        "icono": "sarten",
        "texto": "Sube el fuego, añade la carne picada y deshazla con una cuchara de madera. Cocínala hasta que no quede nada rosa.",
        "usa": [
         "400 g de carne picada mixta"
        ],
        "fuego": "fuerte",
        "min": 6
       },
       {
        "icono": "sarten",
        "texto": "Añade el tomate y los guisantes, baja el fuego y cuece hasta que la salsa espese.",
        "usa": [
         "200 g de tomate triturado",
         "100 g de guisantes congelados"
        ],
        "fuego": "suave",
        "min": 10
       },
       {
        "icono": "horno",
        "texto": "Precalienta el horno a 200 °C, calor arriba y abajo."
       },
       {
        "icono": "mezclar",
        "texto": "Escurre las patatas y cháfalas con un pasapurés o tenedor junto con la leche caliente y la mantequilla hasta que quede un puré liso.",
        "usa": [
         "150 ml de leche",
         "20 g de mantequilla"
        ]
       },
       {
        "icono": "envolver",
        "texto": "Pon la carne en una fuente de horno, cúbrela con el puré, alísalo con un tenedor haciendo rayas y espolvorea el queso rallado.",
        "usa": [
         "60 g de queso rallado"
        ],
        "consejo": "Que el peque reparta el queso: le hará más ilusión comérselo."
       },
       {
        "icono": "horno",
        "texto": "Gratina hasta que el queso esté dorado.",
        "min": 15
       },
       {
        "icono": "emplatar",
        "texto": "Deja reposar 5 minutos y sirve en porciones con una cuchara grande."
       }
      ]
     },
     {
      "id": "canelones-marisco-bechamel",
      "titulo": "Canelones de merluza y gambas",
      "subtitulo": "Con bechamel suave gratinada",
      "cocina": "Mediterránea",
      "imagen": "pasta",
      "peques": false,
      "healthy": false,
      "gourmet": true,
      "airfryer": false,
      "rapida": false,
      "tiempo": 60,
      "dificultad": "Media",
      "raciones": 3,
      "plato": {
       "verdura": 20,
       "proteina": 40,
       "hidratos": 40
      },
      "porque": "El capricho de Año Nuevo: canelones de mar en vez de los de carne.",
      "truco": "Sírvele dos canelones con poca bechamel y sin la salsa americana.",
      "etiquetas": [
       "Pescado",
       "Marisco",
       "Horno",
       "Capricho"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "12 placas de canelón",
       "300 g de merluza sin piel ni espinas",
       "200 g de gambas peladas",
       "1 cebolla",
       "3 cucharadas de tomate frito",
       "50 g de mantequilla",
       "50 g de harina",
       "700 ml de leche",
       "1 pizca de nuez moscada",
       "60 g de queso rallado",
       "2 cucharadas de aceite de oliva",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "olla",
        "texto": "Cuece las placas de canelón en agua hirviendo con sal el tiempo del paquete. Escúrrelas y extiéndelas sobre un paño limpio sin que se toquen.",
        "usa": [
         "12 placas de canelón",
         "1 pizca de sal"
        ],
        "fuego": "fuerte",
        "min": 10
       },
       {
        "icono": "cortar",
        "texto": "Pica la cebolla muy fina. Pica la merluza y las gambas en trocitos pequeños, repasando que no quede ninguna espina.",
        "usa": [
         "1 cebolla",
         "300 g de merluza sin piel ni espinas",
         "200 g de gambas peladas"
        ]
       },
       {
        "icono": "sarten",
        "texto": "En una sartén a fuego medio con el aceite, pocha la cebolla hasta que esté transparente. Añade la merluza y las gambas y cocínalas removiendo hasta que cambien de color. Añade el tomate frito.",
        "usa": [
         "2 cucharadas de aceite de oliva",
         "1 cebolla",
         "300 g de merluza sin piel ni espinas",
         "200 g de gambas peladas",
         "3 cucharadas de tomate frito"
        ],
        "fuego": "medio",
        "min": 10
       },
       {
        "icono": "olla",
        "texto": "Para la bechamel, derrite la mantequilla en un cazo a fuego medio, añade la harina y remueve 1 minuto. Ve añadiendo la leche poco a poco sin dejar de remover con varillas hasta que espese. Añade sal y nuez moscada.",
        "usa": [
         "50 g de mantequilla",
         "50 g de harina",
         "700 ml de leche",
         "1 pizca de nuez moscada",
         "1 pizca de sal"
        ],
        "fuego": "medio",
        "min": 10,
        "consejo": "Si salen grumos, pásala por la batidora."
       },
       {
        "icono": "mezclar",
        "texto": "Mezcla el relleno con 4 cucharadas de bechamel para que quede jugoso.",
        "consejo": "Tiene que quedar como una pasta que se sujeta en la cuchara."
       },
       {
        "icono": "horno",
        "texto": "Precalienta el horno a 200 °C, calor arriba y abajo."
       },
       {
        "icono": "envolver",
        "texto": "Pon una cucharada de relleno en un extremo de cada placa y enróllala. Colócalos en una fuente con la juntura hacia abajo.",
        "usa": [
         "12 placas de canelón"
        ]
       },
       {
        "icono": "horno",
        "texto": "Cubre los canelones con el resto de la bechamel, espolvorea el queso y hornea hasta que se gratinen.",
        "usa": [
         "60 g de queso rallado"
        ],
        "min": 15
       },
       {
        "icono": "emplatar",
        "texto": "Deja reposar 5 minutos y sirve 3-4 canelones por persona. Al peque, dos con poca bechamel."
       }
      ]
     }
    ]
   },
   {
    "dia": "Sábado",
    "momento": "Cena",
    "fecha": "2027-01-02",
    "opciones": [
     {
      "id": "mini-burritos-pollo-maiz-queso",
      "titulo": "Mini burritos de pollo y maíz",
      "subtitulo": "Con queso fundido y pimiento suave",
      "cocina": "Mexicana",
      "imagen": "quesadilla",
      "peques": true,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 25,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 30,
       "proteina": 40,
       "hidratos": 30
      },
      "porque": "Cena divertida para comer con las manos un sábado por la noche.",
      "truco": "Que él enrolle su burrito y elija el relleno.",
      "etiquetas": [
       "Pollo",
       "Sartén",
       "Peques"
      ],
      "foto": "https://images.pexels.com/photos/5848057/pexels-photo-5848057.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "400 g de pechuga de pollo",
       "1 cebolla",
       "1 pimiento rojo",
       "150 g de maíz dulce de lata",
       "6 tortillas de trigo pequeñas",
       "100 g de queso rallado para fundir",
       "1 cucharada de aceite de oliva",
       "1 pizca de sal",
       "1 yogur natural"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Corta el pollo en tiras finas. Pica la cebolla y el pimiento en dados pequeños.",
        "usa": [
         "400 g de pechuga de pollo",
         "1 cebolla",
         "1 pimiento rojo"
        ]
       },
       {
        "icono": "sarten",
        "texto": "En una sartén grande a fuego medio con el aceite, cocina la cebolla y el pimiento hasta que estén blanditos.",
        "usa": [
         "1 cucharada de aceite de oliva",
         "1 cebolla",
         "1 pimiento rojo"
        ],
        "fuego": "medio",
        "min": 7
       },
       {
        "icono": "sarten",
        "texto": "Sube el fuego, añade el pollo con una pizca de sal y saltéalo hasta que esté blanco por dentro.",
        "usa": [
         "400 g de pechuga de pollo",
         "1 pizca de sal"
        ],
        "fuego": "fuerte",
        "min": 6
       },
       {
        "icono": "mezclar",
        "texto": "Escurre el maíz y añádelo a la sartén. Remueve 1 minuto y apaga el fuego.",
        "usa": [
         "150 g de maíz dulce de lata"
        ],
        "fuego": "medio",
        "min": 1
       },
       {
        "icono": "envolver",
        "texto": "Calienta un poco las tortillas para que no se rompan. Pon en el centro de cada una un poco de relleno y queso, dobla los lados hacia dentro y enróllala.",
        "usa": [
         "6 tortillas de trigo pequeñas",
         "100 g de queso rallado para fundir"
        ],
        "consejo": "Que el niño enrolle el suyo y elija el relleno."
       },
       {
        "icono": "sarten",
        "texto": "Limpia la sartén y dora los burritos a fuego medio con la juntura hacia abajo primero, 1-2 minutos por lado, hasta que el queso se funda.",
        "fuego": "medio",
        "min": 4
       },
       {
        "icono": "emplatar",
        "texto": "Corta los burritos por la mitad y sírvelos con yogur natural para mojar.",
        "usa": [
         "1 yogur natural"
        ]
       }
      ]
     },
     {
      "id": "pollo-katsu-horno-arroz-col",
      "titulo": "Pollo katsu al horno",
      "subtitulo": "Empanado crujiente con arroz y col en tiras",
      "cocina": "Japonesa",
      "imagen": "pollo-horno",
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
       "proteina": 40,
       "hidratos": 30
      },
      "porque": "Lo japonés fácil del fin de semana: un empanado crujiente sin freír.",
      "truco": "Córtale el pollo en tiras como si fueran nuggets y la salsa aparte.",
      "etiquetas": [
       "Pollo",
       "Horno",
       "Japonés"
      ],
      "foto": "https://images.pexels.com/photos/27352273/pexels-photo-27352273.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "500 g de pechuga de pollo en filetes",
       "40 g de harina",
       "2 huevos",
       "80 g de pan rallado panko",
       "2 cucharadas de aceite de oliva",
       "200 g de arroz blanco",
       "¼ de col",
       "1 zanahoria",
       "3 cucharadas de kétchup",
       "1 cucharada de salsa de soja baja en sal",
       "1 cucharadita de miel",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "horno",
        "texto": "Precalienta el horno a 210 °C, calor arriba y abajo, y forra una bandeja con papel de horno."
       },
       {
        "icono": "olla",
        "texto": "Cuece el arroz en agua con una pizca de sal el tiempo del paquete y escúrrelo.",
        "usa": [
         "200 g de arroz blanco",
         "1 pizca de sal"
        ],
        "fuego": "medio",
        "min": 15
       },
       {
        "icono": "mezclar",
        "texto": "Prepara tres platos: uno con la harina, otro con los huevos batidos y otro con el panko.",
        "usa": [
         "40 g de harina",
         "2 huevos",
         "80 g de pan rallado panko"
        ]
       },
       {
        "icono": "envolver",
        "texto": "Seca los filetes de pollo, pásalos por harina, luego por huevo y por último por panko, apretando para que se pegue bien.",
        "usa": [
         "500 g de pechuga de pollo en filetes"
        ]
       },
       {
        "icono": "horno",
        "texto": "Ponlos en la bandeja, riégalos con el aceite y hornéalos dándoles la vuelta a mitad.",
        "usa": [
         "2 cucharadas de aceite de oliva"
        ],
        "min": 20,
        "consejo": "Están listos cuando el empanado está dorado y el pollo blanco por dentro."
       },
       {
        "icono": "cortar",
        "texto": "Mientras, corta la col en tiras muy finas y ralla la zanahoria. Mézclalas.",
        "usa": [
         "¼ de col",
         "1 zanahoria"
        ]
       },
       {
        "icono": "mezclar",
        "texto": "Para la salsa, mezcla el kétchup, la soja y la miel.",
        "usa": [
         "3 cucharadas de kétchup",
         "1 cucharada de salsa de soja baja en sal",
         "1 cucharadita de miel"
        ]
       },
       {
        "icono": "emplatar",
        "texto": "Corta el pollo en tiras y sírvelo con el arroz y la col. Al peque, la salsa aparte para mojar."
       }
      ]
     },
     {
      "id": "risotto-calabaza-gorgonzola-suave",
      "titulo": "Risotto de calabaza y gorgonzola suave",
      "subtitulo": "Cremoso, con salvia y parmesano",
      "cocina": "Italiana",
      "imagen": "arroz",
      "peques": false,
      "healthy": false,
      "gourmet": true,
      "airfryer": false,
      "rapida": false,
      "tiempo": 45,
      "dificultad": "Media",
      "raciones": 3,
      "plato": {
       "verdura": 30,
       "proteina": 20,
       "hidratos": 50
      },
      "porque": "Un arroz cremoso de cena especial con calabaza de temporada.",
      "truco": "Aparta su ración antes de añadir el gorgonzola y ponle solo parmesano.",
      "etiquetas": [
       "Queso",
       "Arroz",
       "Capricho"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "500 g de calabaza pelada",
       "240 g de arroz arborio",
       "1 cebolla",
       "1 litro de caldo de verduras",
       "20 g de mantequilla",
       "1 cucharada de aceite de oliva",
       "60 g de gorgonzola dulce",
       "40 g de parmesano rallado",
       "4 hojas de salvia",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Corta la calabaza en dados pequeños, de 1 cm, y pica la cebolla muy fina.",
        "usa": [
         "500 g de calabaza pelada",
         "1 cebolla"
        ]
       },
       {
        "icono": "olla",
        "texto": "Calienta el caldo en un cazo y mantenlo caliente a fuego suave.",
        "usa": [
         "1 litro de caldo de verduras"
        ],
        "fuego": "suave"
       },
       {
        "icono": "sarten",
        "texto": "En una cazuela ancha a fuego medio con la mantequilla y el aceite, pocha la cebolla hasta que esté transparente. Añade la calabaza y cocínala removiendo.",
        "usa": [
         "20 g de mantequilla",
         "1 cucharada de aceite de oliva",
         "1 cebolla",
         "500 g de calabaza pelada"
        ],
        "fuego": "medio",
        "min": 8
       },
       {
        "icono": "sarten",
        "texto": "Añade el arroz y remueve 2 minutos hasta que los granos brillen. Eso es nacarar: que se impregnen de grasa.",
        "usa": [
         "240 g de arroz arborio"
        ],
        "fuego": "medio",
        "min": 2
       },
       {
        "icono": "olla",
        "texto": "Añade un cucharón de caldo y remueve hasta que el arroz lo absorba. Repite así, cucharón a cucharón, removiendo a menudo.",
        "fuego": "medio",
        "min": 18,
        "consejo": "Está listo cuando el grano está tierno pero entero y el conjunto cremoso, que se mueve como una ola."
       },
       {
        "icono": "mezclar",
        "texto": "Aparta del fuego, añade el parmesano y remueve con energía. Saca aquí la ración del peque.",
        "usa": [
         "40 g de parmesano rallado"
        ],
        "consejo": "La ración del niño va sin gorgonzola."
       },
       {
        "icono": "mezclar",
        "texto": "Añade el gorgonzola en trocitos y la salvia picada, tapa 2 minutos y remueve.",
        "usa": [
         "60 g de gorgonzola dulce",
         "4 hojas de salvia"
        ],
        "min": 2
       },
       {
        "icono": "emplatar",
        "texto": "Sirve enseguida en platos llanos, con un poco más de parmesano por encima."
       }
      ]
     }
    ]
   },
   {
    "dia": "Domingo",
    "momento": "Comida",
    "fecha": "2027-01-03",
    "opciones": [
     {
      "id": "albondigas-tomate-patatas",
      "imagen": "generico",
      "foto": "https://images.pexels.com/photos/34314421/pexels-photo-34314421.jpeg?auto=compress&cs=tinysrgb&w=800",
      "fotoCredito": "ERIVELTO Martins / Pexels",
      "titulo": "Albóndigas en salsa de tomate",
      "subtitulo": "Con zanahoria escondida y patatas en dados",
      "tiempo": 45,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 30,
       "proteina": 35,
       "hidratos": 35
      },
      "porque": "Comida de domingo de toda la vida, segura para el peque.",
      "etiquetas": [
       "Carne",
       "Olla"
      ],
      "cocina": "Casera",
      "peques": true,
      "gourmet": false,
      "truco": "Haz sus albóndigas pequeñitas y tritura bien la salsa para que no vea la verdura.",
      "ingredientes": [
       "500 g de carne picada mixta",
       "1 huevo",
       "30 g de pan rallado",
       "1 cebolla",
       "2 zanahorias",
       "400 g de tomate triturado",
       "200 ml de caldo bajo en sal",
       "3 patatas",
       "Aceite de oliva"
      ],
      "pasos": [
       {
        "icono": "mezclar",
        "texto": "Mezcla la carne con el huevo y el pan rallado y forma bolitas."
       },
       {
        "icono": "sarten",
        "texto": "Dóralas en la cazuela y resérvalas.",
        "min": 6
       },
       {
        "icono": "olla",
        "texto": "Pocha la cebolla y la zanahoria, añade el tomate y el caldo y tritura.",
        "min": 15
       },
       {
        "icono": "olla",
        "texto": "Vuelve a meter las albóndigas en la salsa.",
        "min": 15
       },
       {
        "icono": "horno",
        "texto": "Mientras, asa las patatas en dados a 210 °C.",
        "min": 25
       },
       {
        "icono": "emplatar",
        "texto": "Sirve las albóndigas con la salsa y las patatas."
       }
      ],
      "fotosUrl": ""
     },
     {
      "id": "paella-mixta-pollo-gambas",
      "titulo": "Paella mixta de pollo y gambas",
      "subtitulo": "Con judía verde y pimiento",
      "cocina": "Española",
      "imagen": "arroz",
      "peques": false,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 55,
      "dificultad": "Media",
      "raciones": 3,
      "plato": {
       "verdura": 25,
       "proteina": 35,
       "hidratos": 40
      },
      "porque": "El arroz de domingo, mitad mar y mitad montaña.",
      "truco": "Pélale las gambas y sírvele el pollo en trocitos sin hueso.",
      "etiquetas": [
       "Arroz",
       "Pollo",
       "Marisco",
       "Paella"
      ],
      "foto": "https://images.pexels.com/photos/16743523/pexels-photo-16743523.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "400 g de contramuslo de pollo deshuesado",
       "250 g de gambas peladas",
       "300 g de arroz redondo",
       "150 g de judía verde plana",
       "1 pimiento rojo",
       "2 tomates maduros",
       "1 cucharadita de pimentón dulce",
       "1 pizca de azafrán",
       "750 ml de caldo de pollo",
       "4 cucharadas de aceite de oliva",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Corta el pollo en dados de 2 cm. Corta la judía en trozos de 3 cm y el pimiento en tiras. Ralla los tomates y tira la piel.",
        "usa": [
         "400 g de contramuslo de pollo deshuesado",
         "150 g de judía verde plana",
         "1 pimiento rojo",
         "2 tomates maduros"
        ]
       },
       {
        "icono": "olla",
        "texto": "Calienta el caldo con el azafrán en un cazo.",
        "usa": [
         "750 ml de caldo de pollo",
         "1 pizca de azafrán"
        ],
        "fuego": "suave"
       },
       {
        "icono": "sarten",
        "texto": "En la paella a fuego medio-fuerte con el aceite, dora el pollo con una pizca de sal por todos los lados.",
        "usa": [
         "4 cucharadas de aceite de oliva",
         "400 g de contramuslo de pollo deshuesado",
         "1 pizca de sal"
        ],
        "fuego": "fuerte",
        "min": 8
       },
       {
        "icono": "sarten",
        "texto": "Añade la judía y el pimiento y sofríe. Después el tomate rallado y cocina hasta que se oscurezca. Añade el pimentón y remueve solo unos segundos.",
        "usa": [
         "150 g de judía verde plana",
         "1 pimiento rojo",
         "2 tomates maduros",
         "1 cucharadita de pimentón dulce"
        ],
        "fuego": "medio",
        "min": 8,
        "consejo": "El pimentón se quema muy rápido: añade el caldo enseguida."
       },
       {
        "icono": "olla",
        "texto": "Añade el caldo caliente y, cuando hierva, reparte el arroz por toda la paella. Remueve una vez y no lo vuelvas a tocar.",
        "usa": [
         "300 g de arroz redondo"
        ],
        "fuego": "fuerte",
        "min": 8
       },
       {
        "icono": "olla",
        "texto": "Baja a fuego medio y deja cocer sin remover.",
        "fuego": "medio",
        "min": 10
       },
       {
        "icono": "sarten",
        "texto": "Reparte las gambas por encima, hundiéndolas un poco, y deja 5 minutos más.",
        "usa": [
         "250 g de gambas peladas"
        ],
        "fuego": "suave",
        "min": 5,
        "consejo": "Si el arroz aún está duro y no queda caldo, añade un poco de caldo caliente por los bordes."
       },
       {
        "icono": "emplatar",
        "texto": "Apaga, tapa con un paño y deja reposar 5 minutos. Al peque, sírvele el pollo en trocitos.",
        "min": 5
       }
      ]
     },
     {
      "id": "lubina-sal-verduras-asadas",
      "titulo": "Lubina a la sal",
      "subtitulo": "Con verduras asadas y aceite de hierbas",
      "cocina": "Mediterránea",
      "imagen": "pescado",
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
       "proteina": 45,
       "hidratos": 10
      },
      "porque": "Un pescado entero de lujo, jugoso y con poca grasa, para el último domingo de fiestas.",
      "truco": "Desmígale la lubina sin piel ni espinas y que la moje en el aceite de hierbas.",
      "etiquetas": [
       "Pescado",
       "Horno",
       "Capricho"
      ],
      "foto": "",
      "fotoCredito": "",
      "fotosUrl": "",
      "ingredientes": [
       "2 lubinas enteras limpias sin escamar (unos 600 g cada una)",
       "2 kg de sal gruesa",
       "1 clara de huevo",
       "1 calabacín",
       "1 pimiento rojo",
       "1 cebolla",
       "5 cucharadas de aceite de oliva",
       "2 cucharadas de perejil picado",
       "1 limón"
      ],
      "pasos": [
       {
        "icono": "horno",
        "texto": "Precalienta el horno a 200 °C, calor arriba y abajo."
       },
       {
        "icono": "cortar",
        "texto": "Corta el calabacín, el pimiento y la cebolla en trozos medianos. Ponlos en una bandeja con 2 cucharadas de aceite.",
        "usa": [
         "1 calabacín",
         "1 pimiento rojo",
         "1 cebolla",
         "2 cucharadas de aceite de oliva"
        ]
       },
       {
        "icono": "horno",
        "texto": "Asa las verduras hasta que estén tiernas y algo doradas.",
        "min": 30
       },
       {
        "icono": "mezclar",
        "texto": "Mezcla la sal gruesa con la clara y un poco de agua: tiene que quedar como arena mojada.",
        "usa": [
         "2 kg de sal gruesa",
         "1 clara de huevo"
        ]
       },
       {
        "icono": "envolver",
        "texto": "En otra bandeja, pon una capa de sal, coloca las lubinas encima y cúbrelas por completo con el resto, apretando con las manos.",
        "usa": [
         "2 lubinas enteras limpias sin escamar (unos 600 g cada una)"
        ],
        "consejo": "No escames las lubinas: la piel las protege y la sal no entra en la carne."
       },
       {
        "icono": "horno",
        "texto": "Hornea las lubinas a la vez que las verduras.",
        "min": 25
       },
       {
        "icono": "mezclar",
        "texto": "Mezcla el resto del aceite con el perejil y unas gotas de limón.",
        "usa": [
         "3 cucharadas de aceite de oliva",
         "2 cucharadas de perejil picado",
         "1 limón"
        ]
       },
       {
        "icono": "emplatar",
        "texto": "Rompe la costra de sal con el mango de un cuchillo, quita la piel y saca los lomos con cuidado, sin espinas. Sírvelos con las verduras y el aceite de hierbas. Al peque, desmígale el pescado y revisa que no quede ninguna espina."
       }
      ]
     }
    ]
   },
   {
    "dia": "Domingo",
    "momento": "Cena",
    "fecha": "2027-01-03",
    "opciones": [
     {
      "id": "lazos-crema-brocoli-pollo",
      "titulo": "Lazos con crema de brócoli y pollo",
      "subtitulo": "Salsa verde suave con queso",
      "cocina": "Italiana",
      "imagen": "pasta",
      "peques": true,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 25,
      "dificultad": "Fácil",
      "raciones": 3,
      "plato": {
       "verdura": 35,
       "proteina": 30,
       "hidratos": 35
      },
      "porque": "Pasta que se come sola con la verdura convertida en salsa.",
      "truco": "Dile que es la pasta verde de los dinosaurios y que ponga él el queso.",
      "etiquetas": [
       "Pasta",
       "Pollo",
       "Verdura",
       "Peques"
      ],
      "foto": "https://images.pexels.com/photos/9760214/pexels-photo-9760214.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "240 g de pasta de lazos",
       "400 g de brócoli",
       "300 g de pechuga de pollo",
       "1 quesito en porciones",
       "2 cucharadas de aceite de oliva",
       "40 g de parmesano rallado",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "olla",
        "texto": "Pon a hervir una olla grande con agua y una pizca de sal.",
        "usa": [
         "1 pizca de sal"
        ],
        "fuego": "fuerte"
       },
       {
        "icono": "cortar",
        "texto": "Separa el brócoli en ramitos y corta el pollo en dados pequeños.",
        "usa": [
         "400 g de brócoli",
         "300 g de pechuga de pollo"
        ]
       },
       {
        "icono": "olla",
        "texto": "Cuece el brócoli en el agua hirviendo hasta que esté tierno. Sácalo con una espumadera y guarda el agua.",
        "usa": [
         "400 g de brócoli"
        ],
        "fuego": "fuerte",
        "min": 8
       },
       {
        "icono": "olla",
        "texto": "En la misma agua, cuece la pasta el tiempo del paquete.",
        "usa": [
         "240 g de pasta de lazos"
        ],
        "fuego": "fuerte",
        "min": 10
       },
       {
        "icono": "mezclar",
        "texto": "Tritura el brócoli con el quesito, una cucharada de aceite y medio vaso del agua de cocción hasta que quede una crema.",
        "usa": [
         "1 quesito en porciones",
         "1 cucharada de aceite de oliva"
        ],
        "consejo": "Si queda espesa, añade más agua de cocción."
       },
       {
        "icono": "sarten",
        "texto": "En una sartén a fuego medio-fuerte con el resto del aceite, dora el pollo hasta que esté hecho.",
        "usa": [
         "1 cucharada de aceite de oliva",
         "300 g de pechuga de pollo"
        ],
        "fuego": "fuerte",
        "min": 6
       },
       {
        "icono": "mezclar",
        "texto": "Escurre la pasta y mézclala con la crema y el pollo en la sartén, a fuego suave, 1 minuto.",
        "fuego": "suave",
        "min": 1
       },
       {
        "icono": "emplatar",
        "texto": "Sirve con parmesano por encima. Que el peque ponga su queso.",
        "usa": [
         "40 g de parmesano rallado"
        ]
       }
      ]
     },
     {
      "id": "tortilla-patata-cebolla-clasica-ensalada",
      "titulo": "Tortilla de patatas jugosa",
      "subtitulo": "Con cebolla y ensalada de tomate",
      "cocina": "Española",
      "imagen": "tortilla",
      "peques": false,
      "healthy": false,
      "gourmet": false,
      "airfryer": false,
      "rapida": false,
      "tiempo": 35,
      "dificultad": "Media",
      "raciones": 3,
      "plato": {
       "verdura": 30,
       "proteina": 35,
       "hidratos": 35
      },
      "porque": "Una cena casera de domingo que se puede dejar hecha y vale para la cena del lunes.",
      "truco": "Córtale la tortilla en palitos para comer con la mano.",
      "etiquetas": [
       "Huevo",
       "Sartén"
      ],
      "foto": "https://images.pexels.com/photos/14941247/pexels-photo-14941247.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "600 g de patatas",
       "1 cebolla",
       "6 huevos",
       "250 ml de aceite de oliva para pochar",
       "1 pizca de sal",
       "2 tomates",
       "1 cucharada de aceite de oliva para la ensalada"
      ],
      "pasos": [
       {
        "icono": "cortar",
        "texto": "Pela las patatas y córtalas en láminas finas. Corta la cebolla en tiras finas.",
        "usa": [
         "600 g de patatas",
         "1 cebolla"
        ]
       },
       {
        "icono": "sarten",
        "texto": "Calienta el aceite en una sartén a fuego medio. Añade patata y cebolla con una pizca de sal y cocínalas a fuego suave, removiendo, hasta que estén tiernas sin dorarse.",
        "usa": [
         "250 ml de aceite de oliva para pochar",
         "1 pizca de sal"
        ],
        "fuego": "suave",
        "min": 20,
        "consejo": "Tienen que quedar blanditas: si se doran, baja el fuego."
       },
       {
        "icono": "mezclar",
        "texto": "Bate los huevos en un bol grande. Escurre la patata y la cebolla en un colador (guarda el aceite) y mézclalas con el huevo. Deja reposar 5 minutos.",
        "usa": [
         "6 huevos"
        ],
        "min": 5
       },
       {
        "icono": "sarten",
        "texto": "En una sartén antiadherente con una cucharada del aceite, a fuego medio, echa la mezcla y cuaja moviendo la sartén.",
        "fuego": "medio",
        "min": 3
       },
       {
        "icono": "sarten",
        "texto": "Pon un plato grande encima, dale la vuelta con decisión y deslízala de nuevo en la sartén para cuajar el otro lado.",
        "fuego": "medio",
        "min": 3,
        "consejo": "Hazlo sobre el fregadero y con un paño en la mano."
       },
       {
        "icono": "cortar",
        "texto": "Corta los tomates en dados y alíñalos con aceite y una pizca de sal.",
        "usa": [
         "2 tomates",
         "1 cucharada de aceite de oliva para la ensalada"
        ]
       },
       {
        "icono": "emplatar",
        "texto": "Sirve la tortilla con la ensalada. Al peque, córtasela en palitos para comer con la mano."
       }
      ]
     },
     {
      "id": "crepes-setas-espinacas-gratinados",
      "titulo": "Crepes de setas y espinacas gratinados",
      "subtitulo": "Con bechamel ligera y queso",
      "cocina": "Casera",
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
       "proteina": 30,
       "hidratos": 30
      },
      "porque": "Una cena especial de verdura para cerrar el fin de semana sin carne.",
      "truco": "Rellena su crepe solo de espinacas, jamón y queso si las setas no le convencen.",
      "etiquetas": [
       "Verdura",
       "Huevo",
       "Horno",
       "Capricho"
      ],
      "foto": "https://images.pexels.com/photos/32924917/pexels-photo-32924917.jpeg?auto=compress&cs=tinysrgb&w=600",
      "fotoCredito": "Pexels",
      "fotosUrl": "",
      "ingredientes": [
       "2 huevos",
       "250 ml de leche para las crepes",
       "100 g de harina",
       "300 g de champiñones y setas",
       "1 cebolla",
       "200 g de espinacas frescas",
       "30 g de mantequilla",
       "30 g de harina para la bechamel",
       "400 ml de leche para la bechamel",
       "60 g de queso rallado",
       "2 cucharadas de aceite de oliva",
       "1 pizca de sal"
      ],
      "pasos": [
       {
        "icono": "mezclar",
        "texto": "Bate los huevos con la leche, la harina y una pizca de sal hasta que no queden grumos. Deja reposar 10 minutos.",
        "usa": [
         "2 huevos",
         "250 ml de leche para las crepes",
         "100 g de harina"
        ],
        "min": 10
       },
       {
        "icono": "sarten",
        "texto": "Calienta una sartén antiadherente a fuego medio con unas gotas de aceite. Echa un cucharón de masa, mueve la sartén para que cubra el fondo y cocina hasta que se despegue; dale la vuelta. Repite hasta hacer 6 crepes.",
        "fuego": "medio",
        "min": 12
       },
       {
        "icono": "cortar",
        "texto": "Limpia y pica los champiñones y setas y la cebolla. Lava las espinacas.",
        "usa": [
         "300 g de champiñones y setas",
         "1 cebolla",
         "200 g de espinacas frescas"
        ]
       },
       {
        "icono": "sarten",
        "texto": "En una sartén con el aceite a fuego medio, pocha la cebolla, añade las setas y cocínalas hasta que suelten el agua y se evapore. Añade las espinacas hasta que se ablanden.",
        "usa": [
         "2 cucharadas de aceite de oliva"
        ],
        "fuego": "medio",
        "min": 12
       },
       {
        "icono": "olla",
        "texto": "Bechamel: derrite la mantequilla, añade la harina y remueve 1 minuto; añade la leche poco a poco con varillas hasta que espese. Sal.",
        "usa": [
         "30 g de mantequilla",
         "30 g de harina para la bechamel",
         "400 ml de leche para la bechamel"
        ],
        "fuego": "medio",
        "min": 8
       },
       {
        "icono": "horno",
        "texto": "Precalienta el horno a 200 °C con calor arriba y abajo. Mezcla el relleno con un tercio de la bechamel."
       },
       {
        "icono": "envolver",
        "texto": "Rellena cada crepe, enróllala y colócala en una fuente. Cúbrelas con el resto de la bechamel y el queso.",
        "usa": [
         "60 g de queso rallado"
        ]
       },
       {
        "icono": "horno",
        "texto": "Gratina hasta que estén doradas.",
        "min": 10
       },
       {
        "icono": "emplatar",
        "texto": "Sirve dos crepes por persona. Al peque, la suya puede ir solo con espinacas y queso."
       }
      ]
     }
    ]
   }
  ],
  "compra": []
 }
};
