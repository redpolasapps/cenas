// Lo genera scripts/expandir.mjs a partir del plan de Claude. Ver AGENTE.md
window.MENU_DATA = {
 "actualizado": "2026-11-30T06:10:22+01:00",
 "plan": "2026-11-30.json",
 "hoy": {
  "fecha": "2026-11-30",
  "cole": {
   "platos": [
    "Lentejas con verduras (cebolla y pimiento)",
    "Calamares a la andaluza",
    "Lechuga y maíz",
    "Fruta de temporada"
   ]
  },
  "consejo": "Hoy ha comido lentejas y calamares a la andaluza (legumbre, pescado y algo de fritura): para cenar, huevo o carne blanca, mucha verdura y poco hidrato. Falta el menú de diciembre: hay que pasárselo al agente.",
  "explicacion": "Al mediodía ha comido lentejas con verduras y calamares rebozados, así que la legumbre y el pescado de hoy ya están cubiertos. Es lunes y solo tengo el menú de hoy para esta semana (falta el de diciembre), así que las cenas van a lo que falta hoy: huevo y pollo o pavo con mucha verdura y poco frito. Hay un revuelto súper rápido, una crema de brócoli con pollo, escalopines de pavo en air fryer y croquetas al horno para el peque, un oyakodon japonés y unas supremas con setas de capricho.",
  "cenas": [
   {
    "id": "revuelto-calabacin-maiz-tostada-rapido",
    "titulo": "Revuelto de calabacín y maíz",
    "subtitulo": "Con tostada integral fina",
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
     "verdura": 50,
     "proteina": 35,
     "hidratos": 15
    },
    "porque": "Al mediodía hubo legumbre y pescado: huevo y verdura para cerrar un lunes cansado en 12 minutos.",
    "truco": "Que él eche el maíz a la sartén y lo remueva contigo.",
    "etiquetas": [
     "Huevo",
     "Sartén",
     "Rápida"
    ],
    "foto": "https://images.pexels.com/photos/35672963/pexels-photo-35672963.jpeg?auto=compress&cs=tinysrgb&w=600",
    "fotoCredito": "Pexels",
    "fotosUrl": "",
    "ingredientes": [
     "1 calabacín mediano (250 g)",
     "1 lata pequeña de maíz dulce escurrido (140 g)",
     "5 huevos M",
     "2 cucharadas de aceite de oliva (20 ml)",
     "1 pizca de sal",
     "3 rebanadas finas de pan integral (90 g)"
    ],
    "pasos": [
     {
      "icono": "cortar",
      "texto": "Lavar el calabacín y cortarlo en dados muy pequeños de medio centímetro. Batir en un bol grande los 5 huevos con una pizca ligera de sal.",
      "usa": [
       "1 calabacín mediano (250 g)",
       "5 huevos M",
       "1 pizca de sal"
      ]
     },
     {
      "icono": "sarten",
      "texto": "Poner una sartén grande a fuego medio con 2 cucharadas de aceite de oliva. Añadir los dados de calabacín y pochar (cocinar suavemente hasta que esté tierno y transparente) durante 5 minutos moviendo con una cuchara de madera.",
      "usa": [
       "2 cucharadas de aceite de oliva (20 ml)",
       "1 calabacín mediano (250 g)"
      ],
      "fuego": "medio",
      "min": 5,
      "consejo": "Sabrás que el calabacín está listo cuando al pincharlo con un tenedor esté blandito."
     },
     {
      "icono": "sarten",
      "texto": "Agregar los 140 g de maíz dulce escurrido a la sartén junto con el calabacín y remover bien durante 1 minuto a fuego medio para que coja temperatura.",
      "usa": [
       "1 lata pequeña de maíz dulce escurrido (140 g)"
      ],
      "fuego": "medio",
      "min": 1
     },
     {
      "icono": "sarten",
      "texto": "Bajar el fuego a suave, verter los 5 huevos batidos y remover despacio y sin parar con una espátula durante 2 minutos hasta que el huevo esté cuajado pero jugoso. Al mismo tiempo, tostar las 3 rebanadas de pan integral en tostadora.",
      "usa": [
       "5 huevos M",
       "3 rebanadas finas de pan integral (90 g)"
      ],
      "fuego": "suave",
      "min": 2,
      "consejo": "Retira la sartén del fuego un poco antes de que parezca seco totalmente, ya que con el calor residual terminará de hacerse."
     },
     {
      "icono": "emplatar",
      "texto": "Servir el revuelto jugoso repartido en 3 platos, acompañado de una tostada fina de pan integral por ración. Dejar enfriar un par de minutos la ración del niño de 4 años para que no se queme."
     }
    ]
   },
   {
    "id": "escalopines-pavo-airfryer-ensalada",
    "titulo": "Escalopines de pavo crujientes en air fryer",
    "subtitulo": "Con ensalada de tomate y pepino",
    "cocina": "Casera",
    "imagen": "pollo-horno",
    "peques": true,
    "healthy": false,
    "gourmet": false,
    "airfryer": true,
    "rapida": false,
    "tiempo": 25,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 45,
     "proteina": 40,
     "hidratos": 15
    },
    "porque": "Carne blanca ligera, sin freír, que compensa la legumbre y el rebozado del mediodía.",
    "truco": "Córtale el escalopín en tiras para mojar en un poco de tomate triturado.",
    "etiquetas": [
     "Carne blanca",
     "Air fryer"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "400 g de filetes finos de pechuga de pavo",
     "2 huevos M",
     "80 g de pan rallado",
     "30 g de queso rallado",
     "1 pizca de sal",
     "5 ml de aceite de oliva en spray",
     "2 tomates medianos maduros (300 g)",
     "1 pepino pequeño (150 g)",
     "1 cucharada de aceite de oliva virgen extra (10 ml)",
     "3 cucharadas de tomate triturado (45 g)"
    ],
    "pasos": [
     {
      "icono": "airfryer",
      "texto": "Precalentar la freidora de aire (air fryer) a 190 °C durante 3 minutos. En un plato hondo batir los 2 huevos con una pizca de sal, y en otro plato hondo mezclar los 80 g de pan rallado con los 30 g de queso rallado.",
      "usa": [
       "2 huevos M",
       "1 pizca de sal",
       "80 g de pan rallado",
       "30 g de queso rallado"
      ],
      "min": 3
     },
     {
      "icono": "mezclar",
      "texto": "Pasar cada uno de los filetes de pavo de 400 g primero por el huevo batido y después por la mezcla de pan rallado y queso, apretando suavemente con los dedos para que la capa quede bien pegada.",
      "usa": [
       "400 g de filetes finos de pechuga de pavo"
      ]
     },
     {
      "icono": "airfryer",
      "texto": "Colocar los escalopines rebozados en la cesta de la freidora de aire en una sola capa sin amontonar. Pulverizar por encima un chorrito de aceite de oliva en spray (unos 2 ml).",
      "usa": [
       "5 ml de aceite de oliva en spray"
      ]
     },
     {
      "icono": "airfryer",
      "texto": "Programar la freidora de aire a 190 °C durante 11 minutos en total. A los 6 minutos, abrir la cesta, dar la vuelta a los escalopines con unas pinzas, pulverizar de nuevo con el spray de aceite (3 ml) y dejar cocinar los 5 minutos restantes.",
      "usa": [
       "5 ml de aceite de oliva en spray"
      ],
      "min": 11,
      "consejo": "Estarán hechos cuando la corteza tenga un color dorado uniforme y al cortar uno por el centro se vea la carne blanca y sin jugos rosados."
     },
     {
      "icono": "cortar",
      "texto": "Mientras se cocina el pavo, pelar los 2 tomates y cortarlos en dados pequeños de 1 cm. Pelar el pepino por completo, cortarlo a lo largo por la mitad y luego en rodajitas finas.",
      "usa": [
       "2 tomates medianos maduros (300 g)",
       "1 pepino pequeño (150 g)"
      ],
      "consejo": "Asegúrate de pelar bien el tomate y el pepino para que las pieles no atraganten al pequeño."
     },
     {
      "icono": "mezclar",
      "texto": "Mezclar en un bol los dados de tomate pelado y las rodajitas de pepino. Aliñar con 1 cucharada de aceite de oliva virgen extra y una pizca ligera de sal.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra (10 ml)",
       "1 pizca de sal"
      ]
     },
     {
      "icono": "emplatar",
      "texto": "Servir los escalopines crujientes con la ensalada fresca. Para el niño de 4 años, cortar su escalopín en tiras finas para que las pueda coger fácilmente y mojar en las 3 cucharadas de tomate triturado.",
      "usa": [
       "3 cucharadas de tomate triturado (45 g)"
      ]
     }
    ]
   },
   {
    "id": "crema-brocoli-pollo-desmigado",
    "titulo": "Crema de brócoli con pollo desmigado",
    "subtitulo": "Con un hilo de aceite y queso rallado",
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
     "proteina": 30,
     "hidratos": 10
    },
    "porque": "Mucha verdura y proteína magra, poco hidrato: ideal después de lentejas.",
    "truco": "Sírvele la crema en taza y que él ponga el pollo y el queso por encima.",
    "etiquetas": [
     "Verdura",
     "Carne blanca",
     "Olla"
    ],
    "foto": "https://images.pexels.com/photos/5644944/pexels-photo-5644944.jpeg?auto=compress&cs=tinysrgb&w=600",
    "fotoCredito": "Pexels",
    "fotosUrl": "",
    "ingredientes": [
     "350 g de brócoli",
     "1 puerro (120 g)",
     "1 patata pequeña (100 g)",
     "1 pechuga de pollo entera limpia sin piel ni huesos (250 g)",
     "750 ml de caldo suave de verduras",
     "1 quesito en porción (15 g)",
     "1 cucharada de aceite de oliva virgen extra (10 ml)",
     "30 g de queso rallado",
     "1 pizca de sal"
    ],
    "pasos": [
     {
      "icono": "cortar",
      "texto": "Lavar el brócoli y separarlo en ramilletes. Pelar la patata y cortarla en trozos pequeños. Retirar la parte verde y las raíces del puerro, lavar la parte blanca y cortarla en rodajas finas.",
      "usa": [
       "350 g de brócoli",
       "1 patata pequeña (100 g)",
       "1 puerro (120 g)"
      ]
     },
     {
      "icono": "olla",
      "texto": "Verter los 750 ml de caldo suave de verduras en una olla mediana y calentarlo a fuego fuerte hasta que empiece a hervir.",
      "usa": [
       "750 ml de caldo suave de verduras"
      ],
      "fuego": "fuerte",
      "min": 4
     },
     {
      "icono": "olla",
      "texto": "Añadir a la olla con el caldo hirviendo el puerro en rodajas, la patata, los ramilletes de brócoli y la pechuga de pollo entera (250 g). Tapar la olla, bajar a fuego medio y dejar cocer durante 15 minutos.",
      "usa": [
       "1 puerro (120 g)",
       "1 patata pequeña (100 g)",
       "350 g de brócoli",
       "1 pechuga de pollo entera limpia sin piel ni huesos (250 g)"
      ],
      "fuego": "medio",
      "min": 15,
      "consejo": "La patata y el brócoli estarán cocidos cuando un cuchillo los atraviese casi sin hacer presión."
     },
     {
      "icono": "olla",
      "texto": "Con la ayuda de unas pinzas de cocina, sacar la pechuga de pollo cocida de la olla y colocarla en un plato para que pierda algo de calor."
     },
     {
      "icono": "cortar",
      "texto": "Desmigar la pechuga de pollo templada en hilitos muy finos usando dos tenedores. Revisar con las manos bien limpias que no quede ningún huesecillo ni trozo duro.",
      "usa": [
       "1 pechuga de pollo entera limpia sin piel ni huesos (250 g)"
      ]
     },
     {
      "icono": "mezclar",
      "texto": "Añadir a la olla con las verduras el quesito en porción (15 g), 1 cucharada de aceite de oliva virgen extra y una pizca suave de sal. Triturar todo muy bien con la batidora de mano hasta lograr una crema fina y suave sin grumos.",
      "usa": [
       "1 quesito en porción (15 g)",
       "1 cucharada de aceite de oliva virgen extra (10 ml)",
       "1 pizca de sal"
      ],
      "consejo": "Si la crema queda muy espesa para el niño, añade un chorrito extra de caldo caliente antes de terminar de batir."
     },
     {
      "icono": "emplatar",
      "texto": "Servir la crema caliente en los platos. Para el niño de 4 años, poner su ración en una taza o bol divertido e invitarle a que él mismo añada el pollo desmigado y los 30 g de queso rallado por encima.",
      "usa": [
       "30 g de queso rallado"
      ]
     }
    ]
   },
   {
    "id": "croquetas-pollo-puerro-horno",
    "titulo": "Croquetas de pollo y puerro al horno",
    "subtitulo": "Con bastones de zanahoria y pepino",
    "cocina": "Casera",
    "imagen": "generico",
    "peques": true,
    "healthy": false,
    "gourmet": false,
    "airfryer": false,
    "rapida": false,
    "tiempo": 40,
    "dificultad": "Fácil",
    "raciones": 3,
    "plato": {
     "verdura": 40,
     "proteina": 30,
     "hidratos": 30
    },
    "porque": "Formato que el peque se come seguro, con verdura escondida y horneado en vez de frito.",
    "truco": "Que te ayude a pasarlas por el pan rallado y a contarlas en la bandeja.",
    "etiquetas": [
     "Carne blanca",
     "Horno"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "250 g de pechuga de pollo cocida (sin piel ni huesos)",
     "1 puerro grande (120 g, solo la parte blanca)",
     "3 cucharadas de aceite de oliva virgen extra (30 ml)",
     "60 g de harina de trigo",
     "400 ml de leche entera",
     "1 pizca de sal",
     "1 pizca de nuez moscada",
     "2 huevos medianos",
     "120 g de pan rallado",
     "2 zanahorias medianas (200 g)",
     "1 pepino mediano (200 g)"
    ],
    "pasos": [
     {
      "icono": "lavar",
      "texto": "Precalentar el horno a 200 °C con calor arriba y abajo. Lavar muy bien el puerro, las zanahorias y el pepino."
     },
     {
      "icono": "cortar",
      "texto": "Picar el puerro y la pechuga de pollo cocida en trozos muy pequeñitos. Pelar y cortar las zanahorias y el pepino en bastones alargados y gruesos, seguros para el niño.",
      "usa": [
       "1 puerro grande (120 g, solo la parte blanca)",
       "250 g de pechuga de pollo cocida (sin piel ni huesos)",
       "2 zanahorias medianas (200 g)",
       "1 pepino mediano (200 g)"
      ]
     },
     {
      "icono": "sarten",
      "texto": "En una sartén, añadir 1 cucharada de aceite de oliva y pochar el puerro picado a fuego suave durante 5 minutos. Pochar: cocinar lentamente a temperatura baja hasta que la verdura esté blanda y transparente sin dorarse.",
      "usa": [
       "1 puerro grande (120 g, solo la parte blanca)",
       "1 cucharada de aceite de oliva virgen extra (30 ml)"
      ],
      "fuego": "suave",
      "min": 5
     },
     {
      "icono": "sarten",
      "texto": "Añadir el pollo picado a la sartén junto con el puerro pochado, remover bien durante 1 minuto a fuego medio y reservar todo en un plato.",
      "usa": [
       "250 g de pechuga de pollo cocida (sin piel ni huesos)"
      ],
      "fuego": "medio",
      "min": 1
     },
     {
      "icono": "sarten",
      "texto": "En la misma sartén, poner otra cucharada de aceite de oliva a fuego medio y añadir la harina de trigo. Remover continuamente durante 1 minuto para cocinar la harina y quitarle el sabor a crudo.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra (30 ml)",
       "60 g de harina de trigo"
      ],
      "fuego": "medio",
      "min": 1
     },
     {
      "icono": "sarten",
      "texto": "Verter la leche entera poco a poco mientras se remueve sin parar con unas varillas a fuego medio hasta formar una bechamel espesa. Añadir la pizca de sal y la nuez moscada.",
      "usa": [
       "400 ml de leche entera",
       "1 pizca de sal",
       "1 pizca de nuez moscada"
      ],
      "fuego": "medio",
      "min": 5,
      "consejo": "Si salen grumos, se puede pasar la bechamel por la batidora un segundo para dejarla perfectamente fina."
     },
     {
      "icono": "mezclar",
      "texto": "Mezclar el pollo con puerro en la bechamel espesa hasta repartirlos homogéneamente. Verter la masa en una fuente plana, tapar con film transparente y dejar enfriar en la nevera hasta que esté firme."
     },
     {
      "icono": "mezclar",
      "texto": "Batir los 2 huevos medianos en un plato hondo y poner el pan rallado en otro plato amplio. sacar la masa de la nevera y formar bolitas alargadas con las manos.",
      "usa": [
       "2 huevos medianos",
       "120 g de pan rallado"
      ]
     },
     {
      "icono": "mezclar",
      "texto": "Pasar cada croqueta por el huevo batido y luego por el pan rallado hasta cubrirla por completo. Colocarlas sobre una bandeja de horno cubierta con papel vegetal.",
      "usa": [
       "2 huevos medianos",
       "120 g de pan rallado"
      ],
      "consejo": "El niño de 4 años puede participar activamente ayudando a rodar las croquetas en el pan rallado y contándolas sobre la bandeja."
     },
     {
      "icono": "horno",
      "texto": "Pincelar ligeramente las croquetas por encima con 1 cucharada de aceite de oliva y hornear a 200 °C con calor arriba y abajo durante 15 minutos hasta que estén doraditas.",
      "usa": [
       "1 cucharada de aceite de oliva virgen extra (30 ml)"
      ],
      "min": 15,
      "consejo": "Comprobar que el exterior esté crujiente y dejar templar unos minutos antes de servir para evitar quemaduras."
     },
     {
      "icono": "emplatar",
      "texto": "Servir las croquetas templadas acompañadas de los bastones frescos de zanahoria y pepino. Servir la ración del niño dejándolo contar sus propias croquetas en el plato.",
      "usa": [
       "2 zanahorias medianas (200 g)",
       "1 pepino mediano (200 g)"
      ]
     }
    ]
   },
   {
    "id": "oyakodon-pollo-huevo-suave",
    "titulo": "Oyakodon suave",
    "subtitulo": "Pollo y huevo sobre arroz, a la japonesa",
    "cocina": "Japonesa",
    "imagen": "arroz",
    "peques": false,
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
    "porque": "Pollo y huevo como proteína, con cebolla y guisantes; el toque japonés de la semana.",
    "truco": "Pon su ración en un bol pequeño con los guisantes alrededor como un dibujo.",
    "etiquetas": [
     "Carne blanca",
     "Huevo",
     "Sartén"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "350 g de contramuslo de pollo deshuesado y sin piel",
     "1 cebolla mediana (150 g)",
     "150 ml de caldo de pollo bajo en sal",
     "2 cucharadas de salsa de soja baja en sal (30 ml)",
     "1 cucharadita de azúcar (5 g)",
     "3 huevos grandes",
     "80 g de guisantes cocidos",
     "200 g de arroz blanco de grano redondo",
     "500 ml de agua",
     "1 pizca de sal"
    ],
    "pasos": [
     {
      "icono": "olla",
      "texto": "Poner el arroz blanco con el agua y una pizca de sal en una olla a fuego medio y cocer durante 15 minutos hasta que el agua se consuma y el arroz esté tierno.",
      "usa": [
       "200 g de arroz blanco de grano redondo",
       "500 ml de agua",
       "1 pizca de sal"
      ],
      "fuego": "medio",
      "min": 15
     },
     {
      "icono": "cortar",
      "texto": "Pelar y cortar la cebolla en juliana fina (tiras alargadas y delgadas). Cortar el contramuslo de pollo deshuesado en dados pequeñitos de tamaño bocado.",
      "usa": [
       "1 cebolla mediana (150 g)",
       "350 g de contramuslo de pollo deshuesado y sin piel"
      ],
      "consejo": "Asegurarse de que el pollo no contenga ningún trozo de hueso o cartílago pensando en el niño."
     },
     {
      "icono": "sarten",
      "texto": "En una sartén grande, poner el caldo de pollo bajo en sal, la salsa de soja baja en sal y la cucharadita de azúcar. Llevar a fuego medio hasta que comience a romper a hervir.",
      "usa": [
       "150 ml de caldo de pollo bajo en sal",
       "2 cucharadas de salsa de soja baja en sal (30 ml)",
       "1 cucharadita de azúcar (5 g)"
      ],
      "fuego": "medio",
      "min": 2
     },
     {
      "icono": "sarten",
      "texto": "Añadir la cebolla en juliana fina y los dados de pollo a la sartén. Cocinar a fuego medio durante 8 minutos removiendo ocasionalmente hasta que el pollo esté bien hecho por dentro.",
      "usa": [
       "1 cebolla mediana (150 g)",
       "350 g de contramuslo de pollo deshuesado y sin piel"
      ],
      "fuego": "medio",
      "min": 8,
      "consejo": "Para comprobar que el pollo está listo, cortar un dado por la mitad y verificar que no quede parte rosada."
     },
     {
      "icono": "mezclar",
      "texto": "Batir los 3 huevos en un bol solo lo justo para romper las yemas, sin mezclar del todo. Incorporar los guisantes cocidos a la sartén con el pollo.",
      "usa": [
       "3 huevos grandes",
       "80 g de guisantes cocidos"
      ]
     },
     {
      "icono": "sarten",
      "texto": "Verter el huevo batido en forma de hilo sobre el pollo y la cebolla. Tapar la sartén y cocinar a fuego suave durante 2 minutos hasta que el huevo se cuaje de forma jugosa.",
      "usa": [
       "3 huevos grandes"
      ],
      "fuego": "suave",
      "min": 2
     },
     {
      "icono": "emplatar",
      "texto": "Repartir el arroz cocido en bols individuales. Colocar encima el guiso de pollo y huevo jugoso. Para la ración del niño de 4 años, servir en un bol pequeño colocando los guisantes alrededor haciendo una forma divertida."
     }
    ]
   },
   {
    "id": "supremas-pollo-salsa-setas-pure-coliflor",
    "titulo": "Supremas de pollo con salsa de setas",
    "subtitulo": "Sobre puré de coliflor y un toque de tomillo",
    "cocina": "Mediterránea",
    "imagen": "pollo-horno",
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
     "proteina": 45,
     "hidratos": 15
    },
    "porque": "Una cena de capricho con carne blanca y verdura, ligera en hidratos.",
    "truco": "Sírvele el pollo en tiras con el puré y la salsa aparte para que moje si quiere.",
    "etiquetas": [
     "Carne blanca",
     "Horno",
     "Sartén"
    ],
    "foto": "",
    "fotoCredito": "",
    "fotosUrl": "",
    "ingredientes": [
     "3 supremas de pechuga de pollo con piel (500 g)",
     "1 cucharada de aceite de oliva virgen extra (15 ml)",
     "400 g de coliflor en ramilletes",
     "15 g de mantequilla",
     "60 ml de leche entera",
     "1 chalota (30 g)",
     "150 g de champiñones laminados",
     "100 g de setas variadas picadas",
     "50 ml de vino blanco",
     "100 ml de nata ligera para cocinar",
     "1 pizca de sal",
     "2 ramitas de tomillo fresco"
    ],
    "pasos": [
     {
      "icono": "lavar",
      "texto": "Precalentar el horno a 190 °C con calor arriba y abajo. Lavar adecuadamente la coliflor cortada en ramilletes.",
      "usa": [
       "400 g de coliflor en ramilletes"
      ]
     },
     {
      "icono": "olla",
      "texto": "Poner los ramilletes de coliflor en una olla con abundante agua hirviendo y una pizca de sal. Cocer a fuego medio durante 12 minutos hasta que esté muy tierna.",
      "usa": [
       "400 g de coliflor en ramilletes",
       "1 pizca de sal"
      ],
      "fuego": "medio",
      "min": 12,
      "consejo": "La coliflor está lista cuando al pinchar el tallo con un cuchillo entra sin ninguna resistencia."
     },
     {
      "icono": "mezclar",
      "texto": "Escurrir bien la coliflor caliente y triturarla en un vaso batidor junto con la mantequilla y la leche entera hasta conseguir un puré cremoso y uniforme.",
      "usa": [
       "400 g de coliflor en ramilletes",
       "15 g de mantequilla",
       "60 ml de leche entera"
      ]
     },
     {
      "icono": "sarten",
      "texto": "Calentar el aceite de oliva en una sartén a fuego fuerte. Colocar las supremas de pollo con el lado de la piel hacia abajo y dorar durante 3 minutos sin moverlas.",
      "usa": [
       "3 supremas de pechuga de pollo con piel (500 g)",
       "1 cucharada de aceite de oliva virgen extra (15 ml)"
      ],
      "fuego": "fuerte",
      "min": 3
     },
     {
      "icono": "horno",
      "texto": "Pasar las pechugas a una bandeja de horno y hornear a 190 °C durante 15 minutos hasta que la carne esté completamente hecha por dentro pero jugosa.",
      "usa": [
       "3 supremas de pechuga de pollo con piel (500 g)"
      ],
      "min": 15
     },
     {
      "icono": "sarten",
      "texto": "Picar la chalota muy fina. En la misma sartén del pollo a fuego medio, pochar la chalota durante 3 minutos y luego agregar los champiñones y las setas variadas durante 5 minutos más.",
      "usa": [
       "1 chalota (30 g)",
       "150 g de champiñones laminados",
       "100 g de setas variadas picadas"
      ],
      "fuego": "medio",
      "min": 8
     },
     {
      "icono": "sarten",
      "texto": "Verter el vino blanco sobre la mezcla de setas y dejar reducir a fuego medio durante 2 minutos para evaporar todo el alcohol de forma segura.",
      "usa": [
       "50ml de vino blanco"
      ],
      "fuego": "medio",
      "min": 2
     },
     {
      "icono": "sarten",
      "texto": "Agregar la nata ligera a las setas y cocinar a fuego suave durante 3 minutos removiendo ligeramente hasta tener una salsa cremosa.",
      "usa": [
       "100 ml de nata ligera para cocinar"
      ],
      "fuego": "suave",
      "min": 3
     },
     {
      "icono": "cortar",
      "texto": "Sacar el pollo del horno, retirar la piel de la pechuga si se prefiere y cortar la carne en láminas gruesas sobre una tabla limpia.",
      "usa": [
       "3 supremas de pechuga de pollo con piel (500 g)"
      ]
     },
     {
      "icono": "emplatar",
      "texto": "Servir una base de puré de coliflor, colocar encima las láminas de pollo con la salsa de setas y hojitas de tomillo fresco. Para el niño de 4 años, servir la pechuga cortada en tiras con el puré al lado y la salsa en un cuenquito aparte para mojar.",
      "usa": [
       "2 ramitas de tomillo fresco"
      ]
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
