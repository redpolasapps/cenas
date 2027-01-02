// Lo genera scripts/expandir.mjs a partir del plan de Claude. Ver AGENTE.md
window.MENU_DATA = {
 "actualizado": "2027-01-02T05:55:33+01:00",
 "plan": "2027-01-02.json",
 "hoy": {
  "fecha": "2027-01-02",
  "cole": {},
  "consejo": "Hoy es sábado y no hay cole (además, aún falta el menú de enero: hay que pasárselo al agente). Si a mediodía ha habido arroz, pastel de carne o canelones del plan del fin de semana, por la noche mejor algo ligero con pescado, huevo y mucha verdura.",
  "explicacion": "Es sábado de vacaciones, así que hoy no contamos el equilibrio del cole. Están las dos cenas del plan del fin de semana (los mini burritos para el peque y el risotto de calabaza de capricho) y cuatro nuevas para compensar una comida contundente: emperador en air fryer con pisto y un pudin de calabacín al horno para cenar ligero, unas alubias con gambas y espinacas para sumar legumbre y unas croquetas de jamón y espinacas al horno que el niño se come sin protestar.",
  "cenas": [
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
    "porque": "Es la cena del peque del plan de este sábado: pollo, maíz y queso en un formato que se come con las manos.",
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
    "id": "emperador-airfryer-pisto-suave",
    "titulo": "Emperador en air fryer",
    "subtitulo": "Con pisto suave de calabacín y pimiento",
    "cocina": "Mediterránea",
    "imagen": "pescado",
    "peques": false,
    "healthy": true,
    "gourmet": false,
    "airfryer": true,
    "rapida": false,
    "tiempo": 30,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 55,
     "proteina": 35,
     "hidratos": 10
    },
    "porque": "Pescado sin espinas y mucha verdura para una cena ligera después de la comida del sábado.",
    "truco": "Córtale su trozo de emperador en taquitos y mézclalo con el pisto, como si fuera un guiso.",
    "etiquetas": [
     "Pescado",
     "Air fryer",
     "Verdura"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "3 filetes de emperador sin piel ni espinas (450 g, de unos 2 cm de grosor)",
     "1 cebolla dulce mediana (150 g)",
     "1 calabacín mediano (250 g)",
     "1 pimiento rojo mediano (150 g)",
     "200 g de tomate triturado",
     "3 cucharadas de aceite de oliva virgen extra (45 ml)",
     "1 cucharada de zumo de limón (15 ml)",
     "1 cucharadita de orégano seco",
     "1 pizca de sal (aprox. 2 g)"
    ],
    "pasos": [
     {
      "icono": "cortar",
      "texto": "Lava el calabacín y el pimiento. Pela la cebolla y corta las tres verduras en daditos pequeños de aproximadamente 1 cm para que queden tiernas rápidamente.",
      "usa": [
       "1 cebolla dulce mediana (150 g)",
       "1 calabacín mediano (250 g)",
       "1 pimiento rojo mediano (150 g)"
      ]
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén a fuego medio con 2 cucharadas de aceite de oliva. Añade la cebolla y el pimiento rojo picados y pocha (cocinar despacio hasta que se ablande) durante 6 minutos removiendo con una cuchara de madera.",
      "usa": [
       "2 cucharadas de aceite de oliva virgen extra (30 ml)",
       "1 cebolla dulce picada",
       "1 pimiento rojo picado"
      ],
      "fuego": "medio",
      "min": 6
     },
     {
      "icono": "sarten",
      "texto": "Incorpora el calabacín en dados a la sartén junto con la mitad de la sal. Cocina a fuego medio durante 5 minutos más hasta que empiece a dorarse suavemente.",
      "usa": [
       "1 calabacín mediano picado",
       "1 pizca de sal (1 g)"
      ],
      "fuego": "medio",
      "min": 5
     },
     {
      "icono": "sarten",
      "texto": "Vierte el tomate triturado en la sartén. Baja el fuego a suave, tapa la sartén y deja cocer durante 10 minutos hasta que toda la verdura esté muy blanda y melosa.",
      "usa": [
       "200 g de tomate triturado"
      ],
      "fuego": "suave",
      "min": 10,
      "consejo": "Si ves que el tomate salpica o se seca demasiado rápido, añade 2 cucharadas de agua."
     },
     {
      "icono": "mezclar",
      "texto": "Coloca los filetes de emperador limpios en un plato. Úntalos por ambos lados con la cucharada restante de aceite de oliva, el zumo de limón, el orégano seco y la pizca restante de sal.",
      "usa": [
       "3 filetes de emperador sin piel ni espinas (450 g)",
       "1 cucharada de aceite de oliva virgen extra (15 ml)",
       "1 cucharada de zumo de limón (15 ml)",
       "1 cucharadita de orégano seco",
       "1 pizca de sal (1 g)"
      ]
     },
     {
      "icono": "airfryer",
      "texto": "Precalienta la freidora de aire a 200 °C durante 3 minutos.",
      "min": 3
     },
     {
      "icono": "airfryer",
      "texto": "Coloca los filetes de emperador en la cesta de la freidora de aire en una sola capa, sin amontonar. Cocina a 200 °C durante 8 a 10 minutos en total, dándoles la vuelta con una espátula a la mitad del tiempo (a los 4 o 5 minutos).",
      "usa": [
       "3 filetes de emperador marinados"
      ],
      "min": 9,
      "consejo": "Para saber si el pescado está en su punto, pincha el centro con la punta de un tenedor: debe verse blanco y tierno, sin zonas traslúcidas pero sin quedar seco."
     },
     {
      "icono": "emplatar",
      "texto": "Sirve en los platos una cama del pisto tierno y coloca encima el emperador. Para el niño de 4 años, corta su ración de emperador en taquitos pequeños y mézclalo directamente con el pisto en su plato para que quede muy jugoso y fácil de masticar."
     }
    ]
   },
   {
    "id": "pudin-calabacin-zanahoria-queso-horno",
    "titulo": "Pudin de calabacín y zanahoria",
    "subtitulo": "Al horno, con queso y ensalada de tomate",
    "cocina": "Casera",
    "imagen": "tortilla",
    "peques": true,
    "healthy": true,
    "gourmet": false,
    "airfryer": false,
    "rapida": false,
    "tiempo": 40,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 55,
     "proteina": 35,
     "hidratos": 10
    },
    "porque": "Huevo y verdura con textura de flan, muy suave y ligero para la noche.",
    "truco": "Desmóldalo y córtalo en cuadraditos; que él le ponga una cucharadita de tomate por encima.",
    "etiquetas": [
     "Huevo",
     "Horno",
     "Verdura"
    ],
    "foto": "https://images.unsplash.com/photo-1673960729830-76830e8b3db4?ixid=M3wxMTQxMzk5fDB8MXxzZWFyY2h8M3x8dmVnZXRhYmxlJTIwZWdnJTIwYmFrZSUyMHNsaWNlfGVufDF8MHx8fDE3OTg4NjU2ODZ8MA&ixlib=rb-4.1.0&fm=jpg&q=70&w=600&h=400&fit=crop",
    "fotoCredito": "Sandie Clarke / Unsplash",
    "fotosUrl": "",
    "ingredientes": [
     "2 calabacines medianos (400 g)",
     "2 zanahorias medianas (200 g)",
     "1 cebolla pequeña (100 g)",
     "5 huevos medianos",
     "60 ml de leche entera (unas 4 cucharadas)",
     "100 g de queso suave rallado (tipo emmental o gouda)",
     "2 cucharadas de aceite de oliva virgen extra (30 ml)",
     "1 cucharadita de mantequilla (para el molde)",
     "2 tomates medianos maduros pero firmes (300 g)",
     "1 pizca de sal (aprox. 2 g)"
    ],
    "pasos": [
     {
      "icono": "horno",
      "texto": "Precalienta el horno a 180 °C con calor arriba y abajo. Unta el interior de un molde alargado tipo plum-cake con la cucharadita de mantequilla y prepara una bandeja honda de horno con 2 dedos de agua caliente para hacer el baño maría.",
      "usa": [
       "1 cucharadita de mantequilla"
      ]
     },
     {
      "icono": "cortar",
      "texto": "Pela la cebolla y pícala muy fina. Lava bien los calabacines y pela las zanahorias; ralla ambos con la parte gruesa de un rallador de cocina.",
      "usa": [
       "1 cebolla pequeña (100 g)",
       "2 calabacines medianos (400 g)",
       "2 zanahorias medianas (200 g)"
      ]
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén a fuego medio con las 2 cucharadas de aceite de oliva. Añade la cebolla, el calabacín y la zanahoria rallados junto con la mitad de la sal, y rehoga (cocinar removiendo) durante 10 minutos hasta que suelten su agua y queden bien tiernos.",
      "usa": [
       "2 cucharadas de aceite de oliva virgen extra (30 ml)",
       "1 cebolla pequeña picada",
       "2 calabacines rallados",
       "2 zanahorias ralladas",
       "1 pizca de sal (1 g)"
      ],
      "fuego": "medio",
      "min": 10
     },
     {
      "icono": "mezclar",
      "texto": "En un bol grande, casca y bate bien los 5 huevos con la leche y el queso rallado. Añade las verduras rehogadas (escurriendo previamente si tienen exceso de líquido) y mezcla todo con un tenedor o espátula.",
      "usa": [
       "5 huevos medianos",
       "60 ml de leche entera",
       "100 g de queso suave rallado"
      ]
     },
     {
      "icono": "horno",
      "texto": "Vierte la mezcla en el molde untado. Coloca el molde dentro de la bandeja con agua caliente y hornea a 180 °C durante 30 minutos.",
      "min": 30,
      "consejo": "Para saber que el pudin está cuajado, pincha el centro con la punta de un cuchillo fino: si sale limpio y sin restos de huevo crudo, ya está listo."
     },
     {
      "icono": "cortar",
      "texto": "Mientras se hornea, pela los tomates maduros, retira las pepitas con una cuchara y corta la pulpa en dados pequeños de 1 cm. Colócalos en un cuenco con la pizca restante de sal.",
      "usa": [
       "2 tomates medianos maduros (300 g)",
       "1 pizca de sal (1 g)"
      ]
     },
     {
      "icono": "emplatar",
      "texto": "Saca el molde del horno con cuidado de no quemarte y deja que se temple durante 10 minutos antes de desmoldar. Para los adultos, córtalo en rodajas y acompáñalo del tomate; para el niño, corta su porción en cuadraditos pequeños y deja que él mismo coloque una cucharadita de dados de tomate por encima."
     }
    ],
    "fotoAutorUrl": "https://unsplash.com/@honeypoppet?utm_source=cenas_en_casa&utm_medium=referral",
    "fotoFuenteUrl": "https://unsplash.com/?utm_source=cenas_en_casa&utm_medium=referral"
   },
   {
    "id": "alubias-blancas-salteadas-gambas-espinacas",
    "titulo": "Alubias blancas salteadas con gambas",
    "subtitulo": "Con espinacas y ajo suave",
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
    "porque": "Suma legumbre a la semana en un plato ligero y rápido, sin guiso largo.",
    "truco": "Sírvele las gambas partidas en trocitos y chafa un poco las alubias con el tenedor.",
    "etiquetas": [
     "Legumbre",
     "Marisco",
     "Sartén"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "1 bote grande de alubias blancas cocidas (400 g de peso escurrido)",
     "250 g de gambas peladas crudas (descongeladas)",
     "150 g de espinacas frescas",
     "2 dientes de ajo (10 g)",
     "4 cucharadas de tomate triturado (60 g)",
     "100 ml de caldo de verduras o de pescado suave",
     "2 cucharadas de aceite de oliva virgen extra (30 ml)",
     "1 pizca de sal (1 g)"
    ],
    "pasos": [
     {
      "icono": "lavar",
      "texto": "Vierte las alubias de bote en un colador grande y lávalas con suavidad bajo el chorro de agua fría del grifo hasta eliminar toda la espuma del líquido de conserva. Deja que escurran bien el agua.",
      "usa": [
       "1 bote grande de alubias blancas cocidas (400 g escurrido)"
      ]
     },
     {
      "icono": "cortar",
      "texto": "Pela los 2 dientes de ajo y córtalos en láminas muy finas. Seca las gambas con una hoja de papel absorbente para que no salpiquen al contacto con el aceite caliente.",
      "usa": [
       "2 dientes de ajo (10 g)",
       "250 g de gambas peladas crudas"
      ]
     },
     {
      "icono": "sarten",
      "texto": "En una sartén grande, pon 2 cucharadas de aceite de oliva a fuego suave. Agrega el ajo laminado y cocínalo durante 2 minutos con cuidado de que no coja color marrón para que no amargue.",
      "usa": [
       "2 cucharadas de aceite de oliva virgen extra (30 ml)",
       "2 dientes de ajo laminados"
      ],
      "fuego": "suave",
      "min": 2
     },
     {
      "icono": "sarten",
      "texto": "Sube a fuego medio, echa las gambas peladas a la sartén con la pizca de sal y saltéalas durante 2 minutos hasta que cambien de grisáceo a un tono rosado.",
      "usa": [
       "250 g de gambas peladas",
       "1 pizca de sal (1 g)"
      ],
      "fuego": "medio",
      "min": 2
     },
     {
      "icono": "sarten",
      "texto": "Añade las espinacas frescas en tandas a la sartén. Remueve despacio a fuego medio durante 2 minutos hasta que mengüen y se integren por completo con las gambas.",
      "usa": [
       "150 g de espinacas frescas"
      ],
      "fuego": "medio",
      "min": 2
     },
     {
      "icono": "sarten",
      "texto": "Agrega las 4 cucharadas de tomate triturado y las alubias bien escurridas. Mezcla con suavidad para evitar romper las alubias y cocina durante 2 minutos.",
      "usa": [
       "4 cucharadas de tomate triturado (60 g)",
       "400 g de alubias blancas cocidas"
      ],
      "fuego": "medio",
      "min": 2
     },
     {
      "icono": "sarten",
      "texto": "Vierte los 100 ml de caldo suave sobre la sartén. Deja cocer a fuego suave durante 4 minutos para que las alubias absorban el jugo y todo quede bien integrado y meloso.",
      "usa": [
       "100 ml de caldo de verduras o de pescado suave"
      ],
      "fuego": "suave",
      "min": 4,
      "consejo": "Si notas que el fondo se queda sin líquido muy rápido, añade un par de cucharadas extra de caldo o agua tibia para mantenerlo jugoso."
     },
     {
      "icono": "emplatar",
      "texto": "Reparte en platos hondos. Para la ración del niño de 4 años, pasa sus gambas a una tabla, córtalas en trocitos pequeños fáciles de tragar y chafa un poco sus alubias con un tenedor para que pueda comerlas cómodamente con cuchara."
     }
    ]
   },
   {
    "id": "croquetas-jamon-espinacas-horno",
    "titulo": "Croquetas de jamón y espinacas",
    "subtitulo": "Al horno, con palitos de zanahoria",
    "cocina": "Española",
    "imagen": "generico",
    "peques": true,
    "healthy": false,
    "gourmet": false,
    "airfryer": false,
    "rapida": false,
    "tiempo": 45,
    "dificultad": "Media",
    "raciones": 3,
    "plato": {
     "verdura": 35,
     "proteina": 30,
     "hidratos": 35
    },
    "porque": "Un clásico casero que gusta a todos, con la verdura escondida dentro.",
    "truco": "Las espinacas van muy picadas dentro de la bechamel: que él las reboce contigo en el pan rallado.",
    "etiquetas": [
     "Jamón",
     "Horno",
     "Peques"
    ],
    "foto": "https://images.unsplash.com/photo-1674480367370-4e4bd64eb3c5?ixid=M3wxMTQxMzk5fDB8MXxzZWFyY2h8MXx8aGFtJTIwY3JvcXVldHRlc3xlbnwxfDB8fHwxNzk4ODY1Njg3fDA&ixlib=rb-4.1.0&fm=jpg&q=70&w=600&h=400&fit=crop",
    "fotoCredito": "Div / Unsplash",
    "fotosUrl": "",
    "ingredientes": [
     "1/2 cebolla pequeña (60 g)",
     "80 g de espinacas frescas",
     "40 g de mantequilla",
     "1 cucharada de aceite de oliva virgen extra (10 ml)",
     "70 g de jamón serrano en taquitos muy pequeños",
     "50 g de harina de trigo",
     "450 ml de leche entera tibia",
     "1 pizca pequeña de sal",
     "1 pizca de nuez moscada molida",
     "2 huevos medianos",
     "100 g de pan rallado",
     "1 cucharada de aceite de oliva en spray (o para pincelar)",
     "2 zanahorias medianas (150 g)",
     "1 pepino pequeño (120 g)"
    ],
    "pasos": [
     {
      "icono": "cortar",
      "texto": "Pela la cebolla y córtala en trocitos muy menudos con un cuchillo. Lava las espinacas frescas, sécalas con papel absorbente y pícalas también muy finas para que queden bien integradas.",
      "usa": [
       "1/2 cebolla pequeña (60 g)",
       "80 g de espinacas frescas"
      ],
      "min": 5,
      "consejo": "Picar la verdura muy pequeña ayuda a que se camufle perfectamente dentro de la masa y sea muy agradable para el niño."
     },
     {
      "icono": "sarten",
      "texto": "Pon una sartén amplia a fuego medio y añade la mantequilla con el aceite. Cuando se derrita la mantequilla, echa la cebolla y póchala (cocinar despacio hasta que quede blanda y transparente) durante unos 4 minutos. Agrega las espinacas picadas y remueve 2 minutos más hasta que reduzcan su tamaño.",
      "usa": [
       "40 g de mantequilla",
       "1 cucharada de aceite de oliva virgen extra (10 ml)"
      ],
      "fuego": "medio",
      "min": 6,
      "consejo": "Si notas que la cebolla empieza a dorarse demasiado pronto, baja un poco el fuego; queremos que quede tierna y dulce."
     },
     {
      "icono": "sarten",
      "texto": "Añade a la sartén los taquitos de jamón serrano y la harina de trigo. Remueve de forma continua con una cuchara de madera durante 2 minutos a fuego medio para rehogar la harina y quitarle el sabor a crudo.",
      "usa": [
       "70 g de jamón serrano en taquitos muy pequeños",
       "50 g de harina de trigo"
      ],
      "fuego": "medio",
      "min": 2,
      "consejo": "La mezcla formará una masa arenosa y dorada llamada roux, que servirá de base para espesar la bechamel."
     },
     {
      "icono": "sarten",
      "texto": "Vierte la leche tibia poco a poco en varias tandas, removiendo sin parar con unas varillas para deshacer los grumos. Agrega la sal y la pizca de nuez moscada. Cocina a fuego suave durante unos 8 minutos sin dejar de remover, hasta obtener una crema espesa y suave que se despegue de los bordes.",
      "usa": [
       "450 ml de leche entera tibia",
       "1 pizca pequeña de sal",
       "1 pizca de nuez moscada molida"
      ],
      "fuego": "suave",
      "min": 8,
      "consejo": "Sabrás que la masa está en su punto cuando al pasar la varilla por el fondo se abra un camino limpio que tarde unos segundos en cerrarse."
     },
     {
      "icono": "envolver",
      "texto": "Vierte la masa caliente en una fuente plana y extiéndela bien. Cubre la superficie pegando papel film directamente sobre la bechamel (a piel) para que no forme costra seca, y déjala enfriar en la nevera durante al menos 2 horas.",
      "consejo": "Tener la masa muy fría es el truco para que las croquetas se dejen moldear fácilmente con las manos sin deshacerse."
     },
     {
      "icono": "horno",
      "texto": "Precalienta el horno a 200 °C con calor arriba y abajo. En un plato hondo bate los dos huevos con un tenedor y en otro plato hondo coloca el pan rallado.",
      "usa": [
       "2 huevos medianos",
       "100 g de pan rallado"
      ],
      "min": 5
     },
     {
      "icono": "mezclar",
      "texto": "Toma porciones de masa fría del tamaño de una nuez con dos cucharas y dales forma cilíndrica o redonda con las manos. Pásalas primero por el plato de huevo batido asegurando que queden bien mojadas, y luego rebózalas en el pan rallado cubriendo toda la superficie.",
      "min": 10,
      "consejo": "¡Aquí participa el peque! Deja que él haga rodar las croquetas en el plato de pan rallado; es una tarea divertida, limpia y totalmente segura."
     },
     {
      "icono": "horno",
      "texto": "Coloca las croquetas sobre una bandeja de horno cubierta con papel vegetal, dejando un par de dedos de separación entre ellas. Pulveriza o pincela la parte superior con un toque ligero de aceite de oliva y hornea a 200 °C durante 15 minutos, dándoles la vuelta a mitad del tiempo para que se doren por igual.",
      "usa": [
       "1 cucharada de aceite de oliva en spray (o para pincelar)"
      ],
      "min": 15,
      "consejo": "Estarán en su punto cuando tengan un tono dorado uniforme y la capa exterior se note crujiente al rozarla con una cuchara."
     },
     {
      "icono": "cortar",
      "texto": "Mientras las croquetas están en el horno, pela las zanahorias y el pepino. Córtalos en bastoncitos alargados y manejables (del grosor de un dedo meñique), ideales para que el niño los agarre con facilidad.",
      "usa": [
       "2 zanahorias medianas (150 g)",
       "1 pepino pequeño (120 g)"
      ],
      "min": 5
     },
     {
      "icono": "emplatar",
      "texto": "Saca las croquetas del horno y déjalas templar 3 minutos. Reparte las croquetas en los platos y acompáñalas con los palitos crujientes de zanahoria y pepino para aportar frescor.",
      "min": 3,
      "consejo": "Para el niño, abre un par de croquetas por la mitad con un tenedor antes de servir: la bechamel retiene mucho calor por dentro y así se enfriará rápidamente sin riesgo de quemarse."
     }
    ],
    "fotoAutorUrl": "https://unsplash.com/@div21?utm_source=cenas_en_casa&utm_medium=referral",
    "fotoFuenteUrl": "https://unsplash.com/?utm_source=cenas_en_casa&utm_medium=referral"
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
    "porque": "El capricho del plan de este sábado: cremoso y de temporada, con la versión del peque sin gorgonzola.",
    "truco": "Aparta su ración antes de añadir el gorgonzola y ponle solo parmesano.",
    "etiquetas": [
     "Queso",
     "Arroz",
     "Capricho"
    ],
    "foto": "https://images.unsplash.com/photo-1798623645501-2f619ad19aca?ixid=M3wxMTQxMzk5fDB8MXxzZWFyY2h8Mnx8Umlzb3R0byUyMGRlJTIwY2FsYWJhemElMjB5JTIwZ29yZ29uem9sYSUyMHN1YXZlfGVufDF8MHx8fDE3OTg4NjU2ODd8MA&ixlib=rb-4.1.0&fm=jpg&q=70&w=600&h=400&fit=crop",
    "fotoCredito": "Andreas Conrad FrontRowSociety / Unsplash",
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
    ],
    "fotoAutorUrl": "https://unsplash.com/@frontrowsociety_net?utm_source=cenas_en_casa&utm_medium=referral",
    "fotoFuenteUrl": "https://unsplash.com/?utm_source=cenas_en_casa&utm_medium=referral"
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
