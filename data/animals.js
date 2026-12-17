// Animography animal list — FIRST DRAFTS for you to check and fix.
// Everything between the [ and ] is plain JSON, so the monthly IUCN updater can edit "status" safely.
// Fields:
//   status      IUCN code: EX extinct, CR critically endangered, EN endangered, VU vulnerable, NT near threatened, LC least concern
//   checked     date the status was last checked
//   needsCheck  true = sources disagree or facts are thin; please double-check
//   photo       Wikimedia Commons file name + photographer. cardOk:true = public domain/CC0, allowed on cards
//   wiki        English Wikipedia page name (for the "Learn more" link)
window.ANIMALS = [
  {
    "id": "jaguar",
    "group": "mammal",
    "emoji": "🐆",
    "scientific": "Panthera onca",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Jaguar",
      "es": "Jaguar"
    },
    "statusNote": {
      "en": "Not threatened worldwide, but rare in Costa Rica. Hunting wild animals for sport has been banned in Costa Rica since 2012.",
      "es": "No está amenazado a nivel mundial, pero es raro en Costa Rica. La cacería deportiva está prohibida en Costa Rica desde 2012."
    },
    "summary": {
      "en": "The biggest wild cat in the Americas. Its bite is so strong it can crack a turtle's shell.",
      "es": "El felino salvaje más grande de América. Su mordida es tan fuerte que puede romper el caparazón de una tortuga."
    },
    "where": {
      "en": "Big, wild forests like Corcovado, Tortuguero and the Talamanca mountains.",
      "es": "Bosques grandes y salvajes como Corcovado, Tortuguero y la cordillera de Talamanca."
    },
    "threats": {
      "en": "Its forests are being cut into small pieces, its prey is hunted, and some farmers fear it will attack their cattle.",
      "es": "Sus bosques se están dividiendo en pedazos pequeños, sus presas son cazadas y algunos ganaderos temen que ataque su ganado."
    },
    "help": {
      "en": [
        "Support groups that help farmers and jaguars live side by side.",
        "Never buy anything made from wild cat fur, teeth or claws.",
        "On tours, stay on the trail and follow your guide's rules."
      ],
      "es": [
        "Apoya a grupos que ayudan a ganaderos y jaguares a convivir.",
        "Nunca compres nada hecho con piel, dientes o garras de felinos salvajes.",
        "En los tours, quédate en el sendero y sigue las reglas de tu guía."
      ]
    },
    "funFact": {
      "en": "Jaguars love water! In Tortuguero they even hunt sea turtles right on the beach.",
      "es": "¡A los jaguares les encanta el agua! En Tortuguero hasta cazan tortugas marinas en la playa."
    },
    "wiki": "Jaguar",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/199707587/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/199707587/large.jpeg",
      "author": "Michelle Monge-Velazquez",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/199707587",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "bairds-tapir",
    "group": "mammal",
    "emoji": "🐾",
    "scientific": "Tapirus bairdii",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Baird's Tapir",
      "es": "Danta"
    },
    "summary": {
      "en": "The largest land animal in Central America. Its nose is a short, wiggly trunk it uses to grab leaves.",
      "es": "El animal terrestre más grande de Centroamérica. Su nariz es una trompa corta y flexible que usa para agarrar hojas."
    },
    "where": {
      "en": "Corcovado, the Talamanca highlands (Chirripó, La Amistad) and the volcanoes of the north.",
      "es": "Corcovado, las tierras altas de Talamanca (Chirripó, La Amistad) y los volcanes del norte."
    },
    "threats": {
      "en": "Forest loss, hunting and cars. Tapirs have just one baby about every two years, so populations recover slowly.",
      "es": "La pérdida de bosque, la cacería y los carros. Las dantas tienen una sola cría cada dos años más o menos, así que sus poblaciones se recuperan despacio."
    },
    "help": {
      "en": [
        "Drive slowly where you see wildlife-crossing signs.",
        "Never feed a tapir, even if it walks up to you.",
        "Support projects that replant forests and connect parks."
      ],
      "es": [
        "Maneja despacio donde veas rótulos de cruce de fauna.",
        "Nunca alimentes a una danta, aunque se te acerque.",
        "Apoya proyectos que reforestan y conectan parques."
      ]
    },
    "funFact": {
      "en": "Tapirs are called 'gardeners of the forest' because they spread seeds everywhere in their poop.",
      "es": "A las dantas les dicen 'jardineras del bosque' porque riegan semillas por todas partes en su popó."
    },
    "wiki": "Baird's_tapir",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/527869886/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/527869886/large.jpg",
      "author": "Cricket Raspet",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/527869886",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "spider-monkey",
    "group": "mammal",
    "emoji": "🐒",
    "scientific": "Ateles geoffroyi",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Geoffroy's Spider Monkey",
      "es": "Mono Araña"
    },
    "summary": {
      "en": "A long-armed monkey that swings through the treetops. Its tail works like an extra hand.",
      "es": "Un mono de brazos largos que se columpia por las copas de los árboles. Su cola funciona como una mano extra."
    },
    "where": {
      "en": "Corcovado, Santa Rosa, Tortuguero and other big forests.",
      "es": "Corcovado, Santa Rosa, Tortuguero y otros bosques grandes."
    },
    "threats": {
      "en": "Losing its forests and being taken as a pet. Mothers have a baby only every few years.",
      "es": "La pérdida de sus bosques y la captura como mascota. Las madres tienen una cría solo cada pocos años."
    },
    "help": {
      "en": [
        "Never feed monkeys.",
        "Don't take photos holding captive monkeys.",
        "Support forest corridors and monkey bridges."
      ],
      "es": [
        "Nunca alimentes a los monos.",
        "No te tomes fotos cargando monos en cautiverio.",
        "Apoya los corredores biológicos y los puentes para monos."
      ]
    },
    "funFact": {
      "en": "A spider monkey can hang from a branch by its tail alone, while using both hands to eat fruit.",
      "es": "Un mono araña puede colgarse de una rama solo con la cola, mientras usa las dos manos para comer fruta."
    },
    "wiki": "Geoffroy's_spider_monkey",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/506421718/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/506421718/large.jpg",
      "author": "Bennett Grappone",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/506421718",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "squirrel-monkey",
    "group": "mammal",
    "emoji": "🐒",
    "scientific": "Saimiri oerstedii",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Central American Squirrel Monkey",
      "es": "Mono Tití"
    },
    "summary": {
      "en": "Costa Rica's smallest monkey, with an orange back and a cute black-and-white face.",
      "es": "El mono más pequeño de Costa Rica, con la espalda anaranjada y una carita blanca y negra."
    },
    "where": {
      "en": "Only on the Pacific coast of Costa Rica and nearby Panama, such as Manuel Antonio and the Osa Peninsula.",
      "es": "Solo en la costa pacífica de Costa Rica y cerca en Panamá, como Manuel Antonio y la península de Osa."
    },
    "threats": {
      "en": "Losing forest, getting shocked by power lines and being sold as pets.",
      "es": "La pérdida de bosque, las descargas de los cables eléctricos y la venta como mascotas."
    },
    "help": {
      "en": [
        "Support monkey bridges and covered power lines.",
        "Never feed monkeys.",
        "Choose hotels that protect their forest."
      ],
      "es": [
        "Apoya los puentes para monos y los cables eléctricos forrados.",
        "Nunca alimentes a los monos.",
        "Escoge hoteles que protegen su bosque."
      ]
    },
    "funFact": {
      "en": "Squirrel monkeys travel in big, noisy groups and are always on the move.",
      "es": "Los monos tití andan en grupos grandes y ruidosos y siempre están en movimiento."
    },
    "wiki": "Central_American_squirrel_monkey",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/359064432/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/359064432/large.jpeg",
      "author": "Liam Steele",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/359064432",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "caribbean-monk-seal",
    "group": "mammal",
    "emoji": "🦭",
    "scientific": "Neomonachus tropicalis",
    "status": "EX",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Caribbean Monk Seal",
      "es": "Foca Monje del Caribe"
    },
    "summary": {
      "en": "The only seal that lived in the warm Caribbean Sea. It was last confirmed in 1952.",
      "es": "La única foca que vivía en el cálido mar Caribe. Se confirmó por última vez en 1952."
    },
    "where": {
      "en": "Reefs and islands across the Caribbean, including the southwestern Caribbean near Central America.",
      "es": "Arrecifes e islas de todo el Caribe, incluyendo el suroeste del Caribe, cerca de Centroamérica."
    },
    "threats": {
      "en": "It was hunted for its oil, and the reef fish it ate were overfished.",
      "es": "Fue cazada por su aceite, y los peces de arrecife que comía fueron sobrepescados."
    },
    "help": {
      "en": [
        "Its cousin, the Hawaiian monk seal, is being helped today. We can learn from both stories.",
        "Support marine protected areas.",
        "Choose sustainable seafood."
      ],
      "es": [
        "Su prima, la foca monje de Hawái, está recibiendo ayuda hoy. Podemos aprender de ambas historias.",
        "Apoya las áreas marinas protegidas.",
        "Escoge mariscos sostenibles."
      ]
    },
    "funFact": {
      "en": "Sailors on Christopher Columbus's second voyage wrote about seeing these seals in 1494.",
      "es": "Los marineros del segundo viaje de Cristóbal Colón escribieron que vieron estas focas en 1494."
    },
    "wiki": "Caribbean_monk_seal",
    "photo": {
      "file": "Caribbean monk seals New York.jpg",
      "author": "Unknown, 1910",
      "cardOk": true,
      "source": "Wikimedia Commons",
      "license": "Public domain"
    }
  },
  {
    "id": "mantled-howler",
    "group": "mammal",
    "emoji": "🐒",
    "scientific": "Alouatta palliata",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Mantled Howler Monkey",
      "es": "Mono Congo"
    },
    "summary": {
      "en": "A black monkey with golden fur on its sides. Its roar is one of the loudest sounds made by any land animal.",
      "es": "Un mono negro con pelo dorado en los costados. Su rugido es uno de los sonidos más fuertes de cualquier animal terrestre."
    },
    "where": {
      "en": "Almost everywhere with trees: from the dry forests of Guanacaste to the Caribbean coast.",
      "es": "Casi en cualquier lugar con árboles: desde los bosques secos de Guanacaste hasta la costa caribeña."
    },
    "threats": {
      "en": "Losing forest, uncovered power lines and crossing busy roads.",
      "es": "La pérdida de bosque, los cables eléctricos sin forrar y cruzar calles transitadas."
    },
    "help": {
      "en": [
        "Support covered power lines and monkey bridges.",
        "Plant native trees.",
        "Never feed howler monkeys."
      ],
      "es": [
        "Apoya los cables forrados y los puentes para monos.",
        "Siembra árboles nativos.",
        "Nunca alimentes a los monos congo."
      ]
    },
    "funFact": {
      "en": "Howlers can be heard several kilometers away. They often 'sing' at sunrise!",
      "es": "A los monos congo se les escucha a varios kilómetros. ¡Muchas veces 'cantan' al amanecer!"
    },
    "wiki": "Mantled_howler",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/522694169/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/522694169/large.jpg",
      "author": "rowan_m",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/522694169",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "white-faced-capuchin",
    "group": "mammal",
    "emoji": "🐒",
    "scientific": "Cebus imitator",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "White-faced Capuchin",
      "es": "Mono Carablanca"
    },
    "summary": {
      "en": "A clever black monkey with a white face and shoulders. It is one of the smartest monkeys in the world.",
      "es": "Un mono negro e inteligente con la cara y los hombros blancos. Es uno de los monos más listos del mundo."
    },
    "where": {
      "en": "Forests on both coasts, like Manuel Antonio, Santa Rosa and Cahuita.",
      "es": "Bosques de ambas costas, como Manuel Antonio, Santa Rosa y Cahuita."
    },
    "threats": {
      "en": "Habitat loss, the pet trade, and human food that makes them sick and pushy.",
      "es": "La pérdida de hábitat, el comercio de mascotas y la comida humana que los enferma y los vuelve agresivos."
    },
    "help": {
      "en": [
        "Never feed capuchins.",
        "Keep your bags zipped on the beach.",
        "Report monkeys kept as pets to SINAC."
      ],
      "es": [
        "Nunca alimentes a los monos carablanca.",
        "Mantén tus bolsos cerrados en la playa.",
        "Denuncia ante el SINAC a los monos que tengan como mascota."
      ]
    },
    "funFact": {
      "en": "Some capuchins rub crushed plants on their fur, maybe to keep bugs away.",
      "es": "Algunos monos carablanca se frotan plantas machacadas en el pelo, quizás para alejar a los insectos."
    },
    "wiki": "Panamanian_white-faced_capuchin",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/136634265/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/136634265/large.jpg",
      "author": "Matthew Gerke",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/136634265",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "white-lipped-peccary",
    "group": "mammal",
    "emoji": "🐗",
    "scientific": "Tayassu pecari",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "White-lipped Peccary",
      "es": "Chancho de Monte"
    },
    "summary": {
      "en": "A wild, pig-like animal with a white chin that lives in big herds.",
      "es": "Un animal salvaje parecido a un cerdo, con la barbilla blanca, que vive en grandes manadas."
    },
    "where": {
      "en": "Mostly Corcovado National Park, its last big stronghold in Costa Rica.",
      "es": "Sobre todo en el Parque Nacional Corcovado, su último gran refugio en Costa Rica."
    },
    "threats": {
      "en": "Hunting and forest loss. It has disappeared from most of the places in Costa Rica where it used to live.",
      "es": "La cacería y la pérdida de bosque. Ha desaparecido de la mayoría de los lugares de Costa Rica donde vivía."
    },
    "help": {
      "en": [
        "Never buy wild-animal meat.",
        "Support park rangers who stop poachers.",
        "In Corcovado, follow your guide's instructions if you meet a herd."
      ],
      "es": [
        "Nunca compres carne de animales silvestres.",
        "Apoya a los guardaparques que detienen a los cazadores.",
        "En Corcovado, sigue las instrucciones de tu guía si te encuentras una manada."
      ]
    },
    "funFact": {
      "en": "When they feel in danger, peccaries clack their teeth loudly as a warning.",
      "es": "Cuando se sienten en peligro, los chanchos de monte castañetean los dientes fuerte como advertencia."
    },
    "wiki": "White-lipped_peccary",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/63585488/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/63585488/large.jpeg",
      "author": "Rob Foster",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/63585488",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "oncilla",
    "group": "mammal",
    "emoji": "🐈",
    "scientific": "Leopardus tigrinus",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Oncilla",
      "es": "Tigrillo"
    },
    "statusNote": {
      "en": "Scientists recently proposed that Costa Rica's oncillas are a separate species, the clouded tiger cat (Leopardus pardinoides). The IUCN hasn't confirmed this yet.",
      "es": "Hace poco, unos científicos propusieron que los tigrillos de Costa Rica son una especie aparte (Leopardus pardinoides). La UICN todavía no lo ha confirmado."
    },
    "summary": {
      "en": "A spotted wild cat about the size of a house cat. It is shy and very rarely seen.",
      "es": "Un gato salvaje con manchas, del tamaño de un gato doméstico. Es tímido y casi nunca se deja ver."
    },
    "where": {
      "en": "Cool cloud forests high in the mountains, like Talamanca and the Central Volcanic range.",
      "es": "Bosques nubosos frescos en lo alto de las montañas, como Talamanca y la cordillera Volcánica Central."
    },
    "threats": {
      "en": "Forest loss, cars on mountain roads, and pet dogs that chase it.",
      "es": "La pérdida de bosque, los carros en las carreteras de montaña y los perros que lo persiguen."
    },
    "help": {
      "en": [
        "Keep pet dogs and cats inside at night if you live near forest.",
        "Drive slowly on mountain roads.",
        "Support cloud forest reserves."
      ],
      "es": [
        "Si vives cerca del bosque, mantén a tus perros y gatos adentro por la noche.",
        "Maneja despacio en las carreteras de montaña.",
        "Apoya las reservas de bosque nuboso."
      ]
    },
    "funFact": {
      "en": "Some oncillas in Costa Rica are completely black!",
      "es": "¡Algunos tigrillos en Costa Rica son completamente negros!"
    },
    "wiki": "Oncilla",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/720982266/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/720982266/large.jpg",
      "author": "Michelle Monge-Velazquez",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/720982266",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "west-indian-manatee",
    "group": "mammal",
    "emoji": "🌊",
    "scientific": "Trichechus manatus",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "West Indian Manatee",
      "es": "Manatí"
    },
    "summary": {
      "en": "A gentle, slow 'sea cow' that grazes on water plants.",
      "es": "Una 'vaca marina' tranquila y lenta que come plantas acuáticas."
    },
    "where": {
      "en": "Rivers, canals and lagoons on the Caribbean side, like Tortuguero, Barra del Colorado and Gandoca-Manzanillo.",
      "es": "Ríos, canales y lagunas del Caribe, como Tortuguero, Barra del Colorado y Gandoca-Manzanillo."
    },
    "threats": {
      "en": "Being hit by boats, getting tangled in fishing gear, and past hunting.",
      "es": "Los golpes de lanchas, enredarse en artes de pesca y la cacería del pasado."
    },
    "help": {
      "en": [
        "On boat tours, ask the driver to go slowly in canals.",
        "Never leave fishing line or nets in the water.",
        "Support Caribbean wetland protection."
      ],
      "es": [
        "En los tours en lancha, pide que vayan despacio por los canales.",
        "Nunca dejes cuerdas de pesca o redes en el agua.",
        "Apoya la protección de los humedales del Caribe."
      ]
    },
    "funFact": {
      "en": "A manatee's closest living relatives are elephants!",
      "es": "¡Los parientes vivos más cercanos del manatí son los elefantes!"
    },
    "wiki": "West_Indian_manatee",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/61186254/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/61186254/large.jpg",
      "author": "Samuel Paul Galick",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/61186254",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "giant-anteater",
    "group": "mammal",
    "emoji": "🐜",
    "scientific": "Myrmecophaga tridactyla",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Giant Anteater",
      "es": "Oso Hormiguero Gigante"
    },
    "statusNote": {
      "en": "Extremely rare in Costa Rica. Scientists aren't sure it still lives here.",
      "es": "Extremadamente raro en Costa Rica. Los científicos no están seguros de que todavía viva aquí."
    },
    "summary": {
      "en": "A big animal with a long snout, a bushy tail and no teeth at all.",
      "es": "Un animal grande con un hocico largo, una cola peluda y ningún diente."
    },
    "where": {
      "en": "Possibly remote lowland forests in the south, such as the Osa Peninsula.",
      "es": "Posiblemente en bosques bajos y remotos del sur, como la península de Osa."
    },
    "threats": {
      "en": "Habitat loss, fires and roads.",
      "es": "La pérdida de hábitat, los incendios y las carreteras."
    },
    "help": {
      "en": [
        "If you ever see one, take a photo and report it to SINAC or on iNaturalist.",
        "Support forest protection in the south of Costa Rica."
      ],
      "es": [
        "Si alguna vez ves uno, tómale una foto y repórtalo al SINAC o en iNaturalist.",
        "Apoya la protección de los bosques del sur de Costa Rica."
      ]
    },
    "funFact": {
      "en": "Its sticky tongue can stretch about 60 cm (2 feet) and flick in and out super fast to slurp up ants.",
      "es": "Su lengua pegajosa mide unos 60 cm y entra y sale rapidísimo para atrapar hormigas."
    },
    "wiki": "Giant_anteater",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/345917023/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/345917023/large.jpeg",
      "author": "djcooker",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/345917023",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "harris-rice-water-rat",
    "group": "mammal",
    "emoji": "🐭",
    "scientific": "Sigmodontomys aphrastus",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Harris's Rice Water Rat",
      "es": "Rata de Agua de Harris"
    },
    "summary": {
      "en": "A mysterious rodent known from only a few specimens ever found.",
      "es": "Un roedor misterioso, conocido por muy pocos ejemplares encontrados."
    },
    "where": {
      "en": "Wet mountain forests near streams.",
      "es": "Bosques húmedos de montaña cerca de quebradas."
    },
    "threats": {
      "en": "Forest loss in its very small range.",
      "es": "La pérdida de bosque en su área tan pequeña."
    },
    "help": {
      "en": [
        "Support protection of mountain streams and forests."
      ],
      "es": [
        "Apoya la protección de las quebradas y bosques de montaña."
      ]
    },
    "funFact": {
      "en": "It is so rare that scientists still know very little about how it lives.",
      "es": "Es tan rara que los científicos todavía saben muy poco sobre cómo vive."
    },
    "wiki": "Harris's_rice_water_rat",
    "photo": {
      "url": "https://collections.nmnh.si.edu/media/?i=14166063&h=2000",
      "large": "https://collections.nmnh.si.edu/media/?i=14166063&h=2000",
      "author": "R. Pine",
      "license": "CC0",
      "page": "https://www.gbif.org/occurrence/1317491312",
      "source": "GBIF",
      "cardOk": true
    }
  },
  {
    "id": "rodriguez-harvest-mouse",
    "group": "mammal",
    "emoji": "🐭",
    "scientific": "Reithrodontomys rodriguezi",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Rodriguez's Harvest Mouse",
      "es": "Ratón Cosechero de Rodríguez"
    },
    "summary": {
      "en": "A small mouse found only in Costa Rica.",
      "es": "Un ratoncito que solo existe en Costa Rica."
    },
    "where": {
      "en": "High mountain areas of Costa Rica.",
      "es": "Zonas de montaña alta de Costa Rica."
    },
    "threats": {
      "en": "It lives in a very small area, so any habitat loss affects it a lot.",
      "es": "Vive en un área muy pequeña, así que cualquier pérdida de hábitat le afecta mucho."
    },
    "help": {
      "en": [
        "Support protection of Costa Rica's highland forests."
      ],
      "es": [
        "Apoya la protección de los bosques de altura de Costa Rica."
      ]
    },
    "funFact": {
      "en": "It lives nowhere else on Earth: a true Costa Rican!",
      "es": "No vive en ningún otro lugar del mundo: ¡un verdadero tico!"
    },
    "wiki": "Rodríguez's_harvest_mouse",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "dices-cottontail",
    "group": "mammal",
    "emoji": "🐇",
    "scientific": "Sylvilagus dicei",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Dice's Cottontail",
      "es": "Conejo de Dice"
    },
    "summary": {
      "en": "A dark, fluffy rabbit that lives high in the mountains.",
      "es": "Un conejo oscuro y peludo que vive en lo alto de las montañas."
    },
    "where": {
      "en": "The cold highlands of the Talamanca mountains in Costa Rica and Panama.",
      "es": "Las tierras altas y frías de la cordillera de Talamanca, en Costa Rica y Panamá."
    },
    "threats": {
      "en": "Habitat loss and a small range.",
      "es": "La pérdida de hábitat y un área pequeña."
    },
    "help": {
      "en": [
        "Stay on trails when hiking in the highlands, like Chirripó.",
        "Keep dogs on a leash in the mountains."
      ],
      "es": [
        "Quédate en los senderos cuando camines en zonas altas, como el Chirripó.",
        "Mantén a los perros con correa en las montañas."
      ]
    },
    "funFact": {
      "en": "It is one of the few rabbits that lives in Central America's high mountains.",
      "es": "Es uno de los pocos conejos que viven en las montañas altas de Centroamérica."
    },
    "wiki": "Dice's_cottontail",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/645827148/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/645827148/large.jpg",
      "author": "Anthony Mora Aguilar",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/645827148",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "talamancan-shrew",
    "group": "mammal",
    "emoji": "🐭",
    "scientific": "Cryptotis gracilis",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Talamancan Small-eared Shrew",
      "es": "Musaraña de Talamanca"
    },
    "summary": {
      "en": "A tiny, busy insect-eater with very small ears.",
      "es": "Un animalito pequeño y muy activo que come insectos y tiene orejas diminutas."
    },
    "where": {
      "en": "High forests of the Talamanca mountains.",
      "es": "Bosques altos de la cordillera de Talamanca."
    },
    "threats": {
      "en": "Habitat loss in its small mountain home.",
      "es": "La pérdida de hábitat en su pequeño hogar de montaña."
    },
    "help": {
      "en": [
        "Support protection of La Amistad and Chirripó national parks."
      ],
      "es": [
        "Apoya la protección de los parques nacionales La Amistad y Chirripó."
      ]
    },
    "funFact": {
      "en": "Shrews look like mice, but they are actually more closely related to moles and hedgehogs.",
      "es": "Las musarañas parecen ratones, pero en realidad son parientes más cercanos de los topos y los erizos."
    },
    "wiki": "Talamancan_small-eared_shrew",
    "photo": {
      "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Cryptotis_gracilis.jpg?width=500",
      "large": "https://commons.wikimedia.org/wiki/Special:FilePath/Cryptotis_gracilis.jpg?width=1024",
      "author": "Katie Sayers",
      "license": "CC0",
      "page": "https://commons.wikimedia.org/wiki/File:Cryptotis_gracilis.jpg",
      "source": "Wikimedia Commons",
      "cardOk": true
    }
  },
  {
    "id": "van-gelders-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Bauerus dubiaquercus",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Van Gelder's Bat",
      "es": "Murciélago de Van Gelder"
    },
    "summary": {
      "en": "A rare, big-eared bat that hunts insects at night.",
      "es": "Un murciélago raro, de orejas grandes, que caza insectos de noche."
    },
    "where": {
      "en": "Forests in Central America, including Costa Rica.",
      "es": "Bosques de Centroamérica, incluyendo Costa Rica."
    },
    "threats": {
      "en": "Forest loss.",
      "es": "La pérdida de bosque."
    },
    "help": {
      "en": [
        "Never disturb bats resting in caves or trees.",
        "Bats eat tons of mosquitoes. Tell people why bats are our friends!"
      ],
      "es": [
        "Nunca molestes a los murciélagos que descansan en cuevas o árboles.",
        "Los murciélagos comen muchísimos zancudos. ¡Cuéntale a la gente por qué son nuestros amigos!"
      ]
    },
    "funFact": {
      "en": "Costa Rica has more than 100 kinds of bats!",
      "es": "¡Costa Rica tiene más de 100 tipos de murciélagos!"
    },
    "wiki": "Van_Gelder's_bat",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/13060067/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/13060067/large.jpg",
      "author": "Dan Riskin",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/13060067",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "tacarcuna-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Lasiurus castaneus",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Tacarcuna Bat",
      "es": "Murciélago de Tacarcuna"
    },
    "summary": {
      "en": "A reddish-brown bat that roosts in tree leaves instead of caves.",
      "es": "Un murciélago café rojizo que descansa entre las hojas de los árboles en vez de en cuevas."
    },
    "where": {
      "en": "Forests of Costa Rica and Panama.",
      "es": "Bosques de Costa Rica y Panamá."
    },
    "threats": {
      "en": "Forest loss.",
      "es": "La pérdida de bosque."
    },
    "help": {
      "en": [
        "Protect big old trees, since they are bat homes.",
        "Never disturb resting bats."
      ],
      "es": [
        "Protege los árboles grandes y viejos, porque son casas de murciélagos.",
        "Nunca molestes a los murciélagos que descansan."
      ]
    },
    "funFact": {
      "en": "Its fur color helps it hide among dead leaves while it sleeps.",
      "es": "El color de su pelo le ayuda a esconderse entre hojas secas mientras duerme."
    },
    "wiki": "Tacarcuna_bat",
    "photo": {
      "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Lasiurus_castaneus.jpg?width=500",
      "large": "https://commons.wikimedia.org/wiki/Special:FilePath/Lasiurus_castaneus.jpg?width=1024",
      "author": "Unknown author Unknown author",
      "license": "CC BY",
      "page": "https://commons.wikimedia.org/wiki/File:Lasiurus_castaneus.jpg",
      "source": "Wikimedia Commons",
      "cardOk": true
    }
  },
  {
    "id": "blue-whale",
    "group": "mammal",
    "emoji": "🐋",
    "scientific": "Balaenoptera musculus",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Blue Whale",
      "es": "Ballena Azul"
    },
    "summary": {
      "en": "The biggest animal that has ever lived, even bigger than any dinosaur.",
      "es": "El animal más grande que ha existido, incluso más grande que cualquier dinosaurio."
    },
    "where": {
      "en": "The Costa Rica Thermal Dome, a special area of the Pacific Ocean off Costa Rica's coast where blue whales feed and raise calves.",
      "es": "El Domo Térmico de Costa Rica, una zona especial del océano Pacífico frente a la costa, donde las ballenas azules se alimentan y crían."
    },
    "threats": {
      "en": "Ship strikes, ocean noise and getting tangled in fishing gear. Whaling in the past nearly wiped them out.",
      "es": "Los choques con barcos, el ruido en el océano y enredarse en artes de pesca. La caza de ballenas del pasado casi las elimina."
    },
    "help": {
      "en": [
        "Choose whale-watching tours that keep a respectful distance.",
        "Use less plastic.",
        "Support protection of the Thermal Dome."
      ],
      "es": [
        "Escoge tours de avistamiento que mantengan una distancia respetuosa.",
        "Usa menos plástico.",
        "Apoya la protección del Domo Térmico."
      ]
    },
    "funFact": {
      "en": "A blue whale's heart is about the size of a small car!",
      "es": "¡El corazón de una ballena azul es del tamaño de un carro pequeño!"
    },
    "wiki": "Blue_whale",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/615864130/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/615864130/large.jpg",
      "author": "Tomás Tamagno",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/615864130",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "sperm-whale",
    "group": "mammal",
    "emoji": "🐳",
    "scientific": "Physeter macrocephalus",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Sperm Whale",
      "es": "Cachalote"
    },
    "summary": {
      "en": "A whale with a giant square head and the biggest brain of any animal.",
      "es": "Una ballena con una cabeza enorme y cuadrada, y el cerebro más grande de cualquier animal."
    },
    "where": {
      "en": "Deep waters of the Pacific Ocean off Costa Rica.",
      "es": "Aguas profundas del océano Pacífico frente a Costa Rica."
    },
    "threats": {
      "en": "Ship strikes, ocean noise, plastic and fishing gear. Past whaling also hurt them badly.",
      "es": "Los choques con barcos, el ruido en el océano, el plástico y las artes de pesca. La caza de ballenas del pasado también las afectó mucho."
    },
    "help": {
      "en": [
        "Use less plastic.",
        "Choose responsible whale-watching tours."
      ],
      "es": [
        "Usa menos plástico.",
        "Escoge tours de avistamiento de ballenas responsables."
      ]
    },
    "funFact": {
      "en": "Sperm whales dive deep into the dark ocean to hunt squid.",
      "es": "Los cachalotes bucean a lo profundo del océano oscuro para cazar calamares."
    },
    "wiki": "Sperm_whale",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/219667126/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/219667126/large.jpg",
      "author": "Vsevolod Rudyi",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/219667126",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "neotropical-otter",
    "group": "mammal",
    "emoji": "🦦",
    "scientific": "Lontra longicaudis",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Neotropical Otter",
      "es": "Nutria"
    },
    "summary": {
      "en": "A playful river otter with thick brown fur.",
      "es": "Una nutria de río juguetona con pelo café y espeso."
    },
    "where": {
      "en": "Clean rivers all over the country, from Tortuguero to Corcovado.",
      "es": "Ríos limpios de todo el país, de Tortuguero a Corcovado."
    },
    "threats": {
      "en": "Polluted rivers, dams and hunting.",
      "es": "Los ríos contaminados, las represas y la cacería."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Otters are a sign of a healthy river.",
      "es": "Las nutrias son señal de un río sano."
    },
    "wiki": "Lontra_longicaudis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/430222515/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/430222515/large.jpeg",
      "author": "Naelin",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/430222515",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "margay",
    "group": "mammal",
    "emoji": "🐈",
    "scientific": "Leopardus wiedii",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Margay",
      "es": "Caucel"
    },
    "summary": {
      "en": "A small spotted cat with huge eyes and a long tail, made for life in the trees.",
      "es": "Un felino pequeño con manchas, ojos enormes y cola larga, hecho para vivir en los árboles."
    },
    "where": {
      "en": "Forests all over the country.",
      "es": "Bosques de todo el país."
    },
    "threats": {
      "en": "Forest loss, cars on roads, and hunting of the animals it eats.",
      "es": "La pérdida de bosque, los carros en las carreteras y la cacería de los animales que come."
    },
    "help": {
      "en": [
        "Drive slowly where you see wildlife-crossing signs.",
        "Never buy spotted fur or wild cats as pets.",
        "Support corridors that connect forests."
      ],
      "es": [
        "Maneja despacio donde veas rótulos de cruce de fauna.",
        "Nunca compres pieles con manchas ni felinos como mascotas.",
        "Apoya los corredores que conectan bosques."
      ]
    },
    "funFact": {
      "en": "It can turn its ankles around to climb down trees head-first, like a squirrel!",
      "es": "¡Puede girar los tobillos para bajar de los árboles de cabeza, como una ardilla!"
    },
    "wiki": "Leopardus_wiedii",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/239567366/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/239567366/large.jpg",
      "author": "Sam Eberhard",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/239567366",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "ocelot",
    "group": "mammal",
    "emoji": "🐆",
    "scientific": "Leopardus pardalis",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Ocelot",
      "es": "Manigordo"
    },
    "summary": {
      "en": "A medium-sized wild cat with chain-like spots.",
      "es": "Un felino mediano con manchas como cadenas."
    },
    "where": {
      "en": "Forests from Corcovado to Guanacaste.",
      "es": "Bosques desde Corcovado hasta Guanacaste."
    },
    "threats": {
      "en": "Forest loss, cars on roads, and hunting of the animals it eats.",
      "es": "La pérdida de bosque, los carros en las carreteras y la cacería de los animales que come."
    },
    "help": {
      "en": [
        "Drive slowly where you see wildlife-crossing signs.",
        "Never buy spotted fur or wild cats as pets.",
        "Support corridors that connect forests."
      ],
      "es": [
        "Maneja despacio donde veas rótulos de cruce de fauna.",
        "Nunca compres pieles con manchas ni felinos como mascotas.",
        "Apoya los corredores que conectan bosques."
      ]
    },
    "funFact": {
      "en": "In Costa Rica it's called 'manigordo', meaning 'fat hands', because of its big front paws!",
      "es": "En Costa Rica le dicen 'manigordo' por sus patas delanteras grandes."
    },
    "wiki": "Leopardus_pardalis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/614905770/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/614905770/large.jpg",
      "author": "Jacek Pietruszewski",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/614905770",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "puma",
    "group": "mammal",
    "emoji": "🐆",
    "scientific": "Puma concolor",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Puma",
      "es": "Puma"
    },
    "summary": {
      "en": "A big tawny cat, the second-largest in Costa Rica after the jaguar.",
      "es": "Un felino grande color arena, el segundo más grande de Costa Rica después del jaguar."
    },
    "where": {
      "en": "Big forests and mountains all over the country.",
      "es": "Bosques grandes y montañas de todo el país."
    },
    "threats": {
      "en": "Forest loss, cars on roads, and hunting of the animals it eats.",
      "es": "La pérdida de bosque, los carros en las carreteras y la cacería de los animales que come."
    },
    "help": {
      "en": [
        "Drive slowly where you see wildlife-crossing signs.",
        "Never buy spotted fur or wild cats as pets.",
        "Support corridors that connect forests."
      ],
      "es": [
        "Maneja despacio donde veas rótulos de cruce de fauna.",
        "Nunca compres pieles con manchas ni felinos como mascotas.",
        "Apoya los corredores que conectan bosques."
      ]
    },
    "funFact": {
      "en": "Pumas can't roar, but they purr like house cats!",
      "es": "Los pumas no pueden rugir, ¡pero ronronean como gatos!"
    },
    "wiki": "Puma_concolor",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/157098031/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/157098031/large.jpg",
      "author": " Jeff Bartlett",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/157098031",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "jaguarundi",
    "group": "mammal",
    "emoji": "🐈",
    "scientific": "Herpailurus yagouaroundi",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Jaguarundi",
      "es": "León Breñero"
    },
    "summary": {
      "en": "A small, sleek wild cat with a long body, a bit like an otter.",
      "es": "Un felino pequeño y elegante de cuerpo largo, parecido a una nutria."
    },
    "where": {
      "en": "Forest edges and brushy areas.",
      "es": "Orillas de bosque y charrales."
    },
    "threats": {
      "en": "Forest loss, cars on roads, and hunting of the animals it eats.",
      "es": "La pérdida de bosque, los carros en las carreteras y la cacería de los animales que come."
    },
    "help": {
      "en": [
        "Drive slowly where you see wildlife-crossing signs.",
        "Never buy spotted fur or wild cats as pets.",
        "Support corridors that connect forests."
      ],
      "es": [
        "Maneja despacio donde veas rótulos de cruce de fauna.",
        "Nunca compres pieles con manchas ni felinos como mascotas.",
        "Apoya los corredores que conectan bosques."
      ]
    },
    "funFact": {
      "en": "Unlike most cats, it often hunts during the day.",
      "es": "A diferencia de casi todos los felinos, muchas veces caza de día."
    },
    "wiki": "Herpailurus_yagouaroundi",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/310267736/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/310267736/large.jpeg",
      "author": "Ben Jobson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/310267736",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "two-toed-sloth",
    "group": "mammal",
    "emoji": "🦥",
    "scientific": "Choloepus hoffmanni",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Hoffmann's Two-toed Sloth",
      "es": "Perezoso de Dos Dedos"
    },
    "summary": {
      "en": "A shaggy sloth with two fingers on each front foot. It's active at night.",
      "es": "Un perezoso peludo con dos dedos en cada mano. Es activo de noche."
    },
    "where": {
      "en": "Forests and even gardens on both coasts.",
      "es": "Bosques y hasta jardines de ambas costas."
    },
    "threats": {
      "en": "Uncovered power lines, roads, dogs, and people grabbing them for selfies.",
      "es": "Los cables eléctricos sin forrar, las carreteras, los perros y la gente que los agarra para selfies."
    },
    "help": {
      "en": [
        "Never touch or hold a sloth for a photo: it stresses them.",
        "Support covered power lines and wildlife bridges.",
        "Support licensed sloth rescue centers."
      ],
      "es": [
        "Nunca toques ni cargues un perezoso para una foto: los estresa.",
        "Apoya los cables forrados y los puentes de fauna.",
        "Apoya los centros de rescate de perezosos autorizados."
      ]
    },
    "funFact": {
      "en": "Sloths climb down from their tree about once a week to poop!",
      "es": "¡Los perezosos bajan de su árbol más o menos una vez por semana para hacer popó!"
    },
    "wiki": "Choloepus_hoffmanni",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/144252981/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/144252981/large.jpeg",
      "author": "Adrienne van den Beemt",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/144252981",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "three-toed-sloth",
    "group": "mammal",
    "emoji": "🦥",
    "scientific": "Bradypus variegatus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Brown-throated Three-toed Sloth",
      "es": "Perezoso de Tres Dedos"
    },
    "summary": {
      "en": "A sloth with a smiling face and three long claws on each hand.",
      "es": "Un perezoso con cara sonriente y tres garras largas en cada mano."
    },
    "where": {
      "en": "Lowland forests, like Manuel Antonio and Cahuita.",
      "es": "Bosques bajos, como Manuel Antonio y Cahuita."
    },
    "threats": {
      "en": "Uncovered power lines, roads, dogs, and people grabbing them for selfies.",
      "es": "Los cables eléctricos sin forrar, las carreteras, los perros y la gente que los agarra para selfies."
    },
    "help": {
      "en": [
        "Never touch or hold a sloth for a photo: it stresses them.",
        "Support covered power lines and wildlife bridges.",
        "Support licensed sloth rescue centers."
      ],
      "es": [
        "Nunca toques ni cargues un perezoso para una foto: los estresa.",
        "Apoya los cables forrados y los puentes de fauna.",
        "Apoya los centros de rescate de perezosos autorizados."
      ]
    },
    "funFact": {
      "en": "Algae grows in its fur, giving it a greenish camouflage.",
      "es": "En su pelo crecen algas que le dan un camuflaje verdoso."
    },
    "wiki": "Bradypus_variegatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/89053400/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/89053400/large.jpeg",
      "author": "Thomas Galewski",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/89053400",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "northern-tamandua",
    "group": "mammal",
    "emoji": "🐜",
    "scientific": "Tamandua mexicana",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Northern Tamandua",
      "es": "Oso Colmenero"
    },
    "summary": {
      "en": "A tree-climbing anteater with a golden body and a black 'vest'.",
      "es": "Un oso hormiguero trepador con el cuerpo dorado y un 'chaleco' negro."
    },
    "where": {
      "en": "Forests all over the country.",
      "es": "Bosques de todo el país."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "It can eat thousands of ants and termites in a single day.",
      "es": "Puede comer miles de hormigas y comejenes en un solo día."
    },
    "wiki": "Tamandua_mexicana",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/637857552/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/637857552/large.jpg",
      "author": "Eyder Fonseca Sanchez",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/637857552",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "silky-anteater",
    "group": "mammal",
    "emoji": "🐜",
    "scientific": "Cyclopes didactylus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Silky Anteater",
      "es": "Serafín de Platanar"
    },
    "summary": {
      "en": "The world's smallest anteater, with soft golden fur.",
      "es": "El oso hormiguero más pequeño del mundo, con pelo dorado y suave."
    },
    "where": {
      "en": "Rainforests and mangroves.",
      "es": "Bosques lluviosos y manglares."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "It's about the size of a squirrel and sleeps curled up in a ball in the trees.",
      "es": "Es del tamaño de una ardilla y duerme hecho una bolita en los árboles."
    },
    "wiki": "Cyclopes_didactylus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/339473691/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/339473691/large.jpeg",
      "author": "steve b",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/339473691",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "kinkajou",
    "group": "mammal",
    "emoji": "🐻",
    "scientific": "Potos flavus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Kinkajou",
      "es": "Martilla"
    },
    "summary": {
      "en": "A golden night-time tree animal with a grabbing tail and a long tongue.",
      "es": "Un animal dorado y nocturno de los árboles, con cola que agarra y lengua larga."
    },
    "where": {
      "en": "Forests all over the country.",
      "es": "Bosques de todo el país."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "It's nicknamed the 'honey bear' because it loves fruit and nectar.",
      "es": "Le dicen 'oso de miel' porque le encantan las frutas y el néctar."
    },
    "wiki": "Potos_flavus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/143955539/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/143955539/large.jpeg",
      "author": "Adrienne van den Beemt",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/143955539",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "crab-eating-raccoon",
    "group": "mammal",
    "emoji": "🦝",
    "scientific": "Procyon cancrivorus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Crab-eating Raccoon",
      "es": "Mapache Cangrejero"
    },
    "summary": {
      "en": "A long-legged raccoon that hunts crabs in mangroves.",
      "es": "Un mapache de patas largas que caza cangrejos en los manglares."
    },
    "where": {
      "en": "Mangroves, rivers and beaches.",
      "es": "Manglares, ríos y playas."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "It feels for food underwater with its sensitive hands.",
      "es": "Busca comida bajo el agua tocando con sus manos sensibles."
    },
    "wiki": "Procyon_cancrivorus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/140948898/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/140948898/large.jpg",
      "author": "João Vitor Oliveira de Souza",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/140948898",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "white-nosed-coati",
    "group": "mammal",
    "emoji": "🦝",
    "scientific": "Nasua narica",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "White-nosed Coati",
      "es": "Pizote"
    },
    "summary": {
      "en": "A curious raccoon relative with a long snout and a tail held straight up.",
      "es": "Un pariente curioso del mapache, con hocico largo y la cola parada."
    },
    "where": {
      "en": "Forests and parks all over the country.",
      "es": "Bosques y parques de todo el país."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Never feed coatis: human food makes them sick and pushy.",
        "Keep your snacks zipped away in parks.",
        "Drive slowly in forest areas."
      ],
      "es": [
        "Nunca alimentes a los pizotes: la comida humana los enferma y los vuelve atrevidos.",
        "Guarda bien tus snacks en los parques.",
        "Maneja despacio en zonas de bosque."
      ]
    },
    "funFact": {
      "en": "Females and young travel in big groups called 'bands'.",
      "es": "Las hembras y las crías andan en grupos grandes llamados 'bandas'."
    },
    "wiki": "Nasua_narica",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/30276887/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/30276887/large.jpg",
      "author": "Mike Duran",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/30276887",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "tayra",
    "group": "mammal",
    "emoji": "🦡",
    "scientific": "Eira barbara",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Tayra",
      "es": "Tolomuco"
    },
    "summary": {
      "en": "A fast, dark weasel-like animal with a golden head.",
      "es": "Un animal rápido y oscuro parecido a una comadreja, con la cabeza dorada."
    },
    "where": {
      "en": "Forests all over the country.",
      "es": "Bosques de todo el país."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "Tayras sometimes hide unripe fruit and come back when it's ripe!",
      "es": "¡A veces los tolomucos esconden frutas verdes y regresan cuando ya están maduras!"
    },
    "wiki": "Eira_barbara",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/599039575/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/599039575/large.jpg",
      "author": "Blake Ross",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/599039575",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "collared-peccary",
    "group": "mammal",
    "emoji": "🐗",
    "scientific": "Pecari tajacu",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Collared Peccary",
      "es": "Saíno"
    },
    "summary": {
      "en": "A small wild pig-like animal with a pale collar around its neck.",
      "es": "Un animal salvaje pequeño parecido a un cerdo, con un collar claro en el cuello."
    },
    "where": {
      "en": "Forests all over the country.",
      "es": "Bosques de todo el país."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "Peccaries recognize each other by smell, using a scent gland on their backs.",
      "es": "Los saínos se reconocen por el olor de una glándula en la espalda."
    },
    "wiki": "Pecari_tajacu",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/505661570/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/505661570/large.jpg",
      "author": "Bennett Grappone",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/505661570",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "white-tailed-deer",
    "group": "mammal",
    "emoji": "🦌",
    "scientific": "Odocoileus virginianus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "White-tailed Deer",
      "es": "Venado Cola Blanca"
    },
    "summary": {
      "en": "A graceful deer that flashes its white tail when it runs.",
      "es": "Un venado elegante que muestra su cola blanca cuando corre."
    },
    "where": {
      "en": "Dry forests and open areas, especially in Guanacaste.",
      "es": "Bosques secos y zonas abiertas, sobre todo en Guanacaste."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "It's a national symbol of Costa Rica's wildlife!",
      "es": "¡Es símbolo nacional de la fauna de Costa Rica!"
    },
    "wiki": "Odocoileus_virginianus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/11066858/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/11066858/large.jpg",
      "author": "Andy Wilson",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/11066858",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "red-brocket",
    "group": "mammal",
    "emoji": "🦌",
    "scientific": "Mazama temama",
    "status": "DD",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Central American Red Brocket",
      "es": "Cabro de Monte"
    },
    "summary": {
      "en": "A small, shy reddish deer with short spike antlers.",
      "es": "Un venado pequeño, tímido y rojizo, con cuernos cortos y rectos."
    },
    "where": {
      "en": "Thick forests all over the country.",
      "es": "Bosques espesos de todo el país."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "Its short antlers help it move through thick forest.",
      "es": "Sus cuernos cortos le ayudan a moverse por el bosque espeso."
    },
    "wiki": "Mazama_temama",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/103302459/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/103302459/large.jpeg",
      "author": "Zac Peterson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/103302459",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "agouti",
    "group": "mammal",
    "emoji": "🐀",
    "scientific": "Dasyprocta punctata",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Central American Agouti",
      "es": "Guatusa"
    },
    "summary": {
      "en": "A long-legged rodent that looks like a giant guinea pig.",
      "es": "Un roedor de patas largas que parece un cuilo gigante."
    },
    "where": {
      "en": "Forests and parks all over the country.",
      "es": "Bosques y parques de todo el país."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "Agoutis bury seeds and forget some of them, planting new trees!",
      "es": "Las guatusas entierran semillas y se les olvidan algunas: ¡así siembran árboles!"
    },
    "wiki": "Dasyprocta_punctata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/25796566/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/25796566/large.jpg",
      "author": "Ken-ichi Ueda",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/25796566",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "lowland-paca",
    "group": "mammal",
    "emoji": "🐀",
    "scientific": "Cuniculus paca",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Lowland Paca",
      "es": "Tepezcuintle"
    },
    "summary": {
      "en": "A large, spotted night-time rodent.",
      "es": "Un roedor grande, con manchas, que sale de noche."
    },
    "where": {
      "en": "Forests near rivers.",
      "es": "Bosques cerca de los ríos."
    },
    "threats": {
      "en": "Hunting for its meat, and forest loss.",
      "es": "La cacería por su carne y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "It's an excellent swimmer and escapes predators by diving into rivers.",
      "es": "Es una gran nadadora y escapa de los depredadores lanzándose al río."
    },
    "wiki": "Cuniculus_paca",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/31988178/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/31988178/large.jpeg",
      "author": "Rob Foster",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/31988178",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "hairy-dwarf-porcupine",
    "group": "mammal",
    "emoji": "🦔",
    "scientific": "Coendou mexicanus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Mexican Hairy Dwarf Porcupine",
      "es": "Puercoespín"
    },
    "summary": {
      "en": "A tree porcupine with spines hidden in long hair and a grabbing tail.",
      "es": "Un puercoespín de árbol con espinas escondidas entre pelo largo y cola que agarra."
    },
    "where": {
      "en": "Forests all over the country.",
      "es": "Bosques de todo el país."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "Its tail can wrap around branches like a monkey's.",
      "es": "Su cola se enrolla en las ramas como la de un mono."
    },
    "wiki": "Coendou_mexicanus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/722564639/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/722564639/large.jpg",
      "author": "Dixie Sommers",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/722564639",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "variegated-squirrel",
    "group": "mammal",
    "emoji": "🐿️",
    "scientific": "Sciurus variegatoides",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Variegated Squirrel",
      "es": "Ardilla Chiza"
    },
    "summary": {
      "en": "A big squirrel that comes in many different color patterns.",
      "es": "Una ardilla grande que viene en muchos colores diferentes."
    },
    "where": {
      "en": "Forests, farms and parks.",
      "es": "Bosques, fincas y parques."
    },
    "threats": {
      "en": "It is not in danger today. Common animals still need healthy habitats to stay common!",
      "es": "Hoy no está en peligro. ¡Los animales comunes también necesitan hábitats sanos para seguir siéndolo!"
    },
    "help": {
      "en": [
        "Plant native trees and flowers.",
        "Keep pet cats indoors.",
        "Put stickers on big windows so birds don't crash into them."
      ],
      "es": [
        "Siembra árboles y flores nativas.",
        "Mantén a los gatos dentro de la casa.",
        "Pon calcomanías en las ventanas grandes para que las aves no choquen."
      ]
    },
    "funFact": {
      "en": "Squirrels in different parts of Costa Rica can look totally different.",
      "es": "Las ardillas de distintas partes de Costa Rica pueden verse totalmente diferentes."
    },
    "wiki": "Sciurus_variegatoides",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/110613789/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/110613789/large.jpg",
      "author": "Morten Ross",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/110613789",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "honduran-white-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Ectophylla alba",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Honduran White Bat",
      "es": "Murciélago Blanco"
    },
    "summary": {
      "en": "A tiny, fluffy white bat with a yellow nose and ears.",
      "es": "Un murciélago diminuto, blanco y peludo, con nariz y orejas amarillas."
    },
    "where": {
      "en": "Caribbean rainforests.",
      "es": "Bosques lluviosos del Caribe."
    },
    "threats": {
      "en": "Forest loss, and people who fear bats and destroy their roosts.",
      "es": "La pérdida de bosque y las personas que les tienen miedo y destruyen sus refugios."
    },
    "help": {
      "en": [
        "Never disturb bats resting in caves, trees or leaves.",
        "Tell people why bats are our friends: they eat insects and spread seeds.",
        "Protect old trees and forests."
      ],
      "es": [
        "Nunca molestes a los murciélagos que descansan en cuevas, árboles u hojas.",
        "Cuéntale a la gente por qué son nuestros amigos: comen insectos y riegan semillas.",
        "Protege los árboles viejos y los bosques."
      ]
    },
    "funFact": {
      "en": "It makes tents by cutting heliconia leaves and hides under them in groups.",
      "es": "Hace 'tiendas de campaña' cortando hojas de platanilla y se esconde debajo en grupo."
    },
    "wiki": "Ectophylla_alba",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/390362630/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/390362630/large.jpeg",
      "author": "Dean Hester",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/390362630",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "greater-bulldog-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Noctilio leporinus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Greater Bulldog Bat",
      "es": "Murciélago Pescador"
    },
    "summary": {
      "en": "A big bat that catches fish with its long claws.",
      "es": "Un murciélago grande que pesca con sus garras largas."
    },
    "where": {
      "en": "Rivers, lagoons and coasts.",
      "es": "Ríos, lagunas y costas."
    },
    "threats": {
      "en": "Forest loss, and people who fear bats and destroy their roosts.",
      "es": "La pérdida de bosque y las personas que les tienen miedo y destruyen sus refugios."
    },
    "help": {
      "en": [
        "Never disturb bats resting in caves, trees or leaves.",
        "Tell people why bats are our friends: they eat insects and spread seeds.",
        "Protect old trees and forests."
      ],
      "es": [
        "Nunca molestes a los murciélagos que descansan en cuevas, árboles u hojas.",
        "Cuéntale a la gente por qué son nuestros amigos: comen insectos y riegan semillas.",
        "Protege los árboles viejos y los bosques."
      ]
    },
    "funFact": {
      "en": "It uses echolocation to find ripples made by fish on the water.",
      "es": "Usa la ecolocalización para encontrar las ondas que hacen los peces en el agua."
    },
    "wiki": "Noctilio_leporinus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/260067481/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/260067481/large.jpg",
      "author": "Annette Herz",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/260067481",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "spectral-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Vampyrum spectrum",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Spectral Bat",
      "es": "Falso Vampiro"
    },
    "summary": {
      "en": "The biggest bat in the Americas, with wings up to about 1 meter across.",
      "es": "El murciélago más grande de América, con alas de hasta un metro de punta a punta."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Forest loss, and people who fear bats and destroy their roosts.",
      "es": "La pérdida de bosque y las personas que les tienen miedo y destruyen sus refugios."
    },
    "help": {
      "en": [
        "Never disturb bats resting in caves, trees or leaves.",
        "Tell people why bats are our friends: they eat insects and spread seeds.",
        "Protect old trees and forests."
      ],
      "es": [
        "Nunca molestes a los murciélagos que descansan en cuevas, árboles u hojas.",
        "Cuéntale a la gente por qué son nuestros amigos: comen insectos y riegan semillas.",
        "Protege los árboles viejos y los bosques."
      ]
    },
    "funFact": {
      "en": "Despite its spooky name, it doesn't drink blood: it hunts birds and mice.",
      "es": "Aunque su nombre asusta, no toma sangre: caza aves y ratones."
    },
    "wiki": "Vampyrum_spectrum",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/53707850/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/53707850/large.jpg",
      "author": "Matt Muir",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/53707850",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "water-opossum",
    "group": "mammal",
    "emoji": "🐀",
    "scientific": "Chironectes minimus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Water Opossum",
      "es": "Zorro de Agua"
    },
    "summary": {
      "en": "The only marsupial that lives in water, with webbed back feet.",
      "es": "El único marsupial que vive en el agua, con patas traseras palmeadas."
    },
    "where": {
      "en": "Clean forest streams.",
      "es": "Quebradas limpias del bosque."
    },
    "threats": {
      "en": "Polluted streams and forest loss.",
      "es": "Las quebradas contaminadas y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Mothers can close their pouch tight so babies stay dry underwater!",
      "es": "¡Las mamás pueden cerrar su bolsa para que las crías no se mojen bajo el agua!"
    },
    "wiki": "Chironectes_minimus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/91742388/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/91742388/large.jpeg",
      "author": "Eduardo Chacón Madrigal",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/91742388",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "nine-banded-armadillo",
    "group": "mammal",
    "emoji": "🐾",
    "scientific": "Dasypus novemcinctus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Nine-banded Armadillo",
      "es": "Cusuco"
    },
    "summary": {
      "en": "An armored animal with bony bands on its back.",
      "es": "Un animal con armadura y bandas de hueso en la espalda."
    },
    "where": {
      "en": "Forests and farms all over the country.",
      "es": "Bosques y fincas de todo el país."
    },
    "threats": {
      "en": "Forest loss, hunting, roads and loose dogs.",
      "es": "La pérdida de bosque, la cacería, las carreteras y los perros sueltos."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "It almost always gives birth to four identical babies!",
      "es": "¡Casi siempre tiene cuatro crías idénticas!"
    },
    "wiki": "Dasypus_novemcinctus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/552761863/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/552761863/large.jpg",
      "author": "Bruno Henrique Aranda",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/552761863",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "humpback-whale",
    "group": "mammal",
    "emoji": "🐋",
    "scientific": "Megaptera novaeangliae",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Humpback Whale",
      "es": "Ballena Jorobada"
    },
    "summary": {
      "en": "A big whale famous for jumping and singing.",
      "es": "Una ballena grande, famosa por sus saltos y sus cantos."
    },
    "where": {
      "en": "Marino Ballena National Park in Uvita and the Osa coast.",
      "es": "El Parque Nacional Marino Ballena en Uvita y la costa de Osa."
    },
    "threats": {
      "en": "Ship strikes, fishing nets, ocean noise and plastic.",
      "es": "Los choques con barcos, las redes de pesca, el ruido en el océano y el plástico."
    },
    "help": {
      "en": [
        "Choose tours that keep a respectful distance.",
        "Use less plastic.",
        "Support marine protected areas like Marino Ballena."
      ],
      "es": [
        "Escoge tours que mantengan una distancia respetuosa.",
        "Usa menos plástico.",
        "Apoya áreas marinas protegidas como Marino Ballena."
      ]
    },
    "funFact": {
      "en": "Humpbacks from both the north and the south visit Costa Rica, so whale season here is extra long!",
      "es": "Llegan jorobadas del norte y del sur, ¡así que la temporada de ballenas aquí es extra larga!"
    },
    "wiki": "Megaptera_novaeangliae",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/129157491/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/129157491/large.jpeg",
      "author": "natomik",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/129157491",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "guiana-dolphin",
    "group": "mammal",
    "emoji": "🐬",
    "scientific": "Sotalia guianensis",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Guiana Dolphin",
      "es": "Delfín Costero"
    },
    "summary": {
      "en": "A small gray dolphin of coastal waters.",
      "es": "Un delfín pequeño y gris de aguas cercanas a la costa."
    },
    "where": {
      "en": "Gandoca-Manzanillo, on the Caribbean coast.",
      "es": "Gandoca-Manzanillo, en la costa del Caribe."
    },
    "threats": {
      "en": "Ship strikes, fishing nets, ocean noise and plastic.",
      "es": "Los choques con barcos, las redes de pesca, el ruido en el océano y el plástico."
    },
    "help": {
      "en": [
        "Choose tours that keep a respectful distance.",
        "Use less plastic.",
        "Support marine protected areas like Marino Ballena."
      ],
      "es": [
        "Escoge tours que mantengan una distancia respetuosa.",
        "Usa menos plástico.",
        "Apoya áreas marinas protegidas como Marino Ballena."
      ]
    },
    "funFact": {
      "en": "It lives close to shore and in river mouths.",
      "es": "Vive cerca de la orilla y en las desembocaduras de los ríos."
    },
    "wiki": "Sotalia_guianensis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/631192662/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/631192662/large.jpg",
      "author": "Reizo Knapp",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/631192662",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "bottlenose-dolphin",
    "group": "mammal",
    "emoji": "🐬",
    "scientific": "Tursiops truncatus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Bottlenose Dolphin",
      "es": "Delfín Nariz de Botella"
    },
    "summary": {
      "en": "A smart, playful dolphin with a short, thick snout.",
      "es": "Un delfín inteligente y juguetón, con el hocico corto y grueso."
    },
    "where": {
      "en": "Both coasts.",
      "es": "Ambas costas."
    },
    "threats": {
      "en": "Ship strikes, fishing nets, ocean noise and plastic.",
      "es": "Los choques con barcos, las redes de pesca, el ruido en el océano y el plástico."
    },
    "help": {
      "en": [
        "Choose tours that keep a respectful distance.",
        "Use less plastic.",
        "Support marine protected areas like Marino Ballena."
      ],
      "es": [
        "Escoge tours que mantengan una distancia respetuosa.",
        "Usa menos plástico.",
        "Apoya áreas marinas protegidas como Marino Ballena."
      ]
    },
    "funFact": {
      "en": "Each dolphin has its own special whistle, like a name!",
      "es": "¡Cada delfín tiene su propio silbido especial, como un nombre!"
    },
    "wiki": "Tursiops_truncatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/358932447/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/358932447/large.jpeg",
      "author": "Buckelkopfcichlide",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/358932447",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "galapagos-sea-lion",
    "group": "mammal",
    "emoji": "🦭",
    "scientific": "Zalophus wollebaeki",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Galápagos Sea Lion",
      "es": "Lobo Marino de Galápagos"
    },
    "statusNote": {
      "en": "A rare visitor, not a resident of Costa Rica.",
      "es": "Es un visitante raro, no vive en Costa Rica."
    },
    "summary": {
      "en": "A playful sea lion that sometimes swims all the way to Costa Rica.",
      "es": "Un lobo marino juguetón que a veces nada hasta Costa Rica."
    },
    "where": {
      "en": "A rare visitor to Cocos Island and the Pacific coast.",
      "es": "Visitante raro de la Isla del Coco y la costa del Pacífico."
    },
    "threats": {
      "en": "Ship strikes, fishing nets, ocean noise and plastic.",
      "es": "Los choques con barcos, las redes de pesca, el ruido en el océano y el plástico."
    },
    "help": {
      "en": [
        "Choose tours that keep a respectful distance.",
        "Use less plastic.",
        "Support marine protected areas like Marino Ballena."
      ],
      "es": [
        "Escoge tours que mantengan una distancia respetuosa.",
        "Usa menos plástico.",
        "Apoya áreas marinas protegidas como Marino Ballena."
      ]
    },
    "funFact": {
      "en": "Sea lions can 'walk' on land by turning their back flippers forward.",
      "es": "Los lobos marinos pueden 'caminar' en tierra girando sus aletas traseras hacia adelante."
    },
    "wiki": "Zalophus_wollebaeki",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/115182693/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/115182693/large.jpg",
      "author": "ajott",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/115182693",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "false-killer-whale",
    "group": "mammal",
    "emoji": "🐋",
    "scientific": "Pseudorca crassidens",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "False Killer Whale",
      "es": "Falsa Orca"
    },
    "summary": {
      "en": "A large black dolphin that travels in close family groups.",
      "es": "Un delfín grande y negro que viaja en grupos familiares unidos."
    },
    "where": {
      "en": "Deep Pacific waters.",
      "es": "Aguas profundas del Pacífico."
    },
    "threats": {
      "en": "Ship strikes, fishing nets, ocean noise and plastic.",
      "es": "Los choques con barcos, las redes de pesca, el ruido en el océano y el plástico."
    },
    "help": {
      "en": [
        "Choose tours that keep a respectful distance.",
        "Use less plastic.",
        "Support marine protected areas like Marino Ballena."
      ],
      "es": [
        "Escoge tours que mantengan una distancia respetuosa.",
        "Usa menos plástico.",
        "Apoya áreas marinas protegidas como Marino Ballena."
      ]
    },
    "funFact": {
      "en": "Despite its name, it's actually a big dolphin.",
      "es": "Aunque se llame así, en realidad es un delfín grande."
    },
    "wiki": "Pseudorca_crassidens",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/432072959/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/432072959/large.jpg",
      "author": "Tony King",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/432072959",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "spotted-dolphin",
    "group": "mammal",
    "emoji": "🐬",
    "scientific": "Stenella attenuata",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Pantropical Spotted Dolphin",
      "es": "Delfín Manchado"
    },
    "summary": {
      "en": "A dolphin that gets more spots as it grows older.",
      "es": "Un delfín que tiene más manchas conforme crece."
    },
    "where": {
      "en": "Pacific waters, like the Golfo Dulce.",
      "es": "Aguas del Pacífico, como el golfo Dulce."
    },
    "threats": {
      "en": "Ship strikes, fishing nets, ocean noise and plastic.",
      "es": "Los choques con barcos, las redes de pesca, el ruido en el océano y el plástico."
    },
    "help": {
      "en": [
        "Choose tours that keep a respectful distance.",
        "Use less plastic.",
        "Support marine protected areas like Marino Ballena."
      ],
      "es": [
        "Escoge tours que mantengan una distancia respetuosa.",
        "Usa menos plástico.",
        "Apoya áreas marinas protegidas como Marino Ballena."
      ]
    },
    "funFact": {
      "en": "Babies are born with no spots at all!",
      "es": "¡Las crías nacen sin ninguna mancha!"
    },
    "wiki": "Stenella_attenuata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/411917278/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/411917278/large.jpeg",
      "author": "Agustina Medina",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/411917278",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "galapagos-fur-seal",
    "group": "mammal",
    "emoji": "🦭",
    "scientific": "Arctocephalus galapagoensis",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Galápagos Fur Seal",
      "es": "Lobo fino de Galápagos"
    },
    "summary": {
      "en": "The smallest fur seal in the world. It lives on the Galápagos Islands, but once in a while a tired young seal swims all the way to Costa Rica's Pacific beaches.",
      "es": "El lobo fino más pequeño del mundo. Vive en las islas Galápagos, pero de vez en cuando un lobito joven y cansado nada hasta las playas del Pacífico de Costa Rica."
    },
    "where": {
      "en": "A rare visitor to the Pacific coast and Isla del Coco. Its home is the Galápagos Islands of Ecuador.",
      "es": "Un visitante raro de la costa pacífica y la Isla del Coco. Su hogar son las islas Galápagos, en Ecuador."
    },
    "threats": {
      "en": "El Niño years warm the ocean and leave less fish to eat, so many pups starve. Fishing nets, plastic and dogs on beaches also hurt them.",
      "es": "Los años de El Niño calientan el mar y dejan menos peces para comer, así que muchas crías pasan hambre. Las redes de pesca, el plástico y los perros en las playas también les hacen daño."
    },
    "help": {
      "en": [
        "If you see a seal resting on a beach, stay far away and keep dogs on a leash.",
        "Call SINAC or MINAE so experts can check on it.",
        "Never take plastic to the beach that could end up in the sea."
      ],
      "es": [
        "Si ves un lobo marino descansando en la playa, mantente lejos y mantén a los perros con correa.",
        "Llama al SINAC o al MINAE para que expertos lo revisen.",
        "No lleves a la playa plásticos que puedan terminar en el mar."
      ]
    },
    "funFact": {
      "en": "Fur seals have tiny ear flaps, unlike true seals, and can walk on land by turning their back flippers forward.",
      "es": "Los lobos finos tienen orejitas pequeñas, a diferencia de las focas verdaderas, y pueden caminar en tierra girando sus aletas traseras hacia adelante."
    },
    "wiki": "Galápagos_fur_seal"
  },
  {
    "id": "common-raccoon",
    "group": "mammal",
    "emoji": "🦝",
    "scientific": "Procyon lotor",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Common Raccoon",
      "es": "Mapache"
    },
    "summary": {
      "en": "A clever masked mammal with a ringed tail and nimble front paws that feel food almost like hands.",
      "es": "Un mamífero astuto con antifaz, cola de anillos y patas delanteras muy hábiles que tocan la comida casi como manos."
    },
    "where": {
      "en": "All over Costa Rica: beaches, mangroves, rivers, farms and towns, especially in the lowlands.",
      "es": "En todo Costa Rica: playas, manglares, ríos, fincas y pueblos, sobre todo en las tierras bajas."
    },
    "threats": {
      "en": "It isn't in danger, but raccoons that eat human food get sick, fight, and get hit by cars.",
      "es": "No está en peligro, pero los mapaches que comen comida humana se enferman, pelean y son atropellados."
    },
    "help": {
      "en": [
        "Never feed raccoons, even at the beach or in a hotel.",
        "Close trash cans tightly.",
        "Drive slowly near beaches and rivers at night."
      ],
      "es": [
        "Nunca alimentes a los mapaches, ni en la playa ni en un hotel.",
        "Cierra bien los basureros.",
        "Maneja despacio cerca de playas y ríos de noche."
      ]
    },
    "funFact": {
      "en": "Raccoons often dip their food in water. Scientists think wet paws help them feel the food better.",
      "es": "Los mapaches a menudo mojan la comida en agua. Los científicos creen que las patas mojadas les ayudan a sentirla mejor."
    },
    "wiki": "Raccoon"
  },
  {
    "id": "proboscis-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Rhynchonycteris naso",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Proboscis Bat",
      "es": "Murciélago narigón"
    },
    "summary": {
      "en": "A tiny bat with a long pointy nose. In the daytime, small groups rest in a neat line on tree trunks over rivers.",
      "es": "Un murciélago diminuto con una nariz larga y puntiaguda. De día, grupitos descansan en fila sobre troncos encima de los ríos."
    },
    "where": {
      "en": "Rivers, canals and lagoons in the lowlands, like Tortuguero, Caño Negro and the Sarapiquí River.",
      "es": "Ríos, canales y lagunas de las tierras bajas, como Tortuguero, Caño Negro y el río Sarapiquí."
    },
    "threats": {
      "en": "It's common, but it needs riverside trees. Cutting forest along rivers and polluting the water hurts it.",
      "es": "Es común, pero necesita árboles a la orilla de los ríos. Cortar el bosque ribereño y contaminar el agua lo afecta."
    },
    "help": {
      "en": [
        "On a boat tour, look but don't touch the bats on the trunks.",
        "Keep the trees along rivers standing.",
        "Never throw trash in rivers."
      ],
      "es": [
        "En un tour en bote, míralos pero no toques los murciélagos de los troncos.",
        "Protege los árboles a la orilla de los ríos.",
        "Nunca tires basura a los ríos."
      ]
    },
    "funFact": {
      "en": "Their fur is gray and mottled like lichen, so a line of them on a tree looks like part of the bark.",
      "es": "Su pelaje es gris y manchado como líquenes, así que una fila de ellos en un tronco parece parte de la corteza."
    },
    "wiki": "Proboscis_bat"
  },
  {
    "id": "red-tailed-squirrel",
    "group": "mammal",
    "emoji": "🐿️",
    "scientific": "Sciurus granatensis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Red-tailed Squirrel",
      "es": "Ardilla de cola roja"
    },
    "summary": {
      "en": "A lively tree squirrel with a bushy reddish tail. It cracks hard palm nuts with its strong teeth.",
      "es": "Una ardilla de árbol muy activa, con una cola esponjada rojiza. Rompe nueces duras de palma con sus fuertes dientes."
    },
    "where": {
      "en": "Forests, gardens and parks in much of the country, from the lowlands up into the mountains.",
      "es": "Bosques, jardines y parques en gran parte del país, desde las tierras bajas hasta las montañas."
    },
    "threats": {
      "en": "It's common. Losing forest and being fed by people are the main problems.",
      "es": "Es común. La pérdida de bosque y que la gente la alimente son los principales problemas."
    },
    "help": {
      "en": [
        "Don't feed squirrels: human food makes them sick.",
        "Plant native fruit and nut trees.",
        "Keep cats indoors."
      ],
      "es": [
        "No alimentes a las ardillas: la comida humana las enferma.",
        "Siembra árboles nativos de frutas y semillas.",
        "Mantén a los gatos dentro de la casa."
      ]
    },
    "funFact": {
      "en": "Squirrels bury seeds and forget some of them, which helps plant new trees in the forest.",
      "es": "Las ardillas entierran semillas y olvidan algunas, lo que ayuda a sembrar árboles nuevos en el bosque."
    },
    "wiki": "Red-tailed_squirrel"
  },
  {
    "id": "common-opossum",
    "group": "mammal",
    "emoji": "🐾",
    "scientific": "Didelphis marsupialis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Common Opossum",
      "es": "Zorro pelón"
    },
    "summary": {
      "en": "A marsupial, like a kangaroo: the babies grow in their mom's pouch. Later they ride on her back.",
      "es": "Un marsupial, como el canguro: las crías crecen en la bolsa de su mamá. Después viajan en su espalda."
    },
    "where": {
      "en": "Almost everywhere: forests, farms, gardens and even cities, all over Costa Rica.",
      "es": "Casi en todas partes: bosques, fincas, jardines y hasta ciudades, en todo Costa Rica."
    },
    "threats": {
      "en": "It's common, but many are hit by cars or killed by people who think they're dangerous. They're harmless and helpful.",
      "es": "Es común, pero muchos son atropellados o matados por gente que cree que son peligrosos. Son inofensivos y útiles."
    },
    "help": {
      "en": [
        "If you see one, leave it alone: it will go away by itself.",
        "Drive slowly at night.",
        "Tell your family that zorros pelones eat insects, snails and even snakes."
      ],
      "es": [
        "Si ves uno, déjalo tranquilo: se irá solo.",
        "Maneja despacio de noche.",
        "Cuéntale a tu familia que los zorros pelones comen insectos, caracoles y hasta serpientes."
      ]
    },
    "funFact": {
      "en": "Opossums are the only marsupials in Costa Rica, and they have 50 teeth, more than any other land mammal here.",
      "es": "Los zorros pelones y sus parientes son los únicos marsupiales de Costa Rica, y tienen 50 dientes, más que cualquier otro mamífero terrestre de aquí."
    },
    "wiki": "Common_opossum"
  },
  {
    "id": "derbys-woolly-opossum",
    "group": "mammal",
    "emoji": "🐾",
    "scientific": "Caluromys derbianus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Derby's Woolly Opossum",
      "es": "Zorro de balsa"
    },
    "summary": {
      "en": "A soft, woolly opossum that lives up in the trees and loves fruit and flower nectar. It comes out only at night.",
      "es": "Un zorrillo de pelo suave y lanudo que vive en los árboles y ama las frutas y el néctar de las flores. Solo sale de noche."
    },
    "where": {
      "en": "Forests from the lowlands to the middle mountains, on both the Caribbean and Pacific sides.",
      "es": "Bosques desde las tierras bajas hasta las montañas medias, en el Caribe y en el Pacífico."
    },
    "threats": {
      "en": "It's still common, but it needs connected treetops. Cutting forest and power lines are dangers.",
      "es": "Todavía es común, pero necesita copas de árboles conectadas. La tala de bosques y los cables eléctricos son peligros."
    },
    "help": {
      "en": [
        "Support wildlife bridges over roads.",
        "Plant native flowering trees like balsa.",
        "Keep cats and dogs inside at night."
      ],
      "es": [
        "Apoya los puentes para fauna sobre las carreteras.",
        "Siembra árboles nativos con flores, como la balsa.",
        "Mantén a gatos y perros dentro de noche."
      ]
    },
    "funFact": {
      "en": "Its Spanish name comes from the balsa tree: it visits balsa flowers at night to drink their nectar, helping pollinate them.",
      "es": "Su nombre viene del árbol de balsa: visita sus flores de noche para tomar néctar y así ayuda a polinizarlas."
    },
    "wiki": "Derby's_woolly_opossum"
  },
  {
    "id": "greater-sac-winged-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Saccopteryx bilineata",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Greater Sac-winged Bat",
      "es": "Murciélago rayado mayor"
    },
    "summary": {
      "en": "A black bat with two wavy white stripes on its back. Males have little pockets on their wings that hold a special perfume.",
      "es": "Un murciélago negro con dos rayas blancas onduladas en la espalda. Los machos tienen bolsitas en las alas donde guardan un perfume especial."
    },
    "where": {
      "en": "Lowland forests on both coasts. It often roosts on big tree trunks and on the walls of buildings.",
      "es": "Bosques de tierras bajas en ambas costas. A menudo descansa en troncos grandes y en paredes de edificios."
    },
    "threats": {
      "en": "It's common. Cutting big old trees takes away its resting places.",
      "es": "Es común. Cortar árboles grandes y viejos le quita sus lugares de descanso."
    },
    "help": {
      "en": [
        "Leave bats roosting on walls in peace: they eat lots of insects.",
        "Protect big old trees.",
        "Never knock bats down or touch them."
      ],
      "es": [
        "Deja en paz a los murciélagos que descansan en paredes: comen muchos insectos.",
        "Protege los árboles grandes y viejos.",
        "Nunca bajes ni toques a los murciélagos."
      ]
    },
    "funFact": {
      "en": "Baby sac-winged bats practice 'babbling' like human babies, mixing sounds as they learn to sing like adults.",
      "es": "Las crías de este murciélago practican 'balbuceos' como los bebés humanos, mezclando sonidos mientras aprenden a cantar como adultos."
    },
    "wiki": "Greater_sac-winged_bat"
  },
  {
    "id": "coyote",
    "group": "mammal",
    "emoji": "🐺",
    "scientific": "Canis latrans",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Coyote",
      "es": "Coyote"
    },
    "summary": {
      "en": "A wild relative of dogs, with big ears and a bushy tail. It howls and yips, especially at night.",
      "es": "Un pariente salvaje de los perros, con orejas grandes y cola esponjada. Aúlla y ladra, sobre todo de noche."
    },
    "where": {
      "en": "Open areas, farms and dry forest, especially in Guanacaste, the Central Valley and the highlands. It has spread south as forests were cleared.",
      "es": "Áreas abiertas, fincas y bosque seco, sobre todo en Guanacaste, el Valle Central y las tierras altas. Se ha extendido hacia el sur conforme se talaron bosques."
    },
    "threats": {
      "en": "It isn't in danger. Coyotes are sometimes hunted because people worry about chickens or calves.",
      "es": "No está en peligro. A veces los cazan porque la gente se preocupa por sus gallinas o terneros."
    },
    "help": {
      "en": [
        "Keep chickens in a closed coop at night.",
        "Never feed coyotes.",
        "Don't leave pet food outside."
      ],
      "es": [
        "Guarda las gallinas en un gallinero cerrado de noche.",
        "Nunca alimentes a los coyotes.",
        "No dejes comida de mascotas afuera."
      ]
    },
    "funFact": {
      "en": "Coyotes arrived in Costa Rica only in the last century. Now they live in almost every part of the country.",
      "es": "Los coyotes llegaron a Costa Rica apenas el siglo pasado. Ahora viven en casi todo el país."
    },
    "wiki": "Coyote"
  },
  {
    "id": "northern-ghost-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Diclidurus albus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Northern Ghost Bat",
      "es": "Murciélago blanco norteño"
    },
    "summary": {
      "en": "A completely white bat, like a little ghost! It hunts insects high in the sky at night.",
      "es": "¡Un murciélago completamente blanco, como un fantasmita! Caza insectos muy alto en el cielo de noche."
    },
    "where": {
      "en": "Lowland forests and coconut palms, mostly on the Pacific and Caribbean coasts. It often hides under palm leaves.",
      "es": "Bosques de tierras bajas y palmas de coco, sobre todo en las costas pacífica y caribeña. Se esconde debajo de las hojas de palma."
    },
    "threats": {
      "en": "It's widespread but rarely seen. Cutting palms and forest takes away its hiding places.",
      "es": "Está muy repartido, pero casi nunca se ve. Cortar palmas y bosques le quita sus escondites."
    },
    "help": {
      "en": [
        "Leave palm trees with dry leaves where bats might rest.",
        "Turn off extra lights at night so insects and bats stay natural.",
        "Never touch a bat, even if it's on the ground."
      ],
      "es": [
        "Deja palmas con hojas secas donde los murciélagos puedan descansar.",
        "Apaga luces extras de noche para que insectos y murciélagos vivan de forma natural.",
        "Nunca toques un murciélago, aunque esté en el suelo."
      ]
    },
    "funFact": {
      "en": "It is one of the very few white bats in the world. Another one, the Honduran white bat, also lives in Costa Rica!",
      "es": "Es uno de los poquísimos murciélagos blancos del mundo. ¡Otro, el murciélago blanco hondureño, también vive en Costa Rica!"
    },
    "wiki": "Northern_ghost_bat"
  },
  {
    "id": "gray-fox",
    "group": "mammal",
    "emoji": "🦊",
    "scientific": "Urocyon cinereoargenteus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Gray Fox",
      "es": "Zorra gris"
    },
    "summary": {
      "en": "A gray fox with red on its neck and legs. It is one of the only foxes in the world that can climb trees.",
      "es": "Una zorra gris con tonos rojizos en el cuello y las patas. Es de los pocos zorros del mundo que pueden trepar árboles."
    },
    "where": {
      "en": "Dry forests of Guanacaste, open areas and the highlands, including the volcanoes of the Central Valley.",
      "es": "Bosques secos de Guanacaste, áreas abiertas y tierras altas, incluidos los volcanes del Valle Central."
    },
    "threats": {
      "en": "It isn't in danger, but cars, dogs and diseases from dogs hurt it.",
      "es": "No está en peligro, pero los carros, los perros y las enfermedades de perros le hacen daño."
    },
    "help": {
      "en": [
        "Vaccinate your dogs so they don't pass on diseases.",
        "Keep dogs from chasing wildlife.",
        "Drive slowly on rural roads."
      ],
      "es": [
        "Vacuna a tus perros para que no contagien enfermedades.",
        "No dejes que los perros persigan fauna silvestre.",
        "Maneja despacio en caminos rurales."
      ]
    },
    "funFact": {
      "en": "Gray foxes climb using their sharp, curved claws and can jump from branch to branch.",
      "es": "Las zorras grises trepan usando sus garras curvas y afiladas, y pueden saltar de rama en rama."
    },
    "wiki": "Gray_fox"
  },
  {
    "id": "central-american-tapeti",
    "group": "mammal",
    "emoji": "🐇",
    "scientific": "Sylvilagus gabbi",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Central American Tapeti",
      "es": "Conejo de monte"
    },
    "summary": {
      "en": "A small wild rabbit with short ears and a dark coat. It hides in thick plants by day and comes out at dusk.",
      "es": "Un conejo silvestre pequeño, de orejas cortas y pelaje oscuro. Se esconde en la vegetación de día y sale al atardecer."
    },
    "where": {
      "en": "Forest edges, clearings and pastures in the lowlands and mountains, especially on the Caribbean side.",
      "es": "Bordes de bosque, claros y potreros de tierras bajas y montañas, sobre todo en el lado caribeño."
    },
    "threats": {
      "en": "It's still common, but hunting and dogs reduce it in some places.",
      "es": "Todavía es común, pero la cacería y los perros lo reducen en algunos lugares."
    },
    "help": {
      "en": [
        "Don't hunt wild rabbits.",
        "Keep dogs from roaming in the forest.",
        "Leave some wild bushes at the edges of farms."
      ],
      "es": [
        "No caces conejos silvestres.",
        "No dejes a los perros sueltos en el bosque.",
        "Deja algunos matorrales silvestres en los bordes de las fincas."
      ]
    },
    "funFact": {
      "en": "Until 2017 scientists thought it was the same species as a South American rabbit. DNA showed it is its own species.",
      "es": "Hasta 2017 los científicos creían que era la misma especie que un conejo sudamericano. El ADN mostró que es una especie propia."
    },
    "wiki": "Central_American_tapeti"
  },
  {
    "id": "striped-hog-nosed-skunk",
    "group": "mammal",
    "emoji": "🦨",
    "scientific": "Conepatus semistriatus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Striped Hog-nosed Skunk",
      "es": "Zorrillo de espalda blanca"
    },
    "summary": {
      "en": "A skunk with a bare, pig-like nose it uses to dig for beetles and grubs. Two white stripes warn: don't bother me!",
      "es": "Un zorrillo con una nariz pelada como de cerdo, que usa para escarbar escarabajos y larvas. Dos rayas blancas avisan: ¡no me molestes!"
    },
    "where": {
      "en": "Dry forests and open areas, mostly in Guanacaste and the Pacific side.",
      "es": "Bosques secos y áreas abiertas, sobre todo en Guanacaste y el lado pacífico."
    },
    "threats": {
      "en": "It isn't in danger. Cars and dogs are its biggest problems.",
      "es": "No está en peligro. Los carros y los perros son sus mayores problemas."
    },
    "help": {
      "en": [
        "If you meet a skunk, back away slowly and quietly.",
        "Keep dogs inside at night.",
        "Drive slowly in the countryside after dark."
      ],
      "es": [
        "Si te encuentras un zorrillo, aléjate despacio y en silencio.",
        "Mantén a los perros dentro de noche.",
        "Maneja despacio en el campo después de oscurecer."
      ]
    },
    "funFact": {
      "en": "Before spraying, a skunk stamps its feet and raises its tail as a last warning.",
      "es": "Antes de rociar, el zorrillo patea el suelo y levanta la cola como último aviso."
    },
    "wiki": "Striped_hog-nosed_skunk"
  },
  {
    "id": "pacific-tent-making-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Uroderma convexum",
    "status": "NE",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Pacific Tent-making Bat",
      "es": "Murciélago toldero del Pacífico"
    },
    "summary": {
      "en": "A fruit bat that builds its own tent! It bites along a big leaf so the leaf folds down like a roof.",
      "es": "¡Un murciélago frutero que construye su propia carpa! Muerde una hoja grande para que se doble como un techo."
    },
    "where": {
      "en": "Forests and gardens on the Pacific side of Costa Rica, wherever there are palms, bananas and fig trees.",
      "es": "Bosques y jardines del lado pacífico de Costa Rica, donde haya palmas, bananos e higuerones."
    },
    "threats": {
      "en": "Scientists separated it from its Caribbean cousin only recently, so it hasn't been assessed yet. Forest loss is its main danger.",
      "es": "Los científicos lo separaron de su primo caribeño hace poco, así que todavía no ha sido evaluado. La pérdida de bosque es su mayor peligro."
    },
    "help": {
      "en": [
        "Leave big leaves and palms in gardens.",
        "Plant native fig trees.",
        "Never disturb bats sleeping under leaves."
      ],
      "es": [
        "Deja hojas grandes y palmas en los jardines.",
        "Siembra higuerones nativos.",
        "Nunca molestes a los murciélagos que duermen bajo las hojas."
      ]
    },
    "funFact": {
      "en": "Fruit bats like this one spread seeds of hundreds of plants, helping forests grow back.",
      "es": "Los murciélagos fruteros como este riegan semillas de cientos de plantas y ayudan a que los bosques vuelvan a crecer."
    },
    "wiki": "Uroderma_convexum"
  },
  {
    "id": "sumichrasts-vesper-rat",
    "group": "mammal",
    "emoji": "🐭",
    "scientific": "Nyctomys sumichrasti",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Sumichrast's Vesper Rat",
      "es": "Rata vespertina"
    },
    "summary": {
      "en": "A cute reddish rat with big dark eyes that lives in the trees and comes out at night.",
      "es": "Una ratita rojiza y bonita, de ojos grandes y oscuros, que vive en los árboles y sale de noche."
    },
    "where": {
      "en": "Forests from the lowlands to the mountains, often in vines and tangles of branches.",
      "es": "Bosques desde las tierras bajas hasta las montañas, a menudo entre bejucos y ramas enredadas."
    },
    "threats": {
      "en": "It's widespread. Like many forest animals, it loses its home when forests are cleared.",
      "es": "Está muy repartida. Como muchos animales del bosque, pierde su hogar cuando se talan los bosques."
    },
    "help": {
      "en": [
        "Don't use rat poison outdoors: it kills wild animals and the owls that eat them.",
        "Keep cats inside.",
        "Protect forest patches near your home."
      ],
      "es": [
        "No uses veneno para ratas afuera: mata animales silvestres y a los búhos que se los comen.",
        "Mantén a los gatos dentro.",
        "Protege los parches de bosque cerca de tu casa."
      ]
    },
    "funFact": {
      "en": "'Vesper' means evening: these rats wake up at sunset, just like their name says.",
      "es": "'Vespertina' significa de la tarde: estas ratas despiertan al atardecer, como dice su nombre."
    },
    "wiki": "Sumichrast's_vesper_rat"
  },
  {
    "id": "northern-olingo",
    "group": "mammal",
    "emoji": "🐾",
    "scientific": "Bassaricyon gabbii",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Northern Olingo",
      "es": "Olingo"
    },
    "summary": {
      "en": "A raccoon relative with a long fluffy tail that lives high in the trees, eating fruit and nectar at night.",
      "es": "Un pariente del mapache con una cola larga y esponjada, que vive en lo alto de los árboles comiendo frutas y néctar de noche."
    },
    "where": {
      "en": "Wet forests in the middle mountains, like Monteverde and the slopes of the Talamanca range.",
      "es": "Bosques húmedos de las montañas medias, como Monteverde y las laderas de la cordillera de Talamanca."
    },
    "threats": {
      "en": "It isn't in danger now, but it needs big connected forests.",
      "es": "Ahora no está en peligro, pero necesita bosques grandes y conectados."
    },
    "help": {
      "en": [
        "Support projects that connect forests.",
        "On night walks, use a red light and don't shine it in its eyes for long.",
        "Plant native fruit trees."
      ],
      "es": [
        "Apoya proyectos que conectan bosques.",
        "En caminatas nocturnas, usa luz roja y no la apuntes mucho tiempo a sus ojos.",
        "Siembra árboles frutales nativos."
      ]
    },
    "funFact": {
      "en": "People often confuse olingos with kinkajous. The olingo has a bushy tail that can't grab branches.",
      "es": "La gente a menudo confunde al olingo con la martilla. El olingo tiene la cola esponjada y no puede agarrarse con ella."
    },
    "wiki": "Northern_olingo"
  },
  {
    "id": "spixs-disk-winged-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Thyroptera tricolor",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Spix's Disk-winged Bat",
      "es": "Murciélago de ventosas"
    },
    "summary": {
      "en": "A tiny bat with suction cups on its thumbs and feet! It sleeps inside young rolled-up leaves, head up.",
      "es": "¡Un murciélago chiquitito con ventosas en los pulgares y las patas! Duerme dentro de hojas jóvenes enrolladas, con la cabeza hacia arriba."
    },
    "where": {
      "en": "Lowland rainforests, especially on the Caribbean side and the Osa Peninsula, where there are heliconias and wild bananas.",
      "es": "Bosques lluviosos de tierras bajas, sobre todo en el Caribe y la península de Osa, donde hay heliconias y platanillas."
    },
    "threats": {
      "en": "It's widespread, but it needs forest with lots of large rolled leaves to sleep in.",
      "es": "Está muy repartido, pero necesita bosque con muchas hojas grandes enrolladas para dormir."
    },
    "help": {
      "en": [
        "Leave heliconia and platanilla plants in gardens near forest.",
        "Don't open rolled leaves on forest walks.",
        "Protect lowland rainforest."
      ],
      "es": [
        "Deja heliconias y platanillas en jardines cerca del bosque.",
        "No abras las hojas enrolladas en las caminatas.",
        "Protege el bosque lluvioso de tierras bajas."
      ]
    },
    "funFact": {
      "en": "Rolled leaves open up in a day or two, so these bats move to a new 'bedroom' almost every day.",
      "es": "Las hojas enrolladas se abren en uno o dos días, así que estos murciélagos se mudan a un nuevo 'cuarto' casi a diario."
    },
    "wiki": "Spix's_disk-winged_bat"
  },
  {
    "id": "central-american-dwarf-squirrel",
    "group": "mammal",
    "emoji": "🐿️",
    "scientific": "Microsciurus alfari",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Central American Dwarf Squirrel",
      "es": "Ardilla enana"
    },
    "summary": {
      "en": "One of the smallest squirrels in the world. It zips up tree trunks looking for insects and seeds.",
      "es": "Una de las ardillas más pequeñas del mundo. Sube rapidísimo por los troncos buscando insectos y semillas."
    },
    "where": {
      "en": "Wet forests on the Caribbean slope and in the southern Pacific, from the lowlands to the middle mountains.",
      "es": "Bosques húmedos de la vertiente caribe y el Pacífico sur, desde las tierras bajas hasta las montañas medias."
    },
    "threats": {
      "en": "It's common in good forest, but it disappears where forests are cut.",
      "es": "Es común en buen bosque, pero desaparece donde se tala."
    },
    "help": {
      "en": [
        "Protect forest along rivers and hills.",
        "Keep cats indoors.",
        "Look for it quietly on tree trunks: no need to chase it."
      ],
      "es": [
        "Protege el bosque a lo largo de ríos y cerros.",
        "Mantén a los gatos dentro.",
        "Búscala en silencio en los troncos: no hace falta perseguirla."
      ]
    },
    "funFact": {
      "en": "It's only about the size of a mouse plus its tail, and it moves in quick jerky hops like a wind-up toy.",
      "es": "Es más o menos del tamaño de un ratón más su cola, y se mueve a saltitos rápidos como un juguete de cuerda."
    },
    "wiki": "Central_American_dwarf_squirrel"
  },
  {
    "id": "honduran-cottontail",
    "group": "mammal",
    "emoji": "🐇",
    "scientific": "Sylvilagus hondurensis",
    "status": "NE",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Honduran Cottontail",
      "es": "Conejo serrano"
    },
    "summary": {
      "en": "A wild rabbit with a fluffy white tail. It flashes its tail as it runs, which may confuse predators.",
      "es": "Un conejo silvestre con una cola blanca y esponjada. La muestra cuando corre, lo que puede confundir a los depredadores."
    },
    "where": {
      "en": "Dry forest, pastures and open areas, especially in Guanacaste and the northwest.",
      "es": "Bosque seco, potreros y áreas abiertas, sobre todo en Guanacaste y el noroeste."
    },
    "threats": {
      "en": "Scientists recently treated it as its own species, so it hasn't been assessed yet. Hunting and fires can hurt it.",
      "es": "Los científicos lo consideran especie propia desde hace poco, así que todavía no ha sido evaluado. La cacería y los incendios le pueden hacer daño."
    },
    "help": {
      "en": [
        "Don't hunt wild rabbits.",
        "Never start fires in dry season.",
        "Keep dogs from chasing wildlife."
      ],
      "es": [
        "No caces conejos silvestres.",
        "Nunca hagas quemas en la época seca.",
        "No dejes que los perros persigan a la fauna."
      ]
    },
    "funFact": {
      "en": "'Cottontail' comes from its round white tail, which looks like a cotton ball.",
      "es": "En inglés se llama 'cola de algodón' por su colita blanca y redonda, que parece una bola de algodón."
    },
    "wiki": "Sylvilagus_hondurensis"
  },
  {
    "id": "jamaican-fruit-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Artibeus jamaicensis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Jamaican Fruit Bat",
      "es": "Murciélago frutero"
    },
    "summary": {
      "en": "A big-eyed bat with a leaf-shaped nose and faint white stripes on its face. It loves figs.",
      "es": "Un murciélago de ojos grandes, con nariz en forma de hoja y rayitas blancas en la cara. Le encantan los higos."
    },
    "where": {
      "en": "Almost everywhere in the lowlands: forests, farms, gardens and towns with fruit trees.",
      "es": "Casi en todas las tierras bajas: bosques, fincas, jardines y pueblos con árboles frutales."
    },
    "threats": {
      "en": "It's very common. Some people harm fruit bats by mistake, confusing them with vampire bats.",
      "es": "Es muy común. Algunas personas los dañan por error, confundiéndolos con murciélagos vampiros."
    },
    "help": {
      "en": [
        "Remember: most bats are friendly and help plants and farmers.",
        "Plant native fig and fruit trees.",
        "Never knock bats from their roosts."
      ],
      "es": [
        "Recuerda: la mayoría de los murciélagos son amigables y ayudan a las plantas y a los agricultores.",
        "Siembra higuerones y árboles frutales nativos.",
        "Nunca saques a los murciélagos de sus refugios."
      ]
    },
    "funFact": {
      "en": "A fruit bat carries a fig to a safe tree to eat it, dropping seeds that can grow into new trees far away.",
      "es": "Un murciélago frutero lleva un higo a un árbol seguro para comérselo, y deja caer semillas que pueden crecer lejos."
    },
    "wiki": "Jamaican_fruit_bat"
  },
  {
    "id": "dark-four-eyed-opossum",
    "group": "mammal",
    "emoji": "🐾",
    "scientific": "Philander melanurus",
    "status": "NE",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Dark Four-eyed Opossum",
      "es": "Zorro de cuatro ojos"
    },
    "summary": {
      "en": "A gray opossum with a white spot above each eye, so it looks like it has four eyes!",
      "es": "¡Un zorro gris con una mancha blanca sobre cada ojo, así que parece que tiene cuatro ojos!"
    },
    "where": {
      "en": "Wet forests near streams on the Caribbean side and in the south, from the lowlands to the middle mountains.",
      "es": "Bosques húmedos cerca de quebradas en el lado caribe y el sur, desde las tierras bajas hasta las montañas medias."
    },
    "threats": {
      "en": "Scientists recently split it from a similar opossum, so it hasn't been assessed yet. It loses home when forests are cut.",
      "es": "Los científicos lo separaron hace poco de un zorro parecido, así que todavía no ha sido evaluado. Pierde su hogar cuando se talan los bosques."
    },
    "help": {
      "en": [
        "Protect forest along streams.",
        "Leave it alone if you see one: it may hiss but it's harmless.",
        "Drive slowly at night."
      ],
      "es": [
        "Protege el bosque a la orilla de las quebradas.",
        "Déjalo tranquilo si lo ves: puede bufar, pero es inofensivo.",
        "Maneja despacio de noche."
      ]
    },
    "funFact": {
      "en": "The fake 'eyes' may make it look awake and alert even when it's looking away.",
      "es": "Los 'ojos' falsos pueden hacerlo ver despierto y alerta aunque esté mirando hacia otro lado."
    },
    "wiki": "Dark_four-eyed_opossum"
  },
  {
    "id": "great-fruit-eating-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Artibeus lituratus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Great Fruit-eating Bat",
      "es": "Murciélago frutero grande"
    },
    "summary": {
      "en": "One of the biggest fruit bats in Costa Rica, with bold white stripes on its face.",
      "es": "Uno de los murciélagos fruteros más grandes de Costa Rica, con rayas blancas bien marcadas en la cara."
    },
    "where": {
      "en": "Forests, parks and cities across the country, even in San José, wherever there are fruit trees.",
      "es": "Bosques, parques y ciudades en todo el país, incluso en San José, donde haya árboles frutales."
    },
    "threats": {
      "en": "It's common and adapts well to cities. People sometimes harm bats out of fear.",
      "es": "Es común y se adapta bien a las ciudades. A veces la gente daña a los murciélagos por miedo."
    },
    "help": {
      "en": [
        "Share what you know: fruit bats are helpers, not pests.",
        "Plant native fruit trees in parks.",
        "Never touch a bat with bare hands."
      ],
      "es": [
        "Comparte lo que sabes: los murciélagos fruteros son ayudantes, no plagas.",
        "Siembra árboles frutales nativos en los parques.",
        "Nunca toques un murciélago con las manos."
      ]
    },
    "funFact": {
      "en": "Some of these bats roost under big leaves or in palms right in city parks, and most people never notice.",
      "es": "Algunos de estos murciélagos duermen bajo hojas grandes o en palmas de parques en plena ciudad, y casi nadie lo nota."
    },
    "wiki": "Great_fruit-eating_bat"
  },
  {
    "id": "common-vampire-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Desmodus rotundus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Common Vampire Bat",
      "es": "Murciélago vampiro"
    },
    "summary": {
      "en": "A real vampire! It drinks a small amount of blood, mostly from cows and horses, while they sleep. It walks and even runs on the ground.",
      "es": "¡Un vampiro de verdad! Toma un poquito de sangre, sobre todo de vacas y caballos, mientras duermen. Camina y hasta corre por el suelo."
    },
    "where": {
      "en": "Across Costa Rica, especially where there is cattle. It rests in caves, hollow trees and old buildings.",
      "es": "En todo Costa Rica, sobre todo donde hay ganado. Descansa en cuevas, árboles huecos y edificios viejos."
    },
    "threats": {
      "en": "It's common because cattle give it easy food. People sometimes destroy whole bat caves trying to get rid of vampires, killing helpful bats too.",
      "es": "Es común porque el ganado le da comida fácil. A veces la gente destruye cuevas enteras para eliminar vampiros, y mueren también murciélagos útiles."
    },
    "help": {
      "en": [
        "Farmers can ask the SENASA animal health service for safe help with vampire bats.",
        "Never burn or block bat caves.",
        "Don't touch any bat with bare hands."
      ],
      "es": [
        "Los ganaderos pueden pedir ayuda segura al SENASA con los murciélagos vampiros.",
        "Nunca quemes ni tapes cuevas de murciélagos.",
        "No toques ningún murciélago con las manos."
      ]
    },
    "funFact": {
      "en": "Vampire bats share food: a well-fed bat will give some to a hungry friend in its colony.",
      "es": "Los murciélagos vampiros comparten comida: uno bien alimentado le da un poco a un amigo hambriento de su colonia."
    },
    "wiki": "Common_vampire_bat"
  },
  {
    "id": "greater-grison",
    "group": "mammal",
    "emoji": "🦡",
    "scientific": "Galictis vittata",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Greater Grison",
      "es": "Grisón"
    },
    "summary": {
      "en": "A long, low weasel relative with a gray back and a black face and belly. It hunts fast and fearlessly in the daytime.",
      "es": "Un pariente de la comadreja, largo y bajito, con la espalda gris y la cara y la panza negras. Caza rápido y sin miedo de día."
    },
    "where": {
      "en": "Lowland forests and riverbanks on both coasts. It's seen only now and then.",
      "es": "Bosques de tierras bajas y orillas de ríos en ambas costas. Se ve solo de vez en cuando."
    },
    "threats": {
      "en": "It's widespread but uncommon. Losing forests and rivers, and dogs, are dangers.",
      "es": "Está muy repartido, pero es poco común. La pérdida de bosques y ríos, y los perros, son peligros."
    },
    "help": {
      "en": [
        "Keep forests along rivers.",
        "Report sightings to iNaturalist so scientists learn more.",
        "Keep dogs from roaming in forests."
      ],
      "es": [
        "Conserva los bosques a la orilla de los ríos.",
        "Reporta tus avistamientos en iNaturalist para que los científicos aprendan más.",
        "No dejes a los perros sueltos en el bosque."
      ]
    },
    "funFact": {
      "en": "Grisons often travel in pairs or family groups, running one after another like a little train.",
      "es": "Los grisones suelen andar en parejas o en familia, corriendo uno detrás del otro como un trencito."
    },
    "wiki": "Greater_grison"
  },
  {
    "id": "hooded-skunk",
    "group": "mammal",
    "emoji": "🦨",
    "scientific": "Mephitis macroura",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Hooded Skunk",
      "es": "Zorrillo listado"
    },
    "summary": {
      "en": "A black-and-white skunk with a very long fluffy tail and a ruff of fur on its neck, like a hood.",
      "es": "Un zorrillo blanco y negro con una cola larguísima y esponjada, y un collar de pelo en el cuello, como una capucha."
    },
    "where": {
      "en": "Dry forest and farmland in Guanacaste and the northwest.",
      "es": "Bosque seco y zonas de cultivo en Guanacaste y el noroeste."
    },
    "threats": {
      "en": "It isn't in danger. Cars and dogs are its main problems.",
      "es": "No está en peligro. Los carros y los perros son sus principales problemas."
    },
    "help": {
      "en": [
        "Give skunks space: they only spray when scared.",
        "Drive carefully at night.",
        "Don't leave pet food outside."
      ],
      "es": [
        "Dales espacio a los zorrillos: solo rocían cuando se asustan.",
        "Maneja con cuidado de noche.",
        "No dejes comida de mascotas afuera."
      ]
    },
    "funFact": {
      "en": "Its scientific name Mephitis means 'bad smell' in Latin.",
      "es": "Su nombre científico Mephitis significa 'mal olor' en latín."
    },
    "wiki": "Hooded_skunk"
  },
  {
    "id": "mexican-mouse-opossum",
    "group": "mammal",
    "emoji": "🐭",
    "scientific": "Marmosa mexicana",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Mexican Mouse Opossum",
      "es": "Zorricí"
    },
    "summary": {
      "en": "A tiny opossum the size of a mouse, with a dark mask around its eyes. It climbs with its grabbing tail.",
      "es": "Un zorro chiquitito del tamaño de un ratón, con un antifaz oscuro alrededor de los ojos. Trepa usando su cola prensil."
    },
    "where": {
      "en": "Forests and plantations from the lowlands to the mountains, on both sides of the country.",
      "es": "Bosques y plantaciones desde las tierras bajas hasta las montañas, en ambos lados del país."
    },
    "threats": {
      "en": "It's common, but cats and rat poison kill many.",
      "es": "Es común, pero los gatos y el veneno para ratas matan a muchos."
    },
    "help": {
      "en": [
        "Keep cats indoors.",
        "Don't use rat poison outdoors.",
        "Leave some messy plants and vines in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro.",
        "No uses veneno para ratas afuera.",
        "Deja algunas plantas y bejucos silvestres en tu jardín."
      ]
    },
    "funFact": {
      "en": "Unlike the bigger opossums, mouse opossum moms don't have a full pouch: the babies just hang on to her belly.",
      "es": "A diferencia de los zorros grandes, la mamá zorricí no tiene una bolsa completa: las crías se agarran de su panza."
    },
    "wiki": "Mexican_mouse_opossum"
  },
  {
    "id": "thomass-shaggy-bat",
    "group": "mammal",
    "emoji": "🦇",
    "scientific": "Centronycteris centralis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Thomas's Shaggy Bat",
      "es": "Murciélago greñudo"
    },
    "summary": {
      "en": "A small bat with long, messy, golden-brown fur, like it just woke up! It hunts insects slowly along forest trails.",
      "es": "¡Un murciélago pequeño con pelo largo, despeinado y café dorado, como si se acabara de despertar! Caza insectos despacio por los senderos del bosque."
    },
    "where": {
      "en": "Lowland and middle-elevation forests, mostly on the Caribbean side and in the south Pacific.",
      "es": "Bosques de tierras bajas y medias, sobre todo en el lado caribe y el Pacífico sur."
    },
    "threats": {
      "en": "It's rarely seen and little is known about it. Forest loss is the main danger.",
      "es": "Casi nunca se ve y se sabe poco de él. La pérdida de bosque es el principal peligro."
    },
    "help": {
      "en": [
        "Protect old forest.",
        "Share photos of unusual bats on iNaturalist to help scientists.",
        "Never touch bats."
      ],
      "es": [
        "Protege el bosque viejo.",
        "Comparte fotos de murciélagos raros en iNaturalist para ayudar a los científicos.",
        "Nunca toques murciélagos."
      ]
    },
    "funFact": {
      "en": "It starts hunting before it's fully dark, so lucky hikers sometimes see it fluttering at sunset.",
      "es": "Empieza a cazar antes de que oscurezca del todo, así que los caminantes con suerte a veces lo ven revoloteando al atardecer."
    },
    "wiki": "Thomas's_shaggy_bat"
  },
  {
    "id": "great-green-macaw",
    "group": "bird",
    "emoji": "🦜",
    "scientific": "Ara ambiguus",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Great Green Macaw",
      "es": "Lapa Verde"
    },
    "summary": {
      "en": "A big, bright green parrot with a red forehead and blue wing tips. It is one of Costa Rica's rarest birds.",
      "es": "Un loro grande y verde brillante, con la frente roja y las puntas de las alas azules. Es una de las aves más raras de Costa Rica."
    },
    "where": {
      "en": "The northern Caribbean lowlands, around Maquenque and Sarapiquí.",
      "es": "Las llanuras del Caribe norte, alrededor de Maquenque y Sarapiquí."
    },
    "threats": {
      "en": "It depends on the almendro tree for food and nests, and many of these trees were cut down. Chicks are also stolen for the pet trade.",
      "es": "Depende del árbol de almendro para comer y anidar, y muchos de esos árboles fueron talados. Además, roban pichones para venderlos como mascotas."
    },
    "help": {
      "en": [
        "Never buy a wild parrot or macaw as a pet.",
        "Support projects that plant almendro trees.",
        "Report anyone selling wild birds to SINAC, Costa Rica's park service."
      ],
      "es": [
        "Nunca compres un loro o lapa silvestre como mascota.",
        "Apoya proyectos que siembran árboles de almendro.",
        "Denuncia ante el SINAC a quien venda aves silvestres."
      ]
    },
    "funFact": {
      "en": "Great green macaw pairs stay together and share the work of raising their chicks.",
      "es": "Las parejas de lapa verde se mantienen juntas y comparten el trabajo de criar a sus pichones."
    },
    "wiki": "Great_green_macaw",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/331568941/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/331568941/large.jpeg",
      "author": "Millie Basden",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/331568941",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "scarlet-macaw",
    "group": "bird",
    "emoji": "🦜",
    "scientific": "Ara macao",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Scarlet Macaw",
      "es": "Lapa Roja"
    },
    "statusNote": {
      "en": "Not threatened worldwide, but it disappeared from much of Costa Rica. Protection is helping it come back: a real success story!",
      "es": "No está amenazada a nivel mundial, pero desapareció de gran parte de Costa Rica. La protección la está ayudando a regresar: ¡una historia de éxito!"
    },
    "summary": {
      "en": "A rainbow-colored parrot with red, yellow and blue feathers and a loud, happy squawk.",
      "es": "Un loro de colores de arcoíris, con plumas rojas, amarillas y azules, y un graznido fuerte y alegre."
    },
    "where": {
      "en": "Carara National Park, the Osa Peninsula and the central Pacific coast.",
      "es": "El Parque Nacional Carara, la península de Osa y el Pacífico central."
    },
    "threats": {
      "en": "In the past, many were taken for the pet trade and their forests were cut down.",
      "es": "En el pasado, muchas fueron capturadas para venderlas como mascotas y sus bosques fueron talados."
    },
    "help": {
      "en": [
        "Never buy a wild parrot as a pet.",
        "Don't feed wild macaws; human food can make them sick.",
        "Visit and support rescue centers that release macaws back into the wild."
      ],
      "es": [
        "Nunca compres un loro silvestre como mascota.",
        "No alimentes a las lapas silvestres; la comida humana puede enfermarlas.",
        "Visita y apoya centros de rescate que liberan lapas a la naturaleza."
      ]
    },
    "funFact": {
      "en": "Scarlet macaws can live for decades and usually stay with the same partner.",
      "es": "Las lapas rojas pueden vivir por décadas y suelen quedarse con la misma pareja."
    },
    "wiki": "Scarlet_macaw",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/395848909/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/395848909/large.jpeg",
      "author": "Cricket Raspet",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/395848909",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "mangrove-hummingbird",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Amazilia boucardi",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Mangrove Hummingbird",
      "es": "Colibrí de Manglar"
    },
    "summary": {
      "en": "A green hummingbird found only in Costa Rica.",
      "es": "Un colibrí verde que solo existe en Costa Rica."
    },
    "where": {
      "en": "Pacific mangroves, like the Gulf of Nicoya and Térraba-Sierpe.",
      "es": "Manglares del Pacífico, como el golfo de Nicoya y Térraba-Sierpe."
    },
    "threats": {
      "en": "Mangroves cut down for shrimp farms, salt ponds and buildings.",
      "es": "La tala de manglares para camaroneras, salineras y construcciones."
    },
    "help": {
      "en": [
        "Plant native flowers in your garden.",
        "Avoid pesticides.",
        "Support forest and mangrove protection."
      ],
      "es": [
        "Siembra flores nativas en tu jardín.",
        "Evita los plaguicidas.",
        "Apoya la protección de bosques y manglares."
      ]
    },
    "funFact": {
      "en": "It drinks nectar mostly from the flowers of a special mangrove tree, the tea mangrove.",
      "es": "Toma néctar sobre todo de las flores de un manglar especial, el mangle piñuela."
    },
    "wiki": "Amazilia_boucardi",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/311298/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/311298/large.jpg",
      "author": "David A. Rodríguez Arias",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/311298",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "guanacaste-hummingbird",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Amazilia alfaroana",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Guanacaste Hummingbird",
      "es": "Colibrí de Guanacaste"
    },
    "summary": {
      "en": "A mystery hummingbird known from a single specimen collected more than 100 years ago.",
      "es": "Un colibrí misterioso, conocido por un solo ejemplar recolectado hace más de 100 años."
    },
    "where": {
      "en": "Northern Guanacaste, near Miravalles Volcano.",
      "es": "El norte de Guanacaste, cerca del volcán Miravalles."
    },
    "threats": {
      "en": "No one knows if it still exists: scientists have never seen it alive.",
      "es": "Nadie sabe si todavía existe: los científicos nunca lo han visto vivo."
    },
    "help": {
      "en": [
        "Birdwatchers in Guanacaste: photograph any unusual hummingbird and report it on eBird.",
        "Support forest protection around Miravalles and Rincón de la Vieja."
      ],
      "es": [
        "Observadores de aves en Guanacaste: fotografíen cualquier colibrí extraño y repórtenlo en eBird.",
        "Apoya la protección de los bosques de Miravalles y Rincón de la Vieja."
      ]
    },
    "funFact": {
      "en": "Some scientists wonder if it was really a hybrid of two other hummingbirds!",
      "es": "¡Algunos científicos se preguntan si en realidad era un híbrido de otros dos colibríes!"
    },
    "wiki": "Amazilia_alfaroana",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/231184498/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/231184498/large.jpg",
      "author": "Christoph Moning",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/231184498",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "turquoise-cotinga",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Cotinga ridgwayi",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Turquoise Cotinga",
      "es": "Cotinga Turquesa"
    },
    "summary": {
      "en": "A dazzling turquoise-blue bird with a purple throat.",
      "es": "Un ave de un azul turquesa deslumbrante con la garganta morada."
    },
    "where": {
      "en": "The southern Pacific: the Osa Peninsula, Carara and the Fila Costeña.",
      "es": "El Pacífico sur: la península de Osa, Carara y la Fila Costeña."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "Males shine turquoise; females are brown and spotted so they can hide on the nest.",
      "es": "Los machos brillan en turquesa; las hembras son cafés y moteadas para esconderse en el nido."
    },
    "wiki": "Cotinga_ridgwayi",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/411808722/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/411808722/large.jpeg",
      "author": "Anthony Mora Aguilar",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/411808722",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "yellow-billed-cotinga",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Carpodectes antoniae",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Yellow-billed Cotinga",
      "es": "Cotinga Piquiamarilla"
    },
    "summary": {
      "en": "A snow-white bird with a yellow bill that lives near mangroves.",
      "es": "Un ave blanca como la nieve, de pico amarillo, que vive cerca de los manglares."
    },
    "where": {
      "en": "Mangroves and forests of the southern Pacific, like Térraba-Sierpe.",
      "es": "Manglares y bosques del Pacífico sur, como Térraba-Sierpe."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "From far away, males look like white balls sitting in the treetops.",
      "es": "De lejos, los machos parecen bolitas blancas en las copas de los árboles."
    },
    "wiki": "Carpodectes_antoniae",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/13718239/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/13718239/large.jpeg",
      "author": "Reuven Martin",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/13718239",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "three-wattled-bellbird",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Procnias tricarunculatus",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Three-wattled Bellbird",
      "es": "Pájaro Campana"
    },
    "summary": {
      "en": "A brown-and-white bird with three worm-like wattles hanging from its beak.",
      "es": "Un ave café y blanca con tres carnosidades como gusanitos colgando del pico."
    },
    "where": {
      "en": "Monteverde and other cloud forests; it travels up and down the mountains with the seasons.",
      "es": "Monteverde y otros bosques nubosos; sube y baja las montañas según la época."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "Its loud 'BONK!' call can be heard from far across the valley.",
      "es": "Su fuerte llamado '¡BONK!' se escucha desde el otro lado del valle."
    },
    "wiki": "Procnias_tricarunculatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/528285529/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/528285529/large.jpg",
      "author": "Steph Brulot-Sawchyn",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/528285529",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "bare-necked-umbrellabird",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Cephalopterus glabricollis",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Bare-necked Umbrellabird",
      "es": "Pájaro Sombrilla"
    },
    "summary": {
      "en": "A black bird with an umbrella-shaped crest and a bright red throat sac.",
      "es": "Un ave negra con una cresta en forma de sombrilla y una bolsa roja brillante en la garganta."
    },
    "where": {
      "en": "Caribbean slopes: it nests in the mountains and moves down to the lowlands.",
      "es": "La vertiente del Caribe: anida en las montañas y baja a las tierras bajas."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "Males puff up their red throat sac like a balloon to impress females.",
      "es": "Los machos inflan su bolsa roja como un globo para impresionar a las hembras."
    },
    "wiki": "Cephalopterus_glabricollis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/468360633/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/468360633/large.jpg",
      "author": "Elizabeth Axley",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/468360633",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "great-curassow",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Crax rubra",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Great Curassow",
      "es": "Pavón"
    },
    "summary": {
      "en": "A big, turkey-like bird. Males are black with a curly crest and a yellow knob on the beak.",
      "es": "Un ave grande parecida a un pavo. Los machos son negros, con cresta rizada y una bolita amarilla en el pico."
    },
    "where": {
      "en": "Big forests like Corcovado and Santa Rosa.",
      "es": "Bosques grandes como Corcovado y Santa Rosa."
    },
    "threats": {
      "en": "Hunting and forest loss.",
      "es": "La cacería y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "Curassows spend most of their time walking on the forest floor looking for fruit.",
      "es": "Los pavones pasan casi todo el tiempo caminando en el suelo del bosque buscando frutas."
    },
    "wiki": "Crax_rubra",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/110501089/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/110501089/large.jpg",
      "author": "Morten Ross",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/110501089",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "harpy-eagle",
    "group": "bird",
    "emoji": "🦅",
    "scientific": "Harpia harpyja",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Harpy Eagle",
      "es": "Águila Arpía"
    },
    "statusNote": {
      "en": "Very rare in Costa Rica today.",
      "es": "Muy rara en Costa Rica hoy en día."
    },
    "summary": {
      "en": "One of the most powerful eagles in the world, with huge claws.",
      "es": "Una de las águilas más poderosas del mundo, con garras enormes."
    },
    "where": {
      "en": "Almost gone from Costa Rica; rare sightings in remote forests near Panama.",
      "es": "Casi desaparecida de Costa Rica; hay avistamientos raros en bosques remotos cerca de Panamá."
    },
    "threats": {
      "en": "Forest loss, and people who shoot or poison birds of prey.",
      "es": "La pérdida de bosque y las personas que disparan o envenenan a las aves rapaces."
    },
    "help": {
      "en": [
        "Never shoot or harm birds of prey: they keep nature in balance.",
        "Support big protected forests.",
        "Take injured raptors to a wildlife rescue center."
      ],
      "es": [
        "Nunca dispares ni hagas daño a las aves rapaces: mantienen el equilibrio de la naturaleza.",
        "Apoya los grandes bosques protegidos.",
        "Lleva a las rapaces heridas a un centro de rescate."
      ]
    },
    "funFact": {
      "en": "It snatches sloths and monkeys right out of the treetops.",
      "es": "Atrapa perezosos y monos directamente de las copas de los árboles."
    },
    "wiki": "Harpia_harpyja",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/447088675/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/447088675/large.jpeg",
      "author": "Christoph Moning",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/447088675",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "solitary-eagle",
    "group": "bird",
    "emoji": "🦅",
    "scientific": "Buteogallus solitarius",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Solitary Eagle",
      "es": "Águila Solitaria"
    },
    "summary": {
      "en": "A large, dark slate-gray eagle of the mountains.",
      "es": "Un águila grande, gris oscura, de las montañas."
    },
    "where": {
      "en": "Remote mountain forests, like the Talamanca range.",
      "es": "Bosques remotos de montaña, como la cordillera de Talamanca."
    },
    "threats": {
      "en": "Forest loss, and people who shoot or poison birds of prey.",
      "es": "La pérdida de bosque y las personas que disparan o envenenan a las aves rapaces."
    },
    "help": {
      "en": [
        "Never shoot or harm birds of prey: they keep nature in balance.",
        "Support big protected forests.",
        "Take injured raptors to a wildlife rescue center."
      ],
      "es": [
        "Nunca dispares ni hagas daño a las aves rapaces: mantienen el equilibrio de la naturaleza.",
        "Apoya los grandes bosques protegidos.",
        "Lleva a las rapaces heridas a un centro de rescate."
      ]
    },
    "funFact": {
      "en": "It's so rare that many birdwatchers never see one in their whole life.",
      "es": "Es tan rara que muchos observadores de aves nunca ven una en toda su vida."
    },
    "wiki": "Buteogallus_solitarius",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/356691261/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/356691261/large.jpg",
      "author": "Ryan F. Mandelbaum",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/356691261",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "crested-eagle",
    "group": "bird",
    "emoji": "🦅",
    "scientific": "Morphnus guianensis",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Crested Eagle",
      "es": "Águila Crestada"
    },
    "summary": {
      "en": "A large eagle with a tall crest, cousin of the harpy eagle.",
      "es": "Un águila grande con una cresta alta, prima del águila arpía."
    },
    "where": {
      "en": "Very rare, in remote lowland forests.",
      "es": "Muy rara, en bosques bajos y remotos."
    },
    "threats": {
      "en": "Forest loss, and people who shoot or poison birds of prey.",
      "es": "La pérdida de bosque y las personas que disparan o envenenan a las aves rapaces."
    },
    "help": {
      "en": [
        "Never shoot or harm birds of prey: they keep nature in balance.",
        "Support big protected forests.",
        "Take injured raptors to a wildlife rescue center."
      ],
      "es": [
        "Nunca dispares ni hagas daño a las aves rapaces: mantienen el equilibrio de la naturaleza.",
        "Apoya los grandes bosques protegidos.",
        "Lleva a las rapaces heridas a un centro de rescate."
      ]
    },
    "funFact": {
      "en": "It's smaller than the harpy, but still strong enough to hunt monkeys and snakes.",
      "es": "Es más pequeña que la arpía, pero igual de fuerte para cazar monos y serpientes."
    },
    "wiki": "Morphnus_guianensis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/137644696/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/137644696/large.jpg",
      "author": "NINA WENÓLI",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/137644696",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "ornate-hawk-eagle",
    "group": "bird",
    "emoji": "🦅",
    "scientific": "Spizaetus ornatus",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Ornate Hawk-Eagle",
      "es": "Águila Penachuda"
    },
    "summary": {
      "en": "A beautiful eagle with an orange neck, a striped belly and a pointed crest.",
      "es": "Un águila hermosa con el cuello anaranjado, el pecho rayado y una cresta puntiaguda."
    },
    "where": {
      "en": "Large forests like Corcovado and Tortuguero.",
      "es": "Bosques grandes como Corcovado y Tortuguero."
    },
    "threats": {
      "en": "Forest loss, and people who shoot or poison birds of prey.",
      "es": "La pérdida de bosque y las personas que disparan o envenenan a las aves rapaces."
    },
    "help": {
      "en": [
        "Never shoot or harm birds of prey: they keep nature in balance.",
        "Support big protected forests.",
        "Take injured raptors to a wildlife rescue center."
      ],
      "es": [
        "Nunca dispares ni hagas daño a las aves rapaces: mantienen el equilibrio de la naturaleza.",
        "Apoya los grandes bosques protegidos.",
        "Lleva a las rapaces heridas a un centro de rescate."
      ]
    },
    "funFact": {
      "en": "It raises its crest like a crown when it gets excited.",
      "es": "Levanta la cresta como una corona cuando se emociona."
    },
    "wiki": "Spizaetus_ornatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/178209306/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/178209306/large.jpg",
      "author": "Trevor Van Loon",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/178209306",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "yellow-naped-parrot",
    "group": "bird",
    "emoji": "🦜",
    "scientific": "Amazona auropalliata",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Yellow-naped Parrot",
      "es": "Loro Nuca Amarilla"
    },
    "summary": {
      "en": "A green parrot with a yellow patch on the back of its neck.",
      "es": "Un loro verde con una mancha amarilla en la nuca."
    },
    "where": {
      "en": "The dry forests of Guanacaste.",
      "es": "Los bosques secos de Guanacaste."
    },
    "threats": {
      "en": "Chicks are stolen for the pet trade, and the big trees they nest in are cut down.",
      "es": "Roban pichones para venderlos como mascotas y talan los árboles grandes donde anidan."
    },
    "help": {
      "en": [
        "Never buy a wild parrot as a pet.",
        "Report anyone selling wild birds to SINAC.",
        "Support nest-protection and reforestation projects."
      ],
      "es": [
        "Nunca compres un loro silvestre como mascota.",
        "Denuncia ante el SINAC a quien venda aves silvestres.",
        "Apoya proyectos que protegen nidos y reforestan."
      ]
    },
    "funFact": {
      "en": "It's one of the best 'talkers' among parrots, which sadly makes it a target for poachers.",
      "es": "Es de los loros que mejor 'hablan', y por eso, tristemente, lo buscan los cazadores ilegales."
    },
    "wiki": "Amazona_auropalliata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/267252787/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/267252787/large.jpeg",
      "author": "er-birds",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/267252787",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "black-cheeked-ant-tanager",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Habia atrimaxillaris",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Black-cheeked Ant-Tanager",
      "es": "Tangara Hormiguera Carinegra"
    },
    "summary": {
      "en": "A dark bird with a pinkish-red throat, found only in Costa Rica.",
      "es": "Un ave oscura con la garganta rojiza, que solo existe en Costa Rica."
    },
    "where": {
      "en": "Only around the Osa Peninsula and Golfo Dulce.",
      "es": "Solo alrededor de la península de Osa y el golfo Dulce."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "It follows army ant swarms to catch the insects trying to escape.",
      "es": "Sigue a las hormigas arrieras para atrapar los insectos que huyen."
    },
    "wiki": "Habia_atrimaxillaris",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/348771991/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/348771991/large.jpg",
      "author": "Ken-ichi Ueda",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/348771991",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "agami-heron",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Agamia agami",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Agami Heron",
      "es": "Garza Agamí"
    },
    "summary": {
      "en": "A shy heron with chestnut, blue and silver feathers and a very long bill.",
      "es": "Una garza tímida con plumas castañas, azules y plateadas, y un pico muy largo."
    },
    "where": {
      "en": "Shady rivers and swamps, like Tortuguero and Caño Negro.",
      "es": "Ríos sombreados y pantanos, como Tortuguero y Caño Negro."
    },
    "threats": {
      "en": "Wetlands are drained for farms, and rivers get polluted.",
      "es": "Se secan humedales para hacer fincas y los ríos se contaminan."
    },
    "help": {
      "en": [
        "Support wetlands like Palo Verde and Caño Negro.",
        "Keep your distance from nesting colonies.",
        "Use fewer pesticides near water."
      ],
      "es": [
        "Apoya humedales como Palo Verde y Caño Negro.",
        "Mantén distancia de las colonias de anidación.",
        "Usa menos plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "It's so shy that it's one of the hardest herons to see.",
      "es": "Es tan tímida que es una de las garzas más difíciles de ver."
    },
    "wiki": "Agamia_agami",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/424902312/medium.png",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/424902312/large.png",
      "author": "Dean Hester",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/424902312",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "galapagos-petrel",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Pterodroma phaeopygia",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Galápagos Petrel",
      "es": "Petrel de Galápagos"
    },
    "summary": {
      "en": "A seabird that nests in the Galápagos and feeds in the ocean off Costa Rica.",
      "es": "Un ave marina que anida en Galápagos y se alimenta en el mar frente a Costa Rica."
    },
    "where": {
      "en": "The open Pacific Ocean, including around Cocos Island.",
      "es": "El océano Pacífico abierto, incluso alrededor de la Isla del Coco."
    },
    "threats": {
      "en": "Plastic in the ocean, fishing lines and hooks, and predators brought to its nesting islands.",
      "es": "El plástico en el mar, las cuerdas y anzuelos de pesca, y los depredadores llevados a sus islas de anidación."
    },
    "help": {
      "en": [
        "Use less plastic.",
        "Never leave fishing line or hooks behind.",
        "Support marine protected areas."
      ],
      "es": [
        "Usa menos plástico.",
        "Nunca dejes cuerdas ni anzuelos de pesca tirados.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "It can fly enormous distances over the ocean without landing.",
      "es": "Puede volar distancias enormes sobre el mar sin posarse."
    },
    "wiki": "Pterodroma_phaeopygia",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/64239044/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/64239044/large.jpg",
      "author": "William Stephens",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/64239044",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "pink-footed-shearwater",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Ardenna creatopus",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Pink-footed Shearwater",
      "es": "Pardela Patirrosada"
    },
    "summary": {
      "en": "A big brown seabird with pink feet that nests on islands off Chile.",
      "es": "Un ave marina grande y café, de patas rosadas, que anida en islas de Chile."
    },
    "where": {
      "en": "Passes through the Pacific waters off Costa Rica.",
      "es": "Pasa por las aguas del Pacífico frente a Costa Rica."
    },
    "threats": {
      "en": "Plastic in the ocean, fishing lines and hooks, and predators brought to its nesting islands.",
      "es": "El plástico en el mar, las cuerdas y anzuelos de pesca, y los depredadores llevados a sus islas de anidación."
    },
    "help": {
      "en": [
        "Use less plastic.",
        "Never leave fishing line or hooks behind.",
        "Support marine protected areas."
      ],
      "es": [
        "Usa menos plástico.",
        "Nunca dejes cuerdas ni anzuelos de pesca tirados.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Every year it flies from Chile to North America and back.",
      "es": "Cada año vuela desde Chile hasta Norteamérica y regresa."
    },
    "wiki": "Ardenna_creatopus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/444278538/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/444278538/large.jpeg",
      "author": "Charlotte Kirchner",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/444278538",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "cocos-finch",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Pinaroloxias inornata",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Cocos Finch",
      "es": "Pinzón de la Isla del Coco"
    },
    "summary": {
      "en": "The only one of 'Darwin's finches' that lives outside the Galápagos.",
      "es": "El único de los 'pinzones de Darwin' que vive fuera de Galápagos."
    },
    "where": {
      "en": "Only on Cocos Island.",
      "es": "Solo en la Isla del Coco."
    },
    "threats": {
      "en": "Rats, cats, pigs and deer that people brought to Cocos Island damage its home.",
      "es": "Ratas, gatos, cerdos y venados que la gente llevó a la Isla del Coco dañan su hogar."
    },
    "help": {
      "en": [
        "Support Cocos Island National Park.",
        "Never bring animals or plants to islands.",
        "Learn about how islands protect unique species."
      ],
      "es": [
        "Apoya el Parque Nacional Isla del Coco.",
        "Nunca lleves animales ni plantas a las islas.",
        "Aprende cómo las islas protegen especies únicas."
      ]
    },
    "funFact": {
      "en": "Darwin's finches helped scientists understand how species change over time.",
      "es": "Los pinzones de Darwin ayudaron a entender cómo cambian las especies con el tiempo."
    },
    "wiki": "Pinaroloxias_inornata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/425674055/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/425674055/large.jpeg",
      "author": "mikazilla",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/425674055",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "cocos-cuckoo",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Coccyzus ferrugineus",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Cocos Cuckoo",
      "es": "Cuclillo de la Isla del Coco"
    },
    "summary": {
      "en": "A brown cuckoo found only on Cocos Island.",
      "es": "Un cuclillo café que solo vive en la Isla del Coco."
    },
    "where": {
      "en": "Only on Cocos Island.",
      "es": "Solo en la Isla del Coco."
    },
    "threats": {
      "en": "Rats, cats, pigs and deer that people brought to Cocos Island damage its home.",
      "es": "Ratas, gatos, cerdos y venados que la gente llevó a la Isla del Coco dañan su hogar."
    },
    "help": {
      "en": [
        "Support Cocos Island National Park.",
        "Never bring animals or plants to islands.",
        "Learn about how islands protect unique species."
      ],
      "es": [
        "Apoya el Parque Nacional Isla del Coco.",
        "Nunca lleves animales ni plantas a las islas.",
        "Aprende cómo las islas protegen especies únicas."
      ]
    },
    "funFact": {
      "en": "It hunts caterpillars and insects in the island's forests.",
      "es": "Caza orugas e insectos en los bosques de la isla."
    },
    "wiki": "Coccyzus_ferrugineus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/196066305/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/196066305/large.jpeg",
      "author": "Oliver Komar",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/196066305",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "cocos-flycatcher",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Nesotriccus ridgwayi",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Cocos Flycatcher",
      "es": "Mosquerito de la Isla del Coco"
    },
    "summary": {
      "en": "A tiny, plain flycatcher found only on Cocos Island.",
      "es": "Un mosquerito pequeño y sencillo que solo vive en la Isla del Coco."
    },
    "where": {
      "en": "Only on Cocos Island.",
      "es": "Solo en la Isla del Coco."
    },
    "threats": {
      "en": "Rats, cats, pigs and deer that people brought to Cocos Island damage its home.",
      "es": "Ratas, gatos, cerdos y venados que la gente llevó a la Isla del Coco dañan su hogar."
    },
    "help": {
      "en": [
        "Support Cocos Island National Park.",
        "Never bring animals or plants to islands.",
        "Learn about how islands protect unique species."
      ],
      "es": [
        "Apoya el Parque Nacional Isla del Coco.",
        "Nunca lleves animales ni plantas a las islas.",
        "Aprende cómo las islas protegen especies únicas."
      ]
    },
    "funFact": {
      "en": "It's tiny, but it's one of the island's very few native land birds.",
      "es": "Es pequeñito, pero es una de las pocas aves terrestres nativas de la isla."
    },
    "wiki": "Nesotriccus_ridgwayi",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/132039438/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/132039438/large.jpg",
      "author": "Jan Axel Cubilla Rodríguez",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/132039438",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "yellow-throated-toucan",
    "group": "bird",
    "emoji": "🦜",
    "scientific": "Ramphastos ambiguus",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Yellow-throated Toucan",
      "es": "Tucán Dios-te-dé"
    },
    "summary": {
      "en": "A large black toucan with a yellow throat and a two-colored bill.",
      "es": "Un tucán grande y negro con la garganta amarilla y el pico de dos colores."
    },
    "where": {
      "en": "Lowland forests on both coasts.",
      "es": "Bosques bajos de ambas costas."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "In Costa Rica it's called 'Dios-te-dé' because its call sounds like those words.",
      "es": "En Costa Rica le dicen 'Dios-te-dé' porque su canto suena como esas palabras."
    },
    "wiki": "Ramphastos_ambiguus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/110613335/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/110613335/large.jpg",
      "author": "Morten Ross",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/110613335",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "keel-billed-motmot",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Electron carinatum",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Keel-billed Motmot",
      "es": "Momoto Piquiquillado"
    },
    "summary": {
      "en": "A green motmot with a rusty forehead and a wide, keeled bill.",
      "es": "Un momoto verde con la frente rojiza y un pico ancho con quilla."
    },
    "where": {
      "en": "Caribbean foothills; it's rare.",
      "es": "Las faldas de las montañas del Caribe; es raro."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "Motmots swing their tails back and forth like a clock's pendulum.",
      "es": "Los momotos mueven la cola de lado a lado como el péndulo de un reloj."
    },
    "wiki": "Electron_carinatum",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/465085588/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/465085588/large.jpg",
      "author": "Elizabeth Axley",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/465085588",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "rufous-vented-ground-cuckoo",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Neomorphus geoffroyi",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Rufous-vented Ground-Cuckoo",
      "es": "Cuco Hormiguero"
    },
    "summary": {
      "en": "A big cuckoo that runs on the forest floor, following army ants and peccaries.",
      "es": "Un cuco grande que corre por el suelo del bosque siguiendo hormigas arrieras y chanchos de monte."
    },
    "where": {
      "en": "Remote rainforests.",
      "es": "Bosques lluviosos remotos."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "It snaps its bill loudly, a sound that sometimes gives it away.",
      "es": "Truena el pico con fuerza, un sonido que a veces lo delata."
    },
    "wiki": "Neomorphus_geoffroyi",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/634705502/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/634705502/large.jpg",
      "author": "er-birds",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/634705502",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "red-fronted-parrotlet",
    "group": "bird",
    "emoji": "🦜",
    "scientific": "Touit costaricensis",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Red-fronted Parrotlet",
      "es": "Periquito Frentirrojo"
    },
    "summary": {
      "en": "A small green parrot with a red face, living in the mountains of Costa Rica and Panama.",
      "es": "Un loro pequeño y verde, de cara roja, que vive en las montañas de Costa Rica y Panamá."
    },
    "where": {
      "en": "Cloud forests of the Central and Talamanca mountains.",
      "es": "Bosques nubosos de la cordillera Central y Talamanca."
    },
    "threats": {
      "en": "Chicks are stolen for the pet trade, and the big trees they nest in are cut down.",
      "es": "Roban pichones para venderlos como mascotas y talan los árboles grandes donde anidan."
    },
    "help": {
      "en": [
        "Never buy a wild parrot as a pet.",
        "Report anyone selling wild birds to SINAC.",
        "Support nest-protection and reforestation projects."
      ],
      "es": [
        "Nunca compres un loro silvestre como mascota.",
        "Denuncia ante el SINAC a quien venda aves silvestres.",
        "Apoya proyectos que protegen nidos y reforestan."
      ]
    },
    "funFact": {
      "en": "It moves up and down the mountains with the seasons, following fruit.",
      "es": "Sube y baja las montañas según la época, siguiendo las frutas."
    },
    "wiki": "Touit_costaricensis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/722302079/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/722302079/large.jpg",
      "author": "Roger A. Morales-Flores",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/722302079",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "bairds-trogon",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Trogon bairdii",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Baird's Trogon",
      "es": "Trogón de Baird"
    },
    "summary": {
      "en": "A trogon with a red belly, a blue head and a green back.",
      "es": "Un trogón con el pecho rojo, la cabeza azul y la espalda verde."
    },
    "where": {
      "en": "Southern Pacific lowland forests, like Osa and Carara.",
      "es": "Bosques bajos del Pacífico sur, como Osa y Carara."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "Most of the world's Baird's trogons live in Costa Rica.",
      "es": "La mayoría de los trogones de Baird del mundo viven en Costa Rica."
    },
    "wiki": "Trogon_bairdii",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/357075190/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/357075190/large.jpeg",
      "author": "Alina Martin",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/357075190",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "resplendent-quetzal",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Pharomachrus mocinno",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Resplendent Quetzal",
      "es": "Quetzal"
    },
    "summary": {
      "en": "A shimmering green bird with a red belly. Males have tail streamers longer than their body.",
      "es": "Un ave verde brillante con el pecho rojo. Los machos tienen plumas en la cola más largas que su cuerpo."
    },
    "where": {
      "en": "Cloud forests like Monteverde and San Gerardo de Dota.",
      "es": "Bosques nubosos como Monteverde y San Gerardo de Dota."
    },
    "threats": {
      "en": "Cloud forest loss and climate change.",
      "es": "La pérdida del bosque nuboso y el cambio climático."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "Quetzals swallow wild avocados whole, then spit out the seed.",
      "es": "Los quetzales se tragan enteros los aguacatillos y luego escupen la semilla."
    },
    "wiki": "Pharomachrus_mocinno",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/111321224/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/111321224/large.jpg",
      "author": "Morten Ross",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/111321224",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "great-tinamou",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Tinamus major",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Great Tinamou",
      "es": "Gongolona"
    },
    "summary": {
      "en": "A round, chicken-like bird of the forest floor with a haunting whistle.",
      "es": "Un ave redonda parecida a una gallina, que vive en el suelo del bosque y tiene un silbido misterioso."
    },
    "where": {
      "en": "Lowland and foothill forests.",
      "es": "Bosques bajos y de las faldas de las montañas."
    },
    "threats": {
      "en": "Hunting and forest loss.",
      "es": "La cacería y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "The father sits on the shiny blue eggs and raises the chicks alone.",
      "es": "El papá empolla los brillantes huevos azules y cría solo a los pichones."
    },
    "wiki": "Tinamus_major",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/733008182/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/733008182/large.jpg",
      "author": "Tom Field",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/733008182",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "black-guan",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Chamaepetes unicolor",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Black Guan",
      "es": "Pava Negra"
    },
    "summary": {
      "en": "A glossy black bird with blue face skin and red eyes, found only in Costa Rica and western Panama.",
      "es": "Un ave negra brillante con la cara azul y los ojos rojos, que solo vive en Costa Rica y el oeste de Panamá."
    },
    "where": {
      "en": "Highland cloud forests.",
      "es": "Bosques nubosos de altura."
    },
    "threats": {
      "en": "Hunting and cloud forest loss.",
      "es": "La cacería y la pérdida del bosque nuboso."
    },
    "help": {
      "en": [
        "Drive slowly in forest areas.",
        "Never buy wild-animal meat.",
        "Keep dogs on a leash near forests."
      ],
      "es": [
        "Maneja despacio en zonas de bosque.",
        "Nunca compres carne de animales silvestres.",
        "Mantén a los perros con correa cerca del bosque."
      ]
    },
    "funFact": {
      "en": "Its wings make a crackling sound when it flies in courtship.",
      "es": "Sus alas hacen un ruido como de crujido cuando vuela para cortejar."
    },
    "wiki": "Chamaepetes_unicolor",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/463610478/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/463610478/large.jpeg",
      "author": "Rob Foster",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/463610478",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "golden-winged-warbler",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Vermivora chrysoptera",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Golden-winged Warbler",
      "es": "Reinita Alidorada"
    },
    "summary": {
      "en": "A small gray songbird with golden wing patches that comes here from North America every winter.",
      "es": "Un pajarito gris con manchas doradas en las alas que llega desde Norteamérica cada invierno."
    },
    "where": {
      "en": "Winters in mountain forests and forest edges.",
      "es": "Pasa el invierno en bosques de montaña y orillas de bosque."
    },
    "threats": {
      "en": "It loses forest both here and where it spends the summer, and bright city lights confuse it during migration.",
      "es": "Pierde bosque aquí y donde pasa el verano, y las luces de las ciudades lo confunden durante la migración."
    },
    "help": {
      "en": [
        "Choose shade-grown, bird-friendly coffee.",
        "Keep pet cats indoors.",
        "Turn off unneeded lights at night during migration season."
      ],
      "es": [
        "Escoge café de sombra, amigable con las aves.",
        "Mantén a los gatos dentro de la casa.",
        "Apaga las luces innecesarias de noche en temporada de migración."
      ]
    },
    "funFact": {
      "en": "It weighs about as much as two coins, yet flies thousands of kilometers.",
      "es": "Pesa más o menos lo mismo que dos monedas, pero vuela miles de kilómetros."
    },
    "wiki": "Vermivora_chrysoptera",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/179003779/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/179003779/large.jpg",
      "author": "Trevor Van Loon",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/179003779",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "cerulean-warbler",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Setophaga cerulea",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Cerulean Warbler",
      "es": "Reinita Cerúlea"
    },
    "summary": {
      "en": "A sky-blue songbird that migrates through Costa Rica.",
      "es": "Un pajarito azul cielo que pasa por Costa Rica en su migración."
    },
    "where": {
      "en": "Passes through forests on its way to South America.",
      "es": "Pasa por los bosques en camino a Suramérica."
    },
    "threats": {
      "en": "It loses forest both here and where it spends the summer, and bright city lights confuse it during migration.",
      "es": "Pierde bosque aquí y donde pasa el verano, y las luces de las ciudades lo confunden durante la migración."
    },
    "help": {
      "en": [
        "Choose shade-grown, bird-friendly coffee.",
        "Keep pet cats indoors.",
        "Turn off unneeded lights at night during migration season."
      ],
      "es": [
        "Escoge café de sombra, amigable con las aves.",
        "Mantén a los gatos dentro de la casa.",
        "Apaga las luces innecesarias de noche en temporada de migración."
      ]
    },
    "funFact": {
      "en": "It spends winter in the Andes and summer in North America.",
      "es": "Pasa el invierno en los Andes y el verano en Norteamérica."
    },
    "wiki": "Setophaga_cerulea",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/266107146/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/266107146/large.jpeg",
      "author": "er-birds",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/266107146",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "olive-sided-flycatcher",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Contopus cooperi",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Olive-sided Flycatcher",
      "es": "Pibí Boreal"
    },
    "summary": {
      "en": "A gray flycatcher that sits on tall dead branches to catch insects.",
      "es": "Un mosquero gris que se posa en ramas secas altas para atrapar insectos."
    },
    "where": {
      "en": "Winter visitor to mountain forest edges.",
      "es": "Visitante de invierno en las orillas de los bosques de montaña."
    },
    "threats": {
      "en": "It loses forest both here and where it spends the summer, and bright city lights confuse it during migration.",
      "es": "Pierde bosque aquí y donde pasa el verano, y las luces de las ciudades lo confunden durante la migración."
    },
    "help": {
      "en": [
        "Choose shade-grown, bird-friendly coffee.",
        "Keep pet cats indoors.",
        "Turn off unneeded lights at night during migration season."
      ],
      "es": [
        "Escoge café de sombra, amigable con las aves.",
        "Mantén a los gatos dentro de la casa.",
        "Apaga las luces innecesarias de noche en temporada de migración."
      ]
    },
    "funFact": {
      "en": "It hunts from the very top of dead trees, watching for flying insects.",
      "es": "Caza desde la punta de los árboles secos, vigilando insectos voladores."
    },
    "wiki": "Contopus_cooperi",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/25686805/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/25686805/large.jpg",
      "author": "Ken-ichi Ueda",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/25686805",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "wood-thrush",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Hylocichla mustelina",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Wood Thrush",
      "es": "Zorzal del Bosque"
    },
    "summary": {
      "en": "A brown thrush with a spotted chest and a flute-like song.",
      "es": "Un zorzal café con el pecho moteado y un canto como de flauta."
    },
    "where": {
      "en": "Winters in lowland forests.",
      "es": "Pasa el invierno en bosques bajos."
    },
    "threats": {
      "en": "It loses forest both here and where it spends the summer, and bright city lights confuse it during migration.",
      "es": "Pierde bosque aquí y donde pasa el verano, y las luces de las ciudades lo confunden durante la migración."
    },
    "help": {
      "en": [
        "Choose shade-grown, bird-friendly coffee.",
        "Keep pet cats indoors.",
        "Turn off unneeded lights at night during migration season."
      ],
      "es": [
        "Escoge café de sombra, amigable con las aves.",
        "Mantén a los gatos dentro de la casa.",
        "Apaga las luces innecesarias de noche en temporada de migración."
      ]
    },
    "funFact": {
      "en": "It can sing two notes at the same time!",
      "es": "¡Puede cantar dos notas al mismo tiempo!"
    },
    "wiki": "Hylocichla_mustelina",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/458679292/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/458679292/large.jpg",
      "author": "Dan Vickers",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/458679292",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "mealy-parrot",
    "group": "bird",
    "emoji": "🦜",
    "scientific": "Amazona farinosa",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Mealy Parrot",
      "es": "Loro Verde"
    },
    "summary": {
      "en": "One of the biggest parrots in Costa Rica, green with a dusty, 'floury' look.",
      "es": "Uno de los loros más grandes de Costa Rica, verde y como empolvado de harina."
    },
    "where": {
      "en": "Lowland forests, especially the Caribbean and Osa.",
      "es": "Bosques bajos, sobre todo en el Caribe y Osa."
    },
    "threats": {
      "en": "Chicks are stolen for the pet trade, and the big trees they nest in are cut down.",
      "es": "Roban pichones para venderlos como mascotas y talan los árboles grandes donde anidan."
    },
    "help": {
      "en": [
        "Never buy a wild parrot as a pet.",
        "Report anyone selling wild birds to SINAC.",
        "Support nest-protection and reforestation projects."
      ],
      "es": [
        "Nunca compres un loro silvestre como mascota.",
        "Denuncia ante el SINAC a quien venda aves silvestres.",
        "Apoya proyectos que protegen nidos y reforestan."
      ]
    },
    "funFact": {
      "en": "It's called 'mealy' because its feathers look dusted with flour.",
      "es": "En inglés le dicen 'harinoso' porque sus plumas parecen espolvoreadas con harina."
    },
    "wiki": "Amazona_farinosa",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/542518967/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/542518967/large.jpg",
      "author": "Irene",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/542518967",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "keel-billed-toucan",
    "group": "bird",
    "emoji": "🦜",
    "scientific": "Ramphastos sulfuratus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Keel-billed Toucan",
      "es": "Tucán Pico Iris"
    },
    "summary": {
      "en": "A black toucan with a giant rainbow-colored bill.",
      "es": "Un tucán negro con un pico gigante de colores de arcoíris."
    },
    "where": {
      "en": "Lowland forests, especially on the Caribbean side.",
      "es": "Bosques bajos, sobre todo en el Caribe."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "Its huge bill is very light because it's hollow inside, like a honeycomb.",
      "es": "Su pico enorme es muy liviano porque por dentro es hueco, como un panal."
    },
    "wiki": "Ramphastos_sulfuratus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/445694103/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/445694103/large.jpg",
      "author": "John Matthew Erickson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/445694103",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "fiery-billed-aracari",
    "group": "bird",
    "emoji": "🦜",
    "scientific": "Pteroglossus frantzii",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Fiery-billed Aracari",
      "es": "Cusingo"
    },
    "summary": {
      "en": "A small toucan with a fiery orange-red bill and a red-and-yellow belly.",
      "es": "Un tucán pequeño con el pico rojo anaranjado como fuego y el pecho rojo y amarillo."
    },
    "where": {
      "en": "Only the southern Pacific of Costa Rica and western Panama.",
      "es": "Solo en el Pacífico sur de Costa Rica y el oeste de Panamá."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "Aracaris sleep together in tree holes, folding their tails over their backs.",
      "es": "Los cusingos duermen juntos en huecos de árboles, doblando la cola sobre la espalda."
    },
    "wiki": "Pteroglossus_frantzii",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/38678618/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/38678618/large.jpeg",
      "author": "datadan",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/38678618",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "clay-colored-thrush",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Turdus grayi",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Clay-colored Thrush",
      "es": "Yigüirro"
    },
    "summary": {
      "en": "A plain brown bird that is Costa Rica's national bird!",
      "es": "¡Un ave café sencilla que es el ave nacional de Costa Rica!"
    },
    "where": {
      "en": "Everywhere: gardens, parks, farms and cities.",
      "es": "En todas partes: jardines, parques, fincas y ciudades."
    },
    "threats": {
      "en": "It is not in danger today. Common animals still need healthy habitats to stay common!",
      "es": "Hoy no está en peligro. ¡Los animales comunes también necesitan hábitats sanos para seguir siéndolo!"
    },
    "help": {
      "en": [
        "Plant native trees and flowers.",
        "Keep pet cats indoors.",
        "Put stickers on big windows so birds don't crash into them."
      ],
      "es": [
        "Siembra árboles y flores nativas.",
        "Mantén a los gatos dentro de la casa.",
        "Pon calcomanías en las ventanas grandes para que las aves no choquen."
      ]
    },
    "funFact": {
      "en": "People say its singing announces the start of the rainy season.",
      "es": "Dicen que su canto anuncia el inicio de la época lluviosa."
    },
    "wiki": "Turdus_grayi",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/706975475/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/706975475/large.jpg",
      "author": "Amber M. King",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/706975475",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "turquoise-browed-motmot",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Eumomota superciliosa",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Turquoise-browed Motmot",
      "es": "Momoto Cejiceleste"
    },
    "summary": {
      "en": "A colorful bird with a turquoise eyebrow and a racket-shaped tail.",
      "es": "Un ave colorida con una ceja turquesa y la cola en forma de raqueta."
    },
    "where": {
      "en": "Dry forests and farms of Guanacaste.",
      "es": "Bosques secos y fincas de Guanacaste."
    },
    "threats": {
      "en": "It is not in danger today. Common animals still need healthy habitats to stay common!",
      "es": "Hoy no está en peligro. ¡Los animales comunes también necesitan hábitats sanos para seguir siéndolo!"
    },
    "help": {
      "en": [
        "Plant native trees and flowers.",
        "Keep pet cats indoors.",
        "Put stickers on big windows so birds don't crash into them."
      ],
      "es": [
        "Siembra árboles y flores nativas.",
        "Mantén a los gatos dentro de la casa.",
        "Pon calcomanías en las ventanas grandes para que las aves no choquen."
      ]
    },
    "funFact": {
      "en": "It wags its tail like a pendulum to tell predators 'I see you!'",
      "es": "Mueve la cola como un péndulo para decirle a los depredadores '¡te estoy viendo!'"
    },
    "wiki": "Eumomota_superciliosa",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/396204781/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/396204781/large.jpeg",
      "author": "Dean Hester",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/396204781",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "montezuma-oropendola",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Psarocolius montezuma",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Montezuma Oropendola",
      "es": "Oropéndola de Moctezuma"
    },
    "summary": {
      "en": "A chestnut bird with a yellow tail that weaves long hanging nests.",
      "es": "Un ave castaña de cola amarilla que teje nidos largos que cuelgan."
    },
    "where": {
      "en": "Caribbean lowlands.",
      "es": "Las tierras bajas del Caribe."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "Males bow forward while making a gurgling song that sounds like water.",
      "es": "Los machos se inclinan hacia adelante con un canto que suena como agua."
    },
    "wiki": "Psarocolius_montezuma",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/33134122/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/33134122/large.jpg",
      "author": "Céline",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/33134122",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "king-vulture",
    "group": "bird",
    "emoji": "🦅",
    "scientific": "Sarcoramphus papa",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "King Vulture",
      "es": "Zopilote Rey"
    },
    "summary": {
      "en": "A white vulture with a colorful head of orange, purple and yellow.",
      "es": "Un zopilote blanco con la cabeza de colores: anaranjado, morado y amarillo."
    },
    "where": {
      "en": "Soaring high above big forests like Corcovado.",
      "es": "Planea alto sobre bosques grandes como Corcovado."
    },
    "threats": {
      "en": "Forest loss, and people who shoot or poison birds of prey.",
      "es": "La pérdida de bosque y las personas que disparan o envenenan a las aves rapaces."
    },
    "help": {
      "en": [
        "Never shoot or harm birds of prey: they keep nature in balance.",
        "Support big protected forests.",
        "Take injured raptors to a wildlife rescue center."
      ],
      "es": [
        "Nunca dispares ni hagas daño a las aves rapaces: mantienen el equilibrio de la naturaleza.",
        "Apoya los grandes bosques protegidos.",
        "Lleva a las rapaces heridas a un centro de rescate."
      ]
    },
    "funFact": {
      "en": "Vultures are nature's clean-up crew: by eating dead animals, they stop diseases from spreading.",
      "es": "Los zopilotes son el equipo de limpieza de la naturaleza: al comer animales muertos evitan que se propaguen enfermedades."
    },
    "wiki": "Sarcoramphus_papa",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/709412731/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/709412731/large.jpg",
      "author": "Amber M. King",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/709412731",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "jabiru",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Jabiru mycteria",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Jabiru",
      "es": "Galán sin Ventura"
    },
    "summary": {
      "en": "A giant stork with a black head and a red band on its neck.",
      "es": "Una cigüeña gigante con la cabeza negra y una banda roja en el cuello."
    },
    "where": {
      "en": "Wetlands like Palo Verde and Caño Negro.",
      "es": "Humedales como Palo Verde y Caño Negro."
    },
    "threats": {
      "en": "Wetlands are drained for farms, and rivers get polluted.",
      "es": "Se secan humedales para hacer fincas y los ríos se contaminan."
    },
    "help": {
      "en": [
        "Support wetlands like Palo Verde and Caño Negro.",
        "Keep your distance from nesting colonies.",
        "Use fewer pesticides near water."
      ],
      "es": [
        "Apoya humedales como Palo Verde y Caño Negro.",
        "Mantén distancia de las colonias de anidación.",
        "Usa menos plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "In Costa Rica it's called 'Galán sin ventura': the unlucky gentleman!",
      "es": "En Costa Rica le dicen 'Galán sin ventura': ¡el galán sin suerte!"
    },
    "wiki": "Jabiru_mycteria",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/508495078/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/508495078/large.jpg",
      "author": "Eyder Fonseca Sanchez",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/508495078",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "roseate-spoonbill",
    "group": "bird",
    "emoji": "🦩",
    "scientific": "Platalea ajaja",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Roseate Spoonbill",
      "es": "Espátula Rosada"
    },
    "summary": {
      "en": "A pink wading bird with a flat, spoon-shaped bill.",
      "es": "Un ave rosada de patas largas con el pico plano en forma de cuchara."
    },
    "where": {
      "en": "Mangroves and wetlands like Palo Verde and the Gulf of Nicoya.",
      "es": "Manglares y humedales como Palo Verde y el golfo de Nicoya."
    },
    "threats": {
      "en": "Wetlands are drained for farms, and rivers get polluted.",
      "es": "Se secan humedales para hacer fincas y los ríos se contaminan."
    },
    "help": {
      "en": [
        "Support wetlands like Palo Verde and Caño Negro.",
        "Keep your distance from nesting colonies.",
        "Use fewer pesticides near water."
      ],
      "es": [
        "Apoya humedales como Palo Verde y Caño Negro.",
        "Mantén distancia de las colonias de anidación.",
        "Usa menos plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "It swings its spoon-bill side to side in the water to catch food.",
      "es": "Mueve su pico de cuchara de lado a lado en el agua para atrapar comida."
    },
    "wiki": "Platalea_ajaja",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/565594128/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/565594128/large.jpg",
      "author": "Irene",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/565594128",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "bare-throated-tiger-heron",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Tigrisoma mexicanum",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Bare-throated Tiger-Heron",
      "es": "Garza Tigre"
    },
    "summary": {
      "en": "A heron with tiger-like stripes and a bare yellow throat.",
      "es": "Una garza con rayas como de tigre y la garganta amarilla sin plumas."
    },
    "where": {
      "en": "Rivers, mangroves and wetlands all over the country.",
      "es": "Ríos, manglares y humedales de todo el país."
    },
    "threats": {
      "en": "Wetlands are drained for farms, and rivers get polluted.",
      "es": "Se secan humedales para hacer fincas y los ríos se contaminan."
    },
    "help": {
      "en": [
        "Support wetlands like Palo Verde and Caño Negro.",
        "Keep your distance from nesting colonies.",
        "Use fewer pesticides near water."
      ],
      "es": [
        "Apoya humedales como Palo Verde y Caño Negro.",
        "Mantén distancia de las colonias de anidación.",
        "Usa menos plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "It can stand perfectly still for a long time, then strike like lightning.",
      "es": "Puede quedarse quieta mucho tiempo y luego atacar como un rayo."
    },
    "wiki": "Tigrisoma_mexicanum",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/256276616/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/256276616/large.jpg",
      "author": "Federico Figueroa Cabezas",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/256276616",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "snowcap",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Microchera albocoronata",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Snowcap",
      "es": "Colibrí Copete Nevado"
    },
    "summary": {
      "en": "A tiny purple hummingbird with a bright white cap.",
      "es": "Un colibrí diminuto y morado con una gorrita blanca brillante."
    },
    "where": {
      "en": "Caribbean foothills.",
      "es": "Las faldas de las montañas del Caribe."
    },
    "threats": {
      "en": "Loss of the forests and flowers it depends on.",
      "es": "La pérdida de los bosques y las flores de las que depende."
    },
    "help": {
      "en": [
        "Plant native flowers in your garden.",
        "Avoid pesticides.",
        "Support forest and mangrove protection."
      ],
      "es": [
        "Siembra flores nativas en tu jardín.",
        "Evita los plaguicidas.",
        "Apoya la protección de bosques y manglares."
      ]
    },
    "funFact": {
      "en": "It's one of the smallest birds in Costa Rica.",
      "es": "Es una de las aves más pequeñas de Costa Rica."
    },
    "wiki": "Microchera_albocoronata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/331707422/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/331707422/large.jpeg",
      "author": "Millie Basden",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/331707422",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "volcano-hummingbird",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Selasphorus flammula",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Volcano Hummingbird",
      "es": "Colibrí Volcanero"
    },
    "summary": {
      "en": "A tiny hummingbird of the high mountains of Costa Rica and Panama.",
      "es": "Un colibrí diminuto de las montañas altas de Costa Rica y Panamá."
    },
    "where": {
      "en": "Volcano tops and highlands, like Irazú, Poás and Chirripó.",
      "es": "Cimas de volcanes y tierras altas, como el Irazú, el Poás y el Chirripó."
    },
    "threats": {
      "en": "Loss of the forests and flowers it depends on.",
      "es": "La pérdida de los bosques y las flores de las que depende."
    },
    "help": {
      "en": [
        "Plant native flowers in your garden.",
        "Avoid pesticides.",
        "Support forest and mangrove protection."
      ],
      "es": [
        "Siembra flores nativas en tu jardín.",
        "Evita los plaguicidas.",
        "Apoya la protección de bosques y manglares."
      ]
    },
    "funFact": {
      "en": "On cold nights it lowers its body temperature to save energy.",
      "es": "En las noches frías baja su temperatura para ahorrar energía."
    },
    "wiki": "Selasphorus_flammula",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/262150654/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/262150654/large.jpg",
      "author": "Carrie Seltzer",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/262150654",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "long-tailed-manakin",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Chiroxiphia linearis",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Long-tailed Manakin",
      "es": "Toledo"
    },
    "summary": {
      "en": "A black bird with a blue back, a red cap and two very long tail feathers.",
      "es": "Un ave negra con la espalda azul, una gorrita roja y dos plumas muy largas en la cola."
    },
    "where": {
      "en": "Forests of the Pacific side.",
      "es": "Bosques del lado del Pacífico."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "Two males dance together, leapfrogging over each other to impress a female!",
      "es": "¡Dos machos bailan juntos, saltando uno sobre el otro para impresionar a una hembra!"
    },
    "wiki": "Chiroxiphia_linearis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/358587622/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/358587622/large.jpeg",
      "author": "Dan MacNeal",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/358587622",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "spectacled-owl",
    "group": "bird",
    "emoji": "🦉",
    "scientific": "Pulsatrix perspicillata",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Spectacled Owl",
      "es": "Búho de Anteojos"
    },
    "summary": {
      "en": "A large owl with white 'glasses' around its yellow eyes.",
      "es": "Un búho grande con 'anteojos' blancos alrededor de sus ojos amarillos."
    },
    "where": {
      "en": "Lowland forests all over the country.",
      "es": "Bosques bajos de todo el país."
    },
    "threats": {
      "en": "Its forests are being cut down and broken into small pieces.",
      "es": "Sus bosques se están talando y dividiendo en pedazos pequeños."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Choose shade-grown, bird-friendly coffee.",
        "Go birdwatching with local guides: it shows forests are worth more standing."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Escoge café de sombra, amigable con las aves.",
        "Sal a ver aves con guías locales: demuestra que el bosque en pie vale más."
      ]
    },
    "funFact": {
      "en": "Young spectacled owls are white with a dark face: the opposite of their parents!",
      "es": "Los pichones son blancos con la cara oscura: ¡al revés que sus papás!"
    },
    "wiki": "Pulsatrix_perspicillata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/343620861/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/343620861/large.jpeg",
      "author": "Laurel Meredyk",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/343620861",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "magnificent-frigatebird",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Fregata magnificens",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Magnificent Frigatebird",
      "es": "Tijereta de Mar"
    },
    "summary": {
      "en": "A huge black seabird with long pointed wings. Males puff up a red throat pouch.",
      "es": "Un ave marina enorme y negra con alas largas y puntiagudas. Los machos inflan una bolsa roja en la garganta."
    },
    "where": {
      "en": "Both coasts, especially islands in the Gulf of Nicoya.",
      "es": "Ambas costas, sobre todo las islas del golfo de Nicoya."
    },
    "threats": {
      "en": "Plastic in the ocean, fishing lines and hooks, and predators brought to its nesting islands.",
      "es": "El plástico en el mar, las cuerdas y anzuelos de pesca, y los depredadores llevados a sus islas de anidación."
    },
    "help": {
      "en": [
        "Use less plastic.",
        "Never leave fishing line or hooks behind.",
        "Support marine protected areas."
      ],
      "es": [
        "Usa menos plástico.",
        "Nunca dejes cuerdas ni anzuelos de pesca tirados.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "It can stay in the air for days without landing.",
      "es": "Puede pasar días en el aire sin posarse."
    },
    "wiki": "Fregata_magnificens",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/223153467/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/223153467/large.jpg",
      "author": "Irene",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/223153467",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "brown-pelican",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Pelecanus occidentalis",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Brown Pelican",
      "es": "Pelícano Pardo"
    },
    "summary": {
      "en": "A big brown seabird that dives headfirst into the sea to catch fish.",
      "es": "Un ave marina grande y café que se lanza de cabeza al mar para pescar."
    },
    "where": {
      "en": "Pacific beaches and islands.",
      "es": "Playas e islas del Pacífico."
    },
    "threats": {
      "en": "Plastic in the ocean, fishing lines and hooks, and predators brought to its nesting islands.",
      "es": "El plástico en el mar, las cuerdas y anzuelos de pesca, y los depredadores llevados a sus islas de anidación."
    },
    "help": {
      "en": [
        "Use less plastic.",
        "Never leave fishing line or hooks behind.",
        "Support marine protected areas."
      ],
      "es": [
        "Usa menos plástico.",
        "Nunca dejes cuerdas ni anzuelos de pesca tirados.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Its throat pouch can hold more water than its stomach can hold food.",
      "es": "Su bolsa en la garganta puede contener más agua que la comida que cabe en su estómago."
    },
    "wiki": "Pelecanus_occidentalis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/31986120/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/31986120/large.jpeg",
      "author": "Rob Foster",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/31986120",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "sungrebe",
    "group": "bird",
    "emoji": "🦆",
    "scientific": "Heliornis fulica",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Sungrebe",
      "es": "Pato Cantil"
    },
    "summary": {
      "en": "A shy water bird with a striped head and lobed toes.",
      "es": "Un ave acuática tímida con la cabeza rayada y dedos con lóbulos."
    },
    "where": {
      "en": "Quiet rivers and lagoons, like Tortuguero.",
      "es": "Ríos y lagunas tranquilos, como Tortuguero."
    },
    "threats": {
      "en": "Wetlands are drained for farms, and rivers get polluted.",
      "es": "Se secan humedales para hacer fincas y los ríos se contaminan."
    },
    "help": {
      "en": [
        "Support wetlands like Palo Verde and Caño Negro.",
        "Keep your distance from nesting colonies.",
        "Use fewer pesticides near water."
      ],
      "es": [
        "Apoya humedales como Palo Verde y Caño Negro.",
        "Mantén distancia de las colonias de anidación.",
        "Usa menos plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Males carry their chicks in pockets under their wings, even while flying!",
      "es": "¡Los machos cargan a sus pichones en bolsitas debajo de las alas, incluso volando!"
    },
    "wiki": "Heliornis_fulica",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/363553991/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/363553991/large.jpeg",
      "author": "Forest Botial-Jarvis",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/363553991",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "crested-guan",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Penelope purpurascens",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Crested Guan",
      "es": "Pava crestada"
    },
    "summary": {
      "en": "A big dark forest bird, almost like a turkey, with a bright red throat flap. It walks along branches eating fruit.",
      "es": "Un ave grande y oscura del bosque, casi como un pavo, con una papada roja brillante. Camina por las ramas comiendo frutas."
    },
    "where": {
      "en": "Forests from the lowlands to the middle mountains on both sides of the country, especially in parks like Corcovado and Carara.",
      "es": "Bosques desde las tierras bajas hasta las montañas medias en ambos lados del país, sobre todo en parques como Corcovado y Carara."
    },
    "threats": {
      "en": "Hunting and forest loss. Where people hunt, guans disappear quickly, so they live mostly in protected areas.",
      "es": "La cacería y la pérdida de bosque. Donde se caza, las pavas desaparecen rápido, así que viven sobre todo en áreas protegidas."
    },
    "help": {
      "en": [
        "Never hunt or buy wild birds or their meat.",
        "Visit and support national parks.",
        "Plant native fruit trees."
      ],
      "es": [
        "Nunca caces ni compres aves silvestres o su carne.",
        "Visita y apoya los parques nacionales.",
        "Siembra árboles frutales nativos."
      ]
    },
    "funFact": {
      "en": "Before dawn, males make a loud drumming sound with their wings as they fly between trees.",
      "es": "Antes del amanecer, los machos hacen un sonido fuerte de tambor con las alas al volar entre los árboles."
    },
    "wiki": "Crested_guan"
  },
  {
    "id": "orange-fronted-parakeet",
    "group": "bird",
    "emoji": "🦜",
    "scientific": "Eupsittula canicularis",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Orange-fronted Parakeet",
      "es": "Perico frentinaranja"
    },
    "summary": {
      "en": "A noisy green parakeet with an orange forehead and blue on its head. Flocks zoom over the dry forest screeching.",
      "es": "Un perico verde y bullicioso, con la frente anaranjada y azul en la cabeza. Las bandadas pasan volando por el bosque seco chillando."
    },
    "where": {
      "en": "Dry forest and farms of Guanacaste and the North Pacific, and the drier parts of the Central Valley.",
      "es": "Bosque seco y fincas de Guanacaste y el Pacífico Norte, y las partes más secas del Valle Central."
    },
    "threats": {
      "en": "Many chicks are taken from nests to be sold as pets, and dry forest has been cut. That's why it's now vulnerable.",
      "es": "Muchos pichones son sacados de los nidos para venderlos como mascotas, y se ha talado el bosque seco. Por eso ahora es vulnerable."
    },
    "help": {
      "en": [
        "Never buy a wild parrot or parakeet as a pet.",
        "Report anyone selling wild birds to SINAC (1192).",
        "Protect old trees and termite nests where they nest."
      ],
      "es": [
        "Nunca compres un loro o perico silvestre como mascota.",
        "Denuncia la venta de aves silvestres al SINAC (1192).",
        "Protege los árboles viejos y los comejenes donde anidan."
      ]
    },
    "funFact": {
      "en": "It often digs its nest inside a termite nest in a tree. The termites just seal off their part!",
      "es": "A menudo excava su nido dentro de un comején en un árbol. ¡Las termitas simplemente sellan su parte!"
    },
    "wiki": "Orange-fronted_parakeet"
  },
  {
    "id": "ruddy-turnstone",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Arenaria interpres",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Ruddy Turnstone",
      "es": "Vuelvepiedras"
    },
    "summary": {
      "en": "A chunky shorebird with orange legs that flips over stones, shells and seaweed with its beak to find food.",
      "es": "Un ave playera regordeta, de patas anaranjadas, que voltea piedras, conchas y algas con el pico para buscar comida."
    },
    "where": {
      "en": "Rocky beaches and shores on both coasts, from about August to May. It nests in the Arctic.",
      "es": "Playas rocosas y costas en ambos litorales, más o menos de agosto a mayo. Anida en el Ártico."
    },
    "threats": {
      "en": "It flies thousands of kilometers each year, and the beaches where it rests and eats are being lost or disturbed.",
      "es": "Vuela miles de kilómetros cada año, y las playas donde descansa y come se están perdiendo o se ven perturbadas."
    },
    "help": {
      "en": [
        "On the beach, walk around flocks of shorebirds instead of through them.",
        "Keep dogs on a leash at the beach.",
        "Pick up trash on the shore."
      ],
      "es": [
        "En la playa, rodea las bandadas de aves playeras en vez de pasar por en medio.",
        "Mantén a los perros con correa en la playa.",
        "Recoge la basura de la costa."
      ]
    },
    "funFact": {
      "en": "Its name says it all: it 'turns stones' looking for little crabs and worms hiding underneath.",
      "es": "Su nombre lo dice todo: 'vuelve piedras' buscando cangrejitos y gusanos escondidos debajo."
    },
    "wiki": "Ruddy_turnstone"
  },
  {
    "id": "least-sandpiper",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Calidris minutilla",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Least Sandpiper",
      "es": "Playero diminuto"
    },
    "summary": {
      "en": "The smallest shorebird in the world, about the size of a sparrow, with yellowish legs. It pecks quickly in the mud.",
      "es": "El ave playera más pequeña del mundo, del tamaño de un gorrión, con patas amarillentas. Picotea rápido en el lodo."
    },
    "where": {
      "en": "Mudflats, mangroves, salt ponds and riverbanks on both coasts, mostly from August to May.",
      "es": "Lodazales, manglares, salinas y orillas de ríos en ambas costas, sobre todo de agosto a mayo."
    },
    "threats": {
      "en": "Its numbers are dropping because wetlands where it stops to rest are drained or polluted.",
      "es": "Sus números están bajando porque los humedales donde se detiene a descansar se secan o contaminan."
    },
    "help": {
      "en": [
        "Protect mangroves and mudflats.",
        "Don't chase flocks of shorebirds: they need every bit of energy for their long trip.",
        "Join a shorebird count with a local birding club."
      ],
      "es": [
        "Protege los manglares y los lodazales.",
        "No persigas bandadas de aves playeras: necesitan toda su energía para su largo viaje.",
        "Participa en un conteo de aves playeras con un club de observación."
      ]
    },
    "funFact": {
      "en": "It weighs about as much as two tablespoons of water, yet it flies between the Arctic and Costa Rica every year.",
      "es": "Pesa más o menos lo que dos cucharadas de agua, y aun así vuela entre el Ártico y Costa Rica cada año."
    },
    "wiki": "Least_sandpiper"
  },
  {
    "id": "black-bellied-plover",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Pluvialis squatarola",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Black-bellied Plover",
      "es": "Chorlo gris"
    },
    "summary": {
      "en": "A large plover with a short beak and big eyes. In the Arctic summer it has a black belly, but in Costa Rica it is mostly gray.",
      "es": "Un chorlo grande, de pico corto y ojos grandes. En el verano del Ártico tiene la panza negra, pero en Costa Rica es casi todo gris."
    },
    "where": {
      "en": "Beaches, mudflats and river mouths on both coasts, mainly from August to May.",
      "es": "Playas, lodazales y desembocaduras de ríos en ambas costas, sobre todo de agosto a mayo."
    },
    "threats": {
      "en": "Its population has fallen in recent years because of lost and disturbed coastal wetlands along its migration.",
      "es": "Su población ha bajado en los últimos años por la pérdida y perturbación de humedales costeros a lo largo de su migración."
    },
    "help": {
      "en": [
        "Give shorebirds space on beaches and mudflats.",
        "Keep dogs leashed on the beach.",
        "Support protection of the Gulf of Nicoya and other wetlands."
      ],
      "es": [
        "Dales espacio a las aves playeras en playas y lodazales.",
        "Mantén a los perros con correa en la playa.",
        "Apoya la protección del golfo de Nicoya y otros humedales."
      ]
    },
    "funFact": {
      "en": "Its sad three-note whistle, 'pee-oo-ee', is one of the classic sounds of beaches in the dry season.",
      "es": "Su silbido triste de tres notas, 'pi-u-i', es uno de los sonidos clásicos de las playas en la época seca."
    },
    "wiki": "Grey_plover"
  },
  {
    "id": "white-throated-shrike-tanager",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Lanio leucothorax",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "White-throated Shrike-Tanager",
      "es": "Tangara gorgiblanca"
    },
    "summary": {
      "en": "A yellow-and-black tanager with a hooked beak. It is the 'lookout' of mixed bird flocks, giving loud alarm calls.",
      "es": "Una tangara amarilla y negra con el pico ganchudo. Es la 'vigilante' de las bandadas mixtas y da fuertes llamadas de alarma."
    },
    "where": {
      "en": "Wet lowland and foothill forests on the Caribbean slope, like Sarapiquí and Braulio Carrillo.",
      "es": "Bosques húmedos de tierras bajas y faldas de montaña en la vertiente caribe, como Sarapiquí y Braulio Carrillo."
    },
    "threats": {
      "en": "It needs big, old forests and disappears where forests are broken into small pieces.",
      "es": "Necesita bosques grandes y viejos, y desaparece donde los bosques se cortan en pedacitos."
    },
    "help": {
      "en": [
        "Support protected areas and biological corridors.",
        "Choose ecolodges that protect their forest.",
        "Report sightings on eBird or iNaturalist."
      ],
      "es": [
        "Apoya las áreas protegidas y los corredores biológicos.",
        "Escoge albergues que protegen su bosque.",
        "Reporta tus avistamientos en eBird o iNaturalist."
      ]
    },
    "funFact": {
      "en": "Its hooked beak helps it grab big insects that other birds in the flock scare out of the leaves.",
      "es": "Su pico ganchudo le ayuda a atrapar insectos grandes que otras aves de la bandada espantan de entre las hojas."
    },
    "wiki": "White-throated_shrike-tanager"
  },
  {
    "id": "eastern-meadowlark",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Sturnella magna",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Eastern Meadowlark",
      "es": "Zacatero común"
    },
    "summary": {
      "en": "A bird of open fields with a bright yellow chest and a black V like a necklace. It sings sweet whistles from fence posts.",
      "es": "Un ave de campo abierto con el pecho amarillo brillante y una V negra como un collar. Canta silbidos dulces desde los postes de las cercas."
    },
    "where": {
      "en": "Pastures and grasslands in the highlands and Guanacaste, like around Cartago and the Central Valley.",
      "es": "Potreros y pastizales en las tierras altas y Guanacaste, como alrededor de Cartago y el Valle Central."
    },
    "threats": {
      "en": "Its numbers are falling across the Americas because grasslands are plowed, mowed or turned into cities.",
      "es": "Sus números bajan en todo el continente porque los pastizales se aran, chapean o se convierten en ciudades."
    },
    "help": {
      "en": [
        "Leave some tall grass unmowed during nesting season.",
        "Avoid pesticides that kill the insects it eats.",
        "Keep cats indoors."
      ],
      "es": [
        "Deja un poco de zacate alto sin chapear en la época de anidación.",
        "Evita los plaguicidas que matan los insectos que come.",
        "Mantén a los gatos dentro."
      ]
    },
    "funFact": {
      "en": "It isn't really a lark: it's a cousin of orioles and grackles.",
      "es": "No es una alondra de verdad: es primo de los bolseros y los zanates."
    },
    "wiki": "Eastern_meadowlark"
  },
  {
    "id": "greater-yellowlegs",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Tringa melanoleuca",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Greater Yellowlegs",
      "es": "Patiamarillo mayor"
    },
    "summary": {
      "en": "A tall gray shorebird with long bright yellow legs. It runs through shallow water chasing small fish.",
      "es": "Un ave playera alta y gris, con patas largas de amarillo brillante. Corre por el agua bajita persiguiendo pececitos."
    },
    "where": {
      "en": "Mangroves, lagoons, rice fields and river mouths on both coasts, mostly from August to May.",
      "es": "Manglares, lagunas, arrozales y desembocaduras en ambas costas, sobre todo de agosto a mayo."
    },
    "threats": {
      "en": "Wetland loss along its migration route, and hunting in some countries it passes through.",
      "es": "La pérdida de humedales en su ruta migratoria y la cacería en algunos países por donde pasa."
    },
    "help": {
      "en": [
        "Protect wetlands like Palo Verde and Caño Negro.",
        "Don't disturb shorebirds that are feeding.",
        "Learn which birds visit Costa Rica each year and share it."
      ],
      "es": [
        "Protege humedales como Palo Verde y Caño Negro.",
        "No molestes a las aves playeras que están comiendo.",
        "Aprende qué aves visitan Costa Rica cada año y compártelo."
      ]
    },
    "funFact": {
      "en": "When scared, it shouts a loud 'tew-tew-tew' that warns every other bird on the beach.",
      "es": "Cuando se asusta, grita un fuerte 'tiu-tiu-tiu' que avisa a todas las demás aves de la playa."
    },
    "wiki": "Greater_yellowlegs"
  },
  {
    "id": "reddish-egret",
    "group": "bird",
    "emoji": "🦩",
    "scientific": "Egretta rufescens",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Reddish Egret",
      "es": "Garceta rojiza"
    },
    "summary": {
      "en": "A heron with a shaggy reddish neck that 'dances' in shallow water, running, spinning and spreading its wings to catch fish.",
      "es": "Una garza con el cuello rojizo y despeinado que 'baila' en el agua bajita, corriendo, girando y abriendo las alas para atrapar peces."
    },
    "where": {
      "en": "A rare visitor to mangroves, salt ponds and lagoons on the Pacific coast, especially in Guanacaste and the Gulf of Nicoya.",
      "es": "Un visitante raro de manglares, salinas y lagunas de la costa pacífica, sobre todo en Guanacaste y el golfo de Nicoya."
    },
    "threats": {
      "en": "In the past it was hunted for its feathers. Today coastal wetland loss is the biggest problem.",
      "es": "En el pasado la cazaban por sus plumas. Hoy el mayor problema es la pérdida de humedales costeros."
    },
    "help": {
      "en": [
        "Protect mangroves and salt marshes.",
        "Watch herons from a distance.",
        "Never buy feather decorations from wild birds."
      ],
      "es": [
        "Protege los manglares y las salinas.",
        "Observa las garzas desde lejos.",
        "Nunca compres adornos con plumas de aves silvestres."
      ]
    },
    "funFact": {
      "en": "Some reddish egrets are all white! Scientists call this the 'white form'.",
      "es": "¡Algunas garcetas rojizas son completamente blancas! Los científicos le llaman la 'forma blanca'."
    },
    "wiki": "Reddish_egret"
  },
  {
    "id": "cabaniss-ground-sparrow",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Melozone cabanisi",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Cabanis's Ground-Sparrow",
      "es": "Pinzón cafetalero"
    },
    "summary": {
      "en": "A sparrow found only in Costa Rica! It has a chestnut head, a white throat and black spots on its chest, and hops among coffee bushes.",
      "es": "¡Un pinzón que solo existe en Costa Rica! Tiene la cabeza castaña, la garganta blanca y manchas negras en el pecho, y brinca entre los cafetales."
    },
    "where": {
      "en": "Only in the Central Valley and nearby hills: coffee farms, hedges and bushy gardens around San José, Heredia, Alajuela and Cartago.",
      "es": "Solo en el Valle Central y cerros cercanos: cafetales, cercas vivas y jardines con arbustos alrededor de San José, Heredia, Alajuela y Cartago."
    },
    "threats": {
      "en": "Cities are growing over its coffee farms and bushes, and pet cats hunt it.",
      "es": "Las ciudades crecen sobre sus cafetales y matorrales, y los gatos domésticos lo cazan."
    },
    "help": {
      "en": [
        "Keep bushy hedges and native shrubs in gardens.",
        "Keep cats indoors.",
        "Support shade-grown coffee farms."
      ],
      "es": [
        "Conserva cercas vivas y arbustos nativos en los jardines.",
        "Mantén a los gatos dentro.",
        "Apoya los cafetales con sombra."
      ]
    },
    "funFact": {
      "en": "Its Spanish name means 'coffee-farm finch', because that's where people see it most.",
      "es": "Se llama 'cafetalero' porque es en los cafetales donde más se ve."
    },
    "wiki": "Cabanis's_ground_sparrow"
  },
  {
    "id": "blue-and-gold-tanager",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Bangsia arcaei",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Blue-and-gold Tanager",
      "es": "Tangara azul y oro"
    },
    "summary": {
      "en": "A dark blue tanager with a bright golden-yellow belly and red eyes. It lives in misty, mossy forests.",
      "es": "Una tangara azul oscuro con la panza amarillo dorado brillante y los ojos rojos. Vive en bosques nubosos llenos de musgo."
    },
    "where": {
      "en": "Very wet foothill and cloud forests on the Caribbean slope, like Braulio Carrillo, Rara Avis and the Talamanca foothills.",
      "es": "Bosques muy húmedos de faldas de montaña y nubosos en la vertiente caribe, como Braulio Carrillo, Rara Avis y las faldas de Talamanca."
    },
    "threats": {
      "en": "It lives only in a narrow band of mountain forest in Costa Rica and Panama, so cutting that forest hurts it a lot.",
      "es": "Vive solo en una franja angosta de bosque de montaña en Costa Rica y Panamá, así que talar ese bosque le hace mucho daño."
    },
    "help": {
      "en": [
        "Support Braulio Carrillo and other mountain parks.",
        "Choose lodges that protect forest.",
        "Report sightings on eBird."
      ],
      "es": [
        "Apoya Braulio Carrillo y otros parques de montaña.",
        "Escoge albergues que protegen el bosque.",
        "Reporta tus avistamientos en eBird."
      ]
    },
    "funFact": {
      "en": "It is found only in Costa Rica and Panama, nowhere else on Earth.",
      "es": "Solo se encuentra en Costa Rica y Panamá, en ningún otro lugar del mundo."
    },
    "wiki": "Blue-and-gold_tanager"
  },
  {
    "id": "elegant-tern",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Thalasseus elegans",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Elegant Tern",
      "es": "Pagaza elegante"
    },
    "summary": {
      "en": "A white seabird with a black shaggy crest and a long orange beak. It dives headfirst into the sea to catch fish.",
      "es": "Un ave marina blanca con un copete negro despeinado y un pico largo anaranjado. Se lanza de cabeza al mar para pescar."
    },
    "where": {
      "en": "The Pacific coast, mostly outside its nesting season, from about July to April.",
      "es": "La costa pacífica, sobre todo fuera de su época de anidación, más o menos de julio a abril."
    },
    "threats": {
      "en": "Almost all of them nest on one tiny island in Mexico, so a single disaster or warm-water year can hurt the whole species.",
      "es": "Casi todas anidan en una islita de México, así que un solo desastre o un año de agua caliente puede afectar a toda la especie."
    },
    "help": {
      "en": [
        "Give resting terns space on beaches.",
        "Never leave fishing line on the shore.",
        "Eat seafood from responsible fisheries."
      ],
      "es": [
        "Dales espacio a las pagazas que descansan en la playa.",
        "Nunca dejes línea de pesca en la costa.",
        "Consume mariscos de pesca responsable."
      ]
    },
    "funFact": {
      "en": "Up to 9 out of 10 elegant terns in the world nest on Isla Rasa, an island smaller than a big farm.",
      "es": "Hasta 9 de cada 10 pagazas elegantes del mundo anidan en Isla Rasa, una isla más pequeña que una finca grande."
    },
    "wiki": "Elegant_tern"
  },
  {
    "id": "lesser-yellowlegs",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Tringa flavipes",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Lesser Yellowlegs",
      "es": "Patiamarillo menor"
    },
    "summary": {
      "en": "A slim gray shorebird with yellow legs and a thin straight beak, smaller than its cousin the greater yellowlegs.",
      "es": "Un ave playera delgada y gris, con patas amarillas y pico fino y recto, más pequeña que su prima el patiamarillo mayor."
    },
    "where": {
      "en": "Wetlands, rice fields and coasts across the lowlands, mostly from August to May.",
      "es": "Humedales, arrozales y costas de las tierras bajas, sobre todo de agosto a mayo."
    },
    "threats": {
      "en": "Its numbers have dropped sharply because of wetland loss and hunting in some places along its route.",
      "es": "Sus números han bajado mucho por la pérdida de humedales y la cacería en algunos lugares de su ruta."
    },
    "help": {
      "en": [
        "Protect wetlands and rice-field edges.",
        "Don't disturb feeding shorebirds.",
        "Share what you learn about migrating birds."
      ],
      "es": [
        "Protege los humedales y los bordes de los arrozales.",
        "No molestes a las aves playeras que comen.",
        "Comparte lo que aprendas sobre las aves migratorias."
      ]
    },
    "funFact": {
      "en": "Some lesser yellowlegs fly over the open ocean for days without stopping during migration.",
      "es": "Algunos patiamarillos menores vuelan sobre el mar abierto durante días sin parar en su migración."
    },
    "wiki": "Lesser_yellowlegs"
  },
  {
    "id": "killdeer",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Charadrius vociferus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Killdeer",
      "es": "Chorlo tildío"
    },
    "summary": {
      "en": "A plover with two black bands across its chest. It shouts its own name: 'kill-deer! kill-deer!'",
      "es": "Un chorlo con dos bandas negras en el pecho. Grita su propio nombre en inglés: '¡kil-dir, kil-dir!'"
    },
    "where": {
      "en": "Fields, pastures, rice farms and even soccer fields in the Central Valley and lowlands, mostly from October to April.",
      "es": "Campos, potreros, arrozales y hasta plazas de fútbol en el Valle Central y las tierras bajas, sobre todo de octubre a abril."
    },
    "threats": {
      "en": "Its numbers have been falling, possibly because of pesticides and loss of open wet fields.",
      "es": "Sus números han bajado, posiblemente por los plaguicidas y la pérdida de campos abiertos y húmedos."
    },
    "help": {
      "en": [
        "Avoid pesticides in fields and gardens.",
        "Watch where you walk in open fields: its eggs look like pebbles.",
        "Keep dogs from chasing birds."
      ],
      "es": [
        "Evita los plaguicidas en campos y jardines.",
        "Fíjate dónde pisas en campos abiertos: sus huevos parecen piedritas.",
        "No dejes que los perros persigan aves."
      ]
    },
    "funFact": {
      "en": "To protect its nest, it pretends to have a broken wing and leads danger away. Then it flies off perfectly fine!",
      "es": "Para proteger su nido, finge tener un ala rota y aleja el peligro. ¡Luego se va volando perfectamente!"
    },
    "wiki": "Killdeer"
  },
  {
    "id": "streak-crowned-antvireo",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Dysithamnus striaticeps",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Streak-crowned Antvireo",
      "es": "Batarito pechirrayado"
    },
    "summary": {
      "en": "A small, plump forest bird with a streaky head and chest. It searches leaves slowly for insects.",
      "es": "Un ave pequeña y gordita del bosque, con la cabeza y el pecho rayados. Busca insectos despacio entre las hojas."
    },
    "where": {
      "en": "Wet lowland and foothill forests on the Caribbean side, like Sarapiquí and the northern plains.",
      "es": "Bosques húmedos de tierras bajas y faldas de montaña del Caribe, como Sarapiquí y las llanuras del norte."
    },
    "threats": {
      "en": "It needs the shady understory of mature forest and disappears when forests are cut or broken up.",
      "es": "Necesita el sotobosque sombreado del bosque maduro y desaparece cuando el bosque se tala o se fragmenta."
    },
    "help": {
      "en": [
        "Support biological corridors that connect forests.",
        "Stay on trails so the forest floor stays healthy.",
        "Report sightings on eBird."
      ],
      "es": [
        "Apoya los corredores biológicos que conectan bosques.",
        "Camina solo por los senderos para cuidar el suelo del bosque.",
        "Reporta tus avistamientos en eBird."
      ]
    },
    "funFact": {
      "en": "It lives only from Honduras to Costa Rica, so our forests are a big part of its whole world.",
      "es": "Vive solo de Honduras a Costa Rica, así que nuestros bosques son gran parte de todo su mundo."
    },
    "wiki": "Streak-crowned_antvireo"
  },
  {
    "id": "short-billed-dowitcher",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Limnodromus griseus",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Short-billed Dowitcher",
      "es": "Costurero piquicorto"
    },
    "summary": {
      "en": "A stocky shorebird with a very long beak that pokes up and down in the mud like a sewing machine.",
      "es": "Un ave playera robusta con un pico larguísimo que sube y baja en el lodo como una máquina de coser."
    },
    "where": {
      "en": "Mudflats and mangroves, especially in the Gulf of Nicoya and on the Pacific coast, from August to May.",
      "es": "Lodazales y manglares, sobre todo en el golfo de Nicoya y la costa pacífica, de agosto a mayo."
    },
    "threats": {
      "en": "Its numbers have dropped a lot, mostly because of lost coastal wetlands where it stops to eat.",
      "es": "Sus números han bajado mucho, sobre todo por la pérdida de humedales costeros donde se detiene a comer."
    },
    "help": {
      "en": [
        "Protect mudflats and mangroves.",
        "Don't walk dogs through flocks of shorebirds.",
        "Join World Shorebird Day counts."
      ],
      "es": [
        "Protege lodazales y manglares.",
        "No pasees perros entre bandadas de aves playeras.",
        "Participa en los conteos del Día Mundial de las Aves Playeras."
      ]
    },
    "funFact": {
      "en": "Its Spanish name 'costurero' means 'sewer', because its beak goes up and down like a sewing needle.",
      "es": "Se llama 'costurero' porque su pico sube y baja como una aguja de coser."
    },
    "wiki": "Short-billed_dowitcher"
  },
  {
    "id": "semipalmated-sandpiper",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Calidris pusilla",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Semipalmated Sandpiper",
      "es": "Playero semipalmeado"
    },
    "summary": {
      "en": "A tiny gray shorebird with black legs. Its toes are partly webbed, like it's wearing half a flipper.",
      "es": "Un ave playera chiquita y gris, de patas negras. Sus dedos están medio unidos por membranas, como si tuviera media aleta."
    },
    "where": {
      "en": "Beaches and mudflats on both coasts, mostly during migration from August to May.",
      "es": "Playas y lodazales en ambas costas, sobre todo durante la migración de agosto a mayo."
    },
    "threats": {
      "en": "It has declined because of hunting in some countries and loss of wetlands along its migration.",
      "es": "Ha disminuido por la cacería en algunos países y la pérdida de humedales en su ruta migratoria."
    },
    "help": {
      "en": [
        "Walk around flocks of small shorebirds.",
        "Keep beaches clean.",
        "Support protection of coastal wetlands."
      ],
      "es": [
        "Rodea las bandadas de aves playeras pequeñas.",
        "Mantén las playas limpias.",
        "Apoya la protección de los humedales costeros."
      ]
    },
    "funFact": {
      "en": "'Semipalmated' means 'half-webbed': the small webs help it walk on soft mud without sinking.",
      "es": "'Semipalmeado' significa 'medio palmeado': las membranitas le ayudan a caminar en el lodo sin hundirse."
    },
    "wiki": "Semipalmated_sandpiper"
  },
  {
    "id": "tawny-chested-flycatcher",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Aphanotriccus capitalis",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Tawny-chested Flycatcher",
      "es": "Mosquerito pechileonado"
    },
    "summary": {
      "en": "A small olive bird with a tawny-orange chest and a gray head that catches insects in quick sallies from low branches.",
      "es": "Un pajarito verde oliva con el pecho anaranjado leonado y la cabeza gris que atrapa insectos con vuelos cortos desde ramas bajas."
    },
    "where": {
      "en": "Wet forest edges and old second growth on the Caribbean slope and northern plains.",
      "es": "Bordes de bosque húmedo y charrales viejos en la vertiente caribe y las llanuras del norte."
    },
    "threats": {
      "en": "It lives only in Nicaragua and Costa Rica, and much of its forest has been cleared.",
      "es": "Vive solo en Nicaragua y Costa Rica, y gran parte de su bosque ha sido talado."
    },
    "help": {
      "en": [
        "Protect forest along streams on farms.",
        "Support reforestation in the northern plains.",
        "Report sightings on eBird."
      ],
      "es": [
        "Protege el bosque a la orilla de las quebradas en las fincas.",
        "Apoya la reforestación en las llanuras del norte.",
        "Reporta tus avistamientos en eBird."
      ]
    },
    "funFact": {
      "en": "Almost its whole world is in northern Costa Rica and southern Nicaragua.",
      "es": "Casi todo su mundo está en el norte de Costa Rica y el sur de Nicaragua."
    },
    "wiki": "Tawny-chested_flycatcher"
  },
  {
    "id": "marbled-godwit",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Limosa fedoa",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Marbled Godwit",
      "es": "Picopando canelo"
    },
    "summary": {
      "en": "A big cinnamon shorebird with a very long beak that curves slightly up and is pink at the base.",
      "es": "Un ave playera grande y canela, con un pico larguísimo un poco curvado hacia arriba y rosado en la base."
    },
    "where": {
      "en": "Mudflats and beaches on the Pacific coast, especially the Gulf of Nicoya, mostly from August to April.",
      "es": "Lodazales y playas de la costa pacífica, sobre todo el golfo de Nicoya, principalmente de agosto a abril."
    },
    "threats": {
      "en": "Its prairie nesting grounds in North America have been turned into farms, and its winter beaches are disturbed.",
      "es": "Sus praderas de anidación en Norteamérica se han convertido en cultivos, y las playas donde pasa el invierno se perturban."
    },
    "help": {
      "en": [
        "Give shorebirds space on mudflats.",
        "Keep dogs leashed on beaches.",
        "Support protection of the Gulf of Nicoya."
      ],
      "es": [
        "Dales espacio a las aves playeras en los lodazales.",
        "Mantén a los perros con correa en la playa.",
        "Apoya la protección del golfo de Nicoya."
      ]
    },
    "funFact": {
      "en": "Its beak can be as long as a pencil, perfect for reaching worms deep in the mud.",
      "es": "Su pico puede ser tan largo como un lápiz, perfecto para alcanzar gusanos en lo profundo del lodo."
    },
    "wiki": "Marbled_godwit"
  },
  {
    "id": "nightingale-wren",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Microcerculus philomela",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Nightingale Wren",
      "es": "Soterrey ruiseñor"
    },
    "summary": {
      "en": "A tiny brown wren that walks on the dark forest floor bobbing its tail. Its song is a slow series of single whistles.",
      "es": "Un soterrey café chiquito que camina por el suelo oscuro del bosque moviendo la cola. Su canto es una serie lenta de silbidos sueltos."
    },
    "where": {
      "en": "Wet forests on the Caribbean slope and northern plains, mostly in the foothills.",
      "es": "Bosques húmedos de la vertiente caribe y las llanuras del norte, sobre todo en las faldas de las montañas."
    },
    "threats": {
      "en": "It needs dark, old forest floor and disappears when forests are cut or opened up.",
      "es": "Necesita el suelo oscuro del bosque viejo y desaparece cuando el bosque se tala o se abre."
    },
    "help": {
      "en": [
        "Protect old forest.",
        "Stay quiet on trails to hear its song.",
        "Support biological corridors."
      ],
      "es": [
        "Protege el bosque viejo.",
        "Quédate en silencio en los senderos para oír su canto.",
        "Apoya los corredores biológicos."
      ]
    },
    "funFact": {
      "en": "Each note of its song is a different pitch, like someone slowly testing piano keys in the forest.",
      "es": "Cada nota de su canto tiene un tono distinto, como alguien probando teclas de piano despacio en el bosque."
    },
    "wiki": "Northern_nightingale-wren"
  },
  {
    "id": "stilt-sandpiper",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Calidris himantopus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Stilt Sandpiper",
      "es": "Playero zancón"
    },
    "summary": {
      "en": "A shorebird with long greenish legs and a long, slightly drooping beak. It feeds in deeper water than most sandpipers.",
      "es": "Un ave playera de patas largas verdosas y pico largo, un poco caído. Come en agua más honda que la mayoría de los playeros."
    },
    "where": {
      "en": "Lagoons, salt ponds and rice fields, especially in Guanacaste and the Gulf of Nicoya, during migration.",
      "es": "Lagunas, salinas y arrozales, sobre todo en Guanacaste y el golfo de Nicoya, durante la migración."
    },
    "threats": {
      "en": "Loss of wetlands along its long migration between the Arctic and South America.",
      "es": "La pérdida de humedales a lo largo de su larga migración entre el Ártico y Sudamérica."
    },
    "help": {
      "en": [
        "Protect wetlands and lagoons.",
        "Don't disturb feeding shorebirds.",
        "Support salt-pond and rice farms that are friendly to birds."
      ],
      "es": [
        "Protege humedales y lagunas.",
        "No molestes a las aves playeras que comen.",
        "Apoya salinas y arrozales amigables con las aves."
      ]
    },
    "funFact": {
      "en": "It feeds with its head underwater, poking the mud fast, like it's snorkeling!",
      "es": "¡Come con la cabeza bajo el agua, picoteando el lodo rápido, como si estuviera buceando!"
    },
    "wiki": "Stilt_sandpiper"
  },
  {
    "id": "black-swift",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Cypseloides niger",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Black Swift",
      "es": "Vencejo negro"
    },
    "summary": {
      "en": "A dark swift that spends almost its whole life flying. It nests behind waterfalls, on wet cliffs.",
      "es": "Un vencejo oscuro que pasa casi toda su vida volando. Anida detrás de cataratas, en paredes de roca mojadas."
    },
    "where": {
      "en": "Seen flying high over the mountains of the Central Valley and Talamanca, sometimes in flocks with other swifts.",
      "es": "Se ve volando alto sobre las montañas del Valle Central y Talamanca, a veces en bandadas con otros vencejos."
    },
    "threats": {
      "en": "Its numbers are falling, possibly because there are fewer flying insects and waterfalls change with climate.",
      "es": "Sus números bajan, quizás porque hay menos insectos voladores y las cataratas cambian con el clima."
    },
    "help": {
      "en": [
        "Never disturb nests near waterfalls.",
        "Avoid pesticides that kill flying insects.",
        "Look up on cloudy days: swifts fly low before rain."
      ],
      "es": [
        "Nunca molestes nidos cerca de las cataratas.",
        "Evita los plaguicidas que matan insectos voladores.",
        "Mira hacia arriba en días nublados: los vencejos vuelan bajo antes de la lluvia."
      ]
    },
    "funFact": {
      "en": "It lays just one egg a year, often in a spot where waterfall spray keeps the nest wet and cool.",
      "es": "Pone un solo huevo al año, a menudo en un sitio donde la brisa de la catarata mantiene el nido húmedo y fresco."
    },
    "wiki": "American_black_swift"
  },
  {
    "id": "white-crowned-pigeon",
    "group": "bird",
    "emoji": "🕊️",
    "scientific": "Patagioenas leucocephala",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "White-crowned Pigeon",
      "es": "Paloma coroniblanca"
    },
    "summary": {
      "en": "A dark slate-gray pigeon with a bright white cap. It is a Caribbean island bird that rarely visits Costa Rica.",
      "es": "Una paloma gris oscuro con un gorro blanco brillante. Es un ave de las islas del Caribe que visita Costa Rica muy pocas veces."
    },
    "where": {
      "en": "A rare visitor to the southern Caribbean coast, around Cahuita and Puerto Viejo, and nearby islands.",
      "es": "Un visitante raro de la costa sur del Caribe, alrededor de Cahuita y Puerto Viejo, y de islas cercanas."
    },
    "threats": {
      "en": "Hunting and the loss of mangroves and island forests where it nests.",
      "es": "La cacería y la pérdida de manglares y bosques de islas donde anida."
    },
    "help": {
      "en": [
        "Protect Caribbean mangroves.",
        "Never hunt pigeons in natural areas.",
        "Report rare birds on eBird with a photo."
      ],
      "es": [
        "Protege los manglares del Caribe.",
        "Nunca caces palomas en áreas naturales.",
        "Reporta aves raras en eBird con una foto."
      ]
    },
    "funFact": {
      "en": "It eats poisonwood fruits that would make people sick, and spreads their seeds around the islands.",
      "es": "Come frutos de un árbol venenoso que enfermarían a las personas, y riega sus semillas por las islas."
    },
    "wiki": "White-crowned_pigeon"
  },
  {
    "id": "slaty-breasted-tinamou",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Crypturellus boucardi",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Slaty-breasted Tinamou",
      "es": "Yerre"
    },
    "summary": {
      "en": "A round, almost tailless forest bird that walks quietly on the ground. You hear its low, sad whistle more than you see it.",
      "es": "Un ave redonda, casi sin cola, que camina en silencio por el suelo del bosque. Se oye su silbido grave y triste más de lo que se ve."
    },
    "where": {
      "en": "Wet lowland forests in the north Caribbean, like Sarapiquí and the northern plains.",
      "es": "Bosques húmedos de tierras bajas del Caribe norte, como Sarapiquí y las llanuras del norte."
    },
    "threats": {
      "en": "Hunting and forest loss. Tinamous are shy and need big patches of forest.",
      "es": "La cacería y la pérdida de bosque. Los tinamúes son tímidos y necesitan parches grandes de bosque."
    },
    "help": {
      "en": [
        "Never hunt tinamous.",
        "Protect large forests in the northern plains.",
        "Walk quietly on trails to hear it."
      ],
      "es": [
        "Nunca caces tinamúes.",
        "Protege los bosques grandes de las llanuras del norte.",
        "Camina en silencio por los senderos para oírlo."
      ]
    },
    "funFact": {
      "en": "In tinamous, the dad sits on the eggs and raises the chicks by himself.",
      "es": "En los tinamúes, el papá empolla los huevos y cría a los pollitos él solo."
    },
    "wiki": "Slaty-breasted_tinamou"
  },
  {
    "id": "chuck-wills-widow",
    "group": "bird",
    "emoji": "🦉",
    "scientific": "Antrostomus carolinensis",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Chuck-will's-widow",
      "es": "Chotacabras de Carolina"
    },
    "summary": {
      "en": "A big nightjar with brown, bark-like feathers and a huge mouth for catching moths at night. It visits Costa Rica in winter.",
      "es": "Un chotacabras grande, de plumas cafés como corteza y una boca enorme para atrapar polillas de noche. Visita Costa Rica en invierno."
    },
    "where": {
      "en": "Forest edges and woodlands, mostly in the north and on the Pacific side, from about October to April.",
      "es": "Bordes de bosque y arboledas, sobre todo en el norte y el lado pacífico, más o menos de octubre a abril."
    },
    "threats": {
      "en": "Fewer big insects and lost forest edges, plus many are hit by cars while resting on roads at night.",
      "es": "Menos insectos grandes y pérdida de bordes de bosque; además, muchos son atropellados al descansar en las calles de noche."
    },
    "help": {
      "en": [
        "Drive slowly on rural roads at night.",
        "Turn off extra lights that trap moths.",
        "Avoid pesticides."
      ],
      "es": [
        "Maneja despacio en caminos rurales de noche.",
        "Apaga luces extras que atrapan polillas.",
        "Evita los plaguicidas."
      ]
    },
    "funFact": {
      "en": "Its name is how its call sounds: 'chuck-will's-WI-dow!'",
      "es": "Su nombre en inglés imita su canto: '¡chak-wils-UI-dou!'"
    },
    "wiki": "Chuck-will's-widow"
  },
  {
    "id": "inca-tern",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Larosterna inca",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Inca Tern",
      "es": "Gaviotín inca"
    },
    "summary": {
      "en": "A dark gray tern with a red beak and long white curly 'mustaches'! It belongs to the cold seas of Peru and Chile.",
      "es": "¡Un gaviotín gris oscuro con el pico rojo y largos 'bigotes' blancos y rizados! Es de los mares fríos de Perú y Chile."
    },
    "where": {
      "en": "A very rare visitor to the Pacific coast, usually after El Niño years push it north.",
      "es": "Un visitante rarísimo de la costa pacífica, por lo general después de años de El Niño que lo empujan al norte."
    },
    "threats": {
      "en": "Overfishing of anchovies, its main food, and disturbance of the coastal cliffs where it nests.",
      "es": "La sobrepesca de anchovetas, su alimento principal, y la perturbación de los acantilados donde anida."
    },
    "help": {
      "en": [
        "Eat seafood from responsible fisheries.",
        "Report rare birds with photos on eBird.",
        "Keep beaches clean."
      ],
      "es": [
        "Consume mariscos de pesca responsable.",
        "Reporta aves raras con fotos en eBird.",
        "Mantén las playas limpias."
      ]
    },
    "funFact": {
      "en": "Both males and females have the fancy white mustache, and a longer mustache may mean a healthier bird.",
      "es": "Machos y hembras tienen el elegante bigote blanco, y un bigote más largo puede indicar un ave más sana."
    },
    "wiki": "Inca_tern"
  },
  {
    "id": "blackpoll-warbler",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Setophaga striata",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Blackpoll Warbler",
      "es": "Reinita rayada"
    },
    "summary": {
      "en": "A tiny striped warbler that makes one of the longest migrations of any songbird, flying nonstop over the ocean.",
      "es": "Una reinita rayada chiquita que hace una de las migraciones más largas de cualquier pájaro cantor, volando sin parar sobre el mar."
    },
    "where": {
      "en": "A rare migrant, mostly on the Caribbean coast in October and in spring, on its way to and from South America.",
      "es": "Un migrante raro, sobre todo en la costa caribe en octubre y en primavera, de camino hacia o desde Sudamérica."
    },
    "threats": {
      "en": "Its numbers have dropped a lot. Forest loss, windows and fewer insects are some of the reasons.",
      "es": "Sus números han bajado mucho. La pérdida de bosques, las ventanas y la escasez de insectos son algunas razones."
    },
    "help": {
      "en": [
        "Put stickers on big windows so birds don't crash.",
        "Turn off outside lights at night during migration.",
        "Keep trees in towns and gardens."
      ],
      "es": [
        "Pon calcomanías en las ventanas grandes para que las aves no choquen.",
        "Apaga las luces de afuera de noche durante la migración.",
        "Conserva árboles en pueblos y jardines."
      ]
    },
    "funFact": {
      "en": "It can fly about three days without stopping over the Atlantic Ocean, from North America to South America.",
      "es": "Puede volar unos tres días sin parar sobre el océano Atlántico, de Norteamérica a Sudamérica."
    },
    "wiki": "Blackpoll_warbler"
  },
  {
    "id": "long-billed-dowitcher",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Limnodromus scolopaceus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Long-billed Dowitcher",
      "es": "Costurero piquilargo"
    },
    "summary": {
      "en": "A chunky shorebird with an extra-long beak, very similar to its cousin the short-billed dowitcher. It prefers fresh water.",
      "es": "Un ave playera robusta con el pico larguísimo, muy parecida a su primo el costurero piquicorto. Prefiere el agua dulce."
    },
    "where": {
      "en": "Freshwater marshes, lagoons and rice fields in Guanacaste and the northern lowlands, during the dry season.",
      "es": "Pantanos de agua dulce, lagunas y arrozales de Guanacaste y las tierras bajas del norte, durante la época seca."
    },
    "threats": {
      "en": "Freshwater wetlands where it rests are being drained for farms and towns.",
      "es": "Los humedales de agua dulce donde descansa se drenan para cultivos y pueblos."
    },
    "help": {
      "en": [
        "Protect wetlands like Palo Verde and Caño Negro.",
        "Don't disturb feeding flocks.",
        "Learn to tell the two dowitchers apart by their calls."
      ],
      "es": [
        "Protege humedales como Palo Verde y Caño Negro.",
        "No molestes a las bandadas que comen.",
        "Aprende a distinguir a los dos costureros por sus llamadas."
      ]
    },
    "funFact": {
      "en": "The two dowitchers look almost the same. Birders often tell them apart only by their calls.",
      "es": "Los dos costureros se ven casi iguales. Los pajareros a menudo solo los distinguen por sus llamadas."
    },
    "wiki": "Long-billed_dowitcher"
  },
  {
    "id": "heermanns-gull",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Larus heermanni",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Heermann's Gull",
      "es": "Gaviota plomiza"
    },
    "summary": {
      "en": "A dark gray gull with a bright red beak and a white head in breeding season. It visits Costa Rica only rarely.",
      "es": "Una gaviota gris oscuro con el pico rojo brillante y la cabeza blanca en época de cría. Visita Costa Rica muy pocas veces."
    },
    "where": {
      "en": "A rare visitor to Pacific beaches, mostly in Guanacaste.",
      "es": "Un visitante raro de las playas del Pacífico, sobre todo en Guanacaste."
    },
    "threats": {
      "en": "Almost all of them nest on one small island in Mexico, so problems there affect the whole species.",
      "es": "Casi todas anidan en una islita de México, así que los problemas allí afectan a toda la especie."
    },
    "help": {
      "en": [
        "Never feed gulls.",
        "Keep beaches free of trash and fishing line.",
        "Report rare gulls on eBird with photos."
      ],
      "es": [
        "Nunca alimentes a las gaviotas.",
        "Mantén las playas libres de basura y línea de pesca.",
        "Reporta gaviotas raras en eBird con fotos."
      ]
    },
    "funFact": {
      "en": "It sometimes steals fish right out of the beaks of pelicans!",
      "es": "¡A veces les roba los peces del pico a los pelícanos!"
    },
    "wiki": "Heermann's_gull"
  },
  {
    "id": "black-eared-wood-quail",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Odontophorus melanotis",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Black-eared Wood-Quail",
      "es": "Codorniz orejinegra"
    },
    "summary": {
      "en": "A chestnut quail with a black face that lives in groups on the forest floor. Groups sing together in a loud duet at dawn.",
      "es": "Una codorniz castaña con la cara negra que vive en grupos en el suelo del bosque. Los grupos cantan juntos un fuerte dueto al amanecer."
    },
    "where": {
      "en": "Wet forests on the Caribbean slope and northern plains, from the lowlands to the foothills.",
      "es": "Bosques húmedos de la vertiente caribe y las llanuras del norte, desde las tierras bajas hasta las faldas de montaña."
    },
    "threats": {
      "en": "Hunting and forest loss. It is shy and almost never leaves the forest.",
      "es": "La cacería y la pérdida de bosque. Es tímida y casi nunca sale del bosque."
    },
    "help": {
      "en": [
        "Never hunt wood-quail.",
        "Keep dogs out of forests.",
        "Protect large forests."
      ],
      "es": [
        "Nunca caces codornices de montaña.",
        "No dejes entrar perros al bosque.",
        "Protege los bosques grandes."
      ]
    },
    "funFact": {
      "en": "In its duet, one bird starts the song and another finishes it so perfectly that it sounds like one bird.",
      "es": "En su dueto, un ave empieza el canto y otra lo termina tan perfectamente que parece una sola."
    },
    "wiki": "Black-eared_wood_quail"
  },
  {
    "id": "buff-breasted-sandpiper",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Calidris subruficollis",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Buff-breasted Sandpiper",
      "es": "Playero canelo"
    },
    "summary": {
      "en": "A golden-buff sandpiper with a small dove-like head. Unlike most shorebirds, it prefers short grass, not water.",
      "es": "Un playero de color dorado ante con la cabeza pequeña como de paloma. A diferencia de la mayoría de las aves playeras, prefiere el zacate corto, no el agua."
    },
    "where": {
      "en": "A rare migrant on short grass, like airfields, golf courses and pastures, mostly in September and October.",
      "es": "Un migrante raro en zacate corto, como aeropuertos, campos de golf y potreros, sobre todo en setiembre y octubre."
    },
    "threats": {
      "en": "It lost much of its grassland stopovers in the Americas, and pesticides reduce its insect food.",
      "es": "Perdió gran parte de sus pastizales de descanso en América, y los plaguicidas reducen los insectos que come."
    },
    "help": {
      "en": [
        "Avoid pesticides on lawns and fields.",
        "Report rare sandpipers on eBird.",
        "Keep dogs from chasing birds on fields."
      ],
      "es": [
        "Evita los plaguicidas en zacates y campos.",
        "Reporta playeros raros en eBird.",
        "No dejes que los perros persigan aves en los campos."
      ]
    },
    "funFact": {
      "en": "Males show off by raising one wing to flash its white underside, like waving hello.",
      "es": "Los machos presumen levantando un ala para mostrar su parte blanca de abajo, como saludando."
    },
    "wiki": "Buff-breasted_sandpiper"
  },
  {
    "id": "ruddy-foliage-gleaner",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Clibanornis rubiginosus",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Ruddy Foliage-gleaner",
      "es": "Hojarasquero rojizo"
    },
    "summary": {
      "en": "A rusty-brown bird that hops low in thick forest, tossing leaves to find insects. It is very shy.",
      "es": "Un ave café rojiza que brinca bajito en el bosque espeso, tirando hojas para buscar insectos. Es muy tímida."
    },
    "where": {
      "en": "Wet foothill and mountain forests, like the Talamanca range and the Caribbean slope of the volcanoes.",
      "es": "Bosques húmedos de faldas y montañas, como la cordillera de Talamanca y la vertiente caribe de los volcanes."
    },
    "threats": {
      "en": "It lives in dense forest understory, which disappears when forests are cleared or thinned.",
      "es": "Vive en el sotobosque espeso, que desaparece cuando los bosques se talan o se ralean."
    },
    "help": {
      "en": [
        "Protect mountain forests.",
        "Stay on trails.",
        "Report sightings on eBird."
      ],
      "es": [
        "Protege los bosques de montaña.",
        "Camina solo por los senderos.",
        "Reporta tus avistamientos en eBird."
      ]
    },
    "funFact": {
      "en": "It's heard much more than seen: listen for a sharp nasal call from deep in the tangles.",
      "es": "Se oye mucho más de lo que se ve: escucha una llamada nasal aguda desde lo profundo del enredo."
    },
    "wiki": "Ruddy_foliage-gleaner"
  },
  {
    "id": "sooty-shearwater",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Ardenna grisea",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Sooty Shearwater",
      "es": "Pardela gris"
    },
    "summary": {
      "en": "A dark seabird with long narrow wings that glides low over the waves. It travels around the whole Pacific Ocean.",
      "es": "Un ave marina oscura de alas largas y angostas que planea bajito sobre las olas. Recorre todo el océano Pacífico."
    },
    "where": {
      "en": "Far out at sea off the Pacific coast, seen from boats, mostly during migration.",
      "es": "Mar adentro frente a la costa pacífica, se ve desde lanchas, sobre todo durante la migración."
    },
    "threats": {
      "en": "Fishing nets and hooks, overfishing and changes in ocean temperature.",
      "es": "Las redes y anzuelos de pesca, la sobrepesca y los cambios en la temperatura del mar."
    },
    "help": {
      "en": [
        "Support fishing methods that don't catch seabirds.",
        "Never leave fishing line in the sea.",
        "Use less plastic: seabirds mistake it for food."
      ],
      "es": [
        "Apoya métodos de pesca que no atrapan aves marinas.",
        "Nunca dejes línea de pesca en el mar.",
        "Usa menos plástico: las aves marinas lo confunden con comida."
      ]
    },
    "funFact": {
      "en": "Some fly about 64,000 km in a year, one of the longest migrations of any animal.",
      "es": "Algunas vuelan unos 64 000 km en un año, una de las migraciones más largas de cualquier animal."
    },
    "wiki": "Sooty_shearwater"
  },
  {
    "id": "red-knot",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Calidris canutus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Red Knot",
      "es": "Playero rojizo"
    },
    "summary": {
      "en": "A chunky sandpiper that turns brick-red in spring. It is one of the champion long-distance flyers of the bird world.",
      "es": "Un playero regordete que se pone rojo ladrillo en primavera. Es uno de los campeones de vuelos largos del mundo de las aves."
    },
    "where": {
      "en": "A rare migrant on Pacific and Caribbean beaches and mudflats.",
      "es": "Un migrante raro en playas y lodazales del Pacífico y el Caribe."
    },
    "threats": {
      "en": "Fewer food stops along its route, like horseshoe crab eggs in North America, have made its numbers drop.",
      "es": "Menos sitios de comida en su ruta, como los huevos de cangrejo herradura en Norteamérica, han hecho bajar sus números."
    },
    "help": {
      "en": [
        "Give shorebirds space on beaches.",
        "Keep beaches clean.",
        "Support protection of coastal wetlands."
      ],
      "es": [
        "Dales espacio a las aves playeras en la playa.",
        "Mantén las playas limpias.",
        "Apoya la protección de los humedales costeros."
      ]
    },
    "funFact": {
      "en": "Some red knots fly about 15,000 km each way between the Arctic and the tip of South America.",
      "es": "Algunos playeros rojizos vuelan unos 15 000 km de ida entre el Ártico y la punta de Sudamérica."
    },
    "wiki": "Red_knot"
  },
  {
    "id": "chimney-swift",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Chaetura pelagica",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Chimney Swift",
      "es": "Vencejo de chimenea"
    },
    "summary": {
      "en": "A small dark swift shaped like a flying cigar. It passes over Costa Rica on its way between North and South America.",
      "es": "Un vencejo pequeño y oscuro con forma de puro volador. Pasa por Costa Rica en su viaje entre Norte y Sudamérica."
    },
    "where": {
      "en": "Seen flying overhead during migration, mostly over the Caribbean side in spring and fall.",
      "es": "Se ve volando en lo alto durante la migración, sobre todo en el lado caribe en primavera y otoño."
    },
    "threats": {
      "en": "Old chimneys where it nests are being capped or torn down, and there are fewer flying insects.",
      "es": "Las chimeneas viejas donde anida se tapan o se demuelen, y hay menos insectos voladores."
    },
    "help": {
      "en": [
        "Avoid pesticides that kill flying insects.",
        "Leave hollow trees standing.",
        "Look up in migration season and count swifts."
      ],
      "es": [
        "Evita los plaguicidas que matan insectos voladores.",
        "Deja en pie los árboles huecos.",
        "Mira hacia arriba en temporada de migración y cuenta vencejos."
      ]
    },
    "funFact": {
      "en": "It can't perch like other birds: it clings to walls with its tiny feet and stiff tail feathers.",
      "es": "No puede posarse como otras aves: se agarra de las paredes con sus patitas y las plumas tiesas de la cola."
    },
    "wiki": "Chimney_swift"
  },
  {
    "id": "white-rumped-sandpiper",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Calidris fuscicollis",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "White-rumped Sandpiper",
      "es": "Playero lomiblanco"
    },
    "summary": {
      "en": "A small sandpiper with long wings that shows a white patch on its back when it flies.",
      "es": "Un playero pequeño de alas largas que muestra una mancha blanca en la espalda cuando vuela."
    },
    "where": {
      "en": "A rare migrant on beaches, lagoons and rice fields, mostly in spring.",
      "es": "Un migrante raro en playas, lagunas y arrozales, sobre todo en primavera."
    },
    "threats": {
      "en": "Wetland loss along its very long migration from the Arctic to the far south of South America.",
      "es": "La pérdida de humedales en su larguísima migración del Ártico al extremo sur de Sudamérica."
    },
    "help": {
      "en": [
        "Protect wetlands and beaches.",
        "Don't chase shorebirds.",
        "Report rare migrants on eBird."
      ],
      "es": [
        "Protege humedales y playas.",
        "No persigas aves playeras.",
        "Reporta migrantes raros en eBird."
      ]
    },
    "funFact": {
      "en": "Its wings stick out past its tail when it stands, a clue birders use to identify it.",
      "es": "Sus alas sobresalen más allá de la cola cuando está parado, una pista que usan los pajareros para identificarlo."
    },
    "wiki": "White-rumped_sandpiper"
  },
  {
    "id": "tawny-faced-quail",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Rhynchortyx cinctus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Tawny-faced Quail",
      "es": "Codorniz carirrufa"
    },
    "summary": {
      "en": "A small, secretive quail with an orange-brown face that lives on the floor of wet forests.",
      "es": "Una codorniz pequeña y escondida, con la cara café anaranjado, que vive en el suelo de los bosques húmedos."
    },
    "where": {
      "en": "Wet lowland forests of the Caribbean side and northern plains. It is very rarely seen.",
      "es": "Bosques húmedos de tierras bajas del Caribe y las llanuras del norte. Se ve muy pocas veces."
    },
    "threats": {
      "en": "Forest loss and hunting. It needs undisturbed forest floor.",
      "es": "La pérdida de bosque y la cacería. Necesita suelo de bosque sin perturbar."
    },
    "help": {
      "en": [
        "Protect lowland rainforest.",
        "Keep dogs out of forests.",
        "Stay on trails."
      ],
      "es": [
        "Protege el bosque lluvioso de tierras bajas.",
        "No dejes entrar perros al bosque.",
        "Camina solo por los senderos."
      ]
    },
    "funFact": {
      "en": "It's the only species in its group of birds: it has no close relatives anywhere.",
      "es": "Es la única especie de su grupo de aves: no tiene parientes cercanos en ningún lugar."
    },
    "wiki": "Tawny-faced_quail"
  },
  {
    "id": "tahiti-petrel",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Pseudobulweria rostrata",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Tahiti Petrel",
      "es": "Petrel de Tahití"
    },
    "summary": {
      "en": "A large dark seabird with a white belly that nests on Pacific islands and wanders across the ocean.",
      "es": "Un ave marina grande y oscura, con la panza blanca, que anida en islas del Pacífico y recorre el océano."
    },
    "where": {
      "en": "Far offshore in the Pacific, sometimes seen from boats near Isla del Coco.",
      "es": "Mar adentro en el Pacífico, a veces se ve desde lanchas cerca de la Isla del Coco."
    },
    "threats": {
      "en": "Rats and cats on islands eat eggs and chicks, and lights confuse young birds.",
      "es": "Las ratas y los gatos en las islas se comen los huevos y los pichones, y las luces confunden a las aves jóvenes."
    },
    "help": {
      "en": [
        "Support projects that remove rats from seabird islands.",
        "Use less plastic.",
        "Report seabirds seen from boats on eBird."
      ],
      "es": [
        "Apoya proyectos que eliminan ratas de islas con aves marinas.",
        "Usa menos plástico.",
        "Reporta aves marinas vistas desde lanchas en eBird."
      ]
    },
    "funFact": {
      "en": "Petrels have tube-shaped nostrils that help them smell food from far away over the sea.",
      "es": "Los petreles tienen las narices en forma de tubo, que les ayudan a oler comida desde lejos en el mar."
    },
    "wiki": "Tahiti_petrel"
  },
  {
    "id": "gray-bellied-hawk",
    "group": "bird",
    "emoji": "🦅",
    "scientific": "Accipiter poliogaster",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Gray-bellied Hawk",
      "es": "Gavilán pechigrís"
    },
    "summary": {
      "en": "A rare forest hawk with a dark cap and a pale gray belly. It hunts birds inside the forest.",
      "es": "Un gavilán raro del bosque con el gorro oscuro y la panza gris pálido. Caza aves dentro del bosque."
    },
    "where": {
      "en": "A very rare visitor to lowland forests of the south and Caribbean. Most live in South America.",
      "es": "Un visitante rarísimo de los bosques de tierras bajas del sur y el Caribe. La mayoría vive en Sudamérica."
    },
    "threats": {
      "en": "Forest loss in the Amazon and other South American forests.",
      "es": "La pérdida de bosque en la Amazonía y otros bosques de Sudamérica."
    },
    "help": {
      "en": [
        "Protect large forests.",
        "Report rare hawks with photos on eBird.",
        "Never shoot birds of prey."
      ],
      "es": [
        "Protege los bosques grandes.",
        "Reporta gavilanes raros con fotos en eBird.",
        "Nunca le dispares a las aves rapaces."
      ]
    },
    "funFact": {
      "en": "Its young look completely different from adults, with a pattern like the much bigger ornate hawk-eagle.",
      "es": "Sus jóvenes se ven totalmente distintos a los adultos, con un patrón parecido al del águila crestada, mucho más grande."
    },
    "wiki": "Grey-bellied_hawk"
  },
  {
    "id": "bobolink",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Dolichonyx oryzivorus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Bobolink",
      "es": "Tordo arrocero"
    },
    "summary": {
      "en": "A sparrow-like blackbird that migrates through Costa Rica. In spring the males turn black and white with a yellow neck.",
      "es": "Un tordo parecido a un gorrión que migra por Costa Rica. En primavera los machos se ponen blanco y negro con la nuca amarilla."
    },
    "where": {
      "en": "A rare migrant in grassy and rice fields, mostly on the Caribbean side, in fall and spring.",
      "es": "Un migrante raro en zacatales y arrozales, sobre todo en el lado caribe, en otoño y primavera."
    },
    "threats": {
      "en": "Hayfields where it nests are mowed during nesting, and it's sometimes poisoned as a rice pest in South America.",
      "es": "Los campos de heno donde anida se chapean en plena anidación, y en Sudamérica a veces lo envenenan como plaga del arroz."
    },
    "help": {
      "en": [
        "Avoid pesticides on farms.",
        "Leave some grassy areas unmowed.",
        "Report migrants on eBird."
      ],
      "es": [
        "Evita los plaguicidas en las fincas.",
        "Deja algunas áreas de zacate sin chapear.",
        "Reporta migrantes en eBird."
      ]
    },
    "funFact": {
      "en": "It flies about 20,000 km round trip each year between North America and Argentina.",
      "es": "Vuela unos 20 000 km de ida y vuelta cada año entre Norteamérica y Argentina."
    },
    "wiki": "Bobolink"
  },
  {
    "id": "hudsonian-godwit",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Limosa haemastica",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Hudsonian Godwit",
      "es": "Picopando ornamentado"
    },
    "summary": {
      "en": "A large shorebird with a long upturned beak. It makes one of the longest nonstop flights of any bird.",
      "es": "Un ave playera grande con un pico largo y respingado. Hace uno de los vuelos sin parar más largos de cualquier ave."
    },
    "where": {
      "en": "A rare migrant on beaches and lagoons, passing between the Arctic and southern South America.",
      "es": "Un migrante raro en playas y lagunas, de paso entre el Ártico y el sur de Sudamérica."
    },
    "threats": {
      "en": "Climate change in the Arctic and lost stopover wetlands along its route.",
      "es": "El cambio climático en el Ártico y la pérdida de humedales de descanso en su ruta."
    },
    "help": {
      "en": [
        "Protect coastal wetlands.",
        "Give resting shorebirds space.",
        "Report rare migrants on eBird."
      ],
      "es": [
        "Protege los humedales costeros.",
        "Dales espacio a las aves playeras que descansan.",
        "Reporta migrantes raros en eBird."
      ]
    },
    "funFact": {
      "en": "Some fly more than 10,000 km without stopping to rest or eat.",
      "es": "Algunos vuelan más de 10 000 km sin parar a descansar ni comer."
    },
    "wiki": "Hudsonian_godwit"
  },
  {
    "id": "spectacled-petrel",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Procellaria conspicillata",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Spectacled Petrel",
      "es": "Petrel de anteojos"
    },
    "summary": {
      "en": "A big dark seabird with a white ring around its face, like glasses. It nests on just one island in the South Atlantic.",
      "es": "Un ave marina grande y oscura con un anillo blanco en la cara, como anteojos. Anida en una sola isla del Atlántico Sur."
    },
    "where": {
      "en": "An extremely rare wanderer that has been seen at sea off Costa Rica.",
      "es": "Un viajero rarísimo que se ha visto en el mar frente a Costa Rica."
    },
    "threats": {
      "en": "Fishing hooks catch and drown many of them.",
      "es": "Los anzuelos de pesca atrapan y ahogan a muchos."
    },
    "help": {
      "en": [
        "Support seabird-safe fishing.",
        "Use less plastic.",
        "Report rare seabirds with photos."
      ],
      "es": [
        "Apoya la pesca segura para aves marinas.",
        "Usa menos plástico.",
        "Reporta aves marinas raras con fotos."
      ]
    },
    "funFact": {
      "en": "Its whole population nests on Inaccessible Island, a tiny island with a perfect name for a hidden bird home.",
      "es": "Toda su población anida en la isla Inaccesible, un nombre perfecto para un hogar escondido de aves."
    },
    "wiki": "Spectacled_petrel"
  },
  {
    "id": "eastern-whip-poor-will",
    "group": "bird",
    "emoji": "🦉",
    "scientific": "Antrostomus vociferus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Eastern Whip-poor-will",
      "es": "Chotacabras cuerporruín"
    },
    "summary": {
      "en": "A nightjar so well camouflaged it looks like a pile of dead leaves. It catches moths at night with a wide mouth.",
      "es": "Un chotacabras tan bien camuflado que parece un montón de hojas secas. Atrapa polillas de noche con su boca ancha."
    },
    "where": {
      "en": "A rare winter visitor to forests in the north and Pacific side.",
      "es": "Un visitante raro de invierno en bosques del norte y el lado pacífico."
    },
    "threats": {
      "en": "There are fewer moths and big insects, and its forest homes are shrinking.",
      "es": "Hay menos polillas e insectos grandes, y sus bosques se están reduciendo."
    },
    "help": {
      "en": [
        "Turn off outdoor lights you don't need.",
        "Avoid pesticides.",
        "Drive slowly at night on country roads."
      ],
      "es": [
        "Apaga las luces de afuera que no necesites.",
        "Evita los plaguicidas.",
        "Maneja despacio de noche en caminos rurales."
      ]
    },
    "funFact": {
      "en": "Its name copies its song: 'whip-poor-WILL', which it can repeat hundreds of times without stopping.",
      "es": "Su nombre en inglés imita su canto: 'güip-pur-UIL', que puede repetir cientos de veces sin parar."
    },
    "wiki": "Eastern_whip-poor-will"
  },
  {
    "id": "piping-plover",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Charadrius melodus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Piping Plover",
      "es": "Chorlo silbador"
    },
    "summary": {
      "en": "A tiny pale plover, the color of dry sand, with orange legs. It has only been seen in Costa Rica a few times.",
      "es": "Un chorlo pequeñito y pálido, del color de la arena seca, con patas anaranjadas. Se ha visto en Costa Rica solo unas pocas veces."
    },
    "where": {
      "en": "An extremely rare visitor to beaches. It normally spends winter on beaches of the USA and the Caribbean.",
      "es": "Un visitante rarísimo de las playas. Normalmente pasa el invierno en playas de Estados Unidos y el Caribe."
    },
    "threats": {
      "en": "People, dogs and cars on beaches disturb its nests, and many beaches have been built on.",
      "es": "La gente, los perros y los carros en las playas molestan sus nidos, y se ha construido en muchas playas."
    },
    "help": {
      "en": [
        "Never drive on beaches.",
        "Keep dogs leashed on the sand.",
        "Report rare plovers with photos on eBird."
      ],
      "es": [
        "Nunca manejes por la playa.",
        "Mantén a los perros con correa en la arena.",
        "Reporta chorlos raros con fotos en eBird."
      ]
    },
    "funFact": {
      "en": "Its name comes from its soft, piping whistle, which sounds a bit like a flute.",
      "es": "Su nombre viene de su silbido suave, que suena un poco como una flauta."
    },
    "wiki": "Piping_plover"
  },
  {
    "id": "markhams-storm-petrel",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Hydrobates markhami",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Markham's Storm-Petrel",
      "es": "Paíño de Markham"
    },
    "summary": {
      "en": "A small, all-dark seabird that flutters low over the waves picking tiny food from the water.",
      "es": "Un ave marina pequeña y completamente oscura que revolotea sobre las olas recogiendo comida diminuta del agua."
    },
    "where": {
      "en": "Far out at sea in the Pacific, a rare visitor that nests in the deserts of Peru and Chile.",
      "es": "Mar adentro en el Pacífico, un visitante raro que anida en los desiertos de Perú y Chile."
    },
    "threats": {
      "en": "Bright city lights near its desert nests confuse young birds, which crash and can't reach the sea.",
      "es": "Las luces brillantes de las ciudades cerca de sus nidos en el desierto confunden a los jóvenes, que caen y no logran llegar al mar."
    },
    "help": {
      "en": [
        "Use warm, shielded outdoor lights.",
        "Use less plastic.",
        "Report seabirds seen from boats."
      ],
      "es": [
        "Usa luces de afuera cálidas y con pantalla.",
        "Usa menos plástico.",
        "Reporta aves marinas vistas desde lanchas."
      ]
    },
    "funFact": {
      "en": "It nests in cracks in salt crusts in one of the driest deserts on Earth, then flies to sea to eat.",
      "es": "Anida en grietas de costras de sal en uno de los desiertos más secos del planeta, y luego vuela al mar a comer."
    },
    "wiki": "Markham's_storm_petrel"
  },
  {
    "id": "leachs-storm-petrel",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Hydrobates leucorhous",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Leach's Storm-Petrel",
      "es": "Paíño de Leach"
    },
    "summary": {
      "en": "A small dark seabird with a white patch above its tail that bounces over the waves like a bat.",
      "es": "Un ave marina pequeña y oscura con una mancha blanca encima de la cola, que rebota sobre las olas como un murciélago."
    },
    "where": {
      "en": "Far offshore in the Pacific, a rare visitor seen from boats.",
      "es": "Mar adentro en el Pacífico, un visitante raro que se ve desde lanchas."
    },
    "threats": {
      "en": "Its numbers have fallen at its biggest nesting islands, from predators, lights and changes in the ocean.",
      "es": "Sus números han bajado en sus islas de anidación más grandes por depredadores, luces y cambios en el mar."
    },
    "help": {
      "en": [
        "Support seabird island protection.",
        "Use less plastic.",
        "Report seabirds seen from boats on eBird."
      ],
      "es": [
        "Apoya la protección de islas con aves marinas.",
        "Usa menos plástico.",
        "Reporta aves marinas vistas desde lanchas en eBird."
      ]
    },
    "funFact": {
      "en": "It visits its burrow only at night, and it finds it in the dark by smell.",
      "es": "Visita su madriguera solo de noche, y la encuentra en la oscuridad por el olfato."
    },
    "wiki": "Leach's_storm_petrel"
  },
  {
    "id": "passerinis-tanager",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Ramphocelus passerinii",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Passerini's Tanager",
      "es": "Sargento"
    },
    "summary": {
      "en": "The male is velvet black with a bright scarlet back and a silver-blue beak. The female is olive and orange.",
      "es": "El macho es negro aterciopelado con la espalda roja brillante y el pico azul plateado. La hembra es oliva y anaranjada."
    },
    "where": {
      "en": "Gardens, farms, forest edges and riverbanks of the Caribbean lowlands and northern plains, up into the foothills.",
      "es": "Jardines, fincas, bordes de bosque y orillas de ríos de las tierras bajas del Caribe y las llanuras del norte, hasta las faldas de montaña."
    },
    "threats": {
      "en": "It isn't in danger. It's one of the most common birds around homes on the Caribbean side.",
      "es": "No está en peligro. Es una de las aves más comunes alrededor de las casas en el Caribe."
    },
    "help": {
      "en": [
        "Plant native shrubs with berries.",
        "Keep cats indoors.",
        "Avoid pesticides in gardens."
      ],
      "es": [
        "Siembra arbustos nativos con frutitos.",
        "Mantén a los gatos dentro.",
        "Evita los plaguicidas en el jardín."
      ]
    },
    "funFact": {
      "en": "On the Pacific side lives a very similar bird, Cherrie's tanager. The females have different colors, so that's how you tell them apart.",
      "es": "En el Pacífico vive un ave muy parecida, el sargento de Cherrie. Las hembras tienen colores distintos, y así se diferencian."
    },
    "wiki": "Passerini's_tanager"
  },
  {
    "id": "great-kiskadee",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Pitangus sulphuratus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Great Kiskadee",
      "es": "Cristo fue"
    },
    "summary": {
      "en": "A loud bird with a bright yellow belly and a black-and-white striped head. It shouts 'Cris-to-fue!' all day long.",
      "es": "Un ave bulliciosa con la panza amarillo brillante y la cabeza con rayas blancas y negras. Grita '¡Cris-to-fue!' todo el día."
    },
    "where": {
      "en": "Everywhere in the lowlands and the Central Valley: towns, parks, farms and riversides.",
      "es": "En todas las tierras bajas y el Valle Central: pueblos, parques, fincas y orillas de ríos."
    },
    "threats": {
      "en": "It isn't in danger. It does very well near people.",
      "es": "No está en peligro. Le va muy bien cerca de la gente."
    },
    "help": {
      "en": [
        "Keep some trees in your yard for nesting.",
        "Never use sticky traps or poisons outdoors.",
        "Learn its call and teach it to friends."
      ],
      "es": [
        "Conserva algunos árboles en tu patio para que aniden.",
        "Nunca uses trampas pegajosas ni venenos afuera.",
        "Aprende su canto y enséñaselo a tus amigos."
      ]
    },
    "funFact": {
      "en": "It eats almost anything: insects, fruit, lizards, and it even dives into water to catch small fish like a kingfisher.",
      "es": "Come casi de todo: insectos, frutas, lagartijas, y hasta se lanza al agua a pescar pececitos como un martín pescador."
    },
    "wiki": "Great_kiskadee"
  },
  {
    "id": "great-tailed-grackle",
    "group": "bird",
    "emoji": "🐦‍⬛",
    "scientific": "Quiscalus mexicanus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Great-tailed Grackle",
      "es": "Zanate"
    },
    "summary": {
      "en": "A shiny black bird with yellow eyes and a long tail shaped like a boat's keel. Females are brown and smaller.",
      "es": "Un ave negra y brillante, de ojos amarillos y cola larga en forma de quilla de barco. Las hembras son cafés y más pequeñas."
    },
    "where": {
      "en": "Towns, parks and farms across the country, especially in the Central Valley and Guanacaste.",
      "es": "Pueblos, parques y fincas en todo el país, sobre todo en el Valle Central y Guanacaste."
    },
    "threats": {
      "en": "It isn't in danger at all. It has spread a lot as cities have grown.",
      "es": "No está en peligro para nada. Se ha extendido mucho conforme crecieron las ciudades."
    },
    "help": {
      "en": [
        "Don't leave food scraps or trash open.",
        "Watch its funny displays from a distance.",
        "Keep parks green with native trees."
      ],
      "es": [
        "No dejes restos de comida ni basura destapada.",
        "Observa sus divertidas exhibiciones desde lejos.",
        "Mantén los parques verdes con árboles nativos."
      ]
    },
    "funFact": {
      "en": "Males puff up, point their beaks to the sky and make squeaky, rattling sounds like a rusty gate to impress females.",
      "es": "Los machos se esponjan, apuntan el pico al cielo y hacen chillidos y matracas como un portón oxidado para impresionar a las hembras."
    },
    "wiki": "Great-tailed_grackle"
  },
  {
    "id": "black-vulture",
    "group": "bird",
    "emoji": "🦅",
    "scientific": "Coragyps atratus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Black Vulture",
      "es": "Zopilote negro"
    },
    "summary": {
      "en": "A big black bird with a bare gray head. It soars in groups looking for dead animals to eat, cleaning up nature.",
      "es": "Un ave grande y negra con la cabeza pelada y gris. Planea en grupos buscando animales muertos para comer, limpiando la naturaleza."
    },
    "where": {
      "en": "All over Costa Rica, from beaches to mountains, often around towns, farms and garbage dumps.",
      "es": "En todo Costa Rica, desde las playas hasta las montañas, a menudo cerca de pueblos, fincas y botaderos."
    },
    "threats": {
      "en": "It isn't in danger, but some die from poison put out for other animals.",
      "es": "No está en peligro, pero algunos mueren por venenos puestos para otros animales."
    },
    "help": {
      "en": [
        "Never use poison baits.",
        "Remember: vultures stop diseases from spreading by eating dead animals.",
        "Watch them soar on warm mornings."
      ],
      "es": [
        "Nunca uses cebos envenenados.",
        "Recuerda: los zopilotes evitan que se propaguen enfermedades al comerse animales muertos.",
        "Obsérvalos planear en las mañanas calientes."
      ]
    },
    "funFact": {
      "en": "Its stomach acid is so strong it can kill germs that would make other animals very sick.",
      "es": "El ácido de su estómago es tan fuerte que mata gérmenes que enfermarían mucho a otros animales."
    },
    "wiki": "Black_vulture"
  },
  {
    "id": "rufous-tailed-hummingbird",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Amazilia tzacatl",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Rufous-tailed Hummingbird",
      "es": "Colibrí colirrufo"
    },
    "summary": {
      "en": "A shiny green hummingbird with a reddish-brown tail and a red beak with a black tip. It's the hummingbird you'll see most often.",
      "es": "Un colibrí verde brillante con la cola café rojiza y el pico rojo con la punta negra. Es el colibrí que más vas a ver."
    },
    "where": {
      "en": "Gardens, parks, farms and forest edges almost everywhere below the high mountains.",
      "es": "Jardines, parques, fincas y bordes de bosque casi en todas partes por debajo de las montañas altas."
    },
    "threats": {
      "en": "It isn't in danger. Pesticides on flowers can hurt it.",
      "es": "No está en peligro. Los plaguicidas en las flores le pueden hacer daño."
    },
    "help": {
      "en": [
        "Plant native flowers like heliconias and porterweed.",
        "Avoid pesticides in your garden.",
        "If you use a feeder, clean it every few days."
      ],
      "es": [
        "Siembra flores nativas como heliconias y rabo de gato.",
        "Evita los plaguicidas en tu jardín.",
        "Si usas un bebedero, límpialo cada pocos días."
      ]
    },
    "funFact": {
      "en": "It's tiny but bossy: it chases other hummingbirds, and even big bees, away from 'its' flowers.",
      "es": "Es chiquito pero mandón: persigue a otros colibríes, y hasta a abejas grandes, para alejarlos de 'sus' flores."
    },
    "wiki": "Rufous-tailed_hummingbird"
  },
  {
    "id": "blue-gray-tanager",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Thraupis episcopus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Blue-gray Tanager",
      "es": "Viudita"
    },
    "summary": {
      "en": "A soft blue-gray bird with brighter blue wings. It loves bananas and papayas at bird feeders.",
      "es": "Un ave de color azul grisáceo suave con las alas de un azul más intenso. Le encantan los bananos y las papayas en los comederos."
    },
    "where": {
      "en": "Gardens, parks, farms and towns almost everywhere below the high mountains.",
      "es": "Jardines, parques, fincas y pueblos casi en todas partes por debajo de las montañas altas."
    },
    "threats": {
      "en": "It isn't in danger. It's one of the most common birds in Costa Rican gardens.",
      "es": "No está en peligro. Es una de las aves más comunes de los jardines de Costa Rica."
    },
    "help": {
      "en": [
        "Offer a little ripe fruit on a clean feeder.",
        "Plant native fruiting trees.",
        "Keep cats indoors."
      ],
      "es": [
        "Ofrece un poco de fruta madura en un comedero limpio.",
        "Siembra árboles frutales nativos.",
        "Mantén a los gatos dentro."
      ]
    },
    "funFact": {
      "en": "It often builds its nest in palms, banana plants and even on buildings, right next to people.",
      "es": "Suele hacer su nido en palmas, matas de banano y hasta en edificios, justo al lado de la gente."
    },
    "wiki": "Blue-grey_tanager"
  },
  {
    "id": "lessons-motmot",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Momotus lessonii",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Lesson's Motmot",
      "es": "Bobo"
    },
    "summary": {
      "en": "A green bird with a turquoise crown and a long tail with two 'rackets' at the tip, which it swings like a clock pendulum.",
      "es": "Un ave verde con la corona turquesa y una cola larga con dos 'raquetas' en la punta, que mueve como el péndulo de un reloj."
    },
    "where": {
      "en": "Forests, coffee farms and shady gardens, especially in the Central Valley and the Pacific side.",
      "es": "Bosques, cafetales y jardines con sombra, sobre todo en el Valle Central y el lado pacífico."
    },
    "threats": {
      "en": "It isn't in danger, but it needs earth banks to dig its nest tunnels.",
      "es": "No está en peligro, pero necesita taludes de tierra para excavar sus túneles de nido."
    },
    "help": {
      "en": [
        "Leave dirt banks and ravines with plants.",
        "Keep shade trees in coffee farms.",
        "Keep cats indoors."
      ],
      "es": [
        "Conserva los taludes y barrancos con plantas.",
        "Mantén árboles de sombra en los cafetales.",
        "Mantén a los gatos dentro."
      ]
    },
    "funFact": {
      "en": "Its call is a soft 'hoot-hoot', and its Spanish name 'bobo' means silly, because it sits still and lets people come close.",
      "es": "Su canto es un suave 'hu-hu', y le dicen 'bobo' porque se queda quieto y deja que la gente se acerque."
    },
    "wiki": "Lesson's_motmot"
  },
  {
    "id": "tropical-kingbird",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Tyrannus melancholicus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Tropical Kingbird",
      "es": "Tirano tropical"
    },
    "summary": {
      "en": "A gray-headed bird with a yellow belly that sits on wires and flies out to snap up insects in the air.",
      "es": "Un ave de cabeza gris y panza amarilla que se posa en los cables y sale volando a atrapar insectos en el aire."
    },
    "where": {
      "en": "Open areas everywhere: towns, pastures, beaches and roadsides, all over the country.",
      "es": "Áreas abiertas en todas partes: pueblos, potreros, playas y orillas de caminos, en todo el país."
    },
    "threats": {
      "en": "It isn't in danger. It does well in open places made by people.",
      "es": "No está en peligro. Le va bien en lugares abiertos hechos por la gente."
    },
    "help": {
      "en": [
        "Avoid pesticides that kill flying insects.",
        "Keep some trees in pastures and towns.",
        "Watch it hunt from a power line."
      ],
      "es": [
        "Evita los plaguicidas que matan insectos voladores.",
        "Conserva algunos árboles en potreros y pueblos.",
        "Obsérvalo cazar desde un cable eléctrico."
      ]
    },
    "funFact": {
      "en": "It is brave: it will chase hawks and vultures that get too close to its nest.",
      "es": "Es valiente: persigue a gavilanes y zopilotes que se acercan demasiado a su nido."
    },
    "wiki": "Tropical_kingbird"
  },
  {
    "id": "green-crowned-brilliant",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Heliodoxa jacula",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Green-crowned Brilliant",
      "es": "Brillante frentiverde"
    },
    "summary": {
      "en": "A large, sparkling green hummingbird. Males have a small violet spot on the throat that shines in the light.",
      "es": "Un colibrí grande y verde brillante. Los machos tienen una manchita violeta en la garganta que brilla con la luz."
    },
    "where": {
      "en": "Cloud and mountain forests, like Monteverde, the volcanoes of the Central Valley and the Talamanca foothills.",
      "es": "Bosques nubosos y de montaña, como Monteverde, los volcanes del Valle Central y las faldas de Talamanca."
    },
    "threats": {
      "en": "It isn't in danger, but it needs mountain forests with flowers.",
      "es": "No está en peligro, pero necesita bosques de montaña con flores."
    },
    "help": {
      "en": [
        "Protect cloud forests.",
        "Plant native mountain flowers.",
        "Support lodges that keep forest around their gardens."
      ],
      "es": [
        "Protege los bosques nubosos.",
        "Siembra flores nativas de montaña.",
        "Apoya los albergues que conservan bosque alrededor de sus jardines."
      ]
    },
    "funFact": {
      "en": "Unlike most hummingbirds, it often lands on a flower to drink instead of hovering.",
      "es": "A diferencia de la mayoría de los colibríes, a menudo se posa en la flor para beber en vez de quedarse en el aire."
    },
    "wiki": "Green-crowned_brilliant"
  },
  {
    "id": "lesser-violetear",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Colibri cyanotus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Lesser Violetear",
      "es": "Colibrí orejivioláceo"
    },
    "summary": {
      "en": "A green hummingbird with a shiny violet patch by each ear. It sings a squeaky song over and over from a high branch.",
      "es": "Un colibrí verde con una mancha violeta brillante junto a cada oreja. Canta una canción chillona una y otra vez desde una rama alta."
    },
    "where": {
      "en": "Mountain gardens, pastures and forest edges, like Monteverde, Poás, Irazú and San Gerardo de Dota.",
      "es": "Jardines de montaña, potreros y bordes de bosque, como Monteverde, Poás, Irazú y San Gerardo de Dota."
    },
    "threats": {
      "en": "It isn't in danger. It's common in the mountains, as long as there are flowers.",
      "es": "No está en peligro. Es común en las montañas, siempre que haya flores."
    },
    "help": {
      "en": [
        "Plant native mountain flowers.",
        "Clean hummingbird feeders often.",
        "Protect forest edges in the highlands."
      ],
      "es": [
        "Siembra flores nativas de montaña.",
        "Limpia a menudo los bebederos de colibríes.",
        "Protege los bordes de bosque en las tierras altas."
      ]
    },
    "funFact": {
      "en": "Males sing for hours from the same perch, which can make them easy to find.",
      "es": "Los machos cantan durante horas desde la misma rama, lo que los hace fáciles de encontrar."
    },
    "wiki": "Lesser_violetear"
  },
  {
    "id": "collared-aracari",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Pteroglossus torquatus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Collared Aracari",
      "es": "Cusingo"
    },
    "summary": {
      "en": "A small toucan with a yellow belly, a red band and a big striped beak. Groups hop through the treetops eating fruit.",
      "es": "Un tucán pequeño con la panza amarilla, una banda roja y un pico grande rayado. Los grupos brincan por las copas comiendo frutas."
    },
    "where": {
      "en": "Lowland forests and farms with tall trees on the Caribbean side and northern plains, and some parts of the Pacific.",
      "es": "Bosques de tierras bajas y fincas con árboles altos en el Caribe y las llanuras del norte, y algunas partes del Pacífico."
    },
    "threats": {
      "en": "It isn't in danger, but it needs big trees with holes for nesting.",
      "es": "No está en peligro, pero necesita árboles grandes con huecos para anidar."
    },
    "help": {
      "en": [
        "Keep big old trees on farms.",
        "Never buy wild birds as pets.",
        "Plant native fruit trees."
      ],
      "es": [
        "Conserva los árboles grandes y viejos en las fincas.",
        "Nunca compres aves silvestres como mascotas.",
        "Siembra árboles frutales nativos."
      ]
    },
    "funFact": {
      "en": "Up to six aracaris sleep together in one tree hole, folding their tails over their backs to fit!",
      "es": "¡Hasta seis cusingos duermen juntos en un hueco de árbol, doblando la cola sobre la espalda para caber!"
    },
    "wiki": "Collared_aracari"
  },
  {
    "id": "little-blue-heron",
    "group": "bird",
    "emoji": "🦩",
    "scientific": "Egretta caerulea",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Little Blue Heron",
      "es": "Garceta azul"
    },
    "summary": {
      "en": "A slate-blue heron that walks slowly in shallow water to catch fish. Young ones are completely white!",
      "es": "Una garza azul pizarra que camina despacio por el agua bajita para pescar. ¡Las jóvenes son completamente blancas!"
    },
    "where": {
      "en": "Mangroves, rivers, rice fields and lagoons all along both coasts and the lowlands.",
      "es": "Manglares, ríos, arrozales y lagunas a lo largo de ambas costas y las tierras bajas."
    },
    "threats": {
      "en": "It isn't in danger, but it needs clean wetlands.",
      "es": "No está en peligro, pero necesita humedales limpios."
    },
    "help": {
      "en": [
        "Protect mangroves and wetlands.",
        "Never throw trash in rivers.",
        "Watch herons quietly from a distance."
      ],
      "es": [
        "Protege los manglares y humedales.",
        "Nunca tires basura a los ríos.",
        "Observa las garzas en silencio y desde lejos."
      ]
    },
    "funFact": {
      "en": "White young herons can feed among snowy egrets, and scientists think the disguise helps them catch more fish.",
      "es": "Las garzas jóvenes blancas pueden comer junto a las garcetas nivosas, y los científicos creen que ese disfraz les ayuda a pescar más."
    },
    "wiki": "Little_blue_heron"
  },
  {
    "id": "green-heron",
    "group": "bird",
    "emoji": "🦩",
    "scientific": "Butorides virescens",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Green Heron",
      "es": "Garcilla verde"
    },
    "summary": {
      "en": "A small, hunched heron with a chestnut neck and greenish back. It waits very still at the water's edge, then strikes fast.",
      "es": "Una garza pequeña y encorvada, con el cuello castaño y la espalda verdosa. Espera muy quieta a la orilla del agua y luego ataca rapidísimo."
    },
    "where": {
      "en": "Rivers, ponds, mangroves and canals almost everywhere in the lowlands and the Central Valley.",
      "es": "Ríos, lagunas, manglares y canales casi en todas las tierras bajas y el Valle Central."
    },
    "threats": {
      "en": "It isn't in danger. Water pollution is the main problem.",
      "es": "No está en peligro. La contaminación del agua es el principal problema."
    },
    "help": {
      "en": [
        "Keep rivers and ponds clean.",
        "Don't throw fishing line in the water.",
        "Protect plants along riverbanks."
      ],
      "es": [
        "Mantén limpios los ríos y las lagunas.",
        "No tires línea de pesca al agua.",
        "Protege las plantas a la orilla de los ríos."
      ]
    },
    "funFact": {
      "en": "It's one of the few birds that uses tools: it drops bits of bread or insects on the water as bait to attract fish!",
      "es": "Es de las pocas aves que usan herramientas: ¡deja caer pedacitos de pan o insectos en el agua como carnada para atraer peces!"
    },
    "wiki": "Green_heron"
  },
  {
    "id": "red-legged-honeycreeper",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Cyanerpes cyaneus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Red-legged Honeycreeper",
      "es": "Mielero patirrojo"
    },
    "summary": {
      "en": "The male is bright blue and black with a turquoise cap and bright red legs. It drinks nectar and eats fruit.",
      "es": "El macho es azul brillante y negro, con un gorro turquesa y patas rojas brillantes. Toma néctar y come frutas."
    },
    "where": {
      "en": "Forest edges, gardens and farms in the lowlands and foothills of both coasts.",
      "es": "Bordes de bosque, jardines y fincas de las tierras bajas y faldas de montaña de ambas costas."
    },
    "threats": {
      "en": "It isn't in danger, but it's sometimes caught and sold as a cage bird.",
      "es": "No está en peligro, pero a veces lo atrapan y venden como ave de jaula."
    },
    "help": {
      "en": [
        "Never buy wild birds in cages.",
        "Plant flowering native trees.",
        "Offer fruit on a clean feeder."
      ],
      "es": [
        "Nunca compres aves silvestres en jaulas.",
        "Siembra árboles nativos con flores.",
        "Ofrece fruta en un comedero limpio."
      ]
    },
    "funFact": {
      "en": "After nesting, males lose their blue colors and turn greenish like females for a few months.",
      "es": "Después de anidar, los machos pierden su azul y se vuelven verdosos como las hembras por unos meses."
    },
    "wiki": "Red-legged_honeycreeper"
  },
  {
    "id": "rufous-collared-sparrow",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Zonotrichia capensis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Rufous-collared Sparrow",
      "es": "Comemaíz"
    },
    "summary": {
      "en": "A sparrow with a little crest, a striped head and a rusty collar. It sings a sweet whistle on rooftops and lawns.",
      "es": "Un pinzón con un copetito, la cabeza rayada y un collar rojizo. Canta un silbido dulce en techos y zacates."
    },
    "where": {
      "en": "Towns, gardens, farms and pastures in the Central Valley and the mountains.",
      "es": "Pueblos, jardines, fincas y potreros del Valle Central y las montañas."
    },
    "threats": {
      "en": "It isn't in danger. It's one of the most familiar birds in Costa Rican cities.",
      "es": "No está en peligro. Es una de las aves más conocidas en las ciudades de Costa Rica."
    },
    "help": {
      "en": [
        "Keep cats indoors.",
        "Leave some seed-bearing grass and plants.",
        "Avoid pesticides on lawns."
      ],
      "es": [
        "Mantén a los gatos dentro.",
        "Deja algunos zacates y plantas con semillas.",
        "Evita los plaguicidas en el zacate."
      ]
    },
    "funFact": {
      "en": "Its song is so common that many Ticos hear it every morning without knowing which bird it is.",
      "es": "Su canto es tan común que muchos ticos lo oyen cada mañana sin saber qué ave es."
    },
    "wiki": "Rufous-collared_sparrow"
  },
  {
    "id": "white-throated-magpie-jay",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Cyanocorax formosus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "White-throated Magpie-Jay",
      "es": "Urraca"
    },
    "summary": {
      "en": "A big, noisy blue-and-white jay with a long tail and a curly crest. Groups explore everything, including picnics!",
      "es": "Una urraca grande y bulliciosa, azul y blanca, con la cola larga y un copete rizado. ¡Los grupos exploran todo, hasta los picnics!"
    },
    "where": {
      "en": "Dry forest, farms and beach towns of Guanacaste and the North Pacific.",
      "es": "Bosque seco, fincas y pueblos de playa de Guanacaste y el Pacífico Norte."
    },
    "threats": {
      "en": "It isn't in danger. People feeding it human food can make it sick.",
      "es": "No está en peligro. Darle comida humana la puede enfermar."
    },
    "help": {
      "en": [
        "Don't feed magpie-jays snacks.",
        "Keep food covered at picnics.",
        "Protect trees in beach towns."
      ],
      "es": [
        "No les des boquitas a las urracas.",
        "Mantén la comida tapada en los paseos.",
        "Protege los árboles de los pueblos de playa."
      ]
    },
    "funFact": {
      "en": "Young magpie-jays from earlier years help their parents feed the new chicks.",
      "es": "Las urracas jóvenes de años anteriores ayudan a sus papás a alimentar a los nuevos pichones."
    },
    "wiki": "White-throated_magpie-jay"
  },
  {
    "id": "summer-tanager",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Piranga rubra",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Summer Tanager",
      "es": "Cardenal veranero"
    },
    "summary": {
      "en": "The male is completely rosy red. It visits Costa Rica from North America for the winter and loves to eat wasps and bees.",
      "es": "El macho es completamente rojo rosado. Visita Costa Rica desde Norteamérica en invierno y le encanta comer avispas y abejas."
    },
    "where": {
      "en": "Gardens, parks, coffee farms and forests across the country, from about September to April.",
      "es": "Jardines, parques, cafetales y bosques en todo el país, más o menos de setiembre a abril."
    },
    "threats": {
      "en": "It isn't in danger, but migrant birds face many dangers on their long trips.",
      "es": "No está en peligro, pero las aves migratorias enfrentan muchos peligros en sus largos viajes."
    },
    "help": {
      "en": [
        "Keep trees in towns and gardens.",
        "Put stickers on big windows.",
        "Support shade-grown coffee."
      ],
      "es": [
        "Conserva árboles en pueblos y jardines.",
        "Pon calcomanías en las ventanas grandes.",
        "Apoya el café de sombra."
      ]
    },
    "funFact": {
      "en": "It catches wasps in the air and rubs them on a branch to remove the stinger before eating them.",
      "es": "Atrapa avispas en el aire y las frota en una rama para quitarles el aguijón antes de comérselas."
    },
    "wiki": "Summer_tanager"
  },
  {
    "id": "common-black-hawk",
    "group": "bird",
    "emoji": "🦅",
    "scientific": "Buteogallus anthracinus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Common Black Hawk",
      "es": "Gavilán cangrejero"
    },
    "summary": {
      "en": "A chunky black hawk with yellow legs and a white band on its tail. Its Spanish name means 'crab hawk', because it loves crabs.",
      "es": "Un gavilán negro y robusto, de patas amarillas y una banda blanca en la cola. Le dicen 'cangrejero' porque le encantan los cangrejos."
    },
    "where": {
      "en": "Mangroves, beaches and rivers on both coasts.",
      "es": "Manglares, playas y ríos de ambas costas."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy mangroves.",
      "es": "No está en peligro, pero depende de manglares sanos."
    },
    "help": {
      "en": [
        "Protect mangroves.",
        "Never shoot hawks: they keep nature in balance.",
        "Keep beaches clean."
      ],
      "es": [
        "Protege los manglares.",
        "Nunca le dispares a los gavilanes: mantienen el equilibrio de la naturaleza.",
        "Mantén las playas limpias."
      ]
    },
    "funFact": {
      "en": "It hunts by walking along beaches and mudflats like a chicken, grabbing crabs with its feet.",
      "es": "Caza caminando por playas y lodazales como una gallina, agarrando cangrejos con las patas."
    },
    "wiki": "Common_black_hawk"
  },
  {
    "id": "northern-jacana",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Jacana spinosa",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Northern Jacana",
      "es": "Gallito de agua"
    },
    "summary": {
      "en": "A chestnut bird with a yellow forehead and huge, long toes that let it walk on floating plants as if walking on water.",
      "es": "Un ave castaña con la frente amarilla y dedos larguísimos que le permiten caminar sobre plantas flotantes, como si caminara sobre el agua."
    },
    "where": {
      "en": "Marshes, ponds and rivers with floating plants in the lowlands, like Palo Verde, Caño Negro and Tortuguero.",
      "es": "Pantanos, lagunas y ríos con plantas flotantes en las tierras bajas, como Palo Verde, Caño Negro y Tortuguero."
    },
    "threats": {
      "en": "It isn't in danger, but it needs wetlands.",
      "es": "No está en peligro, pero necesita humedales."
    },
    "help": {
      "en": [
        "Protect wetlands and ponds.",
        "Never throw trash in lagoons.",
        "Watch them from boats quietly."
      ],
      "es": [
        "Protege los humedales y lagunas.",
        "Nunca tires basura en las lagunas.",
        "Obsérvalos en silencio desde los botes."
      ]
    },
    "funFact": {
      "en": "Jacana dads sit on the eggs and care for the chicks, and can even carry them under their wings!",
      "es": "¡Los papás gallito de agua empollan los huevos y cuidan a los pollitos, y hasta los cargan bajo las alas!"
    },
    "wiki": "Northern_jacana"
  },
  {
    "id": "yellow-headed-caracara",
    "group": "bird",
    "emoji": "🦅",
    "scientific": "Daptrius chimachima",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Yellow-headed Caracara",
      "es": "Caracara cabecigualdo"
    },
    "summary": {
      "en": "A falcon with a creamy-yellow head and dark wings. It often rides on cows and picks ticks off them!",
      "es": "¡Un halcón con la cabeza amarillo crema y las alas oscuras. A menudo se monta en las vacas y les quita las garrapatas!"
    },
    "where": {
      "en": "Pastures, farms and roadsides, mostly on the Pacific side and in the south.",
      "es": "Potreros, fincas y orillas de caminos, sobre todo en el Pacífico y el sur."
    },
    "threats": {
      "en": "It isn't in danger. It's common and has been spreading as forests were turned into pastures.",
      "es": "No está en peligro. Es común y se ha extendido conforme los bosques se convirtieron en potreros."
    },
    "help": {
      "en": [
        "Never shoot birds of prey.",
        "Avoid poison baits on farms.",
        "Watch it help cattle by eating ticks."
      ],
      "es": [
        "Nunca le dispares a las aves rapaces.",
        "Evita los cebos envenenados en las fincas.",
        "Observa cómo ayuda al ganado comiéndole garrapatas."
      ]
    },
    "funFact": {
      "en": "It arrived in Costa Rica from Panama only in the 1970s and has spread across the country.",
      "es": "Llegó a Costa Rica desde Panamá apenas en los años setenta y se ha extendido por el país."
    },
    "wiki": "Yellow-headed_caracara"
  },
  {
    "id": "gray-headed-chachalaca",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Ortalis cinereiceps",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Gray-headed Chachalaca",
      "es": "Chachalaca cabecigrís"
    },
    "summary": {
      "en": "A brown, chicken-like bird with a gray head and reddish wings. Groups make a loud racket in the treetops.",
      "es": "Un ave café, parecida a una gallina, con la cabeza gris y las alas rojizas. Los grupos hacen un escándalo en las copas de los árboles."
    },
    "where": {
      "en": "Forest edges, farms and gardens on the Caribbean side and the South Pacific.",
      "es": "Bordes de bosque, fincas y jardines en el Caribe y el Pacífico Sur."
    },
    "threats": {
      "en": "It isn't in danger, but it's hunted in some places.",
      "es": "No está en peligro, pero la cazan en algunos lugares."
    },
    "help": {
      "en": [
        "Never hunt chachalacas.",
        "Plant native fruit trees.",
        "Keep dogs from chasing birds."
      ],
      "es": [
        "Nunca caces chachalacas.",
        "Siembra árboles frutales nativos.",
        "No dejes que los perros persigan aves."
      ]
    },
    "funFact": {
      "en": "Its name sounds like its noisy call: 'cha-cha-LAC-a!'",
      "es": "Su nombre suena como su llamada bulliciosa: '¡cha-cha-LA-ca!'"
    },
    "wiki": "Grey-headed_chachalaca"
  },
  {
    "id": "palm-tanager",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Thraupis palmarum",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Palm Tanager",
      "es": "Tangara palmera"
    },
    "summary": {
      "en": "A dull olive tanager with black flight feathers. It hangs upside down in palm leaves looking for insects and fruit.",
      "es": "Una tangara verde oliva opaco, con las plumas de vuelo negras. Se cuelga de cabeza en las hojas de palma buscando insectos y frutas."
    },
    "where": {
      "en": "Gardens, towns and farms with palms in the lowlands and foothills, mostly on the Caribbean side and the South Pacific.",
      "es": "Jardines, pueblos y fincas con palmas en las tierras bajas y faldas de montaña, sobre todo en el Caribe y el Pacífico Sur."
    },
    "threats": {
      "en": "It isn't in danger. It loves places with palms near people.",
      "es": "No está en peligro. Le encantan los lugares con palmas cerca de la gente."
    },
    "help": {
      "en": [
        "Plant native palms.",
        "Offer fruit on a clean feeder.",
        "Keep cats indoors."
      ],
      "es": [
        "Siembra palmas nativas.",
        "Ofrece fruta en un comedero limpio.",
        "Mantén a los gatos dentro."
      ]
    },
    "funFact": {
      "en": "It often builds its nest right inside the crown of a palm tree.",
      "es": "A menudo hace su nido justo dentro de la copa de una palmera."
    },
    "wiki": "Palm_tanager"
  },
  {
    "id": "violet-sabrewing",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Campylopterus hemileucurus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Violet Sabrewing",
      "es": "Ala de sable violáceo"
    },
    "summary": {
      "en": "A huge hummingbird, deep violet with flashing white tail corners. It's the biggest hummingbird in Costa Rica.",
      "es": "Un colibrí enorme, violeta profundo con las esquinas de la cola blancas. Es el colibrí más grande de Costa Rica."
    },
    "where": {
      "en": "Mountain and cloud forests, like Monteverde and the slopes of the volcanoes, especially near heliconias and wild bananas.",
      "es": "Bosques de montaña y nubosos, como Monteverde y las laderas de los volcanes, sobre todo cerca de heliconias y platanillas."
    },
    "threats": {
      "en": "It isn't in danger, but it needs forest with lots of flowers.",
      "es": "No está en peligro, pero necesita bosque con muchas flores."
    },
    "help": {
      "en": [
        "Plant heliconias and other native flowers.",
        "Protect cloud forests.",
        "Clean hummingbird feeders often."
      ],
      "es": [
        "Siembra heliconias y otras flores nativas.",
        "Protege los bosques nubosos.",
        "Limpia a menudo los bebederos de colibríes."
      ]
    },
    "funFact": {
      "en": "Males have thick, bent wing feathers like little sabers, which gave them their name.",
      "es": "Los machos tienen plumas del ala gruesas y dobladas como pequeños sables, y de ahí viene su nombre."
    },
    "wiki": "Violet_sabrewing"
  },
  {
    "id": "spotted-sandpiper",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Actitis macularius",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Spotted Sandpiper",
      "es": "Alzacolita"
    },
    "summary": {
      "en": "A small shorebird that bobs its tail up and down all the time as it walks along rivers and beaches.",
      "es": "Un ave playera pequeña que sube y baja la cola todo el tiempo mientras camina por ríos y playas."
    },
    "where": {
      "en": "Rivers, beaches, lakes and even city streams all over the country, mostly from August to May.",
      "es": "Ríos, playas, lagos y hasta quebradas de la ciudad en todo el país, sobre todo de agosto a mayo."
    },
    "threats": {
      "en": "It isn't in danger. It's one of the most widespread migrant shorebirds.",
      "es": "No está en peligro. Es una de las aves playeras migratorias más repartidas."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean.",
        "Give birds space on the shore.",
        "Learn which birds come from far away each year."
      ],
      "es": [
        "Mantén limpios los ríos y las quebradas.",
        "Dales espacio a las aves en la orilla.",
        "Aprende qué aves vienen de lejos cada año."
      ]
    },
    "funFact": {
      "en": "Its Spanish name 'alzacolita' means 'little tail-lifter', because of its constant bobbing.",
      "es": "Le dicen 'alzacolita' porque no deja de subir y bajar la cola."
    },
    "wiki": "Spotted_sandpiper"
  },
  {
    "id": "hoffmanns-woodpecker",
    "group": "bird",
    "emoji": "🐦",
    "scientific": "Melanerpes hoffmannii",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Hoffmann's Woodpecker",
      "es": "Carpintero de Hoffmann"
    },
    "summary": {
      "en": "A woodpecker with a barred black-and-white back, a yellow nape, and a red cap on the males. You often hear it drumming on wood.",
      "es": "Un carpintero con la espalda barrada de blanco y negro, la nuca amarilla y un gorro rojo en los machos. A menudo se le oye tamboreando en la madera."
    },
    "where": {
      "en": "Gardens, parks, coffee farms and dry forest in the Central Valley and the North Pacific.",
      "es": "Jardines, parques, cafetales y bosque seco del Valle Central y el Pacífico Norte."
    },
    "threats": {
      "en": "It isn't in danger. It has even spread as forests turned into open areas.",
      "es": "No está en peligro. Incluso se ha extendido conforme los bosques se volvieron áreas abiertas."
    },
    "help": {
      "en": [
        "Leave dead trees standing when it's safe: woodpeckers nest in them.",
        "Plant native trees in towns.",
        "Keep cats indoors."
      ],
      "es": [
        "Deja en pie los árboles muertos cuando sea seguro: los carpinteros anidan en ellos.",
        "Siembra árboles nativos en los pueblos.",
        "Mantén a los gatos dentro."
      ]
    },
    "funFact": {
      "en": "It lives only from Honduras to Costa Rica, and it's one of the most common woodpeckers in San José.",
      "es": "Vive solo de Honduras a Costa Rica, y es uno de los carpinteros más comunes de San José."
    },
    "wiki": "Hoffmann's_woodpecker"
  },
  {
    "id": "leatherback-turtle",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Dermochelys coriacea",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Leatherback Sea Turtle",
      "es": "Tortuga Baula"
    },
    "statusNote": {
      "en": "Vulnerable worldwide. The population in the eastern Pacific, which nests in Guanacaste, is Critically Endangered.",
      "es": "Vulnerable a nivel mundial. La población del Pacífico oriental, que anida en Guanacaste, está En peligro crítico."
    },
    "summary": {
      "en": "The biggest turtle in the world. Instead of a hard shell, its back is covered in tough, leathery skin.",
      "es": "La tortuga más grande del mundo. En vez de un caparazón duro, su espalda está cubierta de una piel gruesa como cuero."
    },
    "where": {
      "en": "Nests at Playa Grande (Las Baulas National Park) on the Pacific and at beaches like Pacuare and Gandoca on the Caribbean.",
      "es": "Anida en Playa Grande (Parque Nacional Marino Las Baulas) en el Pacífico y en playas como Pacuare y Gandoca en el Caribe."
    },
    "threats": {
      "en": "Plastic bags that look like jellyfish, egg poaching, fishing nets and bright lights on nesting beaches.",
      "es": "Bolsas plásticas que parecen medusas, el saqueo de huevos, las redes de pesca y las luces fuertes en las playas de anidación."
    },
    "help": {
      "en": [
        "Say no to plastic bags and balloons.",
        "Keep lights off on nesting beaches at night.",
        "Only watch turtles nesting with a certified guide.",
        "Never buy or eat turtle eggs."
      ],
      "es": [
        "Di no a las bolsas plásticas y los globos.",
        "Mantén las luces apagadas en las playas de anidación por la noche.",
        "Observa tortugas anidando solo con un guía certificado.",
        "Nunca compres ni comas huevos de tortuga."
      ]
    },
    "funFact": {
      "en": "Leatherbacks can dive more than 1,000 meters deep to find jellyfish, their favorite food.",
      "es": "Las baulas pueden bucear a más de 1.000 metros de profundidad para buscar medusas, su comida favorita."
    },
    "wiki": "Leatherback_sea_turtle",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/180882941/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/180882941/large.jpeg",
      "author": "Joshua Smith",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/180882941",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "hawksbill-turtle",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Eretmochelys imbricata",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Hawksbill Sea Turtle",
      "es": "Tortuga Carey"
    },
    "summary": {
      "en": "A beautiful sea turtle with a patterned shell and a pointy beak, like a hawk's.",
      "es": "Una hermosa tortuga marina con un caparazón decorado y un pico puntiagudo, como el de un halcón."
    },
    "where": {
      "en": "Coral reefs and beaches on the Caribbean (Tortuguero, Cahuita) and mangroves on the Pacific (Osa, Golfo Dulce).",
      "es": "Arrecifes y playas del Caribe (Tortuguero, Cahuita) y manglares del Pacífico (Osa, Golfo Dulce)."
    },
    "threats": {
      "en": "For centuries, people made jewelry from its shell. Egg poaching and damaged coral reefs also hurt it.",
      "es": "Durante siglos se hicieron joyas con su caparazón. El saqueo de huevos y los arrecifes dañados también la afectan."
    },
    "help": {
      "en": [
        "Never buy 'tortoiseshell' (carey) jewelry or souvenirs.",
        "When snorkeling, never touch or stand on coral.",
        "Volunteer or donate to sea turtle projects."
      ],
      "es": [
        "Nunca compres joyas o recuerdos de carey.",
        "Cuando hagas snorkel, nunca toques ni te pares sobre el coral.",
        "Haz voluntariado o dona a proyectos de tortugas marinas."
      ]
    },
    "funFact": {
      "en": "Hawksbills mostly eat sea sponges, which helps keep coral reefs healthy.",
      "es": "Las tortugas carey comen sobre todo esponjas marinas, y eso ayuda a mantener sanos los arrecifes."
    },
    "wiki": "Hawksbill_sea_turtle",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/186782696/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/186782696/large.jpg",
      "author": "anasacuta",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/186782696",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "green-sea-turtle",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Chelonia mydas",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Green Sea Turtle",
      "es": "Tortuga Verde"
    },
    "summary": {
      "en": "A large sea turtle named for the green color of its fat, not its shell.",
      "es": "Una tortuga marina grande que debe su nombre al color verde de su grasa, no de su caparazón."
    },
    "where": {
      "en": "Tortuguero, one of the most important nesting beaches for green turtles in the world.",
      "es": "Tortuguero, una de las playas de anidación más importantes del mundo para la tortuga verde."
    },
    "threats": {
      "en": "Plastic, egg poaching, fishing nets and bright lights on nesting beaches.",
      "es": "El plástico, el saqueo de huevos, las redes de pesca y las luces fuertes en las playas de anidación."
    },
    "help": {
      "en": [
        "Never buy or eat turtle eggs.",
        "Keep lights off on nesting beaches at night.",
        "Watch nesting only with a certified guide.",
        "Use less plastic."
      ],
      "es": [
        "Nunca compres ni comas huevos de tortuga.",
        "Mantén las luces apagadas en las playas de anidación por la noche.",
        "Observa la anidación solo con un guía certificado.",
        "Usa menos plástico."
      ]
    },
    "funFact": {
      "en": "Adults eat mostly seagrass, keeping underwater meadows healthy.",
      "es": "Los adultos comen sobre todo pasto marino y mantienen sanas las praderas submarinas."
    },
    "wiki": "Chelonia_mydas",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/141568446/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/141568446/large.jpeg",
      "author": "Justin Philbois",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/141568446",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "olive-ridley",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Lepidochelys olivacea",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Olive Ridley Sea Turtle",
      "es": "Tortuga Lora"
    },
    "summary": {
      "en": "A small sea turtle famous for nesting in huge groups called 'arribadas'.",
      "es": "Una tortuga marina pequeña, famosa por anidar en grupos enormes llamados 'arribadas'."
    },
    "where": {
      "en": "Ostional and Nancite beaches in Guanacaste.",
      "es": "Las playas Ostional y Nancite en Guanacaste."
    },
    "threats": {
      "en": "Plastic, egg poaching, fishing nets and bright lights on nesting beaches.",
      "es": "El plástico, el saqueo de huevos, las redes de pesca y las luces fuertes en las playas de anidación."
    },
    "help": {
      "en": [
        "Never buy or eat turtle eggs.",
        "Keep lights off on nesting beaches at night.",
        "Watch nesting only with a certified guide.",
        "Use less plastic."
      ],
      "es": [
        "Nunca compres ni comas huevos de tortuga.",
        "Mantén las luces apagadas en las playas de anidación por la noche.",
        "Observa la anidación solo con un guía certificado.",
        "Usa menos plástico."
      ]
    },
    "funFact": {
      "en": "During an arribada, thousands of turtles come ashore to nest at the same time!",
      "es": "¡Durante una arribada, miles de tortugas salen a anidar al mismo tiempo!"
    },
    "wiki": "Lepidochelys_olivacea",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/58933001/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/58933001/large.jpeg",
      "author": "Tomás Carranza Perales",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/58933001",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "loggerhead-turtle",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Caretta caretta",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Loggerhead Sea Turtle",
      "es": "Tortuga Caguama"
    },
    "summary": {
      "en": "A sea turtle with a big head and strong jaws for crushing crabs and clams.",
      "es": "Una tortuga marina de cabeza grande y mandíbulas fuertes para triturar cangrejos y almejas."
    },
    "where": {
      "en": "Rarely seen in Costa Rica's Caribbean waters.",
      "es": "Se ve rara vez en las aguas del Caribe de Costa Rica."
    },
    "threats": {
      "en": "Plastic, egg poaching, fishing nets and bright lights on nesting beaches.",
      "es": "El plástico, el saqueo de huevos, las redes de pesca y las luces fuertes en las playas de anidación."
    },
    "help": {
      "en": [
        "Never buy or eat turtle eggs.",
        "Keep lights off on nesting beaches at night.",
        "Watch nesting only with a certified guide.",
        "Use less plastic."
      ],
      "es": [
        "Nunca compres ni comas huevos de tortuga.",
        "Mantén las luces apagadas en las playas de anidación por la noche.",
        "Observa la anidación solo con un guía certificado.",
        "Usa menos plástico."
      ]
    },
    "funFact": {
      "en": "Its jaws are strong enough to crack open conch shells.",
      "es": "Sus mandíbulas son tan fuertes que pueden romper caracoles marinos."
    },
    "wiki": "Caretta_caretta",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/183028089/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/183028089/large.jpeg",
      "author": "Jan Ebr &amp; Ivana Ebrová",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/183028089",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "american-crocodile",
    "group": "reptile",
    "emoji": "🐊",
    "scientific": "Crocodylus acutus",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "American Crocodile",
      "es": "Cocodrilo"
    },
    "summary": {
      "en": "A huge reptile that can grow more than 4 meters long.",
      "es": "Un reptil enorme que puede medir más de 4 metros."
    },
    "where": {
      "en": "Rivers and mangroves, famously under the Tárcoles River bridge.",
      "es": "Ríos y manglares; es famoso el puente del río Tárcoles."
    },
    "threats": {
      "en": "Polluted rivers, habitat loss and conflicts with people.",
      "es": "Los ríos contaminados, la pérdida de hábitat y los conflictos con las personas."
    },
    "help": {
      "en": [
        "Never feed crocodiles or caimans: it makes them lose their fear of people.",
        "Keep a safe distance from rivers where they live.",
        "Keep rivers clean."
      ],
      "es": [
        "Nunca alimentes cocodrilos ni caimanes: pierden el miedo a las personas.",
        "Mantén una distancia segura de los ríos donde viven.",
        "Mantén limpios los ríos."
      ]
    },
    "funFact": {
      "en": "Mother crocodiles gently carry their babies in their mouths to the water.",
      "es": "Las mamás cocodrilo llevan con cuidado a sus crías en la boca hasta el agua."
    },
    "wiki": "Crocodylus_acutus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/2415459/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/2415459/large.jpg",
      "author": "Annika Lindqvist",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/2415459",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "five-keeled-spiny-tailed-iguana",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Ctenosaura quinquecarinata",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Five-keeled Spiny-tailed Iguana",
      "es": "Iguana de Cola Espinosa"
    },
    "summary": {
      "en": "A small iguana with a short, spiky, club-like tail.",
      "es": "Una iguana pequeña con una cola corta y espinosa, como un garrote."
    },
    "where": {
      "en": "Dry forests of Guanacaste.",
      "es": "Los bosques secos de Guanacaste."
    },
    "threats": {
      "en": "Hunting for meat and eggs, and loss of dry forest.",
      "es": "La cacería por su carne y sus huevos, y la pérdida del bosque seco."
    },
    "help": {
      "en": [
        "Never buy iguana meat or eggs.",
        "Leave wild iguanas in the wild, not as pets.",
        "Support dry forest protection in Guanacaste."
      ],
      "es": [
        "Nunca compres carne ni huevos de iguana.",
        "Deja a las iguanas en la naturaleza, no como mascotas.",
        "Apoya la protección del bosque seco de Guanacaste."
      ]
    },
    "funFact": {
      "en": "It hides in tree holes and blocks the door with its spiny tail.",
      "es": "Se esconde en huecos de árboles y tapa la entrada con su cola espinosa."
    },
    "wiki": "Ctenosaura_quinquecarinata",
    "photo": {
      "url": "https://images.collections.yale.edu/iiif/2/ypm:6e77f8a4-ef32-4518-9b59-3d134ed5dfae/full/!1920,1920/0/default.jpg",
      "large": "https://images.collections.yale.edu/iiif/2/ypm:6e77f8a4-ef32-4518-9b59-3d134ed5dfae/full/!1920,1920/0/default.jpg",
      "author": "Adam Z. Andis",
      "license": "CC0",
      "page": "https://www.gbif.org/occurrence/1039482104",
      "source": "GBIF",
      "cardOk": true
    }
  },
  {
    "id": "narrow-bridged-mud-turtle",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Kinosternon angustipons",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Narrow-bridged Mud Turtle",
      "es": "Tortuga Candado de Puente Angosto"
    },
    "summary": {
      "en": "A small freshwater turtle of Caribbean wetlands.",
      "es": "Una tortuga pequeña de agua dulce de los humedales del Caribe."
    },
    "where": {
      "en": "Swamps and slow streams of the Caribbean lowlands.",
      "es": "Pantanos y quebradas lentas de las tierras bajas del Caribe."
    },
    "threats": {
      "en": "Wetland loss, and people taking them for pets or food.",
      "es": "La pérdida de humedales y las personas que se las llevan como mascotas o comida."
    },
    "help": {
      "en": [
        "Never take turtles from the wild.",
        "Never release pet turtles into rivers.",
        "Support wetland protection."
      ],
      "es": [
        "Nunca saques tortugas de la naturaleza.",
        "Nunca sueltes tortugas mascota en los ríos.",
        "Apoya la protección de los humedales."
      ]
    },
    "funFact": {
      "en": "Mud turtles can partly close their shell, like a little box.",
      "es": "Las tortugas candado pueden cerrar parte de su caparazón como una cajita."
    },
    "wiki": "Kinosternon_angustipons",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/546303817/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/546303817/large.jpg",
      "author": "Lasse W.",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/546303817",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "black-wood-turtle",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Rhinoclemmys funerea",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Black River Turtle",
      "es": "Tortuga Negra de Río"
    },
    "summary": {
      "en": "A large black river turtle with yellow face markings.",
      "es": "Una tortuga de río grande y negra con marcas amarillas en la cara."
    },
    "where": {
      "en": "Caribbean rivers and swamps, like Tortuguero.",
      "es": "Ríos y pantanos del Caribe, como Tortuguero."
    },
    "threats": {
      "en": "Wetland loss, and people taking them for pets or food.",
      "es": "La pérdida de humedales y las personas que se las llevan como mascotas o comida."
    },
    "help": {
      "en": [
        "Never take turtles from the wild.",
        "Never release pet turtles into rivers.",
        "Support wetland protection."
      ],
      "es": [
        "Nunca saques tortugas de la naturaleza.",
        "Nunca sueltes tortugas mascota en los ríos.",
        "Apoya la protección de los humedales."
      ]
    },
    "funFact": {
      "en": "It suns itself on logs and dives quickly if something scares it.",
      "es": "Toma el sol sobre troncos y se lanza al agua si algo la asusta."
    },
    "wiki": "Rhinoclemmys_funerea",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/484016226/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/484016226/large.jpg",
      "author": "prodewald",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/484016226",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "brown-wood-turtle",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Rhinoclemmys annulata",
    "status": "NT",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Brown Wood Turtle",
      "es": "Tortuga de Monte"
    },
    "summary": {
      "en": "A land turtle that lives on the rainforest floor.",
      "es": "Una tortuga terrestre que vive en el suelo del bosque lluvioso."
    },
    "where": {
      "en": "Caribbean rainforests.",
      "es": "Bosques lluviosos del Caribe."
    },
    "threats": {
      "en": "Wetland loss, and people taking them for pets or food.",
      "es": "La pérdida de humedales y las personas que se las llevan como mascotas o comida."
    },
    "help": {
      "en": [
        "Never take turtles from the wild.",
        "Never release pet turtles into rivers.",
        "Support wetland protection."
      ],
      "es": [
        "Nunca saques tortugas de la naturaleza.",
        "Nunca sueltes tortugas mascota en los ríos.",
        "Apoya la protección de los humedales."
      ]
    },
    "funFact": {
      "en": "Unlike most turtles, it lives on land and eats plants and fruit.",
      "es": "A diferencia de casi todas las tortugas, vive en tierra y come plantas y frutas."
    },
    "wiki": "Rhinoclemmys_annulata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/662489500/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/662489500/large.jpg",
      "author": "Jeanne Robinson",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/662489500",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "black-headed-bushmaster",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Lachesis melanocephala",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Black-headed Bushmaster",
      "es": "Matabuey de Cabeza Negra"
    },
    "summary": {
      "en": "A rare, very large viper found only in southern Costa Rica and western Panama.",
      "es": "Una víbora rara y muy grande que solo vive en el sur de Costa Rica y el oeste de Panamá."
    },
    "where": {
      "en": "Rainforests of the Osa Peninsula and the southern Pacific.",
      "es": "Bosques lluviosos de la península de Osa y el Pacífico sur."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "Bushmasters are the longest vipers in the Americas.",
      "es": "Las matabueyes son las víboras más largas de América."
    },
    "wiki": "Lachesis_melanocephala",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/466562386/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/466562386/large.jpeg",
      "author": "Rob Foster",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/466562386",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "black-spiny-tailed-iguana",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Ctenosaura similis",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Black Spiny-tailed Iguana",
      "es": "Garrobo"
    },
    "summary": {
      "en": "A fast iguana with rings of spines on its tail.",
      "es": "Una iguana rápida con anillos de espinas en la cola."
    },
    "where": {
      "en": "The dry Pacific coast, beaches and even towns.",
      "es": "La costa seca del Pacífico, las playas y hasta los pueblos."
    },
    "threats": {
      "en": "Hunting for meat and eggs, and loss of dry forest.",
      "es": "La cacería por su carne y sus huevos, y la pérdida del bosque seco."
    },
    "help": {
      "en": [
        "Never buy iguana meat or eggs.",
        "Leave wild iguanas in the wild, not as pets.",
        "Support dry forest protection in Guanacaste."
      ],
      "es": [
        "Nunca compres carne ni huevos de iguana.",
        "Deja a las iguanas en la naturaleza, no como mascotas.",
        "Apoya la protección del bosque seco de Guanacaste."
      ]
    },
    "funFact": {
      "en": "It's one of the fastest lizards on Earth, reaching about 35 km/h!",
      "es": "¡Es una de las lagartijas más rápidas del planeta: llega a unos 35 km/h!"
    },
    "wiki": "Ctenosaura_similis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/235666810/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/235666810/large.jpg",
      "author": "Sam Eberhard",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/235666810",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "green-iguana",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Iguana iguana",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Green Iguana",
      "es": "Iguana Verde"
    },
    "summary": {
      "en": "A large green lizard that loves sunbathing in trees near rivers.",
      "es": "Una lagartija grande y verde a la que le encanta tomar el sol en árboles cerca de los ríos."
    },
    "where": {
      "en": "Rivers and coasts all over the country.",
      "es": "Ríos y costas de todo el país."
    },
    "threats": {
      "en": "Hunting for meat and eggs, and loss of dry forest.",
      "es": "La cacería por su carne y sus huevos, y la pérdida del bosque seco."
    },
    "help": {
      "en": [
        "Never buy iguana meat or eggs.",
        "Leave wild iguanas in the wild, not as pets.",
        "Support dry forest protection in Guanacaste."
      ],
      "es": [
        "Nunca compres carne ni huevos de iguana.",
        "Deja a las iguanas en la naturaleza, no como mascotas.",
        "Apoya la protección del bosque seco de Guanacaste."
      ]
    },
    "funFact": {
      "en": "If it falls from a high branch into a river, it just swims away!",
      "es": "¡Si se cae de una rama alta al río, simplemente se va nadando!"
    },
    "wiki": "Iguana_iguana",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/18307507/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/18307507/large.jpg",
      "author": "Andrew Meeds",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/18307507",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "spectacled-caiman",
    "group": "reptile",
    "emoji": "🐊",
    "scientific": "Caiman crocodilus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Spectacled Caiman",
      "es": "Caimán"
    },
    "summary": {
      "en": "A small relative of crocodiles with a bony ridge between its eyes, like glasses.",
      "es": "Un pariente pequeño del cocodrilo, con una cresta de hueso entre los ojos, como anteojos."
    },
    "where": {
      "en": "Wetlands and canals like Caño Negro and Tortuguero.",
      "es": "Humedales y canales como Caño Negro y Tortuguero."
    },
    "threats": {
      "en": "Polluted rivers, habitat loss and conflicts with people.",
      "es": "Los ríos contaminados, la pérdida de hábitat y los conflictos con las personas."
    },
    "help": {
      "en": [
        "Never feed crocodiles or caimans: it makes them lose their fear of people.",
        "Keep a safe distance from rivers where they live.",
        "Keep rivers clean."
      ],
      "es": [
        "Nunca alimentes cocodrilos ni caimanes: pierden el miedo a las personas.",
        "Mantén una distancia segura de los ríos donde viven.",
        "Mantén limpios los ríos."
      ]
    },
    "funFact": {
      "en": "Its 'spectacles' are a bony ridge between its eyes.",
      "es": "Sus 'anteojos' son una cresta de hueso entre los ojos."
    },
    "wiki": "Caiman_crocodilus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/215395564/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/215395564/large.jpg",
      "author": "Troy Murphy",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/215395564",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "eyelash-viper",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Bothriechis schlegelii",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Eyelash Viper",
      "es": "Bocaracá"
    },
    "summary": {
      "en": "A small tree viper with spiky scales over its eyes that look like eyelashes.",
      "es": "Una víbora pequeña de árbol con escamas puntiagudas sobre los ojos que parecen pestañas."
    },
    "where": {
      "en": "Rainforests on both sides of the mountains.",
      "es": "Bosques lluviosos de ambos lados de las montañas."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "Some are golden yellow, others green or even pink: all the same species!",
      "es": "Algunas son amarillo dorado, otras verdes o hasta rosadas: ¡todas de la misma especie!"
    },
    "wiki": "Bothriechis_schlegelii",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/84758579/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/84758579/large.jpeg",
      "author": "Daniel Mesa",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/84758579",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "fer-de-lance",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Bothrops asper",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Fer-de-lance",
      "es": "Terciopelo"
    },
    "summary": {
      "en": "A large, venomous viper with a diamond pattern, respected all over Costa Rica.",
      "es": "Una víbora grande y venenosa con dibujos de rombos, respetada en toda Costa Rica."
    },
    "where": {
      "en": "Lowland forests and farms all over the country.",
      "es": "Bosques bajos y fincas de todo el país."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "Costa Rica's Clodomiro Picado Institute makes antivenom that saves lives around the world.",
      "es": "El Instituto Clodomiro Picado de Costa Rica produce suero antiofídico que salva vidas en todo el mundo."
    },
    "wiki": "Bothrops_asper",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/358642740/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/358642740/large.jpeg",
      "author": "Buckelkopfcichlide",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/358642740",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "central-american-bushmaster",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Lachesis stenophrys",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Central American Bushmaster",
      "es": "Matabuey"
    },
    "summary": {
      "en": "A huge viper of the Caribbean rainforest.",
      "es": "Una víbora enorme del bosque lluvioso del Caribe."
    },
    "where": {
      "en": "Caribbean lowland rainforests.",
      "es": "Bosques lluviosos de las tierras bajas del Caribe."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "It's one of the few vipers in the Americas that lays eggs.",
      "es": "Es una de las pocas víboras de América que pone huevos."
    },
    "wiki": "Lachesis_stenophrys",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/63671518/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/63671518/large.jpg",
      "author": "Eridan Xharahi",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/63671518",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "boa",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Boa constrictor",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Boa",
      "es": "Boa"
    },
    "summary": {
      "en": "A big, strong snake that squeezes its prey. It is not venomous.",
      "es": "Una serpiente grande y fuerte que aprieta a sus presas. No es venenosa."
    },
    "where": {
      "en": "Forests, farms and dry forests all over the country.",
      "es": "Bosques, fincas y bosques secos de todo el país."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "Boas give birth to live babies instead of laying eggs.",
      "es": "Las boas tienen crías vivas en vez de poner huevos."
    },
    "wiki": "Boa_constrictor",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/102416341/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/102416341/large.jpeg",
      "author": "Hugo Hulsberg",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/102416341",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "green-basilisk",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Basiliscus plumifrons",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Green Basilisk",
      "es": "Basilisco Verde"
    },
    "summary": {
      "en": "A bright green lizard with crests on its head, back and tail.",
      "es": "Una lagartija verde brillante con crestas en la cabeza, la espalda y la cola."
    },
    "where": {
      "en": "Rivers and streams of the Caribbean side.",
      "es": "Ríos y quebradas del lado del Caribe."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "It can run across water on its back legs. That's why people call it the 'Jesus Christ lizard'!",
      "es": "Puede correr sobre el agua en sus patas traseras. ¡Por eso le dicen 'lagartija Jesucristo'!"
    },
    "wiki": "Basiliscus_plumifrons",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/443366216/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/443366216/large.jpg",
      "author": "John Matthew Erickson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/443366216",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "common-basilisk",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Basiliscus basiliscus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Common Basilisk",
      "es": "Basilisco Café"
    },
    "summary": {
      "en": "A brown basilisk of the Pacific side that also runs on water.",
      "es": "Un basilisco café del lado del Pacífico que también corre sobre el agua."
    },
    "where": {
      "en": "Pacific rivers and streams.",
      "es": "Ríos y quebradas del Pacífico."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "Young basilisks can run farther on water than adults because they're lighter.",
      "es": "Los basiliscos jóvenes corren más lejos sobre el agua que los adultos porque pesan menos."
    },
    "wiki": "Basiliscus_basiliscus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/411655257/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/411655257/large.jpg",
      "author": "cello caruso-turiello",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/411655257",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "striped-basilisk",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Basiliscus vittatus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Striped Basilisk",
      "es": "Basilisco Rayado"
    },
    "summary": {
      "en": "A smaller basilisk with yellow stripes along its sides.",
      "es": "Un basilisco más pequeño con rayas amarillas a los lados."
    },
    "where": {
      "en": "Northern lowlands.",
      "es": "Las tierras bajas del norte."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "Basilisks have fringed toes that help them slap the water and stay on top.",
      "es": "Los basiliscos tienen flecos en los dedos que les ayudan a golpear el agua y no hundirse."
    },
    "wiki": "Basiliscus_vittatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/176542731/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/176542731/large.jpg",
      "author": "tlaloc27",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/176542731",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "central-american-coral-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Micrurus nigrocinctus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Central American Coral Snake",
      "es": "Coral"
    },
    "summary": {
      "en": "A snake with bright bands of red, black and yellow, and strong venom.",
      "es": "Una serpiente con bandas brillantes rojas, negras y amarillas, y un veneno fuerte."
    },
    "where": {
      "en": "Forests and gardens all over the country.",
      "es": "Bosques y jardines de todo el país."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "Its bright colors are a warning: 'Don't touch me!'",
      "es": "Sus colores brillantes son una advertencia: '¡No me toques!'"
    },
    "wiki": "Micrurus_nigrocinctus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/330408323/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/330408323/large.jpg",
      "author": "Richard Littauer",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/330408323",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "green-vine-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Oxybelis fulgidus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Green Vine Snake",
      "es": "Bejuquilla Verde"
    },
    "summary": {
      "en": "A super-thin green snake that looks exactly like a vine.",
      "es": "Una serpiente verde delgadísima que parece un bejuco."
    },
    "where": {
      "en": "Trees and bushes, mostly on the Pacific side.",
      "es": "Árboles y arbustos, sobre todo en el Pacífico."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "It stays still in the branches, swaying like a vine in the wind.",
      "es": "Se queda quieta entre las ramas, meciéndose como un bejuco con el viento."
    },
    "wiki": "Oxybelis_fulgidus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/12593109/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/12593109/large.jpg",
      "author": "Dan Fitzgerald (Fitz)",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/12593109",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "brown-vine-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Oxybelis aeneus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Brown Vine Snake",
      "es": "Bejuquilla Café"
    },
    "summary": {
      "en": "A long, thin brown snake that hides among branches.",
      "es": "Una serpiente larga, delgada y café que se esconde entre las ramas."
    },
    "where": {
      "en": "Dry forests and gardens.",
      "es": "Bosques secos y jardines."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "It's so thin it can be mistaken for a dry twig.",
      "es": "Es tan delgada que se puede confundir con una ramita seca."
    },
    "wiki": "Oxybelis_aeneus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/696442553/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/696442553/large.jpg",
      "author": "Inacio Oliveira",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/696442553",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "central-american-rattlesnake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Crotalus simus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Central American Rattlesnake",
      "es": "Cascabel"
    },
    "summary": {
      "en": "A large rattlesnake of Costa Rica's dry northwest.",
      "es": "Una cascabel grande del noroeste seco de Costa Rica."
    },
    "where": {
      "en": "Dry forests of Guanacaste.",
      "es": "Los bosques secos de Guanacaste."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "Its rattle is made of the same material as your fingernails.",
      "es": "Su cascabel está hecho del mismo material que tus uñas."
    },
    "wiki": "Crotalus_simus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/243406906/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/243406906/large.jpg",
      "author": "Daniel Benák",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/243406906",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "yellow-bellied-sea-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Hydrophis platurus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Yellow-bellied Sea Snake",
      "es": "Serpiente Marina"
    },
    "summary": {
      "en": "A black-and-yellow snake that spends its whole life in the open ocean.",
      "es": "Una serpiente negra y amarilla que pasa toda su vida en mar abierto."
    },
    "where": {
      "en": "The Pacific Ocean, especially the Gulf of Papagayo.",
      "es": "El océano Pacífico, sobre todo el golfo de Papagayo."
    },
    "threats": {
      "en": "Plastic and fishing nets in the ocean.",
      "es": "El plástico y las redes de pesca en el mar."
    },
    "help": {
      "en": [
        "Never touch one washed up on the beach: it's venomous.",
        "Use less plastic.",
        "Support marine protected areas."
      ],
      "es": [
        "Nunca toques una que aparezca en la playa: es venenosa.",
        "Usa menos plástico.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "It can barely move on land; storms sometimes wash it onto beaches.",
      "es": "Casi no se puede mover en tierra; a veces las tormentas la arrastran a la playa."
    },
    "wiki": "Hydrophis_platurus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/456937669/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/456937669/large.jpeg",
      "author": "Camille Boucher",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/456937669",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "helmeted-iguana",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Corytophanes cristatus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Helmeted Iguana",
      "es": "Iguana de Casco"
    },
    "summary": {
      "en": "A forest lizard with a big crest on its head, like a helmet.",
      "es": "Una lagartija de bosque con una cresta grande en la cabeza, como un casco."
    },
    "where": {
      "en": "Rainforests on both sides of the mountains.",
      "es": "Bosques lluviosos de ambos lados de las montañas."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "It can sit still for hours, waiting for an insect to walk by.",
      "es": "Puede quedarse quieta por horas esperando que pase un insecto."
    },
    "wiki": "Corytophanes_cristatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/411129137/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/411129137/large.jpg",
      "author": "cello caruso-turiello",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/411129137",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "green-spiny-lizard",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Sceloporus malachiticus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Green Spiny Lizard",
      "es": "Lagartija Espinosa Verde"
    },
    "summary": {
      "en": "A spiny lizard that shines emerald green and blue in the sun.",
      "es": "Una lagartija espinosa que brilla verde esmeralda y azul al sol."
    },
    "where": {
      "en": "Mountains and highlands, even in cities like San José.",
      "es": "Montañas y tierras altas, incluso en ciudades como San José."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "It gives birth to live babies, which helps in the cold mountains.",
      "es": "Tiene crías vivas, algo que le ayuda en las montañas frías."
    },
    "wiki": "Sceloporus_malachiticus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/21050290/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/21050290/large.jpg",
      "author": "Laura Gaudette",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/21050290",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "turnip-tailed-gecko",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Thecadactylus rapicauda",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Turnip-tailed Gecko",
      "es": "Gecko Cola de Nabo"
    },
    "summary": {
      "en": "A large gecko with a fat tail and sticky toe pads.",
      "es": "Un gecko grande con la cola gorda y dedos pegajosos."
    },
    "where": {
      "en": "Forests and old buildings.",
      "es": "Bosques y edificios viejos."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "It stores fat in its thick tail, like a backpack full of energy.",
      "es": "Guarda grasa en su cola gruesa, como una mochila llena de energía."
    },
    "wiki": "Thecadactylus_rapicauda",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/444397215/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/444397215/large.jpeg",
      "author": "John Matthew Erickson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/444397215",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "yellow-headed-gecko",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Gonatodes albogularis",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Yellow-headed Gecko",
      "es": "Gecko Cabeza Amarilla"
    },
    "summary": {
      "en": "A tiny gecko. Males have a bright yellow-orange head.",
      "es": "Un gecko diminuto. Los machos tienen la cabeza amarillo anaranjado brillante."
    },
    "where": {
      "en": "Trees, fences and walls in the lowlands.",
      "es": "Árboles, cercas y paredes de las tierras bajas."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "Unlike most geckos, it's active during the day.",
      "es": "A diferencia de casi todos los geckos, es activo de día."
    },
    "wiki": "Gonatodes_albogularis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/600105656/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/600105656/large.jpg",
      "author": "Blake Ross",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/600105656",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "hognosed-pitviper",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Porthidium nasutum",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Rainforest Hognosed Pitviper",
      "es": "Tamagá"
    },
    "summary": {
      "en": "A small viper with an upturned nose.",
      "es": "Una víbora pequeña con la nariz respingada."
    },
    "where": {
      "en": "Leaf litter of Caribbean and southern rainforests.",
      "es": "La hojarasca de los bosques lluviosos del Caribe y del sur."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "It hides on the forest floor, camouflaged as a dead leaf.",
      "es": "Se esconde en el suelo del bosque disfrazada de hoja seca."
    },
    "wiki": "Porthidium_nasutum",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/114248828/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/114248828/large.jpeg",
      "author": "Dan Riley",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/114248828",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "side-striped-palm-pitviper",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Bothriechis lateralis",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Side-striped Palm-Pitviper",
      "es": "Lora"
    },
    "summary": {
      "en": "A green tree viper with yellow stripes along its sides.",
      "es": "Una víbora verde de árbol con rayas amarillas a los lados."
    },
    "where": {
      "en": "Cloud forests in the mountains, like Monteverde.",
      "es": "Bosques nubosos de las montañas, como Monteverde."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "Its tail can grab branches, like a monkey's.",
      "es": "Su cola puede agarrarse de las ramas, como la de un mono."
    },
    "wiki": "Bothriechis_lateralis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/601339080/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/601339080/large.jpg",
      "author": "Blake Ross",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/601339080",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "black-speckled-palm-pitviper",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Bothriechis nigroviridis",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Black-speckled Palm-Pitviper",
      "es": "Lora de Altura"
    },
    "summary": {
      "en": "A green viper with black speckles from high mountain forests.",
      "es": "Una víbora verde con pintitas negras de los bosques de montaña alta."
    },
    "where": {
      "en": "Talamanca and Central mountains.",
      "es": "Las cordilleras de Talamanca y Central."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "It lives only in the mountains of Costa Rica and western Panama.",
      "es": "Solo vive en las montañas de Costa Rica y el oeste de Panamá."
    },
    "wiki": "Bothriechis_nigroviridis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/440427237/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/440427237/large.jpeg",
      "author": "Michelle Monge-Velazquez",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/440427237",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "parrot-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Leptophis ahaetulla",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Parrot Snake",
      "es": "Lora Verde"
    },
    "summary": {
      "en": "A slim, bright green snake that opens its mouth wide when it feels threatened.",
      "es": "Una serpiente delgada y verde brillante que abre mucho la boca cuando se siente amenazada."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "Its parrot-green color gave it its name.",
      "es": "Su color verde loro le dio su nombre."
    },
    "wiki": "Leptophis_ahaetulla",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/177235751/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/177235751/large.jpeg",
      "author": "Alessandher Piva",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/177235751",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "mussurana",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Clelia clelia",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Mussurana",
      "es": "Zopilota"
    },
    "summary": {
      "en": "A big black snake that eats other snakes, even venomous ones!",
      "es": "¡Una serpiente grande y negra que come otras serpientes, incluso venenosas!"
    },
    "where": {
      "en": "Forests and farms.",
      "es": "Bosques y fincas."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "It's resistant to the venom of many vipers.",
      "es": "Resiste el veneno de muchas víboras."
    },
    "wiki": "Clelia_clelia",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/679182566/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/679182566/large.jpg",
      "author": "Vargas Alisson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/679182566",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "tiger-rat-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Spilotes pullatus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Tiger Rat Snake",
      "es": "Mica"
    },
    "summary": {
      "en": "A large, fast yellow-and-black snake.",
      "es": "Una serpiente grande y rápida, amarilla y negra."
    },
    "where": {
      "en": "Forests and farms of the lowlands.",
      "es": "Bosques y fincas de las tierras bajas."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "When annoyed, it puffs up its throat to look bigger.",
      "es": "Cuando se molesta, infla la garganta para verse más grande."
    },
    "wiki": "Spilotes_pullatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/618989301/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/618989301/large.jpg",
      "author": "Julia Pupko",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/618989301",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "blunt-headed-tree-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Imantodes cenchoa",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Blunt-headed Tree Snake",
      "es": "Bejuquillo"
    },
    "summary": {
      "en": "A super-thin tree snake with a big head and huge eyes.",
      "es": "Una serpiente de árbol delgadísima con la cabeza grande y ojos enormes."
    },
    "where": {
      "en": "Rainforests all over the country.",
      "es": "Bosques lluviosos de todo el país."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "It's so light it can stretch across gaps between branches.",
      "es": "Es tan liviana que puede estirarse de una rama a otra."
    },
    "wiki": "Imantodes_cenchoa",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/64886030/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/64886030/large.jpg",
      "author": "Seig",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/64886030",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "godmans-pitviper",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Cerrophidion godmani",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Godman's Montane Pitviper",
      "es": "Toboba de Altura"
    },
    "summary": {
      "en": "A small, stocky viper of the high mountains.",
      "es": "Una víbora pequeña y gruesa de las montañas altas."
    },
    "where": {
      "en": "Cold highlands like Cerro de la Muerte and Irazú.",
      "es": "Tierras altas y frías como el Cerro de la Muerte y el Irazú."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "It lives higher in the mountains than almost any other snake in Costa Rica.",
      "es": "Vive más alto en las montañas que casi cualquier otra serpiente de Costa Rica."
    },
    "wiki": "Cerrophidion_godmani",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/14889069/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/14889069/large.jpg",
      "author": "Daniel Pineda Vera",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/14889069",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "jumping-pitviper",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Metlapilcoatlus mexicanus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Jumping Pitviper",
      "es": "Mano de Piedra"
    },
    "summary": {
      "en": "A thick, short viper with a stone-like pattern.",
      "es": "Una víbora gruesa y corta con un dibujo como de piedra."
    },
    "where": {
      "en": "Mid-elevation forests.",
      "es": "Bosques de altura media."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "Despite its name, it can't really jump, but it strikes fast.",
      "es": "Aunque se llame 'saltadora' en inglés, no salta de verdad, pero ataca rápido."
    },
    "wiki": "Metlapilcoatlus_mexicanus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/150546611/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/150546611/large.jpg",
      "author": "Court Harding",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/150546611",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "giant-green-anole",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Anolis biporcatus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Giant Green Anole",
      "es": "Anolis Verde Gigante"
    },
    "summary": {
      "en": "A big green anole that lives in the treetops.",
      "es": "Un anolis verde y grande que vive en las copas de los árboles."
    },
    "where": {
      "en": "Lowland rainforests.",
      "es": "Bosques lluviosos bajos."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "It can change from green to brown, like a chameleon.",
      "es": "Puede cambiar de verde a café, como un camaleón."
    },
    "wiki": "Anolis_biporcatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/170604091/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/170604091/large.jpg",
      "author": "Tom Kennedy",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/170604091",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "water-anole",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Anolis aquaticus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Water Anole",
      "es": "Anolis de Agua"
    },
    "summary": {
      "en": "A small brown anole that lives along rocky streams.",
      "es": "Un anolis pequeño y café que vive en quebradas con piedras."
    },
    "where": {
      "en": "Streams of the southern Pacific of Costa Rica and western Panama.",
      "es": "Quebradas del Pacífico sur de Costa Rica y el oeste de Panamá."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "It can stay underwater for over 15 minutes by breathing from an air bubble on its head!",
      "es": "¡Puede quedarse bajo el agua más de 15 minutos respirando de una burbuja de aire en su cabeza!"
    },
    "wiki": "Anolis_aquaticus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/13905887/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/13905887/large.jpeg",
      "author": "Reuven Martin",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/13905887",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "ground-anole",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Anolis humilis",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Ground Anole",
      "es": "Anolis de Suelo"
    },
    "summary": {
      "en": "A tiny brown anole that hops through leaf litter.",
      "es": "Un anolis diminuto y café que salta entre la hojarasca."
    },
    "where": {
      "en": "Rainforest floors.",
      "es": "El suelo de los bosques lluviosos."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "Males flash a red-orange throat flap to 'talk' to other anoles.",
      "es": "Los machos muestran una papada rojiza para 'hablar' con otros anolis."
    },
    "wiki": "Anolis_humilis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/390362561/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/390362561/large.jpeg",
      "author": "Dean Hester",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/390362561",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "four-lined-whiptail",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Holcosus quadrilineatus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Four-lined Whiptail",
      "es": "Lagartija Corredora"
    },
    "summary": {
      "en": "A fast, striped lizard that's always searching the ground for food.",
      "es": "Una lagartija rayada y rápida que siempre busca comida en el suelo."
    },
    "where": {
      "en": "Beaches and forests of the Caribbean.",
      "es": "Playas y bosques del Caribe."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "Whiptails are always on the move, flicking their tongues to find food.",
      "es": "Siempre están en movimiento, sacando la lengua para encontrar comida."
    },
    "wiki": "Holcosus_quadrilineatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/349592670/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/349592670/large.jpg",
      "author": "Zygy",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/349592670",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "central-american-whiptail",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Holcosus festivus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Central American Whiptail",
      "es": "Lagartija Rayada"
    },
    "summary": {
      "en": "A striped whiptail. Young ones have bright blue tails.",
      "es": "Una lagartija rayada. Las jóvenes tienen la cola azul brillante."
    },
    "where": {
      "en": "Caribbean and southern rainforests.",
      "es": "Bosques lluviosos del Caribe y del sur."
    },
    "threats": {
      "en": "Forest loss and pet cats.",
      "es": "La pérdida de bosque y los gatos domésticos."
    },
    "help": {
      "en": [
        "Keep pet cats indoors.",
        "Leave lizards in the wild.",
        "Plant native plants in your garden."
      ],
      "es": [
        "Mantén a los gatos dentro de la casa.",
        "Deja a las lagartijas en la naturaleza.",
        "Siembra plantas nativas en tu jardín."
      ]
    },
    "funFact": {
      "en": "Babies' blue tails distract predators away from their bodies.",
      "es": "La cola azul de las crías distrae a los depredadores lejos de su cuerpo."
    },
    "wiki": "Holcosus_festivus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/190312322/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/190312322/large.jpeg",
      "author": "anasacuta",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/190312322",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "white-lipped-mud-turtle",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Kinosternon leucostomum",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "White-lipped Mud Turtle",
      "es": "Candado"
    },
    "summary": {
      "en": "A small turtle of muddy ponds and streams.",
      "es": "Una tortuga pequeña de charcas y quebradas lodosas."
    },
    "where": {
      "en": "Lowlands all over the country.",
      "es": "Tierras bajas de todo el país."
    },
    "threats": {
      "en": "Wetland loss, and people taking them for pets or food.",
      "es": "La pérdida de humedales y las personas que se las llevan como mascotas o comida."
    },
    "help": {
      "en": [
        "Never take turtles from the wild.",
        "Never release pet turtles into rivers.",
        "Support wetland protection."
      ],
      "es": [
        "Nunca saques tortugas de la naturaleza.",
        "Nunca sueltes tortugas mascota en los ríos.",
        "Apoya la protección de los humedales."
      ]
    },
    "funFact": {
      "en": "It can close its shell with hinged flaps, like doors.",
      "es": "Puede cerrar su caparazón con unas tapitas, como puertas."
    },
    "wiki": "Kinosternon_leucostomum",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/401931803/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/401931803/large.jpg",
      "author": "Nick Tobler (Cowturtle)",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/401931803",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "scorpion-mud-turtle",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Kinosternon scorpioides",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Scorpion Mud Turtle",
      "es": "Candado Escorpión"
    },
    "summary": {
      "en": "A mud turtle with a pointy tip on its tail, like a scorpion's.",
      "es": "Una tortuga candado con una punta en la cola, como la de un escorpión."
    },
    "where": {
      "en": "Ponds and wetlands of the lowlands.",
      "es": "Charcas y humedales de las tierras bajas."
    },
    "threats": {
      "en": "Wetland loss, and people taking them for pets or food.",
      "es": "La pérdida de humedales y las personas que se las llevan como mascotas o comida."
    },
    "help": {
      "en": [
        "Never take turtles from the wild.",
        "Never release pet turtles into rivers.",
        "Support wetland protection."
      ],
      "es": [
        "Nunca saques tortugas de la naturaleza.",
        "Nunca sueltes tortugas mascota en los ríos.",
        "Apoya la protección de los humedales."
      ]
    },
    "funFact": {
      "en": "Its name comes from the hard spike at the end of its tail.",
      "es": "Su nombre viene de la espina dura al final de su cola."
    },
    "wiki": "Kinosternon_scorpioides",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/233727661/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/233727661/large.jpeg",
      "author": "Carlos Ceballos",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/233727661",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "painted-wood-turtle",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Rhinoclemmys pulcherrima",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Painted Wood Turtle",
      "es": "Tortuga Pintada"
    },
    "summary": {
      "en": "A land turtle with beautiful red and yellow lines on its head and shell.",
      "es": "Una tortuga terrestre con hermosas líneas rojas y amarillas en la cabeza y el caparazón."
    },
    "where": {
      "en": "Dry forests of Guanacaste.",
      "es": "Los bosques secos de Guanacaste."
    },
    "threats": {
      "en": "Wetland loss, and people taking them for pets or food.",
      "es": "La pérdida de humedales y las personas que se las llevan como mascotas o comida."
    },
    "help": {
      "en": [
        "Never take turtles from the wild.",
        "Never release pet turtles into rivers.",
        "Support wetland protection."
      ],
      "es": [
        "Nunca saques tortugas de la naturaleza.",
        "Nunca sueltes tortugas mascota en los ríos.",
        "Apoya la protección de los humedales."
      ]
    },
    "funFact": {
      "en": "It's one of the most colorful turtles in Central America.",
      "es": "Es una de las tortugas más coloridas de Centroamérica."
    },
    "wiki": "Rhinoclemmys_pulcherrima",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/609030695/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/609030695/large.jpg",
      "author": "Adrien Jailloux",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/609030695",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "cloudy-snail-eater",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Sibon nebulatus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Cloudy Snail-eater",
      "es": "Caracolera"
    },
    "summary": {
      "en": "A slender snake that specializes in eating snails and slugs.",
      "es": "Una serpiente delgada experta en comer caracoles y babosas."
    },
    "where": {
      "en": "Rainforests all over the country.",
      "es": "Bosques lluviosos de todo el país."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "It pulls snails out of their shells with its special jaw.",
      "es": "Saca a los caracoles de su concha con su mandíbula especial."
    },
    "wiki": "Sibon_nebulatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/13510409/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/13510409/large.jpeg",
      "author": "Dan Riley",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/13510409",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "cat-eyed-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Leptodeira septentrionalis",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Cat-eyed Snake",
      "es": "Ojo de Gato"
    },
    "summary": {
      "en": "A night-time snake with vertical pupils, like a cat's.",
      "es": "Una serpiente nocturna con pupilas verticales, como las de un gato."
    },
    "where": {
      "en": "Forests and wetlands.",
      "es": "Bosques y humedales."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "It hunts frog eggs at night, especially red-eyed tree frog eggs!",
      "es": "¡Caza huevos de rana de noche, sobre todo de la rana calzonuda!"
    },
    "wiki": "Leptodeira_septentrionalis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/283484229/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/283484229/large.jpeg",
      "author": "Sebastián de Jesús Herrera Buenfil",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/283484229",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "indigo-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Drymarchon melanurus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Central American Indigo Snake",
      "es": "Zopilota Negra"
    },
    "summary": {
      "en": "A big, glossy dark snake with black lines under its eyes.",
      "es": "Una serpiente grande, oscura y brillante con líneas negras debajo de los ojos."
    },
    "where": {
      "en": "Dry and moist forests.",
      "es": "Bosques secos y húmedos."
    },
    "threats": {
      "en": "Many people kill snakes out of fear. Roads and forest loss also hurt them.",
      "es": "Mucha gente mata serpientes por miedo. Las carreteras y la pérdida de bosque también las afectan."
    },
    "help": {
      "en": [
        "Never kill a snake: back away slowly and let it go.",
        "Wear boots and use a flashlight at night in the forest.",
        "Call experts to move snakes found near homes."
      ],
      "es": [
        "Nunca mates una serpiente: aléjate despacio y déjala ir.",
        "Usa botas y linterna de noche en el bosque.",
        "Llama a expertos para reubicar serpientes cerca de las casas."
      ]
    },
    "funFact": {
      "en": "It's fast and active during the day, hunting by sight.",
      "es": "Es rápida y activa de día, y caza usando la vista."
    },
    "wiki": "Drymarchon_melanurus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/278813111/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/278813111/large.jpg",
      "author": "John Rosford",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/278813111",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "south-american-snapping-turtle",
    "group": "reptile",
    "emoji": "🐢",
    "scientific": "Chelydra acutirostris",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "South American Snapping Turtle",
      "es": "Tortuga lagarto"
    },
    "summary": {
      "en": "A big freshwater turtle with a rough shell, a long tail with ridges, and powerful jaws that snap shut fast.",
      "es": "Una tortuga grande de agua dulce con el caparazón rugoso, una cola larga con crestas y mandíbulas poderosas que se cierran rapidísimo."
    },
    "where": {
      "en": "Rivers, swamps and lagoons in the Caribbean lowlands and the South Pacific, like Tortuguero and Caño Negro.",
      "es": "Ríos, pantanos y lagunas de las tierras bajas del Caribe y el Pacífico Sur, como Tortuguero y Caño Negro."
    },
    "threats": {
      "en": "It is hunted for meat and eggs, and many get caught in fishing nets. Wetland loss also hurts it.",
      "es": "La cazan por su carne y sus huevos, y muchas quedan atrapadas en redes de pesca. La pérdida de humedales también la afecta."
    },
    "help": {
      "en": [
        "Never buy turtle meat or eggs.",
        "Keep a safe distance: its bite is very strong.",
        "Report illegal turtle hunting to SINAC (1192)."
      ],
      "es": [
        "Nunca compres carne ni huevos de tortuga.",
        "Mantén una distancia segura: su mordida es muy fuerte.",
        "Denuncia la cacería ilegal de tortugas al SINAC (1192)."
      ]
    },
    "funFact": {
      "en": "It can't hide its head fully in its shell, so it defends itself by snapping instead.",
      "es": "No puede esconder bien la cabeza en el caparazón, así que se defiende tirando mordiscos."
    },
    "wiki": "South_American_snapping_turtle"
  },
  {
    "id": "taylors-snail-eater",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Dipsas tenuissima",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Taylor's Snail-eater",
      "es": "Caracolera de Taylor"
    },
    "summary": {
      "en": "A very thin, harmless snake with a blunt head and big eyes that hunts snails and slugs at night in the trees.",
      "es": "Una serpiente delgadísima e inofensiva, de cabeza chata y ojos grandes, que caza caracoles y babosas de noche en los árboles."
    },
    "where": {
      "en": "Wet forests of the South Pacific and Talamanca foothills, near the Panama border.",
      "es": "Bosques húmedos del Pacífico Sur y las faldas de Talamanca, cerca de la frontera con Panamá."
    },
    "threats": {
      "en": "It lives in a small area, and forests there are being cut.",
      "es": "Vive en un área pequeña, y allí se están talando bosques."
    },
    "help": {
      "en": [
        "Never kill snakes: most are harmless.",
        "Protect forest in the south.",
        "Avoid snail poison in gardens."
      ],
      "es": [
        "Nunca mates serpientes: la mayoría son inofensivas.",
        "Protege el bosque del sur.",
        "Evita el veneno para caracoles en los jardines."
      ]
    },
    "funFact": {
      "en": "Its jaw is shaped to pull snails right out of their shells.",
      "es": "Su mandíbula tiene la forma justa para sacar a los caracoles de su concha."
    },
    "wiki": "Dipsas_tenuissima"
  },
  {
    "id": "talamanca-earth-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Geophis talamancae",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Talamanca Earth Snake",
      "es": "Culebra de tierra de Talamanca"
    },
    "summary": {
      "en": "A small, shiny, harmless snake that lives underground in mountain forests, eating worms and insect larvae.",
      "es": "Una serpiente pequeña, brillante e inofensiva que vive bajo tierra en bosques de montaña, comiendo lombrices y larvas."
    },
    "where": {
      "en": "Mountain forests of the Talamanca range.",
      "es": "Bosques de montaña de la cordillera de Talamanca."
    },
    "threats": {
      "en": "It lives in a small area, and forest loss changes the soil it needs.",
      "es": "Vive en un área pequeña, y la pérdida de bosque cambia el suelo que necesita."
    },
    "help": {
      "en": [
        "Protect mountain forests.",
        "Never kill snakes you find.",
        "Put logs and stones back as you found them."
      ],
      "es": [
        "Protege los bosques de montaña.",
        "Nunca mates las serpientes que encuentres.",
        "Devuelve troncos y piedras como estaban."
      ]
    },
    "funFact": {
      "en": "'Geophis' means 'earth snake': it spends almost all its life burrowing.",
      "es": "'Geophis' significa 'serpiente de tierra': pasa casi toda su vida excavando."
    },
    "wiki": "Geophis_talamancae"
  },
  {
    "id": "costa-rican-coffee-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Ninia celata",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Hidden Coffee Snake",
      "es": "Culebra de café escondida"
    },
    "summary": {
      "en": "A small, harmless snake of mountain forests and coffee farms. When scared, it flattens its neck to look bigger.",
      "es": "Una serpiente pequeña e inofensiva de bosques de montaña y cafetales. Cuando se asusta, aplana el cuello para verse más grande."
    },
    "where": {
      "en": "Mountain forests and coffee farms of the Talamanca range and southern mountains.",
      "es": "Bosques de montaña y cafetales de la cordillera de Talamanca y las montañas del sur."
    },
    "threats": {
      "en": "It lives in a small area, and forests there are being cleared.",
      "es": "Vive en un área pequeña, y allí se están talando bosques."
    },
    "help": {
      "en": [
        "Never kill small snakes in gardens: they eat slugs and insects.",
        "Leave leaf litter in coffee farms.",
        "Protect mountain forests."
      ],
      "es": [
        "Nunca mates las culebritas del jardín: comen babosas e insectos.",
        "Deja la hojarasca en los cafetales.",
        "Protege los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "Its scientific name 'celata' means 'hidden', because it was found only recently.",
      "es": "Su nombre científico 'celata' significa 'escondida', porque fue descubierta hace poco."
    },
    "wiki": "Ninia_celata"
  },
  {
    "id": "lamars-snail-eater",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Sibon lamari",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Lamar's Snail-eater",
      "es": "Caracolera de Lamar"
    },
    "summary": {
      "en": "A thin, harmless tree snake with big eyes and red-and-white rings, discovered by scientists only in 2007.",
      "es": "Una serpiente de árbol delgada e inofensiva, de ojos grandes y anillos rojos y blancos, descubierta por científicos apenas en 2007."
    },
    "where": {
      "en": "Wet forests of the Caribbean foothills, near the Panama border.",
      "es": "Bosques húmedos de las faldas del Caribe, cerca de la frontera con Panamá."
    },
    "threats": {
      "en": "It is known from very few places, and forests there are being cut.",
      "es": "Se conoce de muy pocos lugares, y allí se están talando bosques."
    },
    "help": {
      "en": [
        "Protect forests in the southern Caribbean.",
        "Never kill snakes.",
        "Share photos of unusual snakes on iNaturalist."
      ],
      "es": [
        "Protege los bosques del Caribe sur.",
        "Nunca mates serpientes.",
        "Comparte fotos de serpientes raras en iNaturalist."
      ]
    },
    "funFact": {
      "en": "Its colors copy the venomous coral snakes, which may keep predators away, but it is harmless.",
      "es": "Sus colores imitan a las corales venenosas, lo que quizás aleja a los depredadores, pero es inofensiva."
    },
    "wiki": "Sibon_lamari"
  },
  {
    "id": "monteverde-anole",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Anolis monteverde",
    "status": "CR",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Monteverde Anole",
      "es": "Anolis de Monteverde"
    },
    "summary": {
      "en": "A small lizard of the misty cloud forest, found only in Costa Rica. For years it seemed to have disappeared.",
      "es": "Una lagartija pequeña del bosque nuboso que solo vive en Costa Rica. Durante años pareció haber desaparecido."
    },
    "where": {
      "en": "Only in the cloud forests of the Tilarán mountains, around Monteverde.",
      "es": "Solo en los bosques nubosos de la cordillera de Tilarán, alrededor de Monteverde."
    },
    "threats": {
      "en": "Climate change brings less mist and warmer days to its tiny mountain home.",
      "es": "El cambio climático trae menos neblina y días más calientes a su pequeño hogar de montaña."
    },
    "help": {
      "en": [
        "Support the Monteverde reserves.",
        "Stay on trails in cloud forests.",
        "Report sightings to scientists on iNaturalist."
      ],
      "es": [
        "Apoya las reservas de Monteverde.",
        "Camina solo por los senderos del bosque nuboso.",
        "Reporta tus avistamientos a los científicos en iNaturalist."
      ]
    },
    "funFact": {
      "en": "Male anoles flash a colorful throat fan, called a dewlap, to talk to other lizards.",
      "es": "Los anolis machos muestran un abanico de colores en la garganta para 'hablar' con otras lagartijas."
    },
    "wiki": "Anolis_monteverde"
  },
  {
    "id": "tenorio-anole",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Anolis tenorioensis",
    "status": "CR",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Tenorio Anole",
      "es": "Anolis del Tenorio"
    },
    "summary": {
      "en": "A rare lizard found only on the Tenorio Volcano, in Costa Rica. Very few people have ever seen one.",
      "es": "Una lagartija rara que solo vive en el volcán Tenorio, en Costa Rica. Muy poca gente ha visto una."
    },
    "where": {
      "en": "Only in the cloud forests of the Tenorio Volcano.",
      "es": "Solo en los bosques nubosos del volcán Tenorio."
    },
    "threats": {
      "en": "Its whole world is one volcano, so climate change and forest loss there could wipe it out.",
      "es": "Todo su mundo es un volcán, así que el cambio climático y la pérdida de bosque allí podrían acabar con ella."
    },
    "help": {
      "en": [
        "Support Tenorio Volcano National Park.",
        "Stay on trails.",
        "Never collect lizards."
      ],
      "es": [
        "Apoya el Parque Nacional Volcán Tenorio.",
        "Camina solo por los senderos.",
        "Nunca recolectes lagartijas."
      ]
    },
    "funFact": {
      "en": "It's named after the volcano that is its only home.",
      "es": "Lleva el nombre del volcán que es su único hogar."
    },
    "wiki": "Anolis_tenorioensis"
  },
  {
    "id": "slender-anole",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Anolis limifrons",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Slender Anole",
      "es": "Anolis delgado"
    },
    "summary": {
      "en": "A small, skinny brown lizard with long legs. It's one of the most common lizards in lowland forests.",
      "es": "Una lagartija café, pequeña y delgada, de patas largas. Es una de las más comunes de los bosques bajos."
    },
    "where": {
      "en": "Lowland forests and gardens on the Caribbean side and northern plains.",
      "es": "Bosques bajos y jardines del Caribe y las llanuras del norte."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Keep cats indoors.",
        "Avoid pesticides: lizards eat insects for free.",
        "Leave plants and shrubs in gardens."
      ],
      "es": [
        "Mantén a los gatos dentro.",
        "Evita los plaguicidas: las lagartijas comen insectos gratis.",
        "Deja plantas y arbustos en los jardines."
      ]
    },
    "funFact": {
      "en": "Its throat fan is small and white with a yellow spot, perfect for signaling in the shade.",
      "es": "Su abanico de la garganta es pequeño y blanco con una mancha amarilla, perfecto para hacer señas en la sombra."
    },
    "wiki": "Anolis_limifrons"
  },
  {
    "id": "golfo-dulce-anole",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Anolis polylepis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Golfo Dulce Anole",
      "es": "Anolis del golfo Dulce"
    },
    "summary": {
      "en": "A brown anole that lives almost only in southern Costa Rica. Males flash a bright orange throat fan.",
      "es": "Un anolis café que vive casi solo en el sur de Costa Rica. Los machos muestran un abanico anaranjado brillante en la garganta."
    },
    "where": {
      "en": "Forests, gardens and farms of the South Pacific, like Osa, Golfito and Quepos.",
      "es": "Bosques, jardines y fincas del Pacífico Sur, como Osa, Golfito y Quepos."
    },
    "threats": {
      "en": "It isn't in danger. It's very common in its area.",
      "es": "No está en peligro. Es muy común en su zona."
    },
    "help": {
      "en": [
        "Keep cats indoors.",
        "Plant native shrubs.",
        "Watch males show off their orange fans."
      ],
      "es": [
        "Mantén a los gatos dentro.",
        "Siembra arbustos nativos.",
        "Observa a los machos presumir sus abanicos anaranjados."
      ]
    },
    "funFact": {
      "en": "It lives almost nowhere else in the world besides the Golfo Dulce area of Costa Rica and western Panama.",
      "es": "Casi no vive en ningún otro lugar del mundo fuera de la zona del golfo Dulce y el oeste de Panamá."
    },
    "wiki": "Anolis_polylepis"
  },
  {
    "id": "pug-nosed-anole",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Anolis capito",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Pug-nosed Anole",
      "es": "Anolis cabezón"
    },
    "summary": {
      "en": "A mossy-green-and-brown lizard with a short, blunt nose. It sits head-down on tree trunks, blending with lichens.",
      "es": "Una lagartija verde musgo y café, de nariz corta y chata. Se sienta de cabeza en los troncos, camuflada con los líquenes."
    },
    "where": {
      "en": "Wet forests on the Caribbean side and South Pacific, from the lowlands to the foothills.",
      "es": "Bosques húmedos del Caribe y el Pacífico Sur, desde las tierras bajas hasta las faldas de montaña."
    },
    "threats": {
      "en": "It isn't in danger, but it needs forest with big trees.",
      "es": "No está en peligro, pero necesita bosque con árboles grandes."
    },
    "help": {
      "en": [
        "Protect forests.",
        "Look carefully at tree trunks on walks.",
        "Never collect lizards."
      ],
      "es": [
        "Protege los bosques.",
        "Mira con cuidado los troncos en tus caminatas.",
        "Nunca recolectes lagartijas."
      ]
    },
    "funFact": {
      "en": "If you get too close, it often hides by sliding around to the other side of the tree trunk.",
      "es": "Si te acercas demasiado, a menudo se esconde dando la vuelta al otro lado del tronco."
    },
    "wiki": "Anolis_capito"
  },
  {
    "id": "delicate-ameiva",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Holcosus leptophrys",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Delicate Ameiva",
      "es": "Ameiva delicada"
    },
    "summary": {
      "en": "A fast ground lizard with a striped back and a long tail. It's always busy, flicking its tongue to find insects.",
      "es": "Una lagartija rápida del suelo, con la espalda rayada y la cola larga. Siempre anda ocupada, sacando la lengua para encontrar insectos."
    },
    "where": {
      "en": "Sunny spots in forests of the South Pacific, like Osa and Manuel Antonio.",
      "es": "Sitios soleados de los bosques del Pacífico Sur, como Osa y Manuel Antonio."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Keep cats away from forests.",
        "Never feed lizards human food.",
        "Watch it hunt quietly from a distance."
      ],
      "es": [
        "Mantén a los gatos lejos de los bosques.",
        "Nunca alimentes a las lagartijas con comida humana.",
        "Obsérvala cazar en silencio y desde lejos."
      ]
    },
    "funFact": {
      "en": "Ameivas must warm up in the sun before they can run fast, so they're most active on sunny mornings.",
      "es": "Las ameivas tienen que calentarse al sol antes de poder correr rápido, así que se mueven más en mañanas soleadas."
    },
    "wiki": "Holcosus_leptophrys"
  },
  {
    "id": "bird-eating-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Phrynonax poecilonotus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Bird-eating Snake",
      "es": "Mica pajarera"
    },
    "summary": {
      "en": "A big, fast, harmless snake that climbs trees to raid bird nests. When bothered, it puffs up its neck to look scary.",
      "es": "Una serpiente grande, rápida e inofensiva que trepa árboles para asaltar nidos de aves. Si la molestan, infla el cuello para dar miedo."
    },
    "where": {
      "en": "Lowland and foothill forests on both sides of the country.",
      "es": "Bosques de tierras bajas y faldas de montaña en ambos lados del país."
    },
    "threats": {
      "en": "It isn't in danger, but people kill it out of fear.",
      "es": "No está en peligro, pero la gente la mata por miedo."
    },
    "help": {
      "en": [
        "Never kill snakes: give them space and they'll leave.",
        "Learn which snakes are venomous from a trusted guide.",
        "Protect forests."
      ],
      "es": [
        "Nunca mates serpientes: dales espacio y se irán.",
        "Aprende cuáles serpientes son venenosas con una guía confiable.",
        "Protege los bosques."
      ]
    },
    "funFact": {
      "en": "Young ones look very different from adults: they're often banded, and change color as they grow.",
      "es": "Las jóvenes se ven muy distintas a las adultas: suelen tener bandas y cambian de color al crecer."
    },
    "wiki": "Phrynonax_poecilonotus"
  },
  {
    "id": "stream-anole",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Anolis oxylophus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Stream Anole",
      "es": "Anolis de quebrada"
    },
    "summary": {
      "en": "A brown lizard with a pale stripe on its side that lives on rocks by streams. When scared, it dives into the water!",
      "es": "Una lagartija café con una raya clara en el costado que vive en las piedras de las quebradas. ¡Cuando se asusta, se tira al agua!"
    },
    "where": {
      "en": "Rocky forest streams on the Caribbean side, from the lowlands to the foothills.",
      "es": "Quebradas rocosas del bosque en el lado caribe, desde las tierras bajas hasta las faldas de montaña."
    },
    "threats": {
      "en": "It isn't in danger, but it needs clean streams.",
      "es": "No está en peligro, pero necesita quebradas limpias."
    },
    "help": {
      "en": [
        "Keep streams clean.",
        "Protect trees along streams.",
        "Never collect lizards."
      ],
      "es": [
        "Mantén las quebradas limpias.",
        "Protege los árboles a la orilla de las quebradas.",
        "Nunca recolectes lagartijas."
      ]
    },
    "funFact": {
      "en": "It can stay underwater for a while, breathing from a little air bubble it makes over its nose.",
      "es": "Puede quedarse bajo el agua un rato, respirando de una burbujita de aire que se forma sobre su nariz."
    },
    "wiki": "Anolis_oxylophus"
  },
  {
    "id": "yellow-spotted-night-lizard",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Lepidophyma flavimaculatum",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Yellow-spotted Night Lizard",
      "es": "Lagartija nocturna de puntos amarillos"
    },
    "summary": {
      "en": "A dark lizard covered in little yellow spots that hides in rotten logs and comes out at night.",
      "es": "Una lagartija oscura cubierta de puntitos amarillos que se esconde en troncos podridos y sale de noche."
    },
    "where": {
      "en": "Wet forests on the Caribbean side and northern plains.",
      "es": "Bosques húmedos del Caribe y las llanuras del norte."
    },
    "threats": {
      "en": "It isn't in danger, but it needs fallen logs in forests.",
      "es": "No está en peligro, pero necesita troncos caídos en los bosques."
    },
    "help": {
      "en": [
        "Leave fallen logs in forests.",
        "Put logs back after looking under them.",
        "Never collect lizards."
      ],
      "es": [
        "Deja los troncos caídos en los bosques.",
        "Devuelve los troncos después de mirar debajo.",
        "Nunca recolectes lagartijas."
      ]
    },
    "funFact": {
      "en": "In some places, all of them are females that have babies without males!",
      "es": "¡En algunos lugares, todas son hembras que tienen crías sin machos!"
    },
    "wiki": "Yellow-spotted_tropical_night_lizard"
  },
  {
    "id": "copper-anole",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Anolis cupreus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Copper Anole",
      "es": "Anolis cobrizo"
    },
    "summary": {
      "en": "A brown anole of the dry forest. Males have a big pink-and-orange throat fan they flash from tree trunks.",
      "es": "Un anolis café del bosque seco. Los machos tienen un abanico rosado y anaranjado grande que muestran desde los troncos."
    },
    "where": {
      "en": "Dry forests and gardens of Guanacaste, the North Pacific and the Central Valley.",
      "es": "Bosques secos y jardines de Guanacaste, el Pacífico Norte y el Valle Central."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Keep cats indoors.",
        "Plant native trees.",
        "Avoid pesticides."
      ],
      "es": [
        "Mantén a los gatos dentro.",
        "Siembra árboles nativos.",
        "Evita los plaguicidas."
      ]
    },
    "funFact": {
      "en": "In the dry season it gets darker and less active, saving energy until the rains return.",
      "es": "En la época seca se pone más oscuro y menos activo, ahorrando energía hasta que vuelvan las lluvias."
    },
    "wiki": "Anolis_cupreus"
  },
  {
    "id": "southern-rose-bellied-lizard",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Sceloporus olloporus",
    "status": "NE",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Southern Rose-bellied Lizard",
      "es": "Lagartija espinosa de panza rosada"
    },
    "summary": {
      "en": "A spiny lizard that loves to sunbathe on rocks and posts. Males show off blue and pink patches on their bellies.",
      "es": "Una lagartija espinosa a la que le encanta asolearse en piedras y postes. Los machos presumen manchas azules y rosadas en la panza."
    },
    "where": {
      "en": "Dry, sunny areas of Guanacaste and the North Pacific.",
      "es": "Zonas secas y soleadas de Guanacaste y el Pacífico Norte."
    },
    "threats": {
      "en": "Scientists recently split it from a similar species, so it hasn't been assessed yet. It's common.",
      "es": "Los científicos la separaron hace poco de una especie parecida, así que todavía no ha sido evaluada. Es común."
    },
    "help": {
      "en": [
        "Leave rocks and old fence posts where lizards bask.",
        "Keep cats indoors.",
        "Avoid pesticides."
      ],
      "es": [
        "Deja las piedras y postes viejos donde se asolean las lagartijas.",
        "Mantén a los gatos dentro.",
        "Evita los plaguicidas."
      ]
    },
    "funFact": {
      "en": "Males do push-ups to show off to females and warn other males!",
      "es": "¡Los machos hacen 'lagartijas' (flexiones) para presumir a las hembras y advertir a otros machos!"
    },
    "wiki": "Sceloporus_olloporus"
  },
  {
    "id": "rhombic-cat-eyed-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Leptodeira rhombifera",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Rhombic Cat-eyed Snake",
      "es": "Culebra ojo de gato rómbica"
    },
    "summary": {
      "en": "A slender snake with diamond-shaped blotches and big eyes with slit pupils like a cat. It hunts frogs and frog eggs at night.",
      "es": "Una serpiente delgada con manchas en forma de rombo y ojos grandes con pupilas de rendija como un gato. Caza ranas y sus huevos de noche."
    },
    "where": {
      "en": "Dry and moist lowlands of Guanacaste and the North Pacific.",
      "es": "Tierras bajas secas y húmedas de Guanacaste y el Pacífico Norte."
    },
    "threats": {
      "en": "It isn't in danger, but people kill it out of fear.",
      "es": "No está en peligro, pero la gente la mata por miedo."
    },
    "help": {
      "en": [
        "Never kill snakes.",
        "Watch from a distance and let it go its way.",
        "Protect wetlands where frogs breed."
      ],
      "es": [
        "Nunca mates serpientes.",
        "Obsérvala desde lejos y déjala seguir su camino.",
        "Protege los humedales donde se reproducen las ranas."
      ]
    },
    "funFact": {
      "en": "It has a mild venom for frogs, but it's not dangerous to people.",
      "es": "Tiene un veneno suave para las ranas, pero no es peligrosa para las personas."
    },
    "wiki": "Leptodeira_rhombifera"
  },
  {
    "id": "ghost-anole",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Anolis lemurinus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Ghost Anole",
      "es": "Anolis fantasma"
    },
    "summary": {
      "en": "A gray-brown anole with dark marks around its eyes that make it look spooky. It rests on trunks in shady forest.",
      "es": "Un anolis café grisáceo con marcas oscuras alrededor de los ojos que lo hacen ver misterioso. Descansa en troncos del bosque sombreado."
    },
    "where": {
      "en": "Wet lowland forests on the Caribbean side and northern plains.",
      "es": "Bosques húmedos de tierras bajas del Caribe y las llanuras del norte."
    },
    "threats": {
      "en": "It isn't in danger, but it needs shady forest.",
      "es": "No está en peligro, pero necesita bosque sombreado."
    },
    "help": {
      "en": [
        "Protect forests.",
        "Look for it on night walks sleeping on leaves.",
        "Never collect lizards."
      ],
      "es": [
        "Protege los bosques.",
        "Búscalo en caminatas nocturnas durmiendo en las hojas.",
        "Nunca recolectes lagartijas."
      ]
    },
    "funFact": {
      "en": "At night anoles sleep on the tips of leaves, so any shaking warns them a predator is coming.",
      "es": "De noche los anolis duermen en la punta de las hojas, así cualquier movimiento les avisa que viene un depredador."
    },
    "wiki": "Anolis_lemurinus"
  },
  {
    "id": "annulated-tree-boa",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Corallus annulatus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Annulated Tree Boa",
      "es": "Boa arborícola anillada"
    },
    "summary": {
      "en": "A slender tree boa with rings on its body and heat-sensing pits on its lips that help it find warm prey in the dark.",
      "es": "Una boa de árbol delgada con anillos en el cuerpo y fosetas en los labios que detectan calor y le ayudan a encontrar presas en la oscuridad."
    },
    "where": {
      "en": "Wet lowland forests on the Caribbean side, like Tortuguero and Cahuita.",
      "es": "Bosques húmedos de tierras bajas del Caribe, como Tortuguero y Cahuita."
    },
    "threats": {
      "en": "It isn't in danger, but it's rarely seen and needs forest.",
      "es": "No está en peligro, pero casi no se ve y necesita bosque."
    },
    "help": {
      "en": [
        "Never kill snakes: boas aren't venomous.",
        "Protect Caribbean forests.",
        "Don't buy wild snakes as pets."
      ],
      "es": [
        "Nunca mates serpientes: las boas no son venenosas.",
        "Protege los bosques del Caribe.",
        "No compres serpientes silvestres como mascotas."
      ]
    },
    "funFact": {
      "en": "It sleeps coiled on branches during the day and hangs down to catch bats and birds at night.",
      "es": "Duerme enrollada en las ramas de día y se cuelga para atrapar murciélagos y aves de noche."
    },
    "wiki": "Corallus_annulatus"
  },
  {
    "id": "red-coffee-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Ninia sebae",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Red Coffee Snake",
      "es": "Culebra de cafetal roja"
    },
    "summary": {
      "en": "A small, harmless snake with a red back, a black head and a pale collar. It lives under leaves and eats slugs and worms.",
      "es": "Una culebrita inofensiva con la espalda roja, la cabeza negra y un collar claro. Vive bajo las hojas y come babosas y lombrices."
    },
    "where": {
      "en": "Gardens, coffee farms and forests in the North Pacific and Central Valley.",
      "es": "Jardines, cafetales y bosques del Pacífico Norte y el Valle Central."
    },
    "threats": {
      "en": "It isn't in danger, but people often kill it because it looks a bit like a coral snake.",
      "es": "No está en peligro, pero la gente a menudo la mata porque se parece un poco a una coral."
    },
    "help": {
      "en": [
        "Never kill small snakes in gardens.",
        "Leave leaf litter for them to hide in.",
        "Ask an adult to help identify snakes from a distance."
      ],
      "es": [
        "Nunca mates las culebritas del jardín.",
        "Deja hojarasca para que se escondan.",
        "Pide a un adulto que te ayude a identificar serpientes desde lejos."
      ]
    },
    "funFact": {
      "en": "It helps gardeners by eating slugs that munch on plants.",
      "es": "Ayuda a los jardineros comiéndose las babosas que se comen las plantas."
    },
    "wiki": "Ninia_sebae"
  },
  {
    "id": "spotted-coffee-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Ninia maculata",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Spotted Coffee Snake",
      "es": "Culebra de cafetal manchada"
    },
    "summary": {
      "en": "A tiny, harmless snake with dark spots or bands. It's common in coffee farms and gardens, hiding under leaves.",
      "es": "Una culebrita diminuta e inofensiva con manchas o bandas oscuras. Es común en cafetales y jardines, escondida bajo las hojas."
    },
    "where": {
      "en": "Coffee farms, gardens and forests in the Central Valley and middle mountains.",
      "es": "Cafetales, jardines y bosques del Valle Central y las montañas medias."
    },
    "threats": {
      "en": "It isn't in danger, but many are killed by people who think all snakes are dangerous.",
      "es": "No está en peligro, pero muchas mueren a manos de gente que cree que todas las serpientes son peligrosas."
    },
    "help": {
      "en": [
        "Leave it alone: it's harmless and eats garden pests.",
        "Keep leaf litter in gardens.",
        "Teach friends that most snakes are harmless."
      ],
      "es": [
        "Déjala tranquila: es inofensiva y come plagas del jardín.",
        "Conserva la hojarasca en los jardines.",
        "Enséñales a tus amigos que la mayoría de las serpientes son inofensivas."
      ]
    },
    "funFact": {
      "en": "Its Spanish name 'cafetalera' comes from how often coffee pickers find it.",
      "es": "Le dicen 'cafetalera' porque los recolectores de café la encuentran muy seguido."
    },
    "wiki": "Ninia_maculata"
  },
  {
    "id": "brown-forest-skink",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Scincella cherriei",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Brown Forest Skink",
      "es": "Eslizón pardo"
    },
    "summary": {
      "en": "A small, shiny brown lizard with short legs that slides through leaf litter like a little snake.",
      "es": "Una lagartija pequeña, café y brillante, de patas cortas, que se desliza por la hojarasca como una culebrita."
    },
    "where": {
      "en": "Forest floors from the lowlands to the middle mountains, on both sides of the country.",
      "es": "Suelos de bosque desde las tierras bajas hasta las montañas medias, en ambos lados del país."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Leave leaf litter in forests and gardens.",
        "Never grab a lizard by its tail: it can break off.",
        "Keep cats indoors."
      ],
      "es": [
        "Deja la hojarasca en bosques y jardines.",
        "Nunca agarres una lagartija por la cola: se le puede caer.",
        "Mantén a los gatos dentro."
      ]
    },
    "funFact": {
      "en": "Its scales are so smooth and shiny that it looks polished.",
      "es": "Sus escamas son tan lisas y brillantes que parece pulida."
    },
    "wiki": "Scincella_cherriei"
  },
  {
    "id": "central-american-lyre-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Trimorphodon quadruplex",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Central American Lyre Snake",
      "es": "Culebra lira"
    },
    "summary": {
      "en": "A night snake with a lyre-shaped mark on its head and cat-like eyes. It climbs rocks and walls hunting lizards.",
      "es": "Una serpiente nocturna con una marca en forma de lira en la cabeza y ojos como de gato. Trepa piedras y paredes cazando lagartijas."
    },
    "where": {
      "en": "Dry forests and rocky areas of Guanacaste and the North Pacific.",
      "es": "Bosques secos y zonas rocosas de Guanacaste y el Pacífico Norte."
    },
    "threats": {
      "en": "It isn't in danger, but people kill it out of fear.",
      "es": "No está en peligro, pero la gente la mata por miedo."
    },
    "help": {
      "en": [
        "Never handle snakes: give them space.",
        "Never kill snakes.",
        "Learn the dangerous snakes with a guide."
      ],
      "es": [
        "Nunca manipules serpientes: dales espacio.",
        "Nunca mates serpientes.",
        "Aprende a reconocer las serpientes peligrosas con un guía."
      ]
    },
    "funFact": {
      "en": "It has small fangs at the back of its mouth with mild venom for lizards; it's not considered dangerous to people.",
      "es": "Tiene colmillos pequeños al fondo de la boca con un veneno suave para lagartijas; no se considera peligrosa para las personas."
    },
    "wiki": "Trimorphodon_quadruplex"
  },
  {
    "id": "mosquito-coral-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Micrurus mosquitensis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Mosquito Coral Snake",
      "es": "Coral costarricense"
    },
    "summary": {
      "en": "A VENOMOUS snake with red, yellow and black rings. It's shy and calm, but its bite is very dangerous. Never touch it!",
      "es": "Una serpiente VENENOSA con anillos rojos, amarillos y negros. Es tímida y tranquila, pero su mordida es muy peligrosa. ¡Nunca la toques!"
    },
    "where": {
      "en": "Forests, farms and gardens of the Caribbean side and the Central Valley.",
      "es": "Bosques, fincas y jardines del Caribe y el Valle Central."
    },
    "threats": {
      "en": "It isn't in danger, but people kill it. Remember: it only bites if someone grabs or steps on it.",
      "es": "No está en peligro, pero la gente la mata. Recuerda: solo muerde si alguien la agarra o la pisa."
    },
    "help": {
      "en": [
        "NEVER touch a snake with colored rings: back away slowly.",
        "Tell an adult and keep pets away.",
        "In an emergency, call 9-1-1."
      ],
      "es": [
        "NUNCA toques una serpiente con anillos de colores: aléjate despacio.",
        "Avísale a un adulto y mantén lejos a las mascotas.",
        "En una emergencia, llama al 9-1-1."
      ]
    },
    "funFact": {
      "en": "Coral snakes spend most of their time hidden under leaves and logs, hunting other snakes.",
      "es": "Las corales pasan casi todo el tiempo escondidas bajo hojas y troncos, cazando otras serpientes."
    },
    "wiki": "Micrurus_mosquitensis"
  },
  {
    "id": "common-tree-boa",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Corallus ruschenbergerii",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Central American Tree Boa",
      "es": "Boa de árbol"
    },
    "summary": {
      "en": "A slender tree boa with a big head and heat-sensing pits on its lips. It hangs from branches at night to catch prey.",
      "es": "Una boa de árbol delgada con la cabeza grande y fosetas en los labios que detectan el calor. Se cuelga de las ramas de noche para cazar."
    },
    "where": {
      "en": "Mangroves, swamps and forests of the South Pacific, often near water.",
      "es": "Manglares, pantanos y bosques del Pacífico Sur, a menudo cerca del agua."
    },
    "threats": {
      "en": "It isn't in danger, but people kill it out of fear. It isn't venomous.",
      "es": "No está en peligro, pero la gente la mata por miedo. No es venenosa."
    },
    "help": {
      "en": [
        "Never kill snakes.",
        "Protect mangroves.",
        "Watch it from a boat at a respectful distance."
      ],
      "es": [
        "Nunca mates serpientes.",
        "Protege los manglares.",
        "Obsérvala desde un bote a una distancia respetuosa."
      ]
    },
    "funFact": {
      "en": "Boas don't use venom: they hold prey tightly with their coils.",
      "es": "Las boas no usan veneno: sujetan a sus presas apretándolas con sus anillos."
    },
    "wiki": "Corallus_ruschenbergerii"
  },
  {
    "id": "decorated-graceful-brown-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Rhadinaea decorata",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Adorned Graceful Brown Snake",
      "es": "Culebra café adornada"
    },
    "summary": {
      "en": "A small, shiny brown snake with thin stripes and a pale spot behind each eye. It's harmless and hunts frogs and salamanders.",
      "es": "Una culebrita café brillante con rayas finas y una mancha clara detrás de cada ojo. Es inofensiva y caza ranas y salamandras."
    },
    "where": {
      "en": "Wet forests on the Caribbean side and South Pacific, among leaf litter.",
      "es": "Bosques húmedos del Caribe y el Pacífico Sur, entre la hojarasca."
    },
    "threats": {
      "en": "It isn't in danger, but it needs forest leaf litter.",
      "es": "No está en peligro, pero necesita la hojarasca del bosque."
    },
    "help": {
      "en": [
        "Leave leaf litter on forest floors.",
        "Never kill small snakes.",
        "Watch your step on trails."
      ],
      "es": [
        "Deja la hojarasca en el suelo del bosque.",
        "Nunca mates culebritas.",
        "Fíjate dónde pisas en los senderos."
      ]
    },
    "funFact": {
      "en": "It's so quick and smooth that it seems to vanish into the leaves.",
      "es": "Es tan rápida y lisa que parece desaparecer entre las hojas."
    },
    "wiki": "Rhadinaea_decorata"
  },
  {
    "id": "rainbow-ameiva",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Holcosus undulatus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Rainbow Ameiva",
      "es": "Ameiva arcoíris"
    },
    "summary": {
      "en": "A ground lizard with shiny green, blue and brown colors and bars on its sides. Males look like a little rainbow!",
      "es": "¡Una lagartija del suelo con colores brillantes verdes, azules y cafés y barras en los costados. Los machos parecen un pequeño arcoíris!"
    },
    "where": {
      "en": "Sunny spots in forests and gardens of the North and Central Pacific.",
      "es": "Sitios soleados de bosques y jardines del Pacífico Norte y Central."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Keep cats indoors.",
        "Leave sunny clearings with leaf litter.",
        "Never feed lizards."
      ],
      "es": [
        "Mantén a los gatos dentro.",
        "Deja claros soleados con hojarasca.",
        "Nunca alimentes a las lagartijas."
      ]
    },
    "funFact": {
      "en": "It digs in the leaf litter with its front feet like a little dog looking for bugs.",
      "es": "Escarba en la hojarasca con las patas delanteras como un perrito buscando bichos."
    },
    "wiki": "Holcosus_undulatus"
  },
  {
    "id": "blackbelly-racerunner",
    "group": "reptile",
    "emoji": "🦎",
    "scientific": "Aspidoscelis deppii",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Blackbelly Racerunner",
      "es": "Chisbala"
    },
    "summary": {
      "en": "A super-fast striped lizard with a black belly that dashes across hot, sandy ground.",
      "es": "Una lagartija rayada superrápida, de panza negra, que corre por el suelo arenoso y caliente."
    },
    "where": {
      "en": "Beaches, dry forests and open sandy areas of Guanacaste and the North Pacific.",
      "es": "Playas, bosques secos y áreas abiertas y arenosas de Guanacaste y el Pacífico Norte."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Keep beaches free of trash.",
        "Keep cats indoors.",
        "Watch where you step on sunny paths."
      ],
      "es": [
        "Mantén las playas sin basura.",
        "Mantén a los gatos dentro.",
        "Fíjate dónde pisas en senderos soleados."
      ]
    },
    "funFact": {
      "en": "It loves heat: it's most active at midday, when most other lizards hide in the shade.",
      "es": "Le encanta el calor: anda más activa al mediodía, cuando la mayoría de las lagartijas se esconden en la sombra."
    },
    "wiki": "Aspidoscelis_deppii"
  },
  {
    "id": "salmon-bellied-racer",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Mastigodryas melanolomus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Salmon-bellied Racer",
      "es": "Lagartijera común"
    },
    "summary": {
      "en": "A fast, harmless brown snake with a pinkish-orange belly. It hunts lizards in the daytime.",
      "es": "Una serpiente café, rápida e inofensiva, con la panza rosada anaranjada. Caza lagartijas de día."
    },
    "where": {
      "en": "Forest edges, farms and gardens on both sides of the country.",
      "es": "Bordes de bosque, fincas y jardines en ambos lados del país."
    },
    "threats": {
      "en": "It isn't in danger, but people kill it out of fear.",
      "es": "No está en peligro, pero la gente la mata por miedo."
    },
    "help": {
      "en": [
        "Never kill snakes.",
        "Give it space: it will race away.",
        "Keep garden plants natural."
      ],
      "es": [
        "Nunca mates serpientes.",
        "Dale espacio: se irá corriendo.",
        "Mantén naturales las plantas del jardín."
      ]
    },
    "funFact": {
      "en": "Its Spanish name 'lagartijera' means 'lizard-catcher'.",
      "es": "Le dicen 'lagartijera' porque es cazadora de lagartijas."
    },
    "wiki": "Mastigodryas_melanolomus"
  },
  {
    "id": "western-tree-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Imantodes inornatus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Western Blunt-headed Tree Snake",
      "es": "Bejuquillo"
    },
    "summary": {
      "en": "A super thin tree snake with a big head and huge eyes. It stretches across gaps between branches like a vine.",
      "es": "Una serpiente de árbol delgadísima, de cabeza grande y ojos enormes. Se estira entre las ramas como un bejuco."
    },
    "where": {
      "en": "Wet forests from the lowlands to the foothills, on both sides of the country.",
      "es": "Bosques húmedos desde las tierras bajas hasta las faldas de montaña, en ambos lados del país."
    },
    "threats": {
      "en": "It isn't in danger, but people kill it out of fear. It's harmless.",
      "es": "No está en peligro, pero la gente la mata por miedo. Es inofensiva."
    },
    "help": {
      "en": [
        "Never kill snakes.",
        "Look for it on night walks hunting frogs.",
        "Protect forests."
      ],
      "es": [
        "Nunca mates serpientes.",
        "Búscala en caminatas nocturnas cazando ranas.",
        "Protege los bosques."
      ]
    },
    "funFact": {
      "en": "It can stretch out half its body into the air without falling, like a stiff rope.",
      "es": "Puede estirar la mitad de su cuerpo en el aire sin caerse, como una cuerda tiesa."
    },
    "wiki": "Imantodes_inornatus"
  },
  {
    "id": "stejnegers-snail-sucker",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Sibon longifrenis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Stejneger's Snail Sucker",
      "es": "Caracolera de Stejneger"
    },
    "summary": {
      "en": "A thin, harmless tree snake with big eyes and lichen-colored blotches. It slurps snails out of their shells.",
      "es": "Una serpiente de árbol delgada e inofensiva, de ojos grandes y manchas color liquen. Saca a los caracoles de sus conchas."
    },
    "where": {
      "en": "Wet forests on the Caribbean side, from the lowlands to the foothills.",
      "es": "Bosques húmedos del Caribe, desde las tierras bajas hasta las faldas de montaña."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Never kill snakes.",
        "Avoid snail poison.",
        "Protect forests."
      ],
      "es": [
        "Nunca mates serpientes.",
        "Evita el veneno para caracoles.",
        "Protege los bosques."
      ]
    },
    "funFact": {
      "en": "Its greenish blotches make it look like a mossy branch.",
      "es": "Sus manchas verdosas la hacen parecer una rama con musgo."
    },
    "wiki": "Sibon_longifrenis"
  },
  {
    "id": "allens-coral-snake",
    "group": "reptile",
    "emoji": "🐍",
    "scientific": "Micrurus alleni",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Allen's Coral Snake",
      "es": "Coral de Allen"
    },
    "summary": {
      "en": "A VENOMOUS coral snake with wide red and black rings and thin yellow ones. It's shy, but very dangerous. Never touch it!",
      "es": "Una coral VENENOSA con anillos anchos rojos y negros, y finos amarillos. Es tímida, pero muy peligrosa. ¡Nunca la toques!"
    },
    "where": {
      "en": "Wet lowland forests on the Caribbean side and northern plains, often near streams.",
      "es": "Bosques húmedos de tierras bajas del Caribe y las llanuras del norte, a menudo cerca de quebradas."
    },
    "threats": {
      "en": "It isn't in danger. It only bites if someone grabs or steps on it.",
      "es": "No está en peligro. Solo muerde si alguien la agarra o la pisa."
    },
    "help": {
      "en": [
        "NEVER touch a snake with colored rings: back away slowly.",
        "Wear boots and use a flashlight on night walks.",
        "In an emergency, call 9-1-1."
      ],
      "es": [
        "NUNCA toques una serpiente con anillos de colores: aléjate despacio.",
        "Usa botas y linterna en caminatas nocturnas.",
        "En una emergencia, llama al 9-1-1."
      ]
    },
    "funFact": {
      "en": "It sometimes eats swamp eels and other long, slippery animals.",
      "es": "A veces come anguilas de pantano y otros animales largos y resbalosos."
    },
    "wiki": "Micrurus_alleni"
  },
  {
    "id": "golden-toad",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Incilius periglenes",
    "status": "EX",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Golden Toad",
      "es": "Sapo Dorado"
    },
    "summary": {
      "en": "A tiny toad that lived only in the Monteverde cloud forest. Males were a brilliant golden orange. It was last seen in 1989.",
      "es": "Un sapito que vivía solo en el bosque nuboso de Monteverde. Los machos eran de un naranja dorado brillante. Se vio por última vez en 1989."
    },
    "where": {
      "en": "A small area of cloud forest in Monteverde, and nowhere else on Earth.",
      "es": "Una pequeña zona de bosque nuboso en Monteverde, y en ningún otro lugar del mundo."
    },
    "threats": {
      "en": "Scientists think unusual weather and a fungus disease that attacks frogs and toads worked together to wipe it out.",
      "es": "Los científicos creen que un clima inusual y una enfermedad por hongos que ataca a ranas y sapos se combinaron y acabaron con él."
    },
    "help": {
      "en": [
        "Its story helps us protect the frogs that are still here.",
        "Clean your boots between hikes in different forests.",
        "Never move frogs from one place to another."
      ],
      "es": [
        "Su historia nos ayuda a proteger a las ranas que todavía están aquí.",
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca cambies ranas de un lugar a otro."
      ]
    },
    "funFact": {
      "en": "Males and females looked totally different: females were dark with bright red spots.",
      "es": "Los machos y las hembras se veían totalmente distintos: las hembras eran oscuras con manchas rojas brillantes."
    },
    "wiki": "Golden_toad",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/98915580/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/98915580/large.jpeg",
      "author": "Zac Peterson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/98915580",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "variable-harlequin-toad",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Atelopus varius",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Variable Harlequin Toad",
      "es": "Sapo Arlequín"
    },
    "summary": {
      "en": "A brightly patterned toad. Thought to be gone, it was found again in Costa Rica in 2003.",
      "es": "Un sapo de colores brillantes. Se creía desaparecido, pero se volvió a encontrar en Costa Rica en 2003."
    },
    "where": {
      "en": "A few streams on the Pacific slope.",
      "es": "Algunas quebradas de la vertiente del Pacífico."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "No two harlequin toads have exactly the same color pattern.",
      "es": "No hay dos sapos arlequín con el mismo dibujo de colores."
    },
    "wiki": "Atelopus_varius",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/315785908/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/315785908/large.jpg",
      "author": "David A. Rodríguez Arias",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/315785908",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "chiriqui-harlequin-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Atelopus chiriquiensis",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Chiriquí Harlequin Frog",
      "es": "Sapo Arlequín de Chiriquí"
    },
    "summary": {
      "en": "A small harlequin frog of the Talamanca mountains, not seen in decades.",
      "es": "Un sapito arlequín de la cordillera de Talamanca que no se ha visto en décadas."
    },
    "where": {
      "en": "High streams of the Talamanca range.",
      "es": "Quebradas altas de la cordillera de Talamanca."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Scientists keep searching, because other 'lost' frogs have been found again!",
      "es": "Los científicos siguen buscando, ¡porque otras ranas 'perdidas' se han vuelto a encontrar!"
    },
    "wiki": "Atelopus_chiriquiensis",
    "photo": {
      "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Atelopus_chiriquiensis%2C_once_a_common_harlequin_frog_and_subject_of_numerous_ecological_studies_at_Fortuna%2C_last_seen_in_1996._Likely_extinct_due_to_chytridiomycosis._(5414886416).jpg?width=500",
      "large": "https://commons.wikimedia.org/wiki/Special:FilePath/Atelopus_chiriquiensis%2C_once_a_common_harlequin_frog_and_subject_of_numerous_ecological_studies_at_Fortuna%2C_last_seen_in_1996._Likely_extinct_due_to_chytridiomycosis._(5414886416).jpg?width=1024",
      "author": "Brian Gratwicke from DC, USA",
      "license": "CC BY",
      "page": "https://commons.wikimedia.org/wiki/File:Atelopus_chiriquiensis,_once_a_common_harlequin_frog_and_subject_of_numerous_ecological_studies_at_Fortuna,_last_seen_in_1996._Likely_extinct_due_to_chytridiomycosis._(5414886416).jpg",
      "source": "Wikimedia Commons",
      "cardOk": true
    }
  },
  {
    "id": "pass-stubfoot-toad",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Atelopus senex",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Pass Stubfoot Toad",
      "es": "Sapito de Paso"
    },
    "summary": {
      "en": "A small dark toad from Costa Rica's central mountains, not seen for many years.",
      "es": "Un sapito oscuro de las montañas centrales de Costa Rica que no se ha visto en muchos años."
    },
    "where": {
      "en": "Cloud forests of the Central Volcanic range.",
      "es": "Bosques nubosos de la cordillera Volcánica Central."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Its scientific name 'senex' means 'old man' in Latin.",
      "es": "Su nombre científico 'senex' significa 'anciano' en latín."
    },
    "wiki": "Atelopus_senex",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "pico-blanco-toad",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Incilius fastidiosus",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Pico Blanco Toad",
      "es": "Sapo de Pico Blanco"
    },
    "summary": {
      "en": "A toad of the Talamanca highlands, named after Pico Blanco mountain.",
      "es": "Un sapo de las tierras altas de Talamanca, nombrado por el cerro Pico Blanco."
    },
    "where": {
      "en": "High forests of the Talamanca range.",
      "es": "Bosques altos de la cordillera de Talamanca."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Toads like this one help control insects in the forest.",
      "es": "Sapos como este ayudan a controlar los insectos del bosque."
    },
    "wiki": "Incilius_fastidiosus",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "holdridges-toad",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Incilius holdridgei",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Holdridge's Toad",
      "es": "Sapo de Holdridge"
    },
    "summary": {
      "en": "A small toad found only on Barva Volcano. It was declared extinct, then found again!",
      "es": "Un sapito que solo vive en el volcán Barva. ¡Lo declararon extinto y luego lo volvieron a encontrar!"
    },
    "where": {
      "en": "Barva Volcano, in Braulio Carrillo National Park.",
      "es": "El volcán Barva, en el Parque Nacional Braulio Carrillo."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "It's a symbol of hope: lost species can come back.",
      "es": "Es un símbolo de esperanza: las especies perdidas pueden regresar."
    },
    "wiki": "Incilius_holdridgei",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "chompipe-toad",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Incilius chompipe",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Chompipe Toad",
      "es": "Sapo Chompipe"
    },
    "summary": {
      "en": "A small toad of the Central Volcanic mountains.",
      "es": "Un sapito de la cordillera Volcánica Central."
    },
    "where": {
      "en": "Cloud forests of Heredia and Alajuela.",
      "es": "Bosques nubosos de Heredia y Alajuela."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "It lives in cool, misty highland forests.",
      "es": "Vive en bosques altos, frescos y neblinosos."
    },
    "wiki": "Incilius_chompipe",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/172080767/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/172080767/large.jpg",
      "author": "Tom Kennedy",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/172080767",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "escoces-robber-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor escoces",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Escoces Robber Frog",
      "es": "Rana de Escoces"
    },
    "summary": {
      "en": "A frog once thought extinct in Costa Rica that was found again in 2016.",
      "es": "Una rana que se creía extinta en Costa Rica y que se volvió a encontrar en 2016."
    },
    "where": {
      "en": "Mountain forests north of the Central Valley.",
      "es": "Bosques de montaña al norte del Valle Central."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "It's a 'Lazarus species': one that came back after being thought extinct.",
      "es": "Es una 'especie Lázaro': una que regresó después de creerse extinta."
    },
    "wiki": "Craugastor_escoces",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "fleischmanns-robber-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor fleischmanni",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Fleischmann's Robber Frog",
      "es": "Rana de Fleischmann"
    },
    "summary": {
      "en": "A frog found only in the mountains of northern San José.",
      "es": "Una rana que solo vive en las montañas del norte de San José."
    },
    "where": {
      "en": "Northern San José and Heredia.",
      "es": "El norte de San José y Heredia."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Scientists are urgently searching to confirm it still lives there.",
      "es": "Los científicos buscan con urgencia para confirmar que todavía vive ahí."
    },
    "wiki": "Craugastor_fleischmanni",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "stream-robber-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor ranoides",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Stream Robber Frog",
      "es": "Rana de Quebrada"
    },
    "summary": {
      "en": "A stream frog that still survives in Costa Rica's tropical dry forest.",
      "es": "Una rana de quebrada que todavía sobrevive en el bosque seco de Costa Rica."
    },
    "where": {
      "en": "Streams in Guanacaste's dry forest.",
      "es": "Quebradas del bosque seco de Guanacaste."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Most of its populations vanished, but some hang on in Guanacaste.",
      "es": "Casi todas sus poblaciones desaparecieron, pero algunas resisten en Guanacaste."
    },
    "wiki": "Craugastor_ranoides",
    "photo": {
      "url": "https://data.nhm.ac.uk/media/0c4af44e-7c6a-4760-9071-2e39f634795d",
      "large": "https://data.nhm.ac.uk/media/0c4af44e-7c6a-4760-9071-2e39f634795d",
      "author": "The Trustees of the Natural History Museum, London",
      "license": "CC BY",
      "page": "https://www.gbif.org/occurrence/1057236135",
      "source": "GBIF",
      "cardOk": true
    }
  },
  {
    "id": "south-pacific-streamfrog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor taurus",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "South Pacific Streamfrog",
      "es": "Rana Toro de Quebrada"
    },
    "summary": {
      "en": "A big stream frog of the southern Pacific.",
      "es": "Una rana grande de quebrada del Pacífico sur."
    },
    "where": {
      "en": "Streams of the Osa Peninsula and Golfo Dulce.",
      "es": "Quebradas de la península de Osa y el golfo Dulce."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Its Latin name 'taurus' means bull.",
      "es": "Su nombre en latín 'taurus' significa toro."
    },
    "wiki": "Craugastor_taurus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/60257417/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/60257417/large.jpg",
      "author": "Dan MacNeal",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/60257417",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "angel-robber-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor angelicus",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Angel Robber Frog",
      "es": "Rana Ángel"
    },
    "summary": {
      "en": "A mountain stream frog that has become very rare.",
      "es": "Una rana de quebradas de montaña que se ha vuelto muy rara."
    },
    "where": {
      "en": "Mountain forests of Costa Rica.",
      "es": "Bosques de montaña de Costa Rica."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Its scientific name means 'angelic' in Latin.",
      "es": "Su nombre científico significa 'angelical' en latín."
    },
    "wiki": "Craugastor_angelicus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/172085187/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/172085187/large.jpg",
      "author": "Tom Kennedy",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/172085187",
      "source": "iNaturalist",
      "cardOk": true
    }
  },
  {
    "id": "andi-robber-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor andi",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Andi's Robber Frog",
      "es": "Rana de Andi"
    },
    "summary": {
      "en": "A rare mountain frog of Costa Rica and Panama.",
      "es": "Una rana rara de montaña de Costa Rica y Panamá."
    },
    "where": {
      "en": "Cloud forests of the Talamanca range.",
      "es": "Bosques nubosos de Talamanca."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Robber frogs skip the tadpole stage: babies hatch as tiny froglets!",
      "es": "Las ranas de este grupo no tienen renacuajos: ¡las crías nacen como ranitas!"
    },
    "wiki": "Craugastor_andi",
    "photo": {
      "url": "https://data.nhm.ac.uk/media/e0f1ae09-5ec3-4737-9157-f114fc4d2239",
      "large": "https://data.nhm.ac.uk/media/e0f1ae09-5ec3-4737-9157-f114fc4d2239",
      "author": "The Trustees of the Natural History Museum, London",
      "license": "CC BY",
      "page": "https://www.gbif.org/occurrence/1057547244",
      "source": "GBIF",
      "cardOk": true
    }
  },
  {
    "id": "catalina-robber-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor catalinae",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Catalina's Robber Frog",
      "es": "Rana de Catalina"
    },
    "summary": {
      "en": "A stream frog of the southern mountains.",
      "es": "Una rana de quebrada de las montañas del sur."
    },
    "where": {
      "en": "Talamanca streams.",
      "es": "Quebradas de Talamanca."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "It lives along fast, rocky mountain streams.",
      "es": "Vive en quebradas de montaña rápidas y con piedras."
    },
    "wiki": "Craugastor_catalinae",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "broad-headed-rainfrog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor gulosus",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Broad-headed Rainfrog",
      "es": "Rana Cabezona"
    },
    "summary": {
      "en": "A big-headed frog of the Caribbean foothills.",
      "es": "Una rana de cabeza grande de las faldas de las montañas del Caribe."
    },
    "where": {
      "en": "Caribbean foothills.",
      "es": "Faldas de las montañas del Caribe."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Its big head and mouth let it eat large insects.",
      "es": "Su cabeza y boca grandes le permiten comer insectos grandes."
    },
    "wiki": "Craugastor_gulosus",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "chunky-robber-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor obesus",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Chunky Robber Frog",
      "es": "Rana Gordita"
    },
    "summary": {
      "en": "A plump frog of the Talamanca mountains.",
      "es": "Una rana gordita de la cordillera de Talamanca."
    },
    "where": {
      "en": "Talamanca mountain streams.",
      "es": "Quebradas de la cordillera de Talamanca."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Like its cousins, it lays its eggs on land, not in water.",
      "es": "Como sus primas, pone sus huevos en tierra, no en el agua."
    },
    "wiki": "Craugastor_obesus",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "mountain-stream-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor rhyacobatrachus",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Mountain Stream Frog",
      "es": "Rana de Arroyo"
    },
    "summary": {
      "en": "A frog that lives along streams in southern Costa Rica.",
      "es": "Una rana que vive a la orilla de quebradas en el sur de Costa Rica."
    },
    "where": {
      "en": "Southern mountain streams.",
      "es": "Quebradas de montaña del sur."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "'Rhyacobatrachus' means 'stream frog' in Greek.",
      "es": "'Rhyacobatrachus' significa 'rana de arroyo' en griego."
    },
    "wiki": "Craugastor_rhyacobatrachus",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "similar-robber-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor persimilis",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Similar Robber Frog",
      "es": "Rana Similar"
    },
    "summary": {
      "en": "A small frog of the Caribbean lowland rainforest.",
      "es": "Una ranita del bosque lluvioso de las tierras bajas del Caribe."
    },
    "where": {
      "en": "Caribbean lowlands.",
      "es": "Tierras bajas del Caribe."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Its name means 'very similar' because it looks a lot like its cousins.",
      "es": "Su nombre significa 'muy parecida' porque se parece mucho a sus primas."
    },
    "wiki": "Craugastor_persimilis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/151499297/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/151499297/large.jpeg",
      "author": "Edward Bell",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/151499297",
      "source": "iNaturalist",
      "cardOk": true
    }
  },
  {
    "id": "granular-poison-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Oophaga granulifera",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Granular Poison Frog",
      "es": "Rana Venenosa Granulosa"
    },
    "summary": {
      "en": "A tiny red-and-green poison frog with bumpy skin.",
      "es": "Una ranita venenosa roja y verde con la piel llena de granitos."
    },
    "where": {
      "en": "Only the southern Pacific: Osa and Golfo Dulce.",
      "es": "Solo en el Pacífico sur: Osa y el golfo Dulce."
    },
    "threats": {
      "en": "Forest loss and illegal collection for the pet trade.",
      "es": "La pérdida de bosque y la captura ilegal para venderlas como mascotas."
    },
    "help": {
      "en": [
        "Never buy wild-caught frogs as pets.",
        "Look, don't touch: their skin can be toxic.",
        "Support lowland rainforest protection."
      ],
      "es": [
        "Nunca compres ranas silvestres como mascotas.",
        "Mira, pero no toques: su piel puede ser tóxica.",
        "Apoya la protección del bosque lluvioso de tierras bajas."
      ]
    },
    "funFact": {
      "en": "Mothers carry each tadpole to its own little pool and feed it eggs.",
      "es": "Las mamás llevan cada renacuajo a su propia pocita y lo alimentan con huevos."
    },
    "wiki": "Oophaga_granulifera",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/399305342/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/399305342/large.jpg",
      "author": "Nick Tobler (Cowturtle)",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/399305342",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "golfodulcean-poison-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Phyllobates vittatus",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Golfodulcean Poison Frog",
      "es": "Rana Venenosa del Golfo Dulce"
    },
    "summary": {
      "en": "A black poison frog with bright orange stripes.",
      "es": "Una rana venenosa negra con rayas anaranjadas brillantes."
    },
    "where": {
      "en": "Only around Golfo Dulce.",
      "es": "Solo alrededor del golfo Dulce."
    },
    "threats": {
      "en": "Forest loss and illegal collection for the pet trade.",
      "es": "La pérdida de bosque y la captura ilegal para venderlas como mascotas."
    },
    "help": {
      "en": [
        "Never buy wild-caught frogs as pets.",
        "Look, don't touch: their skin can be toxic.",
        "Support lowland rainforest protection."
      ],
      "es": [
        "Nunca compres ranas silvestres como mascotas.",
        "Mira, pero no toques: su piel puede ser tóxica.",
        "Apoya la protección del bosque lluvioso de tierras bajas."
      ]
    },
    "funFact": {
      "en": "Its cousins in Colombia are among the most poisonous animals on Earth.",
      "es": "Sus primas de Colombia están entre los animales más venenosos del planeta."
    },
    "wiki": "Phyllobates_vittatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/38099685/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/38099685/large.jpg",
      "author": "Jonathan Eisen",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/38099685",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "horned-marsupial-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Gastrotheca cornuta",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Horned Marsupial Frog",
      "es": "Rana Marsupial Cornuda"
    },
    "summary": {
      "en": "A frog with little 'horns' over its eyes that carries its eggs in a pouch on its back!",
      "es": "¡Una rana con 'cuernitos' sobre los ojos que carga sus huevos en una bolsa en la espalda!"
    },
    "where": {
      "en": "Caribbean rainforests.",
      "es": "Bosques lluviosos del Caribe."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Its eggs are some of the biggest of any frog in the world.",
      "es": "Sus huevos están entre los más grandes de cualquier rana del mundo."
    },
    "wiki": "Gastrotheca_cornuta",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/477388055/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/477388055/large.jpeg",
      "author": "Makario González-Pinzón",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/477388055",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "golden-eyed-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Agalychnis annae",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Golden-eyed Tree Frog",
      "es": "Rana de Ojos Dorados"
    },
    "summary": {
      "en": "A green tree frog with golden-orange eyes and blue sides.",
      "es": "Una rana verde de árbol con ojos dorados y costados azules."
    },
    "where": {
      "en": "The Central Valley, even in some gardens of San José and Heredia!",
      "es": "¡El Valle Central, incluso en algunos jardines de San José y Heredia!"
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "It survives in some city gardens and coffee farms.",
      "es": "Sobrevive en algunos jardines de la ciudad y en cafetales."
    },
    "wiki": "Agalychnis_annae",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/181812626/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/181812626/large.jpg",
      "author": "Randall Jiménez",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/181812626",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "lemur-leaf-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Agalychnis lemur",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Lemur Leaf Frog",
      "es": "Rana Lémur"
    },
    "summary": {
      "en": "A slim green leaf frog with big eyes that climbs slowly, like a lemur.",
      "es": "Una rana verde y delgada con ojos grandes que trepa despacio, como un lémur."
    },
    "where": {
      "en": "Caribbean foothills, where new populations were found recently.",
      "es": "Las faldas de las montañas del Caribe, donde hace poco se encontraron nuevas poblaciones."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "It changes from green by day to brown at night.",
      "es": "Cambia de verde de día a café de noche."
    },
    "wiki": "Agalychnis_lemur",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/22863405/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/22863405/large.jpg",
      "author": "John G. Phillips",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/22863405",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "costa-rica-brook-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Duellmanohyla uranochroa",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Costa Rica Brook Frog",
      "es": "Rana de Arroyo Tica"
    },
    "summary": {
      "en": "A green stream frog with red eyes and a white stripe on its lip.",
      "es": "Una rana verde de quebrada con ojos rojos y una raya blanca en el labio."
    },
    "where": {
      "en": "Mountain forests of Costa Rica.",
      "es": "Bosques de montaña de Costa Rica."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Its tadpoles have special mouths for clinging to rocks in fast water.",
      "es": "Sus renacuajos tienen bocas especiales para pegarse a las piedras en el agua rápida."
    },
    "wiki": "Duellmanohyla_uranochroa",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/331464192/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/331464192/large.jpg",
      "author": "Makario González-Pinzón",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/331464192",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "lowland-brook-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Duellmanohyla lythrodes",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Lowland Brook Frog",
      "es": "Rana de Arroyo de Bajura"
    },
    "summary": {
      "en": "A small stream frog with red eyes.",
      "es": "Una ranita de quebrada con ojos rojos."
    },
    "where": {
      "en": "Streams of the Caribbean foothills.",
      "es": "Quebradas de las faldas del Caribe."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "It calls from leaves hanging over fast-flowing streams.",
      "es": "Canta desde hojas que cuelgan sobre quebradas rápidas."
    },
    "wiki": "Duellmanohyla_lythrodes",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "fringe-limbed-treefrog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Ecnomiohyla fimbrimembra",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Fringe-limbed Treefrog",
      "es": "Rana de Flecos"
    },
    "summary": {
      "en": "A big tree frog with fringed skin on its arms and legs.",
      "es": "Una rana de árbol grande con flecos de piel en brazos y patas."
    },
    "where": {
      "en": "The treetops of Talamanca forests.",
      "es": "Las copas de los bosques de Talamanca."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Its big webbed hands and feet may help it glide between trees.",
      "es": "Sus manos y patas con membranas le pueden ayudar a planear entre los árboles."
    },
    "wiki": "Ecnomiohyla_fimbrimembra",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "copes-brown-treefrog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Ecnomiohyla miliaria",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Cope's Brown Treefrog",
      "es": "Rana Arbórea de Cope"
    },
    "summary": {
      "en": "One of the biggest tree frogs in Central America, with large webbed feet.",
      "es": "Una de las ranas de árbol más grandes de Centroamérica, con patas grandes y palmeadas."
    },
    "where": {
      "en": "The Caribbean rainforest canopy.",
      "es": "Las copas del bosque lluvioso del Caribe."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "It can parachute from high branches using its huge webbed feet.",
      "es": "Puede lanzarse en 'paracaídas' desde ramas altas usando sus enormes patas palmeadas."
    },
    "wiki": "Ecnomiohyla_miliaria",
    "photo": {
      "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Ecnomiohyla_miliaria_at_EVACC.jpg?width=500",
      "large": "https://commons.wikimedia.org/wiki/Special:FilePath/Ecnomiohyla_miliaria_at_EVACC.jpg?width=1024",
      "author": "Brian Gratwicke",
      "license": "CC BY",
      "page": "https://commons.wikimedia.org/wiki/File:Ecnomiohyla_miliaria_at_EVACC.jpg",
      "source": "Wikimedia Commons",
      "cardOk": true
    }
  },
  {
    "id": "torrent-treefrog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Hyloscirtus colymba",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Torrent Treefrog",
      "es": "Rana de Torrente"
    },
    "summary": {
      "en": "A small frog of mountain torrents in Costa Rica and Panama.",
      "es": "Una ranita de los torrentes de montaña de Costa Rica y Panamá."
    },
    "where": {
      "en": "Fast mountain streams.",
      "es": "Quebradas rápidas de montaña."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "'Colymba' comes from a Greek word for diver.",
      "es": "'Colymba' viene de una palabra griega que significa buceador."
    },
    "wiki": "Hyloscirtus_colymba",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/67336/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/67336/large.jpg",
      "author": "Brian Gratwicke",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/67336",
      "source": "iNaturalist",
      "cardOk": true
    }
  },
  {
    "id": "tica-treefrog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Isthmohyla tica",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Tica Treefrog",
      "es": "Rana Tica"
    },
    "summary": {
      "en": "A small spotted stream frog named for Costa Rica!",
      "es": "¡Una ranita moteada de quebrada que lleva el nombre de Costa Rica!"
    },
    "where": {
      "en": "Mountain forests of Costa Rica.",
      "es": "Bosques de montaña de Costa Rica."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Its name honors Costa Ricans, who call themselves 'ticos'.",
      "es": "Su nombre honra a los costarricenses, que se llaman 'ticos'."
    },
    "wiki": "Isthmohyla_tica",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "rivulet-treefrog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Isthmohyla rivularis",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Rivulet Treefrog",
      "es": "Rana de Riachuelo"
    },
    "summary": {
      "en": "A small cloud forest frog thought extinct, then found again near Monteverde.",
      "es": "Una ranita del bosque nuboso que se creía extinta y se volvió a encontrar cerca de Monteverde."
    },
    "where": {
      "en": "Cloud forests like Monteverde.",
      "es": "Bosques nubosos como Monteverde."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Finding it again gave scientists new hope for Monteverde's frogs.",
      "es": "Encontrarla otra vez les dio nueva esperanza a los científicos por las ranas de Monteverde."
    },
    "wiki": "Isthmohyla_rivularis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/315787193/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/315787193/large.jpg",
      "author": "David A. Rodríguez Arias",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/315787193",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "calypso-treefrog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Isthmohyla calypsa",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Calypso Treefrog",
      "es": "Rana Calipso"
    },
    "summary": {
      "en": "A mossy-green frog of Talamanca cloud forests.",
      "es": "Una rana verde musgo de los bosques nubosos de Talamanca."
    },
    "where": {
      "en": "Talamanca cloud forests.",
      "es": "Bosques nubosos de Talamanca."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Its spotted skin blends in with moss and lichens.",
      "es": "Su piel moteada se confunde con el musgo y los líquenes."
    },
    "wiki": "Isthmohyla_calypsa",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "narrow-lined-treefrog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Isthmohyla angustilineata",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Narrow-lined Treefrog",
      "es": "Rana de Línea Angosta"
    },
    "summary": {
      "en": "A small treefrog with a thin white line along its side.",
      "es": "Una ranita de árbol con una línea blanca delgada a lo largo del costado."
    },
    "where": {
      "en": "Mountain forests of Costa Rica.",
      "es": "Bosques de montaña de Costa Rica."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Its name means 'narrow line' in Latin.",
      "es": "Su nombre significa 'línea angosta' en latín."
    },
    "wiki": "Isthmohyla_angustilineata",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "isla-bonita-treefrog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Isthmohyla debilis",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Isla Bonita Treefrog",
      "es": "Rana de Isla Bonita"
    },
    "summary": {
      "en": "A small frog of Caribbean mountain streams.",
      "es": "Una ranita de las quebradas de montaña del Caribe."
    },
    "where": {
      "en": "Caribbean mountain streams.",
      "es": "Quebradas de montaña del Caribe."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "It's so rare that scientists know very little about it.",
      "es": "Es tan rara que los científicos saben muy poco de ella."
    },
    "wiki": "Isthmohyla_debilis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/308965820/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/308965820/large.jpg",
      "author": "Roger A. Morales-Flores",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/308965820",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "painted-foot-treefrog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Isthmohyla pictipes",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Painted-foot Treefrog",
      "es": "Rana de Patas Pintadas"
    },
    "summary": {
      "en": "A highland frog with colorful markings on its legs.",
      "es": "Una rana de altura con marcas de colores en las patas."
    },
    "where": {
      "en": "Highland streams.",
      "es": "Quebradas de altura."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "'Pictipes' means 'painted feet' in Latin.",
      "es": "'Pictipes' significa 'patas pintadas' en latín."
    },
    "wiki": "Isthmohyla_pictipes",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/351398145/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/351398145/large.jpg",
      "author": "Wouter Beukema",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/351398145",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "leglers-stream-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Ptychohyla legleri",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Legler's Stream Frog",
      "es": "Rana de Legler"
    },
    "summary": {
      "en": "A stream frog of southern Costa Rica and Panama.",
      "es": "Una rana de quebrada del sur de Costa Rica y Panamá."
    },
    "where": {
      "en": "Southern mountain streams.",
      "es": "Quebradas de montaña del sur."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "It hides among wet rocks and plants by the water.",
      "es": "Se esconde entre piedras y plantas mojadas a la orilla del agua."
    },
    "wiki": "Ptychohyla_legleri",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/436431871/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/436431871/large.jpeg",
      "author": "Anthony Mora Aguilar",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/436431871",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "green-eyed-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Lithobates vibicarius",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Green-eyed Frog",
      "es": "Rana de Ojos Verdes"
    },
    "summary": {
      "en": "A highland frog with striking green eyes, once common in cloud forests.",
      "es": "Una rana de altura con ojos verdes impresionantes, antes común en los bosques nubosos."
    },
    "where": {
      "en": "Cloud forests and high pastures, like Poás and Monteverde.",
      "es": "Bosques nubosos y potreros altos, como el Poás y Monteverde."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "After disappearing for years, it was found again in a few places.",
      "es": "Después de desaparecer por años, se volvió a encontrar en algunos lugares."
    },
    "wiki": "Lithobates_vibicarius",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/183092/medium.JPG",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/183092/large.JPG",
      "author": "David A. Rodríguez Arias",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/183092",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "talamanca-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa pesrubra",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Talamanca Salamander",
      "es": "Salamandra de Talamanca"
    },
    "summary": {
      "en": "A salamander of the high páramo with reddish feet.",
      "es": "Una salamandra del páramo alto con patas rojizas."
    },
    "where": {
      "en": "Cerro de la Muerte and the Talamanca highlands.",
      "es": "El Cerro de la Muerte y las tierras altas de Talamanca."
    },
    "threats": {
      "en": "Forest loss in its tiny mountain home, climate change and the chytrid fungus.",
      "es": "La pérdida de bosque en su pequeño hogar de montaña, el cambio climático y el hongo quitridio."
    },
    "help": {
      "en": [
        "Stay on trails so you don't crush the moss and leaf litter where they live.",
        "Never move salamanders or frogs.",
        "Support protection of mountain forests."
      ],
      "es": [
        "Quédate en los senderos para no aplastar el musgo y la hojarasca donde viven.",
        "Nunca cambies de lugar salamandras ni ranas.",
        "Apoya la protección de los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "'Pesrubra' means 'red foot' in Latin.",
      "es": "'Pesrubra' significa 'pie rojo' en latín."
    },
    "wiki": "Bolitoglossa_pesrubra",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/351398024/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/351398024/large.jpg",
      "author": "Wouter Beukema",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/351398024",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "la-palma-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa subpalmata",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "La Palma Salamander",
      "es": "Salamandra de La Palma"
    },
    "summary": {
      "en": "A dark salamander of the Central Volcanic mountains.",
      "es": "Una salamandra oscura de la cordillera Volcánica Central."
    },
    "where": {
      "en": "Volcano forests of the Central Valley.",
      "es": "Bosques de los volcanes del Valle Central."
    },
    "threats": {
      "en": "Forest loss in its tiny mountain home, climate change and the chytrid fungus.",
      "es": "La pérdida de bosque en su pequeño hogar de montaña, el cambio climático y el hongo quitridio."
    },
    "help": {
      "en": [
        "Stay on trails so you don't crush the moss and leaf litter where they live.",
        "Never move salamanders or frogs.",
        "Support protection of mountain forests."
      ],
      "es": [
        "Quédate en los senderos para no aplastar el musgo y la hojarasca donde viven.",
        "Nunca cambies de lugar salamandras ni ranas.",
        "Apoya la protección de los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "These salamanders have no lungs: they breathe through their skin!",
      "es": "¡Estas salamandras no tienen pulmones: respiran por la piel!"
    },
    "wiki": "Bolitoglossa_subpalmata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/351386549/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/351386549/large.jpg",
      "author": "Wouter Beukema",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/351386549",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "tica-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa tica",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Tica Salamander",
      "es": "Salamandra Tica"
    },
    "summary": {
      "en": "A salamander found only in the mountains of Costa Rica.",
      "es": "Una salamandra que solo vive en las montañas de Costa Rica."
    },
    "where": {
      "en": "Mountain forests of Costa Rica.",
      "es": "Bosques de montaña de Costa Rica."
    },
    "threats": {
      "en": "Forest loss in its tiny mountain home, climate change and the chytrid fungus.",
      "es": "La pérdida de bosque en su pequeño hogar de montaña, el cambio climático y el hongo quitridio."
    },
    "help": {
      "en": [
        "Stay on trails so you don't crush the moss and leaf litter where they live.",
        "Never move salamanders or frogs.",
        "Support protection of mountain forests."
      ],
      "es": [
        "Quédate en los senderos para no aplastar el musgo y la hojarasca donde viven.",
        "Nunca cambies de lugar salamandras ni ranas.",
        "Apoya la protección de los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "Its tongue shoots out super fast to catch insects.",
      "es": "Su lengua sale disparada rapidísimo para atrapar insectos."
    },
    "wiki": "Bolitoglossa_tica",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/351398019/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/351398019/large.jpg",
      "author": "Wouter Beukema",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/351398019",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "compact-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa compacta",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Compact Salamander",
      "es": "Salamandra Compacta"
    },
    "summary": {
      "en": "A stout salamander of the Talamanca highlands.",
      "es": "Una salamandra robusta de las tierras altas de Talamanca."
    },
    "where": {
      "en": "Talamanca highlands.",
      "es": "Tierras altas de Talamanca."
    },
    "threats": {
      "en": "Forest loss in its tiny mountain home, climate change and the chytrid fungus.",
      "es": "La pérdida de bosque en su pequeño hogar de montaña, el cambio climático y el hongo quitridio."
    },
    "help": {
      "en": [
        "Stay on trails so you don't crush the moss and leaf litter where they live.",
        "Never move salamanders or frogs.",
        "Support protection of mountain forests."
      ],
      "es": [
        "Quédate en los senderos para no aplastar el musgo y la hojarasca donde viven.",
        "Nunca cambies de lugar salamandras ni ranas.",
        "Apoya la protección de los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "It has webbed hands to help it climb.",
      "es": "Tiene manos palmeadas que le ayudan a trepar."
    },
    "wiki": "Bolitoglossa_compacta",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/351398095/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/351398095/large.jpg",
      "author": "Wouter Beukema",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/351398095",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "marbled-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa marmorea",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Marbled Salamander",
      "es": "Salamandra Marmórea"
    },
    "summary": {
      "en": "A marble-patterned salamander of the high Talamanca.",
      "es": "Una salamandra con dibujos como de mármol de la alta Talamanca."
    },
    "where": {
      "en": "High Talamanca mountains.",
      "es": "Montañas altas de Talamanca."
    },
    "threats": {
      "en": "Forest loss in its tiny mountain home, climate change and the chytrid fungus.",
      "es": "La pérdida de bosque en su pequeño hogar de montaña, el cambio climático y el hongo quitridio."
    },
    "help": {
      "en": [
        "Stay on trails so you don't crush the moss and leaf litter where they live.",
        "Never move salamanders or frogs.",
        "Support protection of mountain forests."
      ],
      "es": [
        "Quédate en los senderos para no aplastar el musgo y la hojarasca donde viven.",
        "Nunca cambies de lugar salamandras ni ranas.",
        "Apoya la protección de los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "Its marbled skin hides it on mossy rocks.",
      "es": "Su piel marmoleada la esconde sobre piedras con musgo."
    },
    "wiki": "Bolitoglossa_marmorea",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "blackish-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa nigrescens",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Blackish Salamander",
      "es": "Salamandra Negruzca"
    },
    "summary": {
      "en": "A dark salamander of the high mountains.",
      "es": "Una salamandra oscura de las montañas altas."
    },
    "where": {
      "en": "High mountain forests.",
      "es": "Bosques de montaña alta."
    },
    "threats": {
      "en": "Forest loss in its tiny mountain home, climate change and the chytrid fungus.",
      "es": "La pérdida de bosque en su pequeño hogar de montaña, el cambio climático y el hongo quitridio."
    },
    "help": {
      "en": [
        "Stay on trails so you don't crush the moss and leaf litter where they live.",
        "Never move salamanders or frogs.",
        "Support protection of mountain forests."
      ],
      "es": [
        "Quédate en los senderos para no aplastar el musgo y la hojarasca donde viven.",
        "Nunca cambies de lugar salamandras ni ranas.",
        "Apoya la protección de los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "It hides under logs and moss during the day.",
      "es": "Se esconde bajo troncos y musgo durante el día."
    },
    "wiki": "Bolitoglossa_nigrescens",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "shadow-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa sombra",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Shadow Salamander",
      "es": "Salamandra Sombra"
    },
    "summary": {
      "en": "A dark salamander of southern mountain forests.",
      "es": "Una salamandra oscura de los bosques de montaña del sur."
    },
    "where": {
      "en": "Southern mountain forests.",
      "es": "Bosques de montaña del sur."
    },
    "threats": {
      "en": "Forest loss in its tiny mountain home, climate change and the chytrid fungus.",
      "es": "La pérdida de bosque en su pequeño hogar de montaña, el cambio climático y el hongo quitridio."
    },
    "help": {
      "en": [
        "Stay on trails so you don't crush the moss and leaf litter where they live.",
        "Never move salamanders or frogs.",
        "Support protection of mountain forests."
      ],
      "es": [
        "Quédate en los senderos para no aplastar el musgo y la hojarasca donde viven.",
        "Nunca cambies de lugar salamandras ni ranas.",
        "Apoya la protección de los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "'Sombra' means shadow in Spanish!",
      "es": "¡Su nombre es 'sombra' en español!"
    },
    "wiki": "Bolitoglossa_sombra",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "giant-moss-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Nototriton major",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Giant Moss Salamander",
      "es": "Salamandra de Musgo Mayor"
    },
    "summary": {
      "en": "A tiny salamander that lives in moss. 'Giant' only compared to its even tinier cousins!",
      "es": "Una salamandra diminuta que vive en el musgo. ¡'Mayor' solo comparada con sus primas aún más pequeñas!"
    },
    "where": {
      "en": "Mountain forests of Costa Rica.",
      "es": "Bosques de montaña de Costa Rica."
    },
    "threats": {
      "en": "Forest loss in its tiny mountain home, climate change and the chytrid fungus.",
      "es": "La pérdida de bosque en su pequeño hogar de montaña, el cambio climático y el hongo quitridio."
    },
    "help": {
      "en": [
        "Stay on trails so you don't crush the moss and leaf litter where they live.",
        "Never move salamanders or frogs.",
        "Support protection of mountain forests."
      ],
      "es": [
        "Quédate en los senderos para no aplastar el musgo y la hojarasca donde viven.",
        "Nunca cambies de lugar salamandras ni ranas.",
        "Apoya la protección de los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "Moss salamanders are so small they could sit on your fingernail.",
      "es": "Las salamandras de musgo son tan pequeñas que cabrían sobre tu uña."
    },
    "wiki": "Nototriton_major",
    "photo": {
      "url": "https://collections.nmnh.si.edu/media/?i=7006110&h=2000",
      "large": "https://collections.nmnh.si.edu/media/?i=7006110&h=2000",
      "author": "Welch, Jenna L.",
      "license": "CC0",
      "page": "https://www.gbif.org/occurrence/1319260168",
      "source": "GBIF",
      "cardOk": true
    }
  },
  {
    "id": "tapanti-moss-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Nototriton tapanti",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Tapantí Moss Salamander",
      "es": "Salamandra de Tapantí"
    },
    "summary": {
      "en": "A tiny moss salamander of the Tapantí mountains.",
      "es": "Una salamandra diminuta de musgo de las montañas de Tapantí."
    },
    "where": {
      "en": "Tapantí National Park.",
      "es": "El Parque Nacional Tapantí."
    },
    "threats": {
      "en": "Forest loss in its tiny mountain home, climate change and the chytrid fungus.",
      "es": "La pérdida de bosque en su pequeño hogar de montaña, el cambio climático y el hongo quitridio."
    },
    "help": {
      "en": [
        "Stay on trails so you don't crush the moss and leaf litter where they live.",
        "Never move salamanders or frogs.",
        "Support protection of mountain forests."
      ],
      "es": [
        "Quédate en los senderos para no aplastar el musgo y la hojarasca donde viven.",
        "Nunca cambies de lugar salamandras ni ranas.",
        "Apoya la protección de los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "It's named after Tapantí, where it was discovered.",
      "es": "Lleva el nombre de Tapantí, donde fue descubierta."
    },
    "wiki": "Nototriton_tapanti",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "guanacaste-moss-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Nototriton guanacaste",
    "status": "VU",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Guanacaste Moss Salamander",
      "es": "Salamandra de Guanacaste"
    },
    "summary": {
      "en": "A tiny salamander of the misty cloud forests on Guanacaste's volcanoes.",
      "es": "Una salamandra diminuta de los bosques nubosos de los volcanes de Guanacaste."
    },
    "where": {
      "en": "Cloud forests on the volcanoes of Guanacaste.",
      "es": "Bosques nubosos de los volcanes de Guanacaste."
    },
    "threats": {
      "en": "Forest loss in its tiny mountain home, climate change and the chytrid fungus.",
      "es": "La pérdida de bosque en su pequeño hogar de montaña, el cambio climático y el hongo quitridio."
    },
    "help": {
      "en": [
        "Stay on trails so you don't crush the moss and leaf litter where they live.",
        "Never move salamanders or frogs.",
        "Support protection of mountain forests."
      ],
      "es": [
        "Quédate en los senderos para no aplastar el musgo y la hojarasca donde viven.",
        "Nunca cambies de lugar salamandras ni ranas.",
        "Apoya la protección de los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "It lives in the misty forests on the tops of volcanoes.",
      "es": "Vive en los bosques neblinosos en la cima de los volcanes."
    },
    "wiki": "Nototriton_guanacaste",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "el-empalme-worm-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Oedipina paucidentata",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "El Empalme Worm Salamander",
      "es": "Salamandra Gusano de El Empalme"
    },
    "summary": {
      "en": "A long, thin salamander that looks like a worm, known from very few specimens.",
      "es": "Una salamandra larga y delgada que parece un gusano, conocida por muy pocos ejemplares."
    },
    "where": {
      "en": "Mountains near El Empalme, on the road to Cerro de la Muerte.",
      "es": "Montañas cerca de El Empalme, camino al Cerro de la Muerte."
    },
    "threats": {
      "en": "Forest loss in its tiny mountain home, climate change and the chytrid fungus.",
      "es": "La pérdida de bosque en su pequeño hogar de montaña, el cambio climático y el hongo quitridio."
    },
    "help": {
      "en": [
        "Stay on trails so you don't crush the moss and leaf litter where they live.",
        "Never move salamanders or frogs.",
        "Support protection of mountain forests."
      ],
      "es": [
        "Quédate en los senderos para no aplastar el musgo y la hojarasca donde viven.",
        "Nunca cambies de lugar salamandras ni ranas.",
        "Apoya la protección de los bosques de montaña."
      ]
    },
    "funFact": {
      "en": "Worm salamanders have tiny legs and burrow in the soil.",
      "es": "Las salamandras gusano tienen patitas diminutas y escarban en la tierra."
    },
    "wiki": "Oedipina_paucidentata",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "glass-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Hyalinobatrachium fleischmanni",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Northern Glass Frog",
      "es": "Rana de Vidrio"
    },
    "summary": {
      "en": "A little green frog with see-through skin on its belly: you can see its heart!",
      "es": "Una ranita verde con la piel de la panza transparente: ¡se le ve el corazón!"
    },
    "where": {
      "en": "Streams in forests all over the country.",
      "es": "Quebradas de bosques de todo el país."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "Glass frog dads guard the eggs on leaves over streams.",
      "es": "Los papás rana de vidrio cuidan los huevos sobre hojas encima de las quebradas."
    },
    "wiki": "Hyalinobatrachium_fleischmanni",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/426821099/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/426821099/large.jpeg",
      "author": "Michelle Monge-Velazquez",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/426821099",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "red-eyed-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Agalychnis callidryas",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Red-eyed Tree Frog",
      "es": "Rana Calzonuda"
    },
    "summary": {
      "en": "A bright green frog with huge red eyes, blue-and-yellow sides and orange feet.",
      "es": "Una rana verde brillante con enormes ojos rojos, costados azules y amarillos, y patas anaranjadas."
    },
    "where": {
      "en": "Lowland rainforests on both coasts.",
      "es": "Bosques lluviosos bajos de ambas costas."
    },
    "threats": {
      "en": "A fungus disease called chytrid, climate change and forest loss.",
      "es": "Una enfermedad por hongos llamada quitridio, el cambio climático y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Clean your boots between hikes in different forests.",
        "Never take frogs home or move them to other places.",
        "Support cloud forest and rainforest reserves."
      ],
      "es": [
        "Limpia tus botas entre caminatas en bosques diferentes.",
        "Nunca te lleves ranas ni las cambies de lugar.",
        "Apoya las reservas de bosque nuboso y lluvioso."
      ]
    },
    "funFact": {
      "en": "It flashes its red eyes to startle predators.",
      "es": "Abre de golpe sus ojos rojos para asustar a los depredadores."
    },
    "wiki": "Agalychnis_callidryas",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/289704683/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/289704683/large.jpg",
      "author": "Luke Padon",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/289704683",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "strawberry-poison-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Oophaga pumilio",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Strawberry Poison Frog",
      "es": "Rana Blue Jeans"
    },
    "summary": {
      "en": "A tiny red frog with blue legs, like it's wearing blue jeans!",
      "es": "¡Una ranita roja con patas azules, como si usara blue jeans!"
    },
    "where": {
      "en": "Caribbean lowlands.",
      "es": "Las tierras bajas del Caribe."
    },
    "threats": {
      "en": "Forest loss and illegal collection for the pet trade.",
      "es": "La pérdida de bosque y la captura ilegal para venderlas como mascotas."
    },
    "help": {
      "en": [
        "Never buy wild-caught frogs as pets.",
        "Look, don't touch: their skin can be toxic.",
        "Support lowland rainforest protection."
      ],
      "es": [
        "Nunca compres ranas silvestres como mascotas.",
        "Mira, pero no toques: su piel puede ser tóxica.",
        "Apoya la protección del bosque lluvioso de tierras bajas."
      ]
    },
    "funFact": {
      "en": "Its poison comes from the ants and mites it eats.",
      "es": "Su veneno viene de las hormigas y ácaros que come."
    },
    "wiki": "Oophaga_pumilio",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/63656416/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/63656416/large.jpg",
      "author": "Kai Squires",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/63656416",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "spiny-headed-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Triprion spinosus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Spiny-headed Tree Frog",
      "es": "Rana coronada"
    },
    "summary": {
      "en": "A brown tree frog with a flat, bony head edged with little spikes, like a crown. It hides inside tree holes and bromeliads.",
      "es": "Una rana café de árbol con la cabeza plana y huesuda, bordeada de puntitas como una corona. Se esconde dentro de huecos de árboles y bromelias."
    },
    "where": {
      "en": "Wet forests on the Caribbean slope, from the lowlands to the foothills, like Sarapiquí and Tapantí.",
      "es": "Bosques húmedos de la vertiente caribe, desde las tierras bajas hasta las faldas de montaña, como Sarapiquí y Tapantí."
    },
    "threats": {
      "en": "It needs old trees with water-filled holes. Forest loss and the chytrid fungus disease are dangers.",
      "es": "Necesita árboles viejos con huecos llenos de agua. La pérdida de bosque y la enfermedad del hongo quitridio son peligros."
    },
    "help": {
      "en": [
        "Protect old forest with big trees.",
        "Never collect frogs from the wild.",
        "Clean your boots between forests to avoid spreading frog diseases."
      ],
      "es": [
        "Protege el bosque viejo con árboles grandes.",
        "Nunca saques ranas de la naturaleza.",
        "Limpia tus botas entre un bosque y otro para no regar enfermedades de ranas."
      ]
    },
    "funFact": {
      "en": "It plugs the entrance of its hiding hole with its bony head, like a door!",
      "es": "¡Tapa la entrada de su escondite con su cabeza huesuda, como si fuera una puerta!"
    },
    "wiki": "Triprion_spinosus"
  },
  {
    "id": "central-american-water-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Lithobates macroglossa",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Central American Leopard Frog",
      "es": "Rana leopardo centroamericana"
    },
    "summary": {
      "en": "A green or brown frog with dark leopard-like spots and long legs. It's a great jumper that lives around ponds and marshes.",
      "es": "Una rana verde o café, con manchas oscuras como de leopardo y patas largas. Es una gran saltadora que vive en lagunas y pantanos."
    },
    "where": {
      "en": "Ponds, marshes and slow streams in open areas, especially in the northwest and the Central Valley.",
      "es": "Lagunas, pantanos y quebradas lentas en áreas abiertas, sobre todo en el noroeste y el Valle Central."
    },
    "threats": {
      "en": "Wetlands are drained and polluted, and frog diseases have hit leopard frogs hard.",
      "es": "Los humedales se drenan y contaminan, y las enfermedades de ranas han golpeado fuerte a las ranas leopardo."
    },
    "help": {
      "en": [
        "Protect ponds and marshes, even small ones.",
        "Don't use pesticides near water.",
        "Never move frogs or tadpoles from one pond to another."
      ],
      "es": [
        "Protege las lagunas y los pantanos, aunque sean pequeños.",
        "No uses plaguicidas cerca del agua.",
        "Nunca muevas ranas o renacuajos de una laguna a otra."
      ]
    },
    "funFact": {
      "en": "A leopard frog can jump more than 10 times its own body length in one leap.",
      "es": "Una rana leopardo puede saltar más de 10 veces el largo de su cuerpo de un solo brinco."
    },
    "wiki": "Lithobates_macroglossa"
  },
  {
    "id": "tapir-valley-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Tlalocohyla celeste",
    "status": "CR",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Tapir Valley Tree Frog",
      "es": "Rana del Valle del Tapir"
    },
    "summary": {
      "en": "A tiny tree frog with sky-blue thighs, discovered only in 2016. It lives in just one swamp in the whole world!",
      "es": "¡Una ranita de árbol con los muslos celestes, descubierta apenas en 2016. Vive en un solo pantano en todo el mundo!"
    },
    "where": {
      "en": "Only in the swamps of the Tapir Valley Nature Reserve, near Bijagua and the Tenorio Volcano.",
      "es": "Solo en los pantanos de la Reserva Natural Valle del Tapir, cerca de Bijagua y el volcán Tenorio."
    },
    "threats": {
      "en": "Living in one small place means one disaster, like draining the swamp or a disease, could wipe it out.",
      "es": "Vivir en un solo lugar pequeño significa que un desastre, como drenar el pantano o una enfermedad, podría acabar con ella."
    },
    "help": {
      "en": [
        "Support private reserves that protect wetlands.",
        "Never collect frogs.",
        "Visit reserves with a guide and stay on trails."
      ],
      "es": [
        "Apoya las reservas privadas que protegen humedales.",
        "Nunca recolectes ranas.",
        "Visita las reservas con un guía y camina solo por los senderos."
      ]
    },
    "funFact": {
      "en": "Its scientific name 'celeste' means sky-blue in Spanish, for the color on its legs.",
      "es": "Su nombre científico 'celeste' viene del color de sus patas."
    },
    "wiki": "Tlalocohyla_celeste"
  },
  {
    "id": "robust-climbing-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa robusta",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Robust Climbing Salamander",
      "es": "Salamandra robusta"
    },
    "summary": {
      "en": "A big black salamander, often with a yellow or orange band at the base of its tail. It catches insects by shooting out its sticky tongue.",
      "es": "Una salamandra negra y grande, a menudo con una banda amarilla o anaranjada en la base de la cola. Atrapa insectos disparando su lengua pegajosa."
    },
    "where": {
      "en": "Cloud and mountain forests of the volcanoes and the Talamanca range, like Poás, Barva and Tapantí.",
      "es": "Bosques nubosos y de montaña de los volcanes y la cordillera de Talamanca, como Poás, Barva y Tapantí."
    },
    "threats": {
      "en": "Mountain forest loss and climate change, which dries out the cool, wet places it needs.",
      "es": "La pérdida de bosque de montaña y el cambio climático, que seca los lugares frescos y húmedos que necesita."
    },
    "help": {
      "en": [
        "Never lift salamanders: salt and creams on our hands hurt their skin.",
        "Put logs and stones back exactly as you found them.",
        "Protect cloud forests."
      ],
      "es": [
        "Nunca agarres salamandras: la sal y las cremas de nuestras manos dañan su piel.",
        "Devuelve los troncos y piedras exactamente como estaban.",
        "Protege los bosques nubosos."
      ]
    },
    "funFact": {
      "en": "Like many salamanders here, it has no lungs: it breathes through its moist skin.",
      "es": "Como muchas salamandras de aquí, no tiene pulmones: respira a través de su piel húmeda."
    },
    "wiki": "Bolitoglossa_robusta"
  },
  {
    "id": "savages-worm-salamander",
    "group": "amphibian",
    "emoji": "🪱",
    "scientific": "Oedipina savagei",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Savage's Worm Salamander",
      "es": "Salamandra lombriz de Savage"
    },
    "summary": {
      "en": "A very long, thin salamander with tiny legs. It looks like a shiny earthworm and wiggles through soil and leaf litter.",
      "es": "Una salamandra larguísima y delgada, con patitas diminutas. Parece una lombriz brillante y se mueve entre la tierra y las hojas."
    },
    "where": {
      "en": "Wet forests in southern Costa Rica, in the hills near the Panama border.",
      "es": "Bosques húmedos del sur de Costa Rica, en los cerros cerca de la frontera con Panamá."
    },
    "threats": {
      "en": "It lives in a small area, and forests there have been cut for farms.",
      "es": "Vive en un área pequeña, y allí se han talado bosques para cultivos."
    },
    "help": {
      "en": [
        "Protect forest in the south of the country.",
        "Put logs back after looking under them.",
        "Never collect salamanders."
      ],
      "es": [
        "Protege el bosque del sur del país.",
        "Devuelve los troncos después de mirar debajo.",
        "Nunca recolectes salamandras."
      ]
    },
    "funFact": {
      "en": "Worm salamanders can drop the tip of their tail to escape a predator, and grow it back.",
      "es": "Las salamandras lombriz pueden soltar la punta de la cola para escapar de un depredador, y les vuelve a crecer."
    },
    "wiki": "Oedipina_savagei"
  },
  {
    "id": "los-diamantes-worm-salamander",
    "group": "amphibian",
    "emoji": "🪱",
    "scientific": "Oedipina carablanca",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Los Diamantes Worm Salamander",
      "es": "Salamandra lombriz carablanca"
    },
    "summary": {
      "en": "A slender black worm salamander with a white face, found only in Costa Rica's Caribbean lowlands.",
      "es": "Una salamandra lombriz negra y delgada, con la cara blanca, que solo vive en las tierras bajas del Caribe de Costa Rica."
    },
    "where": {
      "en": "Only in a few lowland forests of the Caribbean, around Guápiles, Siquirres and Limón.",
      "es": "Solo en unos pocos bosques de tierras bajas del Caribe, alrededor de Guápiles, Siquirres y Limón."
    },
    "threats": {
      "en": "Most of its lowland forest has been turned into banana and pineapple farms.",
      "es": "La mayor parte de su bosque de tierras bajas se ha convertido en bananales y piñeras."
    },
    "help": {
      "en": [
        "Protect the last forest patches in the Caribbean lowlands.",
        "Support farms that keep forest along rivers.",
        "Never collect salamanders."
      ],
      "es": [
        "Protege los últimos parches de bosque en las tierras bajas del Caribe.",
        "Apoya fincas que conservan bosque a la orilla de los ríos.",
        "Nunca recolectes salamandras."
      ]
    },
    "funFact": {
      "en": "'Carablanca' means 'white face' in Spanish, which is how scientists named it.",
      "es": "Los científicos la llamaron 'carablanca' por el color de su cara."
    },
    "wiki": "Oedipina_carablanca"
  },
  {
    "id": "alvarados-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa alvaradoi",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Alvarado's Salamander",
      "es": "Salamandra de Alvarado"
    },
    "summary": {
      "en": "A rare climbing salamander found only in Costa Rica, living in mossy plants high in the trees.",
      "es": "Una salamandra trepadora rara que solo vive en Costa Rica, en plantas con musgo en lo alto de los árboles."
    },
    "where": {
      "en": "Wet forests on the Caribbean slope of the Talamanca range, like near Moravia de Chirripó.",
      "es": "Bosques húmedos de la vertiente caribe de la cordillera de Talamanca, como cerca de Moravia de Chirripó."
    },
    "threats": {
      "en": "It is known from very few places, and forest loss and climate change threaten them.",
      "es": "Se conoce de muy pocos lugares, y la pérdida de bosque y el cambio climático los amenazan."
    },
    "help": {
      "en": [
        "Protect forests in the Talamanca range.",
        "Never collect salamanders.",
        "Share photos of salamanders on iNaturalist to help scientists."
      ],
      "es": [
        "Protege los bosques de la cordillera de Talamanca.",
        "Nunca recolectes salamandras.",
        "Comparte fotos de salamandras en iNaturalist para ayudar a los científicos."
      ]
    },
    "funFact": {
      "en": "It spends most of its life in bromeliads and moss up in the trees, so it's very hard to find.",
      "es": "Pasa casi toda su vida en bromelias y musgo en los árboles, así que es muy difícil de encontrar."
    },
    "wiki": "Bolitoglossa_alvaradoi"
  },
  {
    "id": "montane-dirt-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor aenigmaticus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Montane Dirt Frog",
      "es": "Rana de tierra montana"
    },
    "summary": {
      "en": "A small brown frog that lives in the leaf litter of high mountain forests. Its eggs hatch straight into tiny froglets, with no tadpoles.",
      "es": "Una rana café pequeña que vive entre la hojarasca de los bosques de montaña altos. Sus huevos eclosionan directo en ranitas, sin renacuajos."
    },
    "where": {
      "en": "High forests of the Talamanca range, like near Chirripó and La Amistad.",
      "es": "Bosques altos de la cordillera de Talamanca, como cerca del Chirripó y La Amistad."
    },
    "threats": {
      "en": "Climate change and frog diseases in the mountains.",
      "es": "El cambio climático y las enfermedades de ranas en las montañas."
    },
    "help": {
      "en": [
        "Clean boots between hiking trips.",
        "Stay on trails in mountain parks.",
        "Never collect frogs."
      ],
      "es": [
        "Limpia tus botas entre una caminata y otra.",
        "Camina solo por los senderos de los parques de montaña.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "Its scientific name 'aenigmaticus' means mysterious, because scientists knew so little about it.",
      "es": "Su nombre científico 'aenigmaticus' significa misteriosa, porque los científicos sabían muy poco de ella."
    },
    "wiki": "Craugastor_aenigmaticus"
  },
  {
    "id": "cerro-utyum-toad",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Incilius epioticus",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Cerro Utyum Toad",
      "es": "Sapo ratón"
    },
    "summary": {
      "en": "A small, rarely seen toad of the misty mountain forests in the Talamanca range.",
      "es": "Un sapo pequeño y casi nunca visto de los bosques de montaña nubosos de la cordillera de Talamanca."
    },
    "where": {
      "en": "Cloud forests on the Caribbean slope of the Talamanca range, near the Panama border.",
      "es": "Bosques nubosos de la vertiente caribe de la cordillera de Talamanca, cerca de la frontera con Panamá."
    },
    "threats": {
      "en": "It lives in a small area, and frog diseases and climate change have hurt mountain toads.",
      "es": "Vive en un área pequeña, y las enfermedades de ranas y el cambio climático han afectado a los sapos de montaña."
    },
    "help": {
      "en": [
        "Protect La Amistad International Park.",
        "Never collect toads.",
        "Report sightings to scientists through iNaturalist."
      ],
      "es": [
        "Protege el Parque Internacional La Amistad.",
        "Nunca recolectes sapos.",
        "Reporta tus avistamientos a los científicos en iNaturalist."
      ]
    },
    "funFact": {
      "en": "Its local name, 'sapo ratón', means 'mouse toad'.",
      "es": "Su nombre local, 'sapo ratón', le viene de lo pequeñito que es."
    },
    "wiki": "Incilius_epioticus"
  },
  {
    "id": "dwarf-climbing-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa minutula",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Dwarf Climbing Salamander",
      "es": "Salamandra enana"
    },
    "summary": {
      "en": "One of the smallest salamanders, only a few centimeters long. It lives in moss on high mountain trees.",
      "es": "Una de las salamandras más pequeñas, de solo unos pocos centímetros. Vive en el musgo de los árboles de montaña altos."
    },
    "where": {
      "en": "High cloud forests of the Talamanca range near the Panama border.",
      "es": "Bosques nubosos altos de la cordillera de Talamanca cerca de la frontera con Panamá."
    },
    "threats": {
      "en": "Its tiny mountain home is threatened by forest loss and a warmer, drier climate.",
      "es": "Su pequeño hogar de montaña está amenazado por la pérdida de bosque y un clima más cálido y seco."
    },
    "help": {
      "en": [
        "Protect high mountain forests.",
        "Never pull moss off trees.",
        "Never collect salamanders."
      ],
      "es": [
        "Protege los bosques altos de montaña.",
        "Nunca arranques el musgo de los árboles.",
        "Nunca recolectes salamandras."
      ]
    },
    "funFact": {
      "en": "It's so small it could curl up on a coin.",
      "es": "Es tan pequeña que podría enrollarse sobre una moneda."
    },
    "wiki": "Bolitoglossa_minutula"
  },
  {
    "id": "quarry-worm-salamander",
    "group": "amphibian",
    "emoji": "🪱",
    "scientific": "Oedipina poelzi",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Quarry Worm Salamander",
      "es": "Salamandra lombriz de Poelz"
    },
    "summary": {
      "en": "A dark, slender worm salamander found only in Costa Rica's mountain forests, often under moss and logs near streams.",
      "es": "Una salamandra lombriz oscura y delgada que solo vive en bosques de montaña de Costa Rica, a menudo bajo musgo y troncos cerca de quebradas."
    },
    "where": {
      "en": "Mountain forests of the Central Volcanic range and Talamanca, on the Caribbean side.",
      "es": "Bosques de montaña de la cordillera Volcánica Central y Talamanca, en el lado caribe."
    },
    "threats": {
      "en": "Forest loss and changes in rain and temperature in the mountains.",
      "es": "La pérdida de bosque y los cambios de lluvia y temperatura en las montañas."
    },
    "help": {
      "en": [
        "Protect forests along mountain streams.",
        "Put logs and stones back as you found them.",
        "Never collect salamanders."
      ],
      "es": [
        "Protege los bosques a la orilla de las quebradas de montaña.",
        "Devuelve troncos y piedras como estaban.",
        "Nunca recolectes salamandras."
      ]
    },
    "funFact": {
      "en": "Its English name comes from a quarry where one of the first ones was found.",
      "es": "Su nombre en inglés viene de una cantera donde se encontró una de las primeras."
    },
    "wiki": "Oedipina_poelzi"
  },
  {
    "id": "zeteks-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Isthmohyla zeteki",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Zetek's Tree Frog",
      "es": "Rana de Zetek"
    },
    "summary": {
      "en": "A small mountain tree frog that lays its eggs in the water held inside bromeliads up in the trees.",
      "es": "Una ranita de montaña que pone sus huevos en el agua que guardan las bromelias en lo alto de los árboles."
    },
    "where": {
      "en": "Cloud forests of the Central Volcanic range and Talamanca.",
      "es": "Bosques nubosos de la cordillera Volcánica Central y Talamanca."
    },
    "threats": {
      "en": "Frog diseases and the loss of cloud forest and bromeliads.",
      "es": "Las enfermedades de ranas y la pérdida del bosque nuboso y las bromelias."
    },
    "help": {
      "en": [
        "Never take bromeliads from forests.",
        "Protect cloud forests.",
        "Never collect frogs."
      ],
      "es": [
        "Nunca saques bromelias del bosque.",
        "Protege los bosques nubosos.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "Its tadpoles grow up in tiny 'swimming pools' inside bromeliad leaves.",
      "es": "Sus renacuajos crecen en pequeñas 'piscinas' dentro de las hojas de las bromelias."
    },
    "wiki": "Isthmohyla_zeteki"
  },
  {
    "id": "cerro-pando-worm-salamander",
    "group": "amphibian",
    "emoji": "🪱",
    "scientific": "Oedipina grandis",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Cerro Pando Worm Salamander",
      "es": "Salamandra lombriz grande"
    },
    "summary": {
      "en": "One of the largest worm salamanders, long and thin with tiny legs, living in wet mountain forests.",
      "es": "Una de las salamandras lombriz más grandes, larga y delgada con patitas diminutas, que vive en bosques húmedos de montaña."
    },
    "where": {
      "en": "Mountain forests of the Talamanca range, near the Panama border.",
      "es": "Bosques de montaña de la cordillera de Talamanca, cerca de la frontera con Panamá."
    },
    "threats": {
      "en": "It lives in a small area where forests are being cut.",
      "es": "Vive en un área pequeña donde se talan bosques."
    },
    "help": {
      "en": [
        "Protect La Amistad and its neighboring forests.",
        "Never collect salamanders.",
        "Report sightings on iNaturalist."
      ],
      "es": [
        "Protege La Amistad y los bosques vecinos.",
        "Nunca recolectes salamandras.",
        "Reporta avistamientos en iNaturalist."
      ]
    },
    "funFact": {
      "en": "Its scientific name 'grandis' means big, because it's bigger than its worm salamander cousins.",
      "es": "Su nombre científico 'grandis' significa grande, porque es más grande que sus primas salamandras lombriz."
    },
    "wiki": "Oedipina_grandis"
  },
  {
    "id": "costa-rica-worm-salamander",
    "group": "amphibian",
    "emoji": "🪱",
    "scientific": "Oedipina cyclocauda",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Costa Rica Worm Salamander",
      "es": "Salamandra lombriz costarricense"
    },
    "summary": {
      "en": "A slim, shiny black salamander that looks like an earthworm. It hides in leaf litter and rotten logs in lowland forests.",
      "es": "Una salamandra delgada, negra y brillante, que parece una lombriz. Se esconde en la hojarasca y troncos podridos de los bosques bajos."
    },
    "where": {
      "en": "Wet lowland forests and plantations on the Caribbean side.",
      "es": "Bosques húmedos de tierras bajas y plantaciones del lado caribe."
    },
    "threats": {
      "en": "Forest loss in the Caribbean lowlands.",
      "es": "La pérdida de bosque en las tierras bajas del Caribe."
    },
    "help": {
      "en": [
        "Leave fallen logs in forests and gardens.",
        "Avoid pesticides.",
        "Never collect salamanders."
      ],
      "es": [
        "Deja los troncos caídos en bosques y jardines.",
        "Evita los plaguicidas.",
        "Nunca recolectes salamandras."
      ]
    },
    "funFact": {
      "en": "'Cyclocauda' means 'round tail': its tail is long and round like a worm's body.",
      "es": "'Cyclocauda' significa 'cola redonda': su cola es larga y redonda como el cuerpo de una lombriz."
    },
    "wiki": "Oedipina_cyclocauda"
  },
  {
    "id": "rio-indio-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa indio",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Río Indio Salamander",
      "es": "Salamandra del río Indio"
    },
    "summary": {
      "en": "A small salamander of lowland rainforest, first found along the Río Indio in Nicaragua, right next to Costa Rica.",
      "es": "Una salamandra pequeña del bosque lluvioso bajo, encontrada primero a lo largo del río Indio en Nicaragua, justo al lado de Costa Rica."
    },
    "where": {
      "en": "Lowland rainforests near the Nicaraguan border, in the northern Caribbean.",
      "es": "Bosques lluviosos bajos cerca de la frontera con Nicaragua, en el Caribe norte."
    },
    "threats": {
      "en": "It lives in a small area where forests are being cleared.",
      "es": "Vive en un área pequeña donde se están talando bosques."
    },
    "help": {
      "en": [
        "Support the Maquenque and Barra del Colorado protected areas.",
        "Never collect salamanders.",
        "Share sightings with scientists."
      ],
      "es": [
        "Apoya las áreas protegidas de Maquenque y Barra del Colorado.",
        "Nunca recolectes salamandras.",
        "Comparte tus avistamientos con los científicos."
      ]
    },
    "funFact": {
      "en": "Its whole known world fits in a small corner of forest across two countries.",
      "es": "Todo su mundo conocido cabe en un rinconcito de bosque entre dos países."
    },
    "wiki": "Bolitoglossa_indio"
  },
  {
    "id": "cordillera-talamanca-salamander",
    "group": "amphibian",
    "emoji": "🦎",
    "scientific": "Bolitoglossa sooyorum",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Cordillera Talamanca Salamander",
      "es": "Salamandra de Talamanca"
    },
    "summary": {
      "en": "A dark salamander with big, webbed feet that lives in the cold high forests of the Talamanca mountains.",
      "es": "Una salamandra oscura de patas grandes y palmeadas que vive en los bosques fríos y altos de las montañas de Talamanca."
    },
    "where": {
      "en": "High forests and páramo edges of the Talamanca range, like the Cerro de la Muerte area.",
      "es": "Bosques altos y bordes de páramo de la cordillera de Talamanca, como la zona del Cerro de la Muerte."
    },
    "threats": {
      "en": "As the climate warms, its cold mountaintop home gets smaller.",
      "es": "Conforme el clima se calienta, su frío hogar en la cima de las montañas se hace más pequeño."
    },
    "help": {
      "en": [
        "Protect high mountain parks like Los Quetzales.",
        "Put logs back after looking under them.",
        "Never collect salamanders."
      ],
      "es": [
        "Protege parques de montaña alta como Los Quetzales.",
        "Devuelve los troncos después de mirar debajo.",
        "Nunca recolectes salamandras."
      ]
    },
    "funFact": {
      "en": "Its wide feet work like snowshoes, helping it hold on to wet moss and logs.",
      "es": "Sus patas anchas funcionan como raquetas de nieve y le ayudan a agarrarse del musgo y los troncos mojados."
    },
    "wiki": "Bolitoglossa_sooyorum"
  },
  {
    "id": "giant-toad",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Rhinella horribilis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Giant Toad",
      "es": "Sapo grande"
    },
    "summary": {
      "en": "A huge brown toad with bumpy skin and big glands behind its eyes that make poison. It comes out at night to eat insects.",
      "es": "Un sapo café enorme, de piel con verrugas y glándulas grandes detrás de los ojos que producen veneno. Sale de noche a comer insectos."
    },
    "where": {
      "en": "Almost everywhere below the high mountains: gardens, roads, farms and towns.",
      "es": "Casi en todas partes por debajo de las montañas altas: jardines, calles, fincas y pueblos."
    },
    "threats": {
      "en": "It isn't in danger, but many are run over on roads at night.",
      "es": "No está en peligro, pero muchos son atropellados en las calles de noche."
    },
    "help": {
      "en": [
        "Keep dogs from biting toads: the poison can make them very sick.",
        "Wash your hands if you touch one.",
        "Drive carefully on rainy nights."
      ],
      "es": [
        "No dejes que los perros muerdan sapos: el veneno los puede enfermar mucho.",
        "Lávate las manos si tocas uno.",
        "Maneja con cuidado en noches lluviosas."
      ]
    },
    "funFact": {
      "en": "It's the cane toad's Central American cousin: the same kind of toad that became a pest when people took it to Australia.",
      "es": "Es el primo centroamericano del sapo de caña, el sapo que se volvió plaga cuando lo llevaron a Australia."
    },
    "wiki": "Rhinella_horribilis"
  },
  {
    "id": "green-and-black-poison-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Dendrobates auratus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Green-and-black Poison Frog",
      "es": "Rana venenosa verdinegra"
    },
    "summary": {
      "en": "A small shiny frog with bright green and black swirls. Its colors warn predators: don't eat me, I'm toxic!",
      "es": "Una ranita brillante con remolinos verde brillante y negro. Sus colores avisan a los depredadores: ¡no me comas, soy tóxica!"
    },
    "where": {
      "en": "Wet lowland forests on the Caribbean side and the South Pacific, like Cahuita, Tortuguero and Osa.",
      "es": "Bosques húmedos de tierras bajas del Caribe y el Pacífico Sur, como Cahuita, Tortuguero y Osa."
    },
    "threats": {
      "en": "It isn't in danger, but it's collected for the pet trade and loses forest in some places.",
      "es": "No está en peligro, pero la recolectan para venderla como mascota y pierde bosque en algunos lugares."
    },
    "help": {
      "en": [
        "Never touch or collect poison frogs.",
        "Don't buy wild frogs as pets.",
        "Protect lowland forests."
      ],
      "es": [
        "Nunca toques ni recolectes ranas venenosas.",
        "No compres ranas silvestres como mascotas.",
        "Protege los bosques de tierras bajas."
      ]
    },
    "funFact": {
      "en": "The dad carries the tadpoles on his back to little pools of water in tree holes.",
      "es": "El papá carga los renacuajos en la espalda hasta pocitas de agua en huecos de árboles."
    },
    "wiki": "Green_and_black_poison_dart_frog"
  },
  {
    "id": "savages-thin-toed-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Leptodactylus savagei",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Savage's Thin-toed Frog",
      "es": "Rana ternero"
    },
    "summary": {
      "en": "A huge brown frog with strong legs, one of the biggest in Costa Rica. Its loud 'whoop' call can be heard far away at night.",
      "es": "Una rana café enorme, de patas fuertes, una de las más grandes de Costa Rica. Su fuerte llamada se oye desde lejos de noche."
    },
    "where": {
      "en": "Lowland forests, farms and gardens on both sides of the country.",
      "es": "Bosques de tierras bajas, fincas y jardines en ambos lados del país."
    },
    "threats": {
      "en": "It isn't in danger, but it's hunted for its meaty legs in some places.",
      "es": "No está en peligro, pero en algunos lugares la cazan por sus patas carnosas."
    },
    "help": {
      "en": [
        "Never hunt frogs.",
        "Keep ponds and streams clean.",
        "Drive carefully on rainy nights."
      ],
      "es": [
        "Nunca caces ranas.",
        "Mantén limpias las lagunas y quebradas.",
        "Maneja con cuidado en noches lluviosas."
      ]
    },
    "funFact": {
      "en": "The mom guards a nest of foam full of eggs and tadpoles, and fights off snakes that come too close.",
      "es": "La mamá cuida un nido de espuma lleno de huevos y renacuajos, y pelea contra las serpientes que se acercan."
    },
    "wiki": "Leptodactylus_savagei"
  },
  {
    "id": "masked-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Smilisca phaeota",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Masked Tree Frog",
      "es": "Rana enmascarada"
    },
    "summary": {
      "en": "A tan or greenish tree frog with a dark band from its nose through its eye, like a bandit's mask.",
      "es": "Una rana de árbol color crema o verdosa con una banda oscura de la nariz al ojo, como el antifaz de un bandido."
    },
    "where": {
      "en": "Wet lowland forests, gardens and farms on the Caribbean side and the South Pacific.",
      "es": "Bosques húmedos de tierras bajas, jardines y fincas del Caribe y el Pacífico Sur."
    },
    "threats": {
      "en": "It isn't in danger. It even breeds in puddles and ditches.",
      "es": "No está en peligro. Incluso se reproduce en charcos y zanjas."
    },
    "help": {
      "en": [
        "Leave some puddles and ponds without chemicals.",
        "Avoid pesticides.",
        "Watch frogs at night with a red light."
      ],
      "es": [
        "Deja algunos charcos y lagunitas sin químicos.",
        "Evita los plaguicidas.",
        "Observa las ranas de noche con una luz roja."
      ]
    },
    "funFact": {
      "en": "After a heavy rain, males gather and call together in a noisy frog chorus.",
      "es": "Después de un aguacero, los machos se juntan y cantan en un bullicioso coro de ranas."
    },
    "wiki": "Smilisca_phaeota"
  },
  {
    "id": "warszewitschs-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Lithobates warszewitschii",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Brilliant Forest Frog",
      "es": "Rana brillante"
    },
    "summary": {
      "en": "A brown frog with a gold stripe on its side and bright yellow spots on its back legs that flash when it jumps.",
      "es": "Una rana café con una raya dorada en el costado y manchas amarillas brillantes en las patas traseras, que destellan al saltar."
    },
    "where": {
      "en": "Forest streams from the lowlands to the middle mountains, on both sides of the country.",
      "es": "Quebradas del bosque desde las tierras bajas hasta las montañas medias, en ambos lados del país."
    },
    "threats": {
      "en": "It disappeared from some mountain areas because of frog disease, but it's still common in many places.",
      "es": "Desapareció de algunas zonas de montaña por enfermedades de ranas, pero todavía es común en muchos lugares."
    },
    "help": {
      "en": [
        "Keep forest streams clean and shady.",
        "Clean boots between forests.",
        "Never collect frogs."
      ],
      "es": [
        "Mantén las quebradas del bosque limpias y con sombra.",
        "Limpia tus botas entre bosques.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "The sudden flash of yellow when it jumps may startle a predator for just long enough to escape.",
      "es": "El destello amarillo repentino al saltar puede asustar a un depredador justo lo suficiente para escapar."
    },
    "wiki": "Lithobates_warszewitschii"
  },
  {
    "id": "fitzingers-rain-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor fitzingeri",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Fitzinger's Rain Frog",
      "es": "Rana de lluvia común"
    },
    "summary": {
      "en": "A small brown frog of the forest floor. Its eggs hatch directly into tiny frogs, so it doesn't need ponds.",
      "es": "Una ranita café del suelo del bosque. Sus huevos eclosionan directamente en ranitas, así que no necesita lagunas."
    },
    "where": {
      "en": "Lowland and foothill forests, plantations and gardens on both coasts.",
      "es": "Bosques de tierras bajas y faldas de montaña, plantaciones y jardines en ambas costas."
    },
    "threats": {
      "en": "It isn't in danger. It's one of the most common frogs in lowland forests.",
      "es": "No está en peligro. Es una de las ranas más comunes de los bosques bajos."
    },
    "help": {
      "en": [
        "Leave leaf litter in gardens.",
        "Avoid pesticides.",
        "Watch where you step on forest trails."
      ],
      "es": [
        "Deja la hojarasca en los jardines.",
        "Evita los plaguicidas.",
        "Fíjate dónde pisas en los senderos del bosque."
      ]
    },
    "funFact": {
      "en": "Many have a thin pale line down the middle of their back, like a racing stripe.",
      "es": "Muchas tienen una línea clara y fina por el medio de la espalda, como una raya de carrera."
    },
    "wiki": "Craugastor_fitzingeri"
  },
  {
    "id": "leaf-litter-toad",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Rhaebo haematiticus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Leaf Litter Toad",
      "es": "Sapo de hojarasca"
    },
    "summary": {
      "en": "A smooth, flat toad that looks exactly like a dead leaf, with a sharp line along its side like the edge of a leaf.",
      "es": "Un sapo liso y aplanado que parece exactamente una hoja seca, con una línea marcada en el costado como el borde de una hoja."
    },
    "where": {
      "en": "The floor of wet forests, often near streams, on the Caribbean side and in the south.",
      "es": "El suelo de los bosques húmedos, a menudo cerca de quebradas, en el Caribe y el sur."
    },
    "threats": {
      "en": "It isn't in danger, but it needs forests with streams.",
      "es": "No está en peligro, pero necesita bosques con quebradas."
    },
    "help": {
      "en": [
        "Protect forest streams.",
        "Watch your step on trails.",
        "Never collect toads."
      ],
      "es": [
        "Protege las quebradas del bosque.",
        "Fíjate dónde pisas en los senderos.",
        "Nunca recolectes sapos."
      ]
    },
    "funFact": {
      "en": "Its camouflage is so good that people usually notice it only when the 'leaf' hops away.",
      "es": "Su camuflaje es tan bueno que la gente solo lo nota cuando la 'hoja' sale brincando."
    },
    "wiki": "Rhaebo_haematiticus"
  },
  {
    "id": "hourglass-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Dendropsophus ebraccatus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Hourglass Tree Frog",
      "es": "Rana reloj de arena"
    },
    "summary": {
      "en": "A tiny yellow frog with a brown hourglass shape on its back. It lays its eggs on leaves hanging over ponds.",
      "es": "Una ranita amarilla con una figura café de reloj de arena en la espalda. Pone sus huevos en hojas que cuelgan sobre las lagunas."
    },
    "where": {
      "en": "Ponds and marshes in lowland forests and farms on both coasts.",
      "es": "Lagunas y pantanos en bosques bajos y fincas de ambas costas."
    },
    "threats": {
      "en": "It isn't in danger. It needs ponds with plants around them.",
      "es": "No está en peligro. Necesita lagunas con plantas alrededor."
    },
    "help": {
      "en": [
        "Keep plants around ponds.",
        "Don't put fish in natural ponds: they eat tadpoles.",
        "Avoid pesticides near water."
      ],
      "es": [
        "Conserva las plantas alrededor de las lagunas.",
        "No pongas peces en lagunas naturales: se comen los renacuajos.",
        "Evita los plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "It can switch where it lays eggs: on leaves when it's wet enough, or in the water when it's dry.",
      "es": "Puede cambiar dónde pone sus huevos: en hojas cuando hay suficiente humedad, o en el agua cuando está seco."
    },
    "wiki": "Hourglass_treefrog"
  },
  {
    "id": "olive-snouted-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Scinax elaeochroa",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Olive Snouted Tree Frog",
      "es": "Rana hocicuda oliva"
    },
    "summary": {
      "en": "A yellowish-olive tree frog with a pointy snout. It often hides in bathrooms and houses near the forest!",
      "es": "¡Una rana de árbol verde oliva amarillenta, de hocico puntiagudo. A menudo se esconde en baños y casas cerca del bosque!"
    },
    "where": {
      "en": "Wet lowlands on the Caribbean side and South Pacific, around forests, farms and buildings.",
      "es": "Tierras bajas húmedas del Caribe y el Pacífico Sur, alrededor de bosques, fincas y edificios."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "If one gets into your house, gently move it outside with a cup.",
        "Avoid pesticides.",
        "Keep ponds clean."
      ],
      "es": [
        "Si una se mete a tu casa, sácala con cuidado usando un vaso.",
        "Evita los plaguicidas.",
        "Mantén las lagunas limpias."
      ]
    },
    "funFact": {
      "en": "It can change from yellowish by night to greenish-brown by day.",
      "es": "Puede cambiar de amarillenta de noche a café verdoso de día."
    },
    "wiki": "Scinax_elaeochroa"
  },
  {
    "id": "rosenbergs-gladiator-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Boana rosenbergi",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Rosenberg's Gladiator Frog",
      "es": "Rana gladiadora"
    },
    "summary": {
      "en": "A big brown tree frog. Males build little mud 'swimming pools' at the edge of streams for their eggs, and fight to defend them.",
      "es": "Una rana de árbol café y grande. Los machos construyen 'piscinitas' de barro a la orilla de las quebradas para sus huevos, y pelean para defenderlas."
    },
    "where": {
      "en": "Streams and swamps in the South Pacific lowlands, like around Osa and Golfito.",
      "es": "Quebradas y pantanos de las tierras bajas del Pacífico Sur, como en Osa y Golfito."
    },
    "threats": {
      "en": "It isn't in danger, but it needs muddy stream banks.",
      "es": "No está en peligro, pero necesita orillas de quebradas con barro."
    },
    "help": {
      "en": [
        "Keep stream banks natural.",
        "Never collect frogs.",
        "Watch frogs at night quietly."
      ],
      "es": [
        "Mantén naturales las orillas de las quebradas.",
        "Nunca recolectes ranas.",
        "Observa las ranas de noche en silencio."
      ]
    },
    "funFact": {
      "en": "Males have a sharp spine on each thumb that they use like a sword when fighting, which is why they're called gladiators.",
      "es": "Los machos tienen una espina en cada pulgar que usan como espada cuando pelean; por eso les dicen gladiadores."
    },
    "wiki": "Rosenberg's_treefrog"
  },
  {
    "id": "drab-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Smilisca sordida",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Drab Tree Frog",
      "es": "Rana arborícola parda"
    },
    "summary": {
      "en": "A gray-brown tree frog with blue spots on its sides. It lives along rocky streams and calls with short chirps.",
      "es": "Una rana de árbol gris café con manchas azules en los costados. Vive a lo largo de quebradas rocosas y canta con chirridos cortos."
    },
    "where": {
      "en": "Streams and rivers from the lowlands to the middle mountains, on both sides of the country.",
      "es": "Quebradas y ríos desde las tierras bajas hasta las montañas medias, en ambos lados del país."
    },
    "threats": {
      "en": "It isn't in danger, but polluted rivers hurt it.",
      "es": "No está en peligro, pero los ríos contaminados la afectan."
    },
    "help": {
      "en": [
        "Keep rivers clean.",
        "Protect trees along streams.",
        "Never collect frogs."
      ],
      "es": [
        "Mantén los ríos limpios.",
        "Protege los árboles a la orilla de las quebradas.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "Its name 'sordida' means dull, but the blue spots hidden on its sides are a nice surprise.",
      "es": "Su nombre 'sordida' significa apagada, pero las manchas azules escondidas en sus costados son una linda sorpresa."
    },
    "wiki": "Smilisca_sordida"
  },
  {
    "id": "emerald-glass-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Espadarana prosoblepon",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Emerald Glass Frog",
      "es": "Rana de vidrio esmeralda"
    },
    "summary": {
      "en": "A bright green frog with see-through skin on its belly, so you can see its heart beating! It lives on leaves over streams.",
      "es": "¡Una rana verde brillante con la piel de la panza transparente, así que se le ve el corazón latir! Vive en hojas sobre las quebradas."
    },
    "where": {
      "en": "Forest streams from the lowlands to the middle mountains, on both sides of the country.",
      "es": "Quebradas de bosque desde las tierras bajas hasta las montañas medias, en ambos lados del país."
    },
    "threats": {
      "en": "It isn't in danger, but it needs clean, shady streams.",
      "es": "No está en peligro, pero necesita quebradas limpias y con sombra."
    },
    "help": {
      "en": [
        "Protect forest along streams.",
        "Keep rivers clean.",
        "Never collect frogs."
      ],
      "es": [
        "Protege el bosque a la orilla de las quebradas.",
        "Mantén los ríos limpios.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "Males wrestle upside-down on leaves to defend their spot, and have a little spine on each arm.",
      "es": "Los machos luchan de cabeza en las hojas para defender su lugar, y tienen una espinita en cada brazo."
    },
    "wiki": "Espadarana_prosoblepon"
  },
  {
    "id": "pygmy-rain-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Pristimantis ridens",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Pygmy Rain Frog",
      "es": "Ranita de lluvia pigmea"
    },
    "summary": {
      "en": "A teeny-tiny frog, smaller than your fingernail, that calls with a high 'tink' from leaves in the forest.",
      "es": "Una ranita diminuta, más pequeña que tu uña, que canta con un agudo 'tin' desde las hojas del bosque."
    },
    "where": {
      "en": "Wet lowland and foothill forests on the Caribbean side and the South Pacific.",
      "es": "Bosques húmedos de tierras bajas y faldas de montaña del Caribe y el Pacífico Sur."
    },
    "threats": {
      "en": "It isn't in danger, but it needs forest.",
      "es": "No está en peligro, pero necesita bosque."
    },
    "help": {
      "en": [
        "Protect forests.",
        "Look closely at leaves on night walks.",
        "Never collect frogs."
      ],
      "es": [
        "Protege los bosques.",
        "Mira de cerca las hojas en caminatas nocturnas.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "Its eggs hatch into froglets so small they could sit on a grain of rice.",
      "es": "Sus huevos se convierten en ranitas tan pequeñas que cabrían sobre un grano de arroz."
    },
    "wiki": "Pristimantis_ridens"
  },
  {
    "id": "milk-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Trachycephalus macrotis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Milk Frog",
      "es": "Rana lechera"
    },
    "summary": {
      "en": "A big tree frog with brown bands and gold eyes with a black cross. If grabbed, it oozes sticky white 'milk' from its skin.",
      "es": "Una rana de árbol grande con bandas cafés y ojos dorados con una cruz negra. Si la agarran, suelta una 'leche' blanca y pegajosa de su piel."
    },
    "where": {
      "en": "Lowland forests and farms, especially on the Caribbean side and South Pacific.",
      "es": "Bosques bajos y fincas, sobre todo en el Caribe y el Pacífico Sur."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Don't handle milk frogs: the 'milk' can sting your eyes.",
        "Wash your hands after touching any frog.",
        "Never collect frogs."
      ],
      "es": [
        "No manipules ranas lecheras: la 'leche' puede arderte en los ojos.",
        "Lávate las manos después de tocar cualquier rana.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "The sticky milk can glue a predator's mouth shut for a moment, giving the frog time to escape.",
      "es": "La leche pegajosa puede pegar la boca de un depredador por un momento, dándole tiempo a la rana para escapar."
    },
    "wiki": "Trachycephalus_macrotis"
  },
  {
    "id": "canal-zone-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Boana rufitela",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Red-webbed Tree Frog",
      "es": "Rana de membranas rojas"
    },
    "summary": {
      "en": "A bright green tree frog with red webbing between its toes. It lives in swamps of the Caribbean lowlands.",
      "es": "Una rana de árbol verde brillante con membranas rojas entre los dedos. Vive en pantanos de las tierras bajas del Caribe."
    },
    "where": {
      "en": "Swamps and ponds in the Caribbean lowlands and northern plains, like Tortuguero.",
      "es": "Pantanos y lagunas de las tierras bajas del Caribe y las llanuras del norte, como Tortuguero."
    },
    "threats": {
      "en": "It isn't in danger, but swamps are drained for farms.",
      "es": "No está en peligro, pero los pantanos se drenan para cultivos."
    },
    "help": {
      "en": [
        "Protect swamps and wetlands.",
        "Avoid pesticides near water.",
        "Never collect frogs."
      ],
      "es": [
        "Protege los pantanos y humedales.",
        "Evita los plaguicidas cerca del agua.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "Its English name 'Canal Zone' comes from the Panama Canal, where it was first studied.",
      "es": "Su otro nombre en inglés, 'Canal Zone', viene del Canal de Panamá, donde se estudió por primera vez."
    },
    "wiki": "Boana_rufitela"
  },
  {
    "id": "common-tink-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Diasporus diastema",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Common Tink Frog",
      "es": "Rana campanita"
    },
    "summary": {
      "en": "A tiny frog you hear much more than you see. Its 'tink! tink!' sounds like drops falling into a glass.",
      "es": "Una ranita que se oye mucho más de lo que se ve. Su '¡tin! ¡tin!' suena como gotas cayendo en un vaso."
    },
    "where": {
      "en": "Wet forests and gardens from the lowlands to the mountains, on both sides of the country.",
      "es": "Bosques húmedos y jardines desde las tierras bajas hasta las montañas, en ambos lados del país."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Keep bromeliads and leafy plants in gardens.",
        "Avoid pesticides.",
        "Listen for it on rainy nights."
      ],
      "es": [
        "Conserva bromelias y plantas frondosas en los jardines.",
        "Evita los plaguicidas.",
        "Escúchala en noches lluviosas."
      ]
    },
    "funFact": {
      "en": "It's the tiny bell-like sound of the forest night that many visitors think is a bird or an insect.",
      "es": "Es el sonidito de campana de la noche en el bosque que muchos visitantes creen que es un ave o un insecto."
    },
    "wiki": "Diasporus_diastema"
  },
  {
    "id": "tungara-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Engystomops pustulosus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Túngara Frog",
      "es": "Rana túngara"
    },
    "summary": {
      "en": "A small, warty frog whose call sounds like a laser 'pew' followed by 'chuck' sounds. It whips up foam nests in puddles.",
      "es": "Una ranita con verrugas cuyo canto suena como un rayo láser 'piu' seguido de 'chuc'. Bate nidos de espuma en los charcos."
    },
    "where": {
      "en": "Puddles, ditches and ponds in the lowlands, especially in Guanacaste and the Pacific.",
      "es": "Charcos, zanjas y lagunitas de las tierras bajas, sobre todo en Guanacaste y el Pacífico."
    },
    "threats": {
      "en": "It isn't in danger. It even breeds in tire tracks!",
      "es": "No está en peligro. ¡Incluso se reproduce en las huellas de las llantas!"
    },
    "help": {
      "en": [
        "Leave rain puddles alone in the rainy season.",
        "Avoid pesticides.",
        "Listen for its chorus after rain."
      ],
      "es": [
        "Deja tranquilos los charcos de lluvia en el invierno.",
        "Evita los plaguicidas.",
        "Escucha su coro después de la lluvia."
      ]
    },
    "funFact": {
      "en": "Adding 'chucks' to its call attracts more females, but also frog-eating bats that listen for it!",
      "es": "Agregar 'chucs' a su canto atrae a más hembras, pero también a los murciélagos que comen ranas y lo escuchan."
    },
    "wiki": "Túngara_frog"
  },
  {
    "id": "mosquito-coast-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Smilisca manisorum",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Mosquito Coast Tree Frog",
      "es": "Rana arborícola de la Mosquitia"
    },
    "summary": {
      "en": "A brown tree frog with a dark mask, very much like the masked tree frog. It's common around houses and gardens.",
      "es": "Una rana de árbol café con un antifaz oscuro, muy parecida a la rana enmascarada. Es común alrededor de casas y jardines."
    },
    "where": {
      "en": "Lowlands of the Caribbean coast and northern plains.",
      "es": "Tierras bajas de la costa caribe y las llanuras del norte."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Keep garden ponds free of chemicals.",
        "Avoid pesticides.",
        "Watch frogs gently at night."
      ],
      "es": [
        "Mantén los estanques del jardín sin químicos.",
        "Evita los plaguicidas.",
        "Observa las ranas con cuidado de noche."
      ]
    },
    "funFact": {
      "en": "Scientists separated it from its look-alike cousin, the Mexican tree frog, only in recent years.",
      "es": "Los científicos la separaron de su prima parecida, la rana arborícola mexicana, apenas en los últimos años."
    },
    "wiki": "Smilisca_manisorum"
  },
  {
    "id": "atlantic-broad-headed-rain-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor megacephalus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Atlantic Broad-headed Rain Frog",
      "es": "Rana cabezona"
    },
    "summary": {
      "en": "A brown forest-floor frog with a big wide head. It blends in perfectly with dead leaves.",
      "es": "Una rana café del suelo del bosque con una cabeza grande y ancha. Se camufla perfecto con las hojas secas."
    },
    "where": {
      "en": "Wet forests on the Caribbean side, from the lowlands to the foothills.",
      "es": "Bosques húmedos del lado caribe, desde las tierras bajas hasta las faldas de montaña."
    },
    "threats": {
      "en": "It isn't in danger, but it needs leaf litter in forests.",
      "es": "No está en peligro, pero necesita hojarasca en los bosques."
    },
    "help": {
      "en": [
        "Leave dead leaves on forest floors and gardens.",
        "Watch your step on trails.",
        "Never collect frogs."
      ],
      "es": [
        "Deja las hojas secas en el suelo de bosques y jardines.",
        "Fíjate dónde pisas en los senderos.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "Like other rain frogs, it skips the tadpole stage: tiny frogs hatch right out of the eggs.",
      "es": "Como otras ranas de lluvia, se salta la etapa de renacuajo: ranitas salen directo de los huevos."
    },
    "wiki": "Craugastor_megacephalus"
  },
  {
    "id": "vaillants-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Lithobates vaillanti",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Vaillant's Frog",
      "es": "Rana de Vaillant"
    },
    "summary": {
      "en": "A big green-and-brown frog that floats in ponds with just its eyes above the water, waiting for prey.",
      "es": "Una rana grande verde y café que flota en las lagunas con solo los ojos fuera del agua, esperando su presa."
    },
    "where": {
      "en": "Ponds, swamps and slow rivers in the lowlands on both coasts, like Tortuguero and Caño Negro.",
      "es": "Lagunas, pantanos y ríos lentos de las tierras bajas en ambas costas, como Tortuguero y Caño Negro."
    },
    "threats": {
      "en": "It isn't in danger, but it needs clean ponds and swamps.",
      "es": "No está en peligro, pero necesita lagunas y pantanos limpios."
    },
    "help": {
      "en": [
        "Keep wetlands clean.",
        "Don't throw trash in ponds.",
        "Never collect frogs."
      ],
      "es": [
        "Mantén los humedales limpios.",
        "No tires basura en las lagunas.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "It's big enough to eat small fish, other frogs and even baby birds that fall in the water.",
      "es": "Es tan grande que come peces pequeños, otras ranas y hasta pichones que caen al agua."
    },
    "wiki": "Vaillant's_frog"
  },
  {
    "id": "yellow-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Dendropsophus microcephalus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Yellow Tree Frog",
      "es": "Ranita amarilla"
    },
    "summary": {
      "en": "A tiny yellow tree frog with a small head. Males call with a fast 'creek-eek-eek' from grass around ponds.",
      "es": "Una ranita de árbol amarilla con la cabeza pequeña. Los machos cantan un rápido 'criic-iic-iic' desde el zacate alrededor de las lagunas."
    },
    "where": {
      "en": "Ponds, marshes and flooded pastures in the lowlands on both sides of the country.",
      "es": "Lagunas, pantanos y potreros inundados de las tierras bajas en ambos lados del país."
    },
    "threats": {
      "en": "It isn't in danger. It even lives in pastures and farm ponds.",
      "es": "No está en peligro. Incluso vive en potreros y lagunas de fincas."
    },
    "help": {
      "en": [
        "Keep farm ponds free of chemicals.",
        "Leave grass around ponds.",
        "Listen for it on rainy nights."
      ],
      "es": [
        "Mantén las lagunas de las fincas sin químicos.",
        "Deja el zacate alrededor de las lagunas.",
        "Escúchala en noches lluviosas."
      ]
    },
    "funFact": {
      "en": "By day it's yellowish-tan, and at night it turns bright yellow.",
      "es": "De día es café amarillento, y de noche se vuelve amarillo brillante."
    },
    "wiki": "Dendropsophus_microcephalus"
  },
  {
    "id": "mexican-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Smilisca baudinii",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Mexican Tree Frog",
      "es": "Rana arborícola mexicana"
    },
    "summary": {
      "en": "A big tree frog with a dark mask and spots, very common in dry areas. It can even live in towns.",
      "es": "Una rana de árbol grande con antifaz oscuro y manchas, muy común en zonas secas. Puede vivir hasta en los pueblos."
    },
    "where": {
      "en": "Dry and wet lowlands of the Pacific, especially Guanacaste, and the Central Valley.",
      "es": "Tierras bajas secas y húmedas del Pacífico, sobre todo Guanacaste, y el Valle Central."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Keep garden water clean.",
        "Avoid pesticides.",
        "Let frogs live in your garden: they eat mosquitoes and bugs."
      ],
      "es": [
        "Mantén limpia el agua del jardín.",
        "Evita los plaguicidas.",
        "Deja que las ranas vivan en tu jardín: comen zancudos y bichos."
      ]
    },
    "funFact": {
      "en": "In the dry season it hides in tree holes and covers itself in slime to keep from drying out.",
      "es": "En la época seca se esconde en huecos de árboles y se cubre de baba para no secarse."
    },
    "wiki": "Smilisca_baudinii"
  },
  {
    "id": "boulengers-snouted-tree-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Scinax boulengeri",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Boulenger's Snouted Tree Frog",
      "es": "Rana hocicuda de Boulenger"
    },
    "summary": {
      "en": "A mottled brown tree frog with a long pointy snout. It looks like tree bark when it rests on a trunk.",
      "es": "Una rana de árbol café manchada con el hocico largo y puntiagudo. Parece corteza cuando descansa en un tronco."
    },
    "where": {
      "en": "Lowland forests and swamps on the Caribbean side and the South Pacific.",
      "es": "Bosques bajos y pantanos del Caribe y el Pacífico Sur."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Protect lowland swamps.",
        "Avoid pesticides.",
        "Never collect frogs."
      ],
      "es": [
        "Protege los pantanos de tierras bajas.",
        "Evita los plaguicidas.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "Its call sounds like a quick snore: 'snrrk, snrrk'.",
      "es": "Su canto suena como un ronquido rápido: 'snrrk, snrrk'."
    },
    "wiki": "Scinax_boulengeri"
  },
  {
    "id": "stejnegers-rain-frog",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Craugastor stejnegerianus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Stejneger's Rain Frog",
      "es": "Ranita de Stejneger"
    },
    "summary": {
      "en": "A tiny brown frog of the Pacific forest floor. It hops among dry leaves and is very hard to spot.",
      "es": "Una ranita café del suelo del bosque del Pacífico. Brinca entre las hojas secas y es muy difícil de ver."
    },
    "where": {
      "en": "Forests on the Pacific slope, from Guanacaste to the South Pacific.",
      "es": "Bosques de la vertiente pacífica, desde Guanacaste hasta el Pacífico Sur."
    },
    "threats": {
      "en": "It isn't in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Leave leaf litter in forests and gardens.",
        "Watch your step on trails.",
        "Never collect frogs."
      ],
      "es": [
        "Deja la hojarasca en bosques y jardines.",
        "Fíjate dónde pisas en los senderos.",
        "Nunca recolectes ranas."
      ]
    },
    "funFact": {
      "en": "It lays its eggs on land, and the froglets hatch already shaped like tiny frogs.",
      "es": "Pone sus huevos en tierra, y las crías nacen ya con forma de ranitas."
    },
    "wiki": "Craugastor_stejnegerianus"
  },
  {
    "id": "wet-forest-toad",
    "group": "amphibian",
    "emoji": "🐸",
    "scientific": "Incilius melanochlorus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Wet Forest Toad",
      "es": "Sapo de bosque húmedo"
    },
    "summary": {
      "en": "A dark brown toad with sharp ridges on its head. It walks slowly on the forest floor at night.",
      "es": "Un sapo café oscuro con crestas marcadas en la cabeza. Camina despacio por el suelo del bosque de noche."
    },
    "where": {
      "en": "Wet forests on the Caribbean slope, from the lowlands to the middle mountains.",
      "es": "Bosques húmedos de la vertiente caribe, desde las tierras bajas hasta las montañas medias."
    },
    "threats": {
      "en": "It isn't in danger, but it needs wet forest.",
      "es": "No está en peligro, pero necesita bosque húmedo."
    },
    "help": {
      "en": [
        "Protect wet forests.",
        "Keep dogs away from toads.",
        "Never collect toads."
      ],
      "es": [
        "Protege los bosques húmedos.",
        "Mantén a los perros lejos de los sapos.",
        "Nunca recolectes sapos."
      ]
    },
    "funFact": {
      "en": "It lives only in Costa Rica and nearby areas of Nicaragua and Panama.",
      "es": "Vive solo en Costa Rica y zonas cercanas de Nicaragua y Panamá."
    },
    "wiki": "Incilius_melanochlorus"
  },
  {
    "id": "reventazon-shadowdamsel",
    "group": "insect",
    "emoji": "🧚",
    "scientific": "Palaemnema reventazoni",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Reventazón Shadowdamsel",
      "es": "Caballito del Diablo del Reventazón"
    },
    "summary": {
      "en": "A slender damselfly found only in Costa Rica.",
      "es": "Un caballito del diablo delgado que solo existe en Costa Rica."
    },
    "where": {
      "en": "Forest streams near the Reventazón River.",
      "es": "Quebradas de bosque cerca del río Reventazón."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Shadowdamsels perch quietly on twigs in the shady forest near streams.",
      "es": "Se posan quietos en ramitas, en la sombra del bosque cerca de las quebradas."
    },
    "wiki": "Palaemnema_reventazoni",
    "photo": {
      "url": "https://collections.nmnh.si.edu/media/?i=16417997&h=2000",
      "large": "https://collections.nmnh.si.edu/media/?i=16417997&h=2000",
      "author": "Picturae",
      "license": "CC0",
      "page": "https://www.gbif.org/occurrence/1319414033",
      "source": "GBIF",
      "cardOk": true
    }
  },
  {
    "id": "chiriquita-shadowdamsel",
    "group": "insect",
    "emoji": "🧚",
    "scientific": "Palaemnema chiriquita",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Chiriquita Shadowdamsel",
      "es": "Caballito del Diablo Chiriquita"
    },
    "summary": {
      "en": "A delicate damselfly found only in Costa Rica.",
      "es": "Un caballito del diablo delicado que solo existe en Costa Rica."
    },
    "where": {
      "en": "Lowland forest streams.",
      "es": "Quebradas de bosques bajos."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Males curl their long bodies like a snake when someone holds them.",
      "es": "Los machos enroscan su cuerpo largo como una serpiente cuando alguien los sostiene."
    },
    "wiki": "Palaemnema_chiriquita",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/65431540/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/65431540/large.jpg",
      "author": "Dennis Paulson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/65431540",
      "source": "iNaturalist",
      "cardOk": true
    }
  },
  {
    "id": "black-backed-shadowdamsel",
    "group": "insect",
    "emoji": "🧚",
    "scientific": "Palaemnema melanota",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Black-backed Shadowdamsel",
      "es": "Caballito del Diablo de Lomo Negro"
    },
    "summary": {
      "en": "A dark-backed damselfly of shady forest streams.",
      "es": "Un caballito del diablo de lomo oscuro de las quebradas sombreadas."
    },
    "where": {
      "en": "Shady forest streams.",
      "es": "Quebradas sombreadas del bosque."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Damselflies fold their wings when resting; dragonflies keep them open.",
      "es": "Los caballitos del diablo doblan las alas al descansar; las libélulas las dejan abiertas."
    },
    "wiki": "Palaemnema_melanota",
    "photo": {
      "url": "https://sfg.taxonworks.org/s/lact62",
      "large": "https://sfg.taxonworks.org/s/lact62",
      "author": "GBIF",
      "license": "CC BY",
      "page": "https://www.gbif.org/occurrence/5937809194",
      "source": "GBIF",
      "cardOk": true
    }
  },
  {
    "id": "cacao-shadowdamsel",
    "group": "insect",
    "emoji": "🧚",
    "scientific": "Palaemnema baltodanoi",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Cacao Shadowdamsel",
      "es": "Caballito del Diablo de Cacao"
    },
    "summary": {
      "en": "A rare damselfly of northern Costa Rica's forest streams.",
      "es": "Un caballito del diablo raro de las quebradas del norte de Costa Rica."
    },
    "where": {
      "en": "Forest streams in northern Costa Rica.",
      "es": "Quebradas de bosque del norte de Costa Rica."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Damselfly babies (nymphs) live underwater for months before they can fly.",
      "es": "Las crías (ninfas) viven bajo el agua por meses antes de poder volar."
    },
    "wiki": "Palaemnema_baltodanoi",
    "photo": {
      "url": "https://data.nhm.ac.uk/media/0c7c2472-e4bc-45e5-a40c-72cd69b3f6c3",
      "large": "https://data.nhm.ac.uk/media/0c7c2472-e4bc-45e5-a40c-72cd69b3f6c3",
      "author": "The Trustees of the Natural History Museum, London",
      "license": "CC BY",
      "page": "https://www.gbif.org/occurrence/2350456509",
      "source": "GBIF",
      "cardOk": true
    }
  },
  {
    "id": "limon-knobtail",
    "group": "insect",
    "emoji": "🐉",
    "scientific": "Epigomphus houghtoni",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Limón Knobtail",
      "es": "Libélula de Limón"
    },
    "summary": {
      "en": "A dragonfly known from just one specimen ever collected, in Limón.",
      "es": "Una libélula conocida por un solo ejemplar, recolectado en Limón."
    },
    "where": {
      "en": "Near Siquirres, in Limón Province.",
      "es": "Cerca de Siquirres, en la provincia de Limón."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Scientists hope to find it again in the forests around Siquirres.",
      "es": "Los científicos esperan volver a encontrarla en los bosques de Siquirres."
    },
    "wiki": "Epigomphus_houghtoni",
    "photo": {
      "url": "https://data.nhm.ac.uk/media/bd478703-00de-4ca6-828c-7da5fd1579be",
      "large": "https://data.nhm.ac.uk/media/bd478703-00de-4ca6-828c-7da5fd1579be",
      "author": "The Trustees of the Natural History Museum, London",
      "license": "CC BY",
      "page": "https://www.gbif.org/occurrence/2350455736",
      "source": "GBIF",
      "cardOk": true
    }
  },
  {
    "id": "horned-knobtail",
    "group": "insect",
    "emoji": "🐉",
    "scientific": "Epigomphus corniculatus",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Horned Knobtail",
      "es": "Libélula Cornuda"
    },
    "summary": {
      "en": "A dragonfly whose females have a pair of tiny 'horns' on their heads.",
      "es": "Una libélula cuyas hembras tienen dos 'cuernitos' en la cabeza."
    },
    "where": {
      "en": "Rainforest streams in Limón.",
      "es": "Quebradas del bosque lluvioso en Limón."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Only Costa Rica's knobtails have females with these little horns.",
      "es": "Solo las hembras de estas libélulas de Costa Rica tienen esos cuernitos."
    },
    "wiki": "Epigomphus_corniculatus",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "volcano-knobtail",
    "group": "insect",
    "emoji": "🐉",
    "scientific": "Epigomphus echeverrii",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Volcano Knobtail",
      "es": "Libélula del Volcán"
    },
    "summary": {
      "en": "A dragonfly of lowland rainforest streams.",
      "es": "Una libélula de las quebradas del bosque lluvioso bajo."
    },
    "where": {
      "en": "Streams in Guanacaste and San José.",
      "es": "Quebradas de Guanacaste y San José."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "It's named after a rancher who donated his land to Guanacaste National Park.",
      "es": "Lleva el nombre de un ganadero que donó su tierra al Parque Nacional Guanacaste."
    },
    "wiki": "Epigomphus_echeverrii",
    "photo": {
      "url": "https://collections.nmnh.si.edu/media/?i=16314958&h=2000",
      "large": "https://collections.nmnh.si.edu/media/?i=16314958&h=2000",
      "author": "Picturae",
      "license": "CC0",
      "page": "https://www.gbif.org/occurrence/1321324235",
      "source": "GBIF",
      "cardOk": true
    }
  },
  {
    "id": "cartago-knobtail",
    "group": "insect",
    "emoji": "🐉",
    "scientific": "Epigomphus verticicornis",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Cartago Knobtail",
      "es": "Libélula de Cartago"
    },
    "summary": {
      "en": "A dragonfly found only in Costa Rica.",
      "es": "Una libélula que solo existe en Costa Rica."
    },
    "where": {
      "en": "Forest streams.",
      "es": "Quebradas de bosque."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Dragonflies can see in almost every direction at once.",
      "es": "Las libélulas pueden ver casi en todas las direcciones al mismo tiempo."
    },
    "wiki": "Epigomphus_verticicornis",
    "photo": {
      "url": "https://collections.nmnh.si.edu/media/?i=16386312&h=2000",
      "large": "https://collections.nmnh.si.edu/media/?i=16386312&h=2000",
      "author": "Picturae",
      "license": "CC0",
      "page": "https://www.gbif.org/occurrence/1319059739",
      "source": "GBIF",
      "cardOk": true
    }
  },
  {
    "id": "tico-knobtail",
    "group": "insect",
    "emoji": "🐉",
    "scientific": "Epigomphus subsimilis",
    "status": "EN",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Tico Knobtail",
      "es": "Libélula Tica"
    },
    "summary": {
      "en": "A rare dragonfly found only in Costa Rica.",
      "es": "Una libélula rara que solo existe en Costa Rica."
    },
    "where": {
      "en": "Forest streams.",
      "es": "Quebradas de bosque."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Dragonflies are ancient: their relatives flew long before the dinosaurs!",
      "es": "¡Las libélulas son antiguas: sus parientes volaban mucho antes que los dinosaurios!"
    },
    "wiki": "Epigomphus_subsimilis",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "wagners-knobtail",
    "group": "insect",
    "emoji": "🐉",
    "scientific": "Epigomphus wagneri",
    "status": "CR",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Wagner's Knobtail",
      "es": "Libélula de Wagner"
    },
    "summary": {
      "en": "A dragonfly last seen in 2010. It may already be extinct.",
      "es": "Una libélula vista por última vez en 2010. Puede que ya esté extinta."
    },
    "where": {
      "en": "Forest streams of Costa Rica.",
      "es": "Quebradas de bosque de Costa Rica."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Scientists only gave it a name in 2017, years after it was last seen.",
      "es": "Los científicos le pusieron nombre en 2017, años después de verla por última vez."
    },
    "wiki": "Epigomphus_wagneri",
    "photo": null,
    "photoWanted": true
  },
  {
    "id": "helicopter-damselfly",
    "group": "insect",
    "emoji": "🧚",
    "scientific": "Megaloprepus caerulatus",
    "status": "LC",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Giant Helicopter Damselfly",
      "es": "Caballito del Diablo Gigante"
    },
    "summary": {
      "en": "One of the biggest damselflies in the world, with blue-and-white wing tips.",
      "es": "Uno de los caballitos del diablo más grandes del mundo, con puntas de alas azules y blancas."
    },
    "where": {
      "en": "Rainforests like Corcovado and La Selva.",
      "es": "Bosques lluviosos como Corcovado y La Selva."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Its slow, spinning wingbeats make it look like a tiny helicopter.",
      "es": "Su aleteo lento y giratorio lo hace parecer un helicóptero diminuto."
    },
    "wiki": "Megaloprepus_caerulatus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/394439028/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/394439028/large.jpeg",
      "author": "Cricket Raspet",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/394439028",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "blue-morpho",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Morpho helenor",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Blue Morpho",
      "es": "Morfo Azul"
    },
    "summary": {
      "en": "A big butterfly with shining electric-blue wings.",
      "es": "Una mariposa grande con alas azul eléctrico brillante."
    },
    "where": {
      "en": "Forests all over the country.",
      "es": "Bosques de todo el país."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "Its wings have no blue color in them: tiny scales bounce light to make the blue!",
      "es": "Sus alas no tienen color azul: ¡escamas diminutas reflejan la luz y crean el azul!"
    },
    "wiki": "Morpho_helenor",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/489504411/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/489504411/large.jpg",
      "author": "Irene",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/489504411",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "glasswing",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Greta oto",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Glasswing Butterfly",
      "es": "Mariposa de Alas de Cristal"
    },
    "summary": {
      "en": "A butterfly with see-through wings, like glass.",
      "es": "Una mariposa con alas transparentes, como de vidrio."
    },
    "where": {
      "en": "Mountain and middle-elevation forests.",
      "es": "Bosques de montaña y de altura media."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "Predators look right through its clear wings!",
      "es": "¡Los depredadores ven a través de sus alas transparentes!"
    },
    "wiki": "Greta_oto",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/26210878/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/26210878/large.jpeg",
      "author": "Roger Rittmaster",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/26210878",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "owl-butterfly",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Caligo atreus",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Owl Butterfly",
      "es": "Mariposa Búho"
    },
    "summary": {
      "en": "A huge butterfly with big eyespots that look like an owl's eyes.",
      "es": "Una mariposa enorme con grandes 'ojos' que parecen los de un búho."
    },
    "where": {
      "en": "Rainforests and banana farms.",
      "es": "Bosques lluviosos y bananales."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "It flies mostly at dawn and dusk.",
      "es": "Vuela sobre todo al amanecer y al atardecer."
    },
    "wiki": "Caligo_atreus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/363916058/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/363916058/large.jpeg",
      "author": "Viktor",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/363916058",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "eighty-eight-butterfly",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Diaethria astala",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Eighty-eight Butterfly",
      "es": "Mariposa 88"
    },
    "summary": {
      "en": "A small butterfly with the number '88' on its wings!",
      "es": "¡Una mariposa pequeña con el número '88' en las alas!"
    },
    "where": {
      "en": "Forests and gardens.",
      "es": "Bosques y jardines."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "Look closely: the pattern under its wings looks like '88'.",
      "es": "Mira de cerca: el dibujo debajo de sus alas parece un '88'."
    },
    "wiki": "Diaethria_astala",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/524311010/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/524311010/large.jpg",
      "author": "Andrey Loria",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/524311010",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "postman-butterfly",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Heliconius erato",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Postman Butterfly",
      "es": "Mariposa Cartero"
    },
    "summary": {
      "en": "A black butterfly with bright red bands.",
      "es": "Una mariposa negra con bandas rojas brillantes."
    },
    "where": {
      "en": "Forests and gardens of the lowlands.",
      "es": "Bosques y jardines de las tierras bajas."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "It eats pollen as well as nectar, which helps it live for months.",
      "es": "Come polen además de néctar, y eso le ayuda a vivir por meses."
    },
    "wiki": "Heliconius_erato",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/596633122/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/596633122/large.jpg",
      "author": "Aubin NORMAND",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/596633122",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "zebra-longwing",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Heliconius charithonia",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Zebra Longwing",
      "es": "Mariposa Cebra"
    },
    "summary": {
      "en": "A long-winged butterfly striped black and yellow, like a zebra.",
      "es": "Una mariposa de alas largas con rayas negras y amarillas, como una cebra."
    },
    "where": {
      "en": "Forest edges and gardens.",
      "es": "Orillas de bosque y jardines."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "At night, groups sleep together on the same branch.",
      "es": "De noche, duermen en grupo en la misma rama."
    },
    "wiki": "Heliconius_charithonia",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/567937199/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/567937199/large.jpg",
      "author": "Pat Hall",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/567937199",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "sara-longwing",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Heliconius sara",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Sara Longwing",
      "es": "Mariposa Sara"
    },
    "summary": {
      "en": "A black butterfly with shiny blue and white bands.",
      "es": "Una mariposa negra con bandas azules brillantes y blancas."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "Females lay their eggs in groups on passion-vine leaves.",
      "es": "Las hembras ponen sus huevos en grupo sobre hojas de granadilla."
    },
    "wiki": "Heliconius_sara",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/709392948/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/709392948/large.jpg",
      "author": "Amber M. King",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/709392948",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "tiger-longwing",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Heliconius hecale",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Tiger Longwing",
      "es": "Mariposa Tigre"
    },
    "summary": {
      "en": "An orange, black and yellow butterfly.",
      "es": "Una mariposa anaranjada, negra y amarilla."
    },
    "where": {
      "en": "Forests and gardens.",
      "es": "Bosques y jardines."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "Its bright colors warn birds that it tastes bad.",
      "es": "Sus colores brillantes avisan a las aves que sabe feo."
    },
    "wiki": "Heliconius_hecale",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/39188082/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/39188082/large.jpeg",
      "author": "amantedarmanin",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/39188082",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "doris-longwing",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Heliconius doris",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Doris Longwing",
      "es": "Mariposa Doris"
    },
    "summary": {
      "en": "A butterfly that can have red, blue or green markings.",
      "es": "Una mariposa que puede tener marcas rojas, azules o verdes."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "The same species comes in different colors!",
      "es": "¡La misma especie viene en colores diferentes!"
    },
    "wiki": "Heliconius_doris",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/179198741/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/179198741/large.jpg",
      "author": "Laurel Meredyk",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/179198741",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "julia-butterfly",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Dryas iulia",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Julia Butterfly",
      "es": "Mariposa Julia"
    },
    "summary": {
      "en": "A bright orange butterfly, common in gardens.",
      "es": "Una mariposa anaranjada brillante, común en los jardines."
    },
    "where": {
      "en": "Gardens and forest edges all over the country.",
      "es": "Jardines y orillas de bosque de todo el país."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "Sometimes it drinks the tears of turtles and caimans to get salt!",
      "es": "¡A veces toma las lágrimas de tortugas y caimanes para conseguir sal!"
    },
    "wiki": "Dryas_iulia",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/411655169/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/411655169/large.jpg",
      "author": "cello caruso-turiello",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/411655169",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "malachite-butterfly",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Siproeta stelenes",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Malachite Butterfly",
      "es": "Mariposa Malaquita"
    },
    "summary": {
      "en": "A butterfly with green see-through panels on black wings.",
      "es": "Una mariposa con ventanitas verdes transparentes en alas negras."
    },
    "where": {
      "en": "Forest edges and gardens.",
      "es": "Orillas de bosque y jardines."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "It's named after malachite, a green stone.",
      "es": "Su nombre viene de la malaquita, una piedra verde."
    },
    "wiki": "Siproeta_stelenes",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/8538352/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/8538352/large.jpeg",
      "author": "Toby",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/8538352",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "rusty-tipped-page",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Siproeta epaphus",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Rusty-tipped Page",
      "es": "Mariposa Paje"
    },
    "summary": {
      "en": "A dark butterfly with a white band and rusty-orange wing tips.",
      "es": "Una mariposa oscura con una banda blanca y puntas de alas color óxido."
    },
    "where": {
      "en": "Mountain forests and gardens.",
      "es": "Bosques de montaña y jardines."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "It loves cool mountain forests and gardens.",
      "es": "Le encantan los bosques y jardines frescos de montaña."
    },
    "wiki": "Siproeta_epaphus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/263489784/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/263489784/large.jpg",
      "author": "Carrie Seltzer",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/263489784",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "banded-peacock",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Anartia fatima",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Banded Peacock",
      "es": "Mariposa Pavo Real"
    },
    "summary": {
      "en": "A brown butterfly with a cream band, very common in fields.",
      "es": "Una mariposa café con una banda color crema, muy común en los potreros."
    },
    "where": {
      "en": "Fields, gardens and roadsides.",
      "es": "Potreros, jardines y orillas de caminos."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "It's one of the most common butterflies in Costa Rica.",
      "es": "Es una de las mariposas más comunes de Costa Rica."
    },
    "wiki": "Anartia_fatima",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/464909514/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/464909514/large.jpg",
      "author": "Annette Herz",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/464909514",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "thoas-swallowtail",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Papilio thoas",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Thoas Swallowtail",
      "es": "Mariposa Cola de Golondrina"
    },
    "summary": {
      "en": "A large yellow-and-black butterfly with 'tails' on its wings.",
      "es": "Una mariposa grande, amarilla y negra, con 'colitas' en las alas."
    },
    "where": {
      "en": "Forests and citrus farms.",
      "es": "Bosques y fincas de cítricos."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "Its caterpillar looks like bird poop so nothing wants to eat it!",
      "es": "¡Su oruga parece popó de pájaro para que nadie se la quiera comer!"
    },
    "wiki": "Papilio_thoas",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/405293144/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/405293144/large.jpeg",
      "author": "Alison Westwood",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/405293144",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "cattleheart",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Parides iphidamas",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Iphidamas Cattleheart",
      "es": "Mariposa Corazón de Ganado"
    },
    "summary": {
      "en": "A black butterfly with pink-red spots.",
      "es": "Una mariposa negra con manchas rosadas y rojas."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "Its caterpillars eat toxic plants, so the butterfly is toxic too.",
      "es": "Sus orugas comen plantas tóxicas, así que la mariposa también es tóxica."
    },
    "wiki": "Parides_iphidamas",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/225902363/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/225902363/large.jpg",
      "author": "Irene",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/225902363",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "cloudless-sulphur",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Phoebis sennae",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Cloudless Sulphur",
      "es": "Mariposa Azufre"
    },
    "summary": {
      "en": "A bright lemon-yellow butterfly.",
      "es": "Una mariposa amarillo limón brillante."
    },
    "where": {
      "en": "Open areas, gardens and roadsides.",
      "es": "Zonas abiertas, jardines y orillas de caminos."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "Sometimes large numbers migrate together across the country.",
      "es": "A veces muchísimas migran juntas por el país."
    },
    "wiki": "Phoebis_sennae",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/203295659/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/203295659/large.jpg",
      "author": "Luke Padon",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/203295659",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "blue-frosted-banner",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Catonephele numilia",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Blue-frosted Banner",
      "es": "Mariposa Estandarte"
    },
    "summary": {
      "en": "Males are black with bright orange spots; females look totally different.",
      "es": "Los machos son negros con manchas anaranjadas; las hembras se ven totalmente diferentes."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Pesticides and loss of the plants its caterpillars eat.",
      "es": "Los plaguicidas y la pérdida de las plantas que comen sus orugas."
    },
    "help": {
      "en": [
        "Plant native flowers and host plants for caterpillars.",
        "Avoid pesticides in gardens.",
        "Never buy framed butterflies caught in the wild."
      ],
      "es": [
        "Siembra flores nativas y plantas para orugas.",
        "Evita los plaguicidas en los jardines.",
        "Nunca compres mariposas enmarcadas capturadas en la naturaleza."
      ]
    },
    "funFact": {
      "en": "Males and females look so different that people once thought they were two species.",
      "es": "Machos y hembras son tan distintos que antes se creía que eran dos especies."
    },
    "wiki": "Catonephele_numilia",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/587091669/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/587091669/large.jpg",
      "author": "Benjamin ZELVELDER",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/587091669",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "green-banded-urania",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Urania fulgens",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Green-banded Urania",
      "es": "Polilla Urania"
    },
    "summary": {
      "en": "A day-flying moth with shimmering green bands, often mistaken for a butterfly.",
      "es": "Una polilla que vuela de día, con bandas verdes brillantes; muchos la confunden con una mariposa."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Bright lights at night, pesticides and forest loss.",
      "es": "Las luces fuertes de noche, los plaguicidas y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Turn off outdoor lights you don't need.",
        "Avoid pesticides.",
        "Plant native trees."
      ],
      "es": [
        "Apaga las luces de afuera que no necesites.",
        "Evita los plaguicidas.",
        "Siembra árboles nativos."
      ]
    },
    "funFact": {
      "en": "Sometimes millions migrate together across Central America.",
      "es": "A veces millones migran juntas por Centroamérica."
    },
    "wiki": "Urania_fulgens",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/110801057/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/110801057/large.jpg",
      "author": "lallen",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/110801057",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "black-witch-moth",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Ascalapha odorata",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Black Witch Moth",
      "es": "Mariposa Bruja"
    },
    "summary": {
      "en": "One of the biggest moths in the Americas, dark brown with zigzag patterns.",
      "es": "Una de las polillas más grandes de América, café oscuro con dibujos en zigzag."
    },
    "where": {
      "en": "All over the country.",
      "es": "En todo el país."
    },
    "threats": {
      "en": "Bright lights at night, pesticides and forest loss.",
      "es": "Las luces fuertes de noche, los plaguicidas y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Turn off outdoor lights you don't need.",
        "Avoid pesticides.",
        "Plant native trees."
      ],
      "es": [
        "Apaga las luces de afuera que no necesites.",
        "Evita los plaguicidas.",
        "Siembra árboles nativos."
      ]
    },
    "funFact": {
      "en": "Its wings can be about 15 cm across.",
      "es": "Sus alas pueden medir unos 15 cm de punta a punta."
    },
    "wiki": "Ascalapha_odorata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/40044342/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/40044342/large.jpg",
      "author": "Andrew Meeds",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/40044342",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "rothschildia-silk-moth",
    "group": "insect",
    "emoji": "🦋",
    "scientific": "Rothschildia lebeau",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Rothschildia Silk Moth",
      "es": "Polilla de Seda"
    },
    "summary": {
      "en": "A big silk moth with see-through 'windows' on its wings.",
      "es": "Una polilla de seda grande con 'ventanitas' transparentes en las alas."
    },
    "where": {
      "en": "Dry and moist forests.",
      "es": "Bosques secos y húmedos."
    },
    "threats": {
      "en": "Bright lights at night, pesticides and forest loss.",
      "es": "Las luces fuertes de noche, los plaguicidas y la pérdida de bosque."
    },
    "help": {
      "en": [
        "Turn off outdoor lights you don't need.",
        "Avoid pesticides.",
        "Plant native trees."
      ],
      "es": [
        "Apaga las luces de afuera que no necesites.",
        "Evita los plaguicidas.",
        "Siembra árboles nativos."
      ]
    },
    "funFact": {
      "en": "Adults don't eat at all: they live only a few days.",
      "es": "Los adultos no comen nada: solo viven unos pocos días."
    },
    "wiki": "Rothschildia_lebeau",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/58232421/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/58232421/large.jpg",
      "author": "Arthur de Jesús Chavarría Pérez",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/58232421",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "leafcutter-ant",
    "group": "insect",
    "emoji": "🐜",
    "scientific": "Atta cephalotes",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Leafcutter Ant",
      "es": "Zompopa"
    },
    "summary": {
      "en": "Ants that carry pieces of leaves in long lines across the forest.",
      "es": "Hormigas que cargan pedazos de hojas en largas filas por el bosque."
    },
    "where": {
      "en": "Forests, farms and gardens.",
      "es": "Bosques, fincas y jardines."
    },
    "threats": {
      "en": "Forest loss.",
      "es": "La pérdida de bosque."
    },
    "help": {
      "en": [
        "Watch them from a distance: let them work!",
        "Support forest protection.",
        "Learn how insects keep forests healthy."
      ],
      "es": [
        "Obsérvalas a distancia: ¡déjalas trabajar!",
        "Apoya la protección de los bosques.",
        "Aprende cómo los insectos mantienen sanos los bosques."
      ]
    },
    "funFact": {
      "en": "They don't eat the leaves: they use them to grow a fungus garden for food!",
      "es": "No se comen las hojas: ¡las usan para cultivar un hongo que les sirve de comida!"
    },
    "wiki": "Atta_cephalotes",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/457361557/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/457361557/large.jpg",
      "author": "portioid",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/457361557",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "bullet-ant",
    "group": "insect",
    "emoji": "🐜",
    "scientific": "Paraponera clavata",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Bullet Ant",
      "es": "Bala"
    },
    "summary": {
      "en": "A giant black ant with one of the most painful stings of any insect.",
      "es": "Una hormiga negra gigante con uno de los piquetes más dolorosos de los insectos."
    },
    "where": {
      "en": "Lowland rainforests.",
      "es": "Bosques lluviosos bajos."
    },
    "threats": {
      "en": "Forest loss.",
      "es": "La pérdida de bosque."
    },
    "help": {
      "en": [
        "Watch them from a distance: let them work!",
        "Support forest protection.",
        "Learn how insects keep forests healthy."
      ],
      "es": [
        "Obsérvalas a distancia: ¡déjalas trabajar!",
        "Apoya la protección de los bosques.",
        "Aprende cómo los insectos mantienen sanos los bosques."
      ]
    },
    "funFact": {
      "en": "Its sting is said to feel like being hit by a bullet!",
      "es": "¡Dicen que su piquete se siente como un balazo!"
    },
    "wiki": "Paraponera_clavata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/269410794/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/269410794/large.jpeg",
      "author": "Christina S. Baer",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/269410794",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "army-ant",
    "group": "insect",
    "emoji": "🐜",
    "scientific": "Eciton burchellii",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Army Ant",
      "es": "Hormiga Arriera"
    },
    "summary": {
      "en": "Ants that march in huge swarms, hunting insects across the forest floor.",
      "es": "Hormigas que marchan en enjambres enormes, cazando insectos en el suelo del bosque."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Forest loss.",
      "es": "La pérdida de bosque."
    },
    "help": {
      "en": [
        "Watch them from a distance: let them work!",
        "Support forest protection.",
        "Learn how insects keep forests healthy."
      ],
      "es": [
        "Obsérvalas a distancia: ¡déjalas trabajar!",
        "Apoya la protección de los bosques.",
        "Aprende cómo los insectos mantienen sanos los bosques."
      ]
    },
    "funFact": {
      "en": "They build living nests out of their own bodies!",
      "es": "¡Construyen nidos vivos con sus propios cuerpos!"
    },
    "wiki": "Eciton_burchellii",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/289703356/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/289703356/large.jpg",
      "author": "Luke Padon",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/289703356",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "acacia-ant",
    "group": "insect",
    "emoji": "🐜",
    "scientific": "Pseudomyrmex spinicola",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Acacia Ant",
      "es": "Hormiga del Cornizuelo"
    },
    "summary": {
      "en": "Ants that live inside the hollow thorns of acacia trees and protect them.",
      "es": "Hormigas que viven dentro de las espinas huecas del cornizuelo y lo protegen."
    },
    "where": {
      "en": "Dry forests of Guanacaste.",
      "es": "Bosques secos de Guanacaste."
    },
    "threats": {
      "en": "Forest loss.",
      "es": "La pérdida de bosque."
    },
    "help": {
      "en": [
        "Watch them from a distance: let them work!",
        "Support forest protection.",
        "Learn how insects keep forests healthy."
      ],
      "es": [
        "Obsérvalas a distancia: ¡déjalas trabajar!",
        "Apoya la protección de los bosques.",
        "Aprende cómo los insectos mantienen sanos los bosques."
      ]
    },
    "funFact": {
      "en": "The tree gives them a home and food; the ants fight off animals that eat its leaves.",
      "es": "El árbol les da casa y comida; las hormigas atacan a los animales que se comen sus hojas."
    },
    "wiki": "Pseudomyrmex_spinicola",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/8538421/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/8538421/large.jpeg",
      "author": "Toby",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/8538421",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "mariola-bee",
    "group": "insect",
    "emoji": "🐝",
    "scientific": "Tetragonisca angustula",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Mariola Stingless Bee",
      "es": "Abeja Mariola"
    },
    "summary": {
      "en": "A tiny stingless bee that makes delicious, prized honey.",
      "es": "Una abejita sin aguijón que hace una miel deliciosa y muy apreciada."
    },
    "where": {
      "en": "Forests, farms and even city walls.",
      "es": "Bosques, fincas y hasta paredes en la ciudad."
    },
    "threats": {
      "en": "Pesticides and loss of forest and flowers.",
      "es": "Los plaguicidas y la pérdida de bosques y flores."
    },
    "help": {
      "en": [
        "Never spray poison on bee nests: call a beekeeper.",
        "Plant flowers for bees.",
        "Support stingless-bee keepers (meliponicultura)."
      ],
      "es": [
        "Nunca fumigues nidos de abejas: llama a un apicultor.",
        "Siembra flores para las abejas.",
        "Apoya a quienes crían abejas sin aguijón (meliponicultura)."
      ]
    },
    "funFact": {
      "en": "Guard bees stand at the nest's little wax tube entrance, like doormen.",
      "es": "Abejas guardianas vigilan la entrada de cera del nido, como porteras."
    },
    "wiki": "Tetragonisca_angustula",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/155349314/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/155349314/large.jpg",
      "author": "Federico Figueroa Cabezas",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/155349314",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "orchid-bee",
    "group": "insect",
    "emoji": "🐝",
    "scientific": "Eulaema meriana",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Orchid Bee",
      "es": "Abeja de las Orquídeas"
    },
    "summary": {
      "en": "A big, fuzzy bee that helps pollinate orchids.",
      "es": "Una abeja grande y peluda que ayuda a polinizar orquídeas."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Pesticides and loss of forest and flowers.",
      "es": "Los plaguicidas y la pérdida de bosques y flores."
    },
    "help": {
      "en": [
        "Never spray poison on bee nests: call a beekeeper.",
        "Plant flowers for bees.",
        "Support stingless-bee keepers (meliponicultura)."
      ],
      "es": [
        "Nunca fumigues nidos de abejas: llama a un apicultor.",
        "Siembra flores para las abejas.",
        "Apoya a quienes crían abejas sin aguijón (meliponicultura)."
      ]
    },
    "funFact": {
      "en": "Males collect perfumes from orchids to attract females!",
      "es": "¡Los machos recogen perfumes de las orquídeas para atraer a las hembras!"
    },
    "wiki": "Eulaema_meriana",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/634807959/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/634807959/large.jpg",
      "author": "Buckelkopfcichlide",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/634807959",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "hercules-beetle",
    "group": "insect",
    "emoji": "🪲",
    "scientific": "Dynastes hercules",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Hercules Beetle",
      "es": "Escarabajo Hércules"
    },
    "summary": {
      "en": "One of the longest beetles in the world, with a giant horn.",
      "es": "Uno de los escarabajos más largos del mundo, con un cuerno gigante."
    },
    "where": {
      "en": "Mountain and lowland forests.",
      "es": "Bosques de montaña y bajura."
    },
    "threats": {
      "en": "Forest loss, and people who catch them to sell.",
      "es": "La pérdida de bosque y las personas que los capturan para venderlos."
    },
    "help": {
      "en": [
        "Never buy dried beetles or insect souvenirs.",
        "Leave fallen logs in the forest: they are beetle nurseries.",
        "Turn off outdoor lights at night."
      ],
      "es": [
        "Nunca compres escarabajos secos ni recuerdos hechos con insectos.",
        "Deja los troncos caídos en el bosque: son guarderías de escarabajos.",
        "Apaga las luces de afuera por la noche."
      ]
    },
    "funFact": {
      "en": "It's one of the strongest animals for its size.",
      "es": "Es uno de los animales más fuertes para su tamaño."
    },
    "wiki": "Dynastes_hercules",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/683717360/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/683717360/large.jpg",
      "author": "Joey Santore",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/683717360",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "elephant-beetle",
    "group": "insect",
    "emoji": "🪲",
    "scientific": "Megasoma elephas",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Elephant Beetle",
      "es": "Escarabajo Elefante"
    },
    "summary": {
      "en": "A huge, fuzzy beetle with a horn like an elephant's trunk.",
      "es": "Un escarabajo enorme y peludito con un cuerno como trompa de elefante."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Forest loss, and people who catch them to sell.",
      "es": "La pérdida de bosque y las personas que los capturan para venderlos."
    },
    "help": {
      "en": [
        "Never buy dried beetles or insect souvenirs.",
        "Leave fallen logs in the forest: they are beetle nurseries.",
        "Turn off outdoor lights at night."
      ],
      "es": [
        "Nunca compres escarabajos secos ni recuerdos hechos con insectos.",
        "Deja los troncos caídos en el bosque: son guarderías de escarabajos.",
        "Apaga las luces de afuera por la noche."
      ]
    },
    "funFact": {
      "en": "Males use their horns to wrestle other males.",
      "es": "Los machos usan sus cuernos para luchar con otros machos."
    },
    "wiki": "Megasoma_elephas",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/253802381/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/253802381/large.jpg",
      "author": "Rob Foster",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/253802381",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "golden-scarab",
    "group": "insect",
    "emoji": "🪲",
    "scientific": "Chrysina resplendens",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Golden Jewel Scarab",
      "es": "Escarabajo Dorado"
    },
    "summary": {
      "en": "A beetle that shines like real gold!",
      "es": "¡Un escarabajo que brilla como oro de verdad!"
    },
    "where": {
      "en": "Cloud forests.",
      "es": "Bosques nubosos."
    },
    "threats": {
      "en": "Forest loss, and people who catch them to sell.",
      "es": "La pérdida de bosque y las personas que los capturan para venderlos."
    },
    "help": {
      "en": [
        "Never buy dried beetles or insect souvenirs.",
        "Leave fallen logs in the forest: they are beetle nurseries.",
        "Turn off outdoor lights at night."
      ],
      "es": [
        "Nunca compres escarabajos secos ni recuerdos hechos con insectos.",
        "Deja los troncos caídos en el bosque: son guarderías de escarabajos.",
        "Apaga las luces de afuera por la noche."
      ]
    },
    "funFact": {
      "en": "Its shell reflects light like a mirror, which may confuse predators.",
      "es": "Su caparazón refleja la luz como un espejo, y eso puede confundir a los depredadores."
    },
    "wiki": "Chrysina_resplendens",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/662809628/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/662809628/large.jpg",
      "author": "Pat Hall",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/662809628",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "harlequin-beetle",
    "group": "insect",
    "emoji": "🪲",
    "scientific": "Acrocinus longimanus",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Harlequin Beetle",
      "es": "Arlequín"
    },
    "summary": {
      "en": "A colorful beetle with super long front legs.",
      "es": "Un escarabajo colorido con patas delanteras larguísimas."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Forest loss, and people who catch them to sell.",
      "es": "La pérdida de bosque y las personas que los capturan para venderlos."
    },
    "help": {
      "en": [
        "Never buy dried beetles or insect souvenirs.",
        "Leave fallen logs in the forest: they are beetle nurseries.",
        "Turn off outdoor lights at night."
      ],
      "es": [
        "Nunca compres escarabajos secos ni recuerdos hechos con insectos.",
        "Deja los troncos caídos en el bosque: son guarderías de escarabajos.",
        "Apaga las luces de afuera por la noche."
      ]
    },
    "funFact": {
      "en": "Tiny pseudoscorpions ride on its back to travel between trees!",
      "es": "¡Pseudoescorpiones diminutos viajan en su espalda de árbol en árbol!"
    },
    "wiki": "Acrocinus_longimanus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/510251071/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/510251071/large.jpg",
      "author": "Benjamin ZELVELDER",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/510251071",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "peanut-head-bug",
    "group": "insect",
    "emoji": "🐞",
    "scientific": "Fulgora laternaria",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Peanut-head Bug",
      "es": "Machaca"
    },
    "summary": {
      "en": "A bug with a head shaped like a peanut and big eyespots on its wings.",
      "es": "Un insecto con la cabeza en forma de maní y grandes 'ojos' en las alas."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Pesticides and habitat loss.",
      "es": "Los plaguicidas y la pérdida de hábitat."
    },
    "help": {
      "en": [
        "Avoid pesticides.",
        "Leave wild insects in the wild.",
        "Plant native plants."
      ],
      "es": [
        "Evita los plaguicidas.",
        "Deja a los insectos silvestres en la naturaleza.",
        "Siembra plantas nativas."
      ]
    },
    "funFact": {
      "en": "Some people believe its bite is deadly, but it's actually harmless!",
      "es": "Hay quien cree que su picadura es mortal, ¡pero en realidad es inofensiva!"
    },
    "wiki": "Fulgora_laternaria",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/29856922/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/29856922/large.jpg",
      "author": "J Straka",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/29856922",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "thorn-bug",
    "group": "insect",
    "emoji": "🐞",
    "scientific": "Umbonia crassicornis",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Thorn Bug",
      "es": "Insecto Espina"
    },
    "summary": {
      "en": "A small bug shaped exactly like a thorn on a branch.",
      "es": "Un insecto pequeño con forma de espina en una rama."
    },
    "where": {
      "en": "Trees and bushes.",
      "es": "Árboles y arbustos."
    },
    "threats": {
      "en": "Pesticides and habitat loss.",
      "es": "Los plaguicidas y la pérdida de hábitat."
    },
    "help": {
      "en": [
        "Avoid pesticides.",
        "Leave wild insects in the wild.",
        "Plant native plants."
      ],
      "es": [
        "Evita los plaguicidas.",
        "Deja a los insectos silvestres en la naturaleza.",
        "Siembra plantas nativas."
      ]
    },
    "funFact": {
      "en": "Mothers guard their eggs and babies.",
      "es": "Las mamás cuidan sus huevos y sus crías."
    },
    "wiki": "Umbonia_crassicornis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/536227994/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/536227994/large.jpg",
      "author": "Anthony Mora Aguilar",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/536227994",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "emerald-cicada",
    "group": "insect",
    "emoji": "🐞",
    "scientific": "Zammara smaragdina",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Emerald Cicada",
      "es": "Chicharra Esmeralda"
    },
    "summary": {
      "en": "A bright green cicada with a loud song.",
      "es": "Una chicharra verde brillante con un canto fuerte."
    },
    "where": {
      "en": "Forests.",
      "es": "Bosques."
    },
    "threats": {
      "en": "Pesticides and habitat loss.",
      "es": "Los plaguicidas y la pérdida de hábitat."
    },
    "help": {
      "en": [
        "Avoid pesticides.",
        "Leave wild insects in the wild.",
        "Plant native plants."
      ],
      "es": [
        "Evita los plaguicidas.",
        "Deja a los insectos silvestres en la naturaleza.",
        "Siembra plantas nativas."
      ]
    },
    "funFact": {
      "en": "Cicadas live underground as babies for a long time before coming out to sing.",
      "es": "Las chicharras pasan mucho tiempo bajo tierra de pequeñas antes de salir a cantar."
    },
    "wiki": "Zammara_smaragdina",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/269409865/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/269409865/large.jpeg",
      "author": "Christina S. Baer",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/269409865",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "glowing-click-beetle",
    "group": "insect",
    "emoji": "🪲",
    "scientific": "Pyrophorus noctilucus",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Glowing Click Beetle",
      "es": "Cucuyo"
    },
    "summary": {
      "en": "A beetle with two glowing green lights on its back.",
      "es": "Un escarabajo con dos lucecitas verdes en la espalda."
    },
    "where": {
      "en": "Forests and fields at night.",
      "es": "Bosques y potreros de noche."
    },
    "threats": {
      "en": "Forest loss, and people who catch them to sell.",
      "es": "La pérdida de bosque y las personas que los capturan para venderlos."
    },
    "help": {
      "en": [
        "Never buy dried beetles or insect souvenirs.",
        "Leave fallen logs in the forest: they are beetle nurseries.",
        "Turn off outdoor lights at night."
      ],
      "es": [
        "Nunca compres escarabajos secos ni recuerdos hechos con insectos.",
        "Deja los troncos caídos en el bosque: son guarderías de escarabajos.",
        "Apaga las luces de afuera por la noche."
      ]
    },
    "funFact": {
      "en": "If it lands on its back, it flips into the air with a loud 'click'.",
      "es": "Si cae de espaldas, salta al aire con un fuerte 'clic'."
    },
    "wiki": "Pyrophorus_noctilucus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/266614878/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/266614878/large.jpg",
      "author": "Martin Genner",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/266614878",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "nasute-termite",
    "group": "insect",
    "emoji": "🐜",
    "scientific": "Nasutitermes corniger",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Nasute Termite",
      "es": "Comején"
    },
    "summary": {
      "en": "Termites that build big, dark nests on tree trunks.",
      "es": "Comejenes que construyen nidos grandes y oscuros en los troncos."
    },
    "where": {
      "en": "Forests and farms.",
      "es": "Bosques y fincas."
    },
    "threats": {
      "en": "Forest loss.",
      "es": "La pérdida de bosque."
    },
    "help": {
      "en": [
        "Watch them from a distance: let them work!",
        "Support forest protection.",
        "Learn how insects keep forests healthy."
      ],
      "es": [
        "Obsérvalas a distancia: ¡déjalas trabajar!",
        "Apoya la protección de los bosques.",
        "Aprende cómo los insectos mantienen sanos los bosques."
      ]
    },
    "funFact": {
      "en": "Soldiers spray sticky glue from a nozzle on their heads!",
      "es": "¡Los soldados disparan un pegamento desde una boquilla en la cabeza!"
    },
    "wiki": "Nasutitermes_corniger",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/621199944/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/621199944/large.jpg",
      "author": "John Brew",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/621199944",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "leaf-mantis",
    "group": "insect",
    "emoji": "🦗",
    "scientific": "Choeradodis rhombicollis",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Leaf Mantis",
      "es": "Mantis Hoja"
    },
    "summary": {
      "en": "A praying mantis with a wide, leaf-shaped shield over its body.",
      "es": "Una mantis con un escudo ancho en forma de hoja sobre su cuerpo."
    },
    "where": {
      "en": "Rainforests.",
      "es": "Bosques lluviosos."
    },
    "threats": {
      "en": "Pesticides and habitat loss.",
      "es": "Los plaguicidas y la pérdida de hábitat."
    },
    "help": {
      "en": [
        "Avoid pesticides.",
        "Leave wild insects in the wild.",
        "Plant native plants."
      ],
      "es": [
        "Evita los plaguicidas.",
        "Deja a los insectos silvestres en la naturaleza.",
        "Siembra plantas nativas."
      ]
    },
    "funFact": {
      "en": "It looks so much like a leaf that insects walk right up to it.",
      "es": "Se parece tanto a una hoja que los insectos caminan directo hacia ella."
    },
    "wiki": "Choeradodis_rhombicollis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/190665221/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/190665221/large.jpeg",
      "author": "Daniel Linzbauer",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/190665221",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "giant-cockroach",
    "group": "insect",
    "emoji": "🪳",
    "scientific": "Blaberus giganteus",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Giant Cockroach",
      "es": "Cucaracha Gigante"
    },
    "summary": {
      "en": "One of the biggest cockroaches in the world, living in caves and hollow trees.",
      "es": "Una de las cucarachas más grandes del mundo; vive en cuevas y árboles huecos."
    },
    "where": {
      "en": "Caves and hollow trees in the forest.",
      "es": "Cuevas y árboles huecos del bosque."
    },
    "threats": {
      "en": "Pesticides and habitat loss.",
      "es": "Los plaguicidas y la pérdida de hábitat."
    },
    "help": {
      "en": [
        "Avoid pesticides.",
        "Leave wild insects in the wild.",
        "Plant native plants."
      ],
      "es": [
        "Evita los plaguicidas.",
        "Deja a los insectos silvestres en la naturaleza.",
        "Siembra plantas nativas."
      ]
    },
    "funFact": {
      "en": "Wild cockroaches like this one recycle dead leaves and wood.",
      "es": "Las cucarachas silvestres como esta reciclan hojas y madera muertas."
    },
    "wiki": "Blaberus_giganteus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/459917548/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/459917548/large.jpeg",
      "author": "Andreas Manz",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/459917548",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "giant-grasshopper",
    "group": "insect",
    "emoji": "🦗",
    "scientific": "Tropidacris cristata",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": false,
    "name": {
      "en": "Giant Grasshopper",
      "es": "Saltamontes Gigante"
    },
    "summary": {
      "en": "One of the biggest grasshoppers in the world, with colorful wings.",
      "es": "Uno de los saltamontes más grandes del mundo, con alas de colores."
    },
    "where": {
      "en": "Lowland forests.",
      "es": "Bosques bajos."
    },
    "threats": {
      "en": "Pesticides and habitat loss.",
      "es": "Los plaguicidas y la pérdida de hábitat."
    },
    "help": {
      "en": [
        "Avoid pesticides.",
        "Leave wild insects in the wild.",
        "Plant native plants."
      ],
      "es": [
        "Evita los plaguicidas.",
        "Deja a los insectos silvestres en la naturaleza.",
        "Siembra plantas nativas."
      ]
    },
    "funFact": {
      "en": "Its colorful wings flash when it flies, to surprise predators.",
      "es": "Sus alas de colores destellan al volar para sorprender a los depredadores."
    },
    "wiki": "Tropidacris_cristata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/376492281/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/376492281/large.jpg",
      "author": "Arden Hoover",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/376492281",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "dobsonfly",
    "group": "insect",
    "emoji": "🦟",
    "scientific": "Corydalus luteus",
    "status": "NE",
    "checked": "2026-11-21",
    "needsCheck": true,
    "name": {
      "en": "Dobsonfly",
      "es": "Mosca Dobson"
    },
    "summary": {
      "en": "A big insect; males have huge curved jaws.",
      "es": "Un insecto grande; los machos tienen mandíbulas enormes y curvas."
    },
    "where": {
      "en": "Near clean streams.",
      "es": "Cerca de quebradas limpias."
    },
    "threats": {
      "en": "Polluted or dammed streams and cutting the forest along rivers.",
      "es": "Las quebradas contaminadas o represadas y la tala del bosque a la orilla de los ríos."
    },
    "help": {
      "en": [
        "Keep streams and rivers clean.",
        "Protect the forest along riverbanks.",
        "Don't use pesticides near water."
      ],
      "es": [
        "Mantén limpias las quebradas y los ríos.",
        "Protege el bosque a la orilla de los ríos.",
        "No uses plaguicidas cerca del agua."
      ]
    },
    "funFact": {
      "en": "Its babies live in clean streams, so finding them means the water is healthy!",
      "es": "Sus crías viven en quebradas limpias: ¡encontrarlas significa que el agua está sana!"
    },
    "wiki": "Corydalus_luteus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/270209084/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/270209084/large.jpeg",
      "author": "Christina S. Baer",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/270209084",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "scalloped-hammerhead",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Sphyrna lewini",
    "status": "CR",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Scalloped Hammerhead Shark",
      "es": "Tiburón Martillo Común"
    },
    "summary": {
      "en": "A shark with a wide, hammer-shaped head. Around Cocos Island, hundreds of them swim together in huge schools.",
      "es": "Un tiburón con la cabeza ancha en forma de martillo. Alrededor de la Isla del Coco, cientos de ellos nadan juntos en enormes cardúmenes."
    },
    "where": {
      "en": "Cocos Island and the open Pacific. Young sharks grow up in calm bays like Golfo Dulce.",
      "es": "La Isla del Coco y el océano Pacífico abierto. Las crías crecen en bahías tranquilas como el Golfo Dulce."
    },
    "threats": {
      "en": "Fishing for their fins and getting caught by accident in fishing lines and nets.",
      "es": "La pesca para quitarles las aletas y quedar atrapados por accidente en líneas y redes de pesca."
    },
    "help": {
      "en": [
        "Never buy shark fin soup or shark products.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas like Cocos Island."
      ],
      "es": [
        "Nunca compres sopa de aleta de tiburón ni productos de tiburón.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas como la Isla del Coco."
      ]
    },
    "funFact": {
      "en": "Its wide head works like a metal detector: it senses the tiny electric signals of animals hiding in the sand.",
      "es": "Su cabeza ancha funciona como un detector de metales: siente las pequeñas señales eléctricas de los animales escondidos en la arena."
    },
    "wiki": "Scalloped_hammerhead",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/426052125/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/426052125/large.jpeg",
      "author": "mikazilla",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/426052125",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "great-hammerhead",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Sphyrna mokarran",
    "status": "CR",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Great Hammerhead Shark",
      "es": "Gran Tiburón Martillo"
    },
    "summary": {
      "en": "The biggest of all hammerhead sharks. It can grow up to about 6 m long and has a tall, curved back fin.",
      "es": "El más grande de todos los tiburones martillo. Puede medir hasta unos 6 m de largo y tiene una aleta dorsal alta y curva."
    },
    "where": {
      "en": "Warm coasts and open sea on both the Caribbean and Pacific sides of Costa Rica, but it is rare.",
      "es": "Costas cálidas y mar abierto, tanto en el Caribe como en el Pacífico de Costa Rica, pero es raro."
    },
    "threats": {
      "en": "Fishing for its fins, and being caught by accident. It gets stressed easily and often dies even if it is released.",
      "es": "La pesca para quitarle las aletas y quedar atrapado por accidente. Se estresa fácilmente y muchas veces muere aunque lo liberen."
    },
    "help": {
      "en": [
        "Never buy shark fin soup or shark products.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas like Cocos Island."
      ],
      "es": [
        "Nunca compres sopa de aleta de tiburón ni productos de tiburón.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas como la Isla del Coco."
      ]
    },
    "funFact": {
      "en": "Its favorite food is stingrays. It uses its hammer-shaped head to pin them down on the sea floor!",
      "es": "Su comida favorita son las rayas. ¡Usa su cabeza de martillo para sujetarlas contra el fondo del mar!"
    },
    "wiki": "Great_hammerhead",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/353767237/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/353767237/large.jpg",
      "author": "Robin White",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/353767237",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "oceanic-whitetip",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Carcharhinus longimanus",
    "status": "CR",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Oceanic Whitetip Shark",
      "es": "Tiburón Punta Blanca Oceánico"
    },
    "summary": {
      "en": "A shark of the deep blue open ocean, with very long, rounded fins that have white tips.",
      "es": "Un tiburón del océano abierto y profundo, con aletas muy largas y redondeadas que tienen las puntas blancas."
    },
    "where": {
      "en": "Far from shore, in the open Pacific and Caribbean waters around Costa Rica.",
      "es": "Lejos de la costa, en mar abierto del Pacífico y el Caribe alrededor de Costa Rica."
    },
    "threats": {
      "en": "Its big fins are wanted for shark fin soup, and many are caught by tuna fishing boats. It has disappeared from much of the ocean.",
      "es": "Sus aletas grandes son muy buscadas para la sopa de aleta de tiburón, y muchos caen en barcos que pescan atún. Ha desaparecido de gran parte del océano."
    },
    "help": {
      "en": [
        "Never buy shark fin soup or shark products.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas like Cocos Island."
      ],
      "es": [
        "Nunca compres sopa de aleta de tiburón ni productos de tiburón.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas como la Isla del Coco."
      ]
    },
    "funFact": {
      "en": "It often swims along with pilot whales, maybe because the whales help it find squid to eat.",
      "es": "A menudo nada junto a ballenas piloto, tal vez porque las ballenas le ayudan a encontrar calamares para comer."
    },
    "wiki": "Oceanic_whitetip_shark",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/334402814/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/334402814/large.jpg",
      "author": "Daniel Benák",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/334402814",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "whale-shark",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Rhincodon typus",
    "status": "EN",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Whale Shark",
      "es": "Tiburón Ballena"
    },
    "summary": {
      "en": "The biggest fish in the world. It can be longer than a school bus, but it eats tiny plankton and is gentle with divers.",
      "es": "El pez más grande del mundo. Puede ser más largo que un bus escolar, pero come plancton diminuto y es tranquilo con los buzos."
    },
    "where": {
      "en": "Open Pacific waters, Cocos Island, Caño Island and the Gulf of Papagayo.",
      "es": "Aguas abiertas del Pacífico, la Isla del Coco, la Isla del Caño y el Golfo de Papagayo."
    },
    "threats": {
      "en": "Being hit by boats, caught in fishing nets, and hunted in some countries.",
      "es": "Los choques con barcos, quedar atrapado en redes de pesca y la cacería en algunos países."
    },
    "help": {
      "en": [
        "Never touch or ride a whale shark when you swim near one.",
        "Ask boat captains to go slowly where whale sharks live.",
        "Choose seafood from responsible fisheries."
      ],
      "es": [
        "Nunca toques ni te montes en un tiburón ballena si nadas cerca de uno.",
        "Pide a los capitanes que vayan despacio donde viven tiburones ballena.",
        "Escoge mariscos de pesca responsable."
      ]
    },
    "funFact": {
      "en": "Every whale shark has its own pattern of white spots, like a fingerprint. Scientists use photos of the spots to tell them apart!",
      "es": "Cada tiburón ballena tiene su propio dibujo de manchas blancas, como una huella digital. ¡Los científicos usan fotos de las manchas para reconocerlos!"
    },
    "wiki": "Whale_shark",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/90242284/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/90242284/large.jpg",
      "author": "Shaunak Modi",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/90242284",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "pelagic-thresher",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Alopias pelagicus",
    "status": "EN",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Pelagic Thresher Shark",
      "es": "Tiburón Zorro Pelágico"
    },
    "summary": {
      "en": "A shark whose tail fin is almost as long as the rest of its body. It uses it like a whip to stun small fish.",
      "es": "Un tiburón con la aleta de la cola casi tan larga como el resto de su cuerpo. La usa como un látigo para aturdir peces pequeños."
    },
    "where": {
      "en": "The open Pacific Ocean and the waters around Cocos Island.",
      "es": "El océano Pacífico abierto y las aguas alrededor de la Isla del Coco."
    },
    "threats": {
      "en": "Too much fishing. It has very few babies, so its numbers recover very slowly.",
      "es": "La pesca excesiva. Tiene muy pocas crías, así que su población se recupera muy despacio."
    },
    "help": {
      "en": [
        "Never buy shark fin soup or shark products.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas like Cocos Island."
      ],
      "es": [
        "Nunca compres sopa de aleta de tiburón ni productos de tiburón.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas como la Isla del Coco."
      ]
    },
    "funFact": {
      "en": "It slaps its tail so fast that it can stun several fish at once, then it turns around and eats them.",
      "es": "Golpea con la cola tan rápido que puede aturdir varios peces a la vez, y luego se da la vuelta para comérselos."
    },
    "wiki": "Pelagic_thresher",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/18597692/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/18597692/large.jpeg",
      "author": "cstobie",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/18597692",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "pacific-nurse-shark",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Ginglymostoma unami",
    "status": "EN",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Pacific Nurse Shark",
      "es": "Tiburón Gata del Pacífico"
    },
    "summary": {
      "en": "A slow, calm shark that rests on the sandy sea floor during the day and hunts at night. Scientists only named it as a new species in 2015.",
      "es": "Un tiburón lento y tranquilo que descansa en el fondo arenoso durante el día y caza de noche. Los científicos lo nombraron como especie nueva apenas en 2015."
    },
    "where": {
      "en": "Rocky reefs and sandy bays of the Pacific coast, like the dive sites near Playa del Coco in Guanacaste.",
      "es": "Arrecifes rocosos y bahías arenosas de la costa del Pacífico, como los sitios de buceo cerca de Playa del Coco en Guanacaste."
    },
    "threats": {
      "en": "Fishing nets and lines near the coast. It has disappeared from many places where it used to be common.",
      "es": "Las redes y líneas de pesca cerca de la costa. Ha desaparecido de muchos lugares donde antes era común."
    },
    "help": {
      "en": [
        "Never buy shark fin soup or shark products.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas like Cocos Island."
      ],
      "es": [
        "Nunca compres sopa de aleta de tiburón ni productos de tiburón.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas como la Isla del Coco."
      ]
    },
    "funFact": {
      "en": "The marine parks of Costa Rica and Panama may be one of the last safe places for this shark.",
      "es": "Los parques marinos de Costa Rica y Panamá podrían ser uno de los últimos lugares seguros para este tiburón."
    },
    "wiki": "Pacific_nurse_shark",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/595155982/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/595155982/large.jpg",
      "author": "Toby Rowland",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/595155982",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "bull-shark",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Carcharhinus leucas",
    "status": "VU",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Bull Shark",
      "es": "Tiburón Toro"
    },
    "summary": {
      "en": "A strong, heavy shark that can live in both salt water and fresh water. It can even swim far up rivers!",
      "es": "Un tiburón fuerte y robusto que puede vivir en agua salada y en agua dulce. ¡Hasta puede nadar río arriba!"
    },
    "where": {
      "en": "Both coasts. The Bat Islands in Guanacaste are famous for big bull sharks, and some swim up the San Juan River.",
      "es": "Ambas costas. Las Islas Murciélago en Guanacaste son famosas por sus grandes tiburones toro, y algunos suben por el río San Juan."
    },
    "threats": {
      "en": "Fishing, and the loss of river mouths and mangroves where young sharks grow up.",
      "es": "La pesca y la pérdida de las desembocaduras de los ríos y los manglares donde crecen las crías."
    },
    "help": {
      "en": [
        "Never buy shark fin soup or shark products.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas like Cocos Island."
      ],
      "es": [
        "Nunca compres sopa de aleta de tiburón ni productos de tiburón.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas como la Isla del Coco."
      ]
    },
    "funFact": {
      "en": "Its body can control how much salt it keeps inside, which lets it travel from the sea into lakes and rivers.",
      "es": "Su cuerpo puede controlar cuánta sal guarda adentro, y eso le permite viajar del mar a lagos y ríos."
    },
    "wiki": "Bull_shark",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/243409228/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/243409228/large.jpg",
      "author": "Daniel Benák",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/243409228",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "silky-shark",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Carcharhinus falciformis",
    "status": "VU",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Silky Shark",
      "es": "Tiburón Sedoso"
    },
    "summary": {
      "en": "A sleek open-ocean shark named for its skin, which feels smooth like silk.",
      "es": "Un tiburón esbelto de mar abierto, llamado así por su piel, que se siente suave como la seda."
    },
    "where": {
      "en": "The open Pacific, especially around Cocos Island and floating objects far from shore.",
      "es": "El Pacífico abierto, sobre todo alrededor de la Isla del Coco y de objetos que flotan lejos de la costa."
    },
    "threats": {
      "en": "Many are caught by accident by boats fishing for tuna, and others are caught for their fins.",
      "es": "Muchos caen por accidente en barcos que pescan atún, y otros son pescados por sus aletas."
    },
    "help": {
      "en": [
        "Never buy shark fin soup or shark products.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas like Cocos Island."
      ],
      "es": [
        "Nunca compres sopa de aleta de tiburón ni productos de tiburón.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas como la Isla del Coco."
      ]
    },
    "funFact": {
      "en": "Shark skin is covered with tiny tooth-like scales. The silky shark's are so small that its skin feels smooth.",
      "es": "La piel de los tiburones está cubierta de escamas diminutas parecidas a dientes. Las del tiburón sedoso son tan pequeñas que su piel se siente lisa."
    },
    "wiki": "Silky_shark",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/170832075/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/170832075/large.jpeg",
      "author": "José Francisco Colorado-Dapa",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/170832075",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "whitetip-reef-shark",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Triaenodon obesus",
    "status": "VU",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Whitetip Reef Shark",
      "es": "Tiburón Punta Blanca de Arrecife"
    },
    "summary": {
      "en": "A slim reef shark with white tips on its fins. During the day it often rests in caves, and at night it hunts in groups.",
      "es": "Un tiburón de arrecife delgado con las puntas de las aletas blancas. De día suele descansar en cuevas y de noche caza en grupo."
    },
    "where": {
      "en": "Rocky reefs at Cocos Island and Caño Island.",
      "es": "Arrecifes rocosos de la Isla del Coco y la Isla del Caño."
    },
    "threats": {
      "en": "Fishing on reefs. It stays close to home, so a reef can lose all its sharks if fishing isn't controlled.",
      "es": "La pesca en los arrecifes. Se queda cerca de su casa, así que un arrecife puede perder todos sus tiburones si la pesca no se controla."
    },
    "help": {
      "en": [
        "Never buy shark fin soup or shark products.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas like Cocos Island."
      ],
      "es": [
        "Nunca compres sopa de aleta de tiburón ni productos de tiburón.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas como la Isla del Coco."
      ]
    },
    "funFact": {
      "en": "Unlike many sharks, it can lie still on the bottom and pump water over its gills to breathe.",
      "es": "A diferencia de muchos tiburones, puede quedarse quieto en el fondo y bombear agua por sus branquias para respirar."
    },
    "wiki": "Whitetip_reef_shark",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/311107122/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/311107122/large.jpeg",
      "author": "Ben Jobson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/311107122",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "tiger-shark",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Galeocerdo cuvier",
    "status": "NT",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Tiger Shark",
      "es": "Tiburón Tigre"
    },
    "summary": {
      "en": "A big shark with dark stripes on its sides, like a tiger. The stripes fade as it grows older.",
      "es": "Un tiburón grande con rayas oscuras en los costados, como un tigre. Las rayas se desvanecen a medida que envejece."
    },
    "where": {
      "en": "Warm waters on both coasts, and around Cocos Island.",
      "es": "Aguas cálidas en ambas costas y alrededor de la Isla del Coco."
    },
    "threats": {
      "en": "Fishing for its fins, liver oil and meat.",
      "es": "La pesca por sus aletas, el aceite de su hígado y su carne."
    },
    "help": {
      "en": [
        "Never buy shark fin soup or shark products.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas like Cocos Island."
      ],
      "es": [
        "Nunca compres sopa de aleta de tiburón ni productos de tiburón.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas como la Isla del Coco."
      ]
    },
    "funFact": {
      "en": "It eats almost anything: fish, sea turtles, birds, and sometimes even trash. Its teeth can cut through turtle shells!",
      "es": "Come casi de todo: peces, tortugas marinas, aves, y a veces hasta basura. ¡Sus dientes pueden cortar caparazones de tortuga!"
    },
    "wiki": "Tiger_shark",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/587546933/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/587546933/large.jpg",
      "author": "Jay Brasher",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/587546933",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "giant-manta-ray",
    "group": "sea",
    "emoji": "🛸",
    "scientific": "Mobula birostris",
    "status": "EN",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Giant Oceanic Manta Ray",
      "es": "Mantarraya Gigante"
    },
    "summary": {
      "en": "The biggest ray in the world. Its 'wings' can be up to about 7 m (23 ft) wide, and it eats tiny plankton.",
      "es": "La raya más grande del mundo. Sus 'alas' pueden medir hasta unos 7 m de ancho, y come plancton diminuto."
    },
    "where": {
      "en": "The open Pacific, Cocos Island and the Bat Islands in Guanacaste.",
      "es": "El Pacífico abierto, la Isla del Coco y las Islas Murciélago en Guanacaste."
    },
    "threats": {
      "en": "Fishing nets, and people who catch them for their gill plates, which are sold in some countries.",
      "es": "Las redes de pesca y la gente que las captura por sus branquias, que se venden en algunos países."
    },
    "help": {
      "en": [
        "Never touch a manta: it can damage the slime that protects its skin.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas."
      ],
      "es": [
        "Nunca toques una manta: puedes dañar la baba que protege su piel.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Mantas have one of the biggest brains of any fish, and they visit 'cleaning stations' where small fish clean their skin.",
      "es": "Las mantas tienen uno de los cerebros más grandes de todos los peces, y visitan 'estaciones de limpieza' donde pececitos les limpian la piel."
    },
    "wiki": "Giant_oceanic_manta_ray",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/594917798/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/594917798/large.jpg",
      "author": "Victor E. Chocho",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/594917798",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "spotted-eagle-ray",
    "group": "sea",
    "emoji": "🛸",
    "scientific": "Aetobatus narinari",
    "status": "EN",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Spotted Eagle Ray",
      "es": "Raya Águila Moteada"
    },
    "summary": {
      "en": "A graceful ray with a dark back covered in bright white spots. It 'flies' through the water like an eagle.",
      "es": "Una raya elegante con la espalda oscura llena de manchas blancas brillantes. 'Vuela' por el agua como un águila."
    },
    "where": {
      "en": "Reefs and sandy shallows of the Caribbean coast. A very close cousin lives on the Pacific side.",
      "es": "Arrecifes y bajos arenosos de la costa del Caribe. Una prima muy cercana vive en el lado del Pacífico."
    },
    "threats": {
      "en": "Fishing nets and lines, and fishing for its meat.",
      "es": "Las redes y líneas de pesca, y la pesca por su carne."
    },
    "help": {
      "en": [
        "Shuffle your feet when you walk in shallow water, so rays can swim away safely.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas."
      ],
      "es": [
        "Arrastra los pies al caminar en aguas poco profundas, para que las rayas se alejen sin peligro.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "It has flat teeth like a nutcracker that crush clams and snails, and it digs for them with its duck-like snout.",
      "es": "Tiene dientes planos como un cascanueces que trituran almejas y caracoles, y los busca escarbando con su hocico de pato."
    },
    "wiki": "Spotted_eagle_ray",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/490576649/medium.png",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/490576649/large.png",
      "author": "Robbie",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/490576649",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "munks-devil-ray",
    "group": "sea",
    "emoji": "🛸",
    "scientific": "Mobula munkiana",
    "status": "VU",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Munk's Devil Ray",
      "es": "Manta Diablo de Munk"
    },
    "summary": {
      "en": "A small manta-like ray that leaps high out of the water and lands with a big belly-flop!",
      "es": "Una raya pequeña parecida a una manta que salta muy alto fuera del agua y cae con un gran panzazo."
    },
    "where": {
      "en": "The Pacific coast, especially the Gulf of Papagayo, where big groups gather.",
      "es": "La costa del Pacífico, sobre todo el Golfo de Papagayo, donde se juntan grandes grupos."
    },
    "threats": {
      "en": "Being caught in fishing nets, especially near the coast.",
      "es": "Quedar atrapada en redes de pesca, sobre todo cerca de la costa."
    },
    "help": {
      "en": [
        "Shuffle your feet when you walk in shallow water, so rays can swim away safely.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas."
      ],
      "es": [
        "Arrastra los pies al caminar en aguas poco profundas, para que las rayas se alejen sin peligro.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Nobody knows for sure why they jump. It could be to talk to each other, to impress mates, or to shake off parasites.",
      "es": "Nadie sabe con seguridad por qué saltan. Puede ser para comunicarse, para impresionar a su pareja o para quitarse parásitos."
    },
    "wiki": "Munk's_devil_ray",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/619672463/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/619672463/large.jpg",
      "author": "Carter Dorscht",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/619672463",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "pacific-chupare",
    "group": "sea",
    "emoji": "🛸",
    "scientific": "Styracura pacifica",
    "status": "VU",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Pacific Chupare Stingray",
      "es": "Chupare del Pacífico"
    },
    "summary": {
      "en": "A large, round stingray of shallow Pacific waters, with a long tail that has a venomous spine.",
      "es": "Una raya grande y redonda de aguas poco profundas del Pacífico, con una cola larga que tiene una espina venenosa."
    },
    "where": {
      "en": "Soft, sandy and muddy bottoms in shallow water along the Pacific coast and at Cocos Island.",
      "es": "Fondos suaves de arena y lodo en aguas poco profundas de la costa del Pacífico y la Isla del Coco."
    },
    "threats": {
      "en": "Fishing nets near the coast, and damage to shallow coastal habitats.",
      "es": "Las redes de pesca cerca de la costa y el daño a los hábitats costeros poco profundos."
    },
    "help": {
      "en": [
        "Shuffle your feet when you walk in shallow water, so rays can swim away safely.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas."
      ],
      "es": [
        "Arrastra los pies al caminar en aguas poco profundas, para que las rayas se alejen sin peligro.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Its closest relatives are river stingrays from South America, even though it lives in the sea!",
      "es": "¡Sus parientes más cercanos son las rayas de río de Sudamérica, aunque ella vive en el mar!"
    },
    "wiki": "Styracura_pacifica",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/462049443/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/462049443/large.jpg",
      "author": "I. Matthew Acton",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/462049443",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "marble-ray",
    "group": "sea",
    "emoji": "🛸",
    "scientific": "Taeniurops meyeni",
    "status": "VU",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Marble Ray",
      "es": "Raya Marmoleada"
    },
    "summary": {
      "en": "A huge, round stingray with a dark marbled pattern that blends into rocky reefs. It can be more than 1.5 m wide.",
      "es": "Una raya enorme y redonda con un dibujo oscuro como de mármol que se camufla en los arrecifes rocosos. Puede medir más de 1,5 m de ancho."
    },
    "where": {
      "en": "Around Cocos Island, where divers often see it resting on the sand.",
      "es": "Alrededor de la Isla del Coco, donde los buzos la ven a menudo descansando en la arena."
    },
    "threats": {
      "en": "Fishing for big rays in many parts of the world.",
      "es": "La pesca de rayas grandes en muchas partes del mundo."
    },
    "help": {
      "en": [
        "Shuffle your feet when you walk in shallow water, so rays can swim away safely.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas."
      ],
      "es": [
        "Arrastra los pies al caminar en aguas poco profundas, para que las rayas se alejen sin peligro.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Scientists think the marble rays of Cocos and the Galápagos might actually be a separate, still unnamed species!",
      "es": "¡Los científicos creen que las rayas marmoleadas del Coco y Galápagos podrían ser una especie distinta que todavía no tiene nombre!"
    },
    "wiki": "Taeniurops_meyeni",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/58204765/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/58204765/large.jpeg",
      "author": "fede2cr",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/58204765",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "southern-stingray",
    "group": "sea",
    "emoji": "🛸",
    "scientific": "Hypanus americanus",
    "status": "NT",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Southern Stingray",
      "es": "Raya Látigo Americana"
    },
    "summary": {
      "en": "A diamond-shaped stingray that buries itself in the sand of the Caribbean shallows, with only its eyes peeking out.",
      "es": "Una raya con forma de diamante que se entierra en la arena de las aguas poco profundas del Caribe, dejando solo los ojos afuera."
    },
    "where": {
      "en": "Sandy bottoms and seagrass near reefs on the Caribbean coast, like Cahuita.",
      "es": "Fondos arenosos y pastos marinos cerca de los arrecifes del Caribe, como en Cahuita."
    },
    "threats": {
      "en": "Fishing nets and too much fishing near the coast.",
      "es": "Las redes de pesca y la pesca excesiva cerca de la costa."
    },
    "help": {
      "en": [
        "Shuffle your feet when you walk in shallow water, so rays can swim away safely.",
        "Choose seafood from responsible fisheries.",
        "Support marine protected areas."
      ],
      "es": [
        "Arrastra los pies al caminar en aguas poco profundas, para que las rayas se alejen sin peligro.",
        "Escoge mariscos de pesca responsable.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "To find hidden clams and worms, it blows jets of water into the sand to uncover them.",
      "es": "Para encontrar almejas y gusanos escondidos, sopla chorros de agua en la arena para destaparlos."
    },
    "wiki": "Southern_stingray",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/174694329/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/174694329/large.jpeg",
      "author": "er-birds",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/174694329",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "goliath-grouper",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Epinephelus itajara",
    "status": "VU",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Goliath Grouper",
      "es": "Mero Guasa"
    },
    "summary": {
      "en": "A giant reef fish that can grow to about 2.5 m long and weigh around 360 kg (800 pounds).",
      "es": "Un pez gigante de arrecife que puede medir unos 2,5 m de largo y pesar cerca de 360 kg."
    },
    "where": {
      "en": "Reefs, shipwrecks and mangroves of the Caribbean coast. Young ones grow up in mangroves.",
      "es": "Arrecifes, barcos hundidos y manglares de la costa del Caribe. Los jóvenes crecen en los manglares."
    },
    "threats": {
      "en": "It is big, slow and curious, so it was easy to overfish. Cutting mangroves also takes away its nurseries.",
      "es": "Es grande, lento y curioso, así que fue fácil pescarlo de más. La tala de manglares también le quita sus criaderos."
    },
    "help": {
      "en": [
        "Choose seafood from responsible fisheries, and never eat undersized fish.",
        "Practice catch-and-release when you go sportfishing.",
        "Keep plastic and trash out of the ocean."
      ],
      "es": [
        "Escoge mariscos de pesca responsable y nunca comas peces demasiado pequeños.",
        "Practica la pesca de captura y liberación cuando vayas a pescar.",
        "No dejes que el plástico ni la basura lleguen al mar."
      ]
    },
    "funFact": {
      "en": "It makes loud 'BOOM' sounds with its swim bladder that divers can feel in their chest!",
      "es": "¡Hace fuertes sonidos de 'BUM' con su vejiga natatoria que los buzos pueden sentir en el pecho!"
    },
    "wiki": "Atlantic_goliath_grouper",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/562934054/square.gif",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/562934054/square.gif",
      "author": "schneepschnorp",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/562934054",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "pacific-seahorse",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Hippocampus ingens",
    "status": "VU",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Pacific Seahorse",
      "es": "Caballito de Mar del Pacífico"
    },
    "summary": {
      "en": "One of the largest seahorses, up to about 30 cm long. It uses its curly tail to hold on to coral and sea fans.",
      "es": "Uno de los caballitos de mar más grandes, de hasta unos 30 cm. Usa su cola enrollada para sujetarse a corales y abanicos de mar."
    },
    "where": {
      "en": "Rocky reefs, sea fans and seaweed along the Pacific coast.",
      "es": "Arrecifes rocosos, abanicos de mar y algas de la costa del Pacífico."
    },
    "threats": {
      "en": "Shrimp nets that catch them by accident, and being sold dried for traditional medicine and souvenirs.",
      "es": "Las redes de camarón que los atrapan por accidente, y la venta de caballitos secos para medicina tradicional y recuerdos."
    },
    "help": {
      "en": [
        "Never buy dried seahorses or seahorse souvenirs.",
        "Choose shrimp from responsible fisheries.",
        "Never touch seahorses when you snorkel."
      ],
      "es": [
        "Nunca compres caballitos de mar secos ni recuerdos hechos con ellos.",
        "Escoge camarón de pesca responsable.",
        "Nunca toques caballitos de mar cuando hagas snorkel."
      ]
    },
    "funFact": {
      "en": "The dad seahorse carries the eggs in a pouch on his belly, and he gives birth to the babies!",
      "es": "¡El papá caballito de mar lleva los huevos en una bolsa en la panza y es él quien da a luz a las crías!"
    },
    "wiki": "Pacific_seahorse",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/625896004/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/625896004/large.jpg",
      "author": "Eric Klug",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/625896004",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "blue-marlin",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Makaira nigricans",
    "status": "VU",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Blue Marlin",
      "es": "Marlín Azul"
    },
    "summary": {
      "en": "A huge, super fast ocean fish with a long, spear-like bill. Females can grow much bigger than males.",
      "es": "Un pez enorme y súper rápido del océano, con un pico largo como una lanza. Las hembras pueden crecer mucho más que los machos."
    },
    "where": {
      "en": "Deep blue water far offshore in the Pacific and Caribbean.",
      "es": "Aguas azules y profundas lejos de la costa en el Pacífico y el Caribe."
    },
    "threats": {
      "en": "Being caught by long fishing lines set for tuna and swordfish.",
      "es": "Quedar atrapado en largas líneas de pesca puestas para atún y pez espada."
    },
    "help": {
      "en": [
        "Choose seafood from responsible fisheries, and never eat undersized fish.",
        "Practice catch-and-release when you go sportfishing.",
        "Keep plastic and trash out of the ocean."
      ],
      "es": [
        "Escoge mariscos de pesca responsable y nunca comas peces demasiado pequeños.",
        "Practica la pesca de captura y liberación cuando vayas a pescar.",
        "No dejes que el plástico ni la basura lleguen al mar."
      ]
    },
    "funFact": {
      "en": "It slashes through schools of fish with its bill to stun them before eating. Some marlins weigh more than 600 kg!",
      "es": "Atraviesa los cardúmenes golpeando con su pico para aturdir a los peces antes de comerlos. ¡Algunos marlines pesan más de 600 kg!"
    },
    "wiki": "Atlantic_blue_marlin",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/349147818/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/349147818/large.jpeg",
      "author": "Robin Fokker",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/349147818",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "cocos-barnacle-blenny",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Acanthemblemaria atrata",
    "status": "VU",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Cocos Island Barnacle Blenny",
      "es": "Trambollo de Percebe del Coco"
    },
    "summary": {
      "en": "A tiny fish, only about 3 cm long, that lives inside empty barnacle shells. It lives only around Cocos Island.",
      "es": "Un pez diminuto, de solo unos 3 cm, que vive dentro de conchas vacías de percebes. Solo vive alrededor de la Isla del Coco."
    },
    "where": {
      "en": "Rocky reefs around Cocos Island, from shallow water down to about 30 m, and nowhere else on Earth.",
      "es": "Arrecifes rocosos alrededor de la Isla del Coco, desde aguas poco profundas hasta unos 30 m, y en ningún otro lugar del mundo."
    },
    "threats": {
      "en": "Because it lives in only one small place, warmer seas from El Niño or damage to its reefs could hurt the whole species.",
      "es": "Como vive en un solo lugar pequeño, los mares más calientes de El Niño o el daño a sus arrecifes podrían afectar a toda la especie."
    },
    "help": {
      "en": [
        "Never touch or stand on coral when you snorkel or dive.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Never take shells, coral or animals from the reef."
      ],
      "es": [
        "Nunca toques ni te pares sobre el coral cuando hagas snorkel o buceo.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Nunca te lleves conchas, coral ni animales del arrecife."
      ]
    },
    "funFact": {
      "en": "The dad lays claim to a barnacle shell, and the mom lays her eggs on its walls. Then the dad guards them until they hatch.",
      "es": "El papá se adueña de una concha de percebe y la mamá pone los huevos en sus paredes. Luego el papá los cuida hasta que nacen."
    },
    "wiki": "Acanthemblemaria_atrata",
    "photo": {
      "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Acanthemblemaria_atrata.jpg?width=500",
      "large": "https://commons.wikimedia.org/wiki/Special:FilePath/Acanthemblemaria_atrata.jpg?width=1024",
      "author": "D Ross Robertson",
      "license": "Public domain",
      "page": "https://commons.wikimedia.org/wiki/File:Acanthemblemaria_atrata.jpg",
      "source": "Wikimedia Commons",
      "cardOk": true
    }
  },
  {
    "id": "sailfish",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Istiophorus platypterus",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Sailfish",
      "es": "Pez Vela"
    },
    "summary": {
      "en": "Famous for the giant, sail-like fin on its back and for being one of the fastest fish in the ocean.",
      "es": "Famoso por la enorme aleta en forma de vela en su espalda y por ser uno de los peces más rápidos del océano."
    },
    "where": {
      "en": "Warm waters of the Pacific coast, where it is the favorite fish of catch-and-release sportfishing.",
      "es": "Aguas cálidas de la costa del Pacífico, donde es el pez favorito de la pesca deportiva de captura y liberación."
    },
    "threats": {
      "en": "Being caught by commercial fishing boats. Studies show fewer sailfish in Costa Rica's Pacific in recent years.",
      "es": "Quedar atrapado en barcos de pesca comercial. Los estudios muestran menos peces vela en el Pacífico de Costa Rica en los últimos años."
    },
    "help": {
      "en": [
        "Choose seafood from responsible fisheries, and never eat undersized fish.",
        "Practice catch-and-release when you go sportfishing.",
        "Keep plastic and trash out of the ocean."
      ],
      "es": [
        "Escoge mariscos de pesca responsable y nunca comas peces demasiado pequeños.",
        "Practica la pesca de captura y liberación cuando vayas a pescar.",
        "No dejes que el plástico ni la basura lleguen al mar."
      ]
    },
    "funFact": {
      "en": "Sailfish hunt in teams. They raise their sails to herd sardines into a tight ball, then take turns slashing with their bills.",
      "es": "Los peces vela cazan en equipo. Levantan sus velas para arrear sardinas en una bola apretada y luego se turnan para golpear con el pico."
    },
    "wiki": "Sailfish",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/611278924/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/611278924/large.jpg",
      "author": "Kai Murphy",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/611278924",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "yellowfin-tuna",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Thunnus albacares",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Yellowfin Tuna",
      "es": "Atún Aleta Amarilla"
    },
    "summary": {
      "en": "A torpedo-shaped fish with bright yellow fins that travels the ocean in fast schools.",
      "es": "Un pez con forma de torpedo y aletas amarillo brillante que recorre el océano en cardúmenes veloces."
    },
    "where": {
      "en": "The open Pacific Ocean, including the waters around Cocos Island.",
      "es": "El océano Pacífico abierto, incluidas las aguas alrededor de la Isla del Coco."
    },
    "threats": {
      "en": "It is one of the most fished fish in the world, so fishing must be carefully controlled.",
      "es": "Es uno de los peces más pescados del mundo, así que la pesca debe controlarse con cuidado."
    },
    "help": {
      "en": [
        "Choose seafood from responsible fisheries, and never eat undersized fish.",
        "Practice catch-and-release when you go sportfishing.",
        "Keep plastic and trash out of the ocean."
      ],
      "es": [
        "Escoge mariscos de pesca responsable y nunca comas peces demasiado pequeños.",
        "Practica la pesca de captura y liberación cuando vayas a pescar.",
        "No dejes que el plástico ni la basura lleguen al mar."
      ]
    },
    "funFact": {
      "en": "In the eastern Pacific, yellowfin tuna often swim together with dolphins.",
      "es": "En el Pacífico oriental, el atún aleta amarilla suele nadar junto con delfines."
    },
    "wiki": "Yellowfin_tuna",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/62043094/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/62043094/large.jpg",
      "author": "Michel Frisch",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/62043094",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "mahi-mahi",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Coryphaena hippurus",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Mahi-Mahi",
      "es": "Dorado"
    },
    "summary": {
      "en": "A dazzling fish with neon blue, green and gold colors. Its name in Spanish, 'dorado', means golden.",
      "es": "Un pez deslumbrante de colores neón azul, verde y dorado. Por eso en español se llama 'dorado'."
    },
    "where": {
      "en": "Warm open waters of both coasts, often near floating logs and seaweed.",
      "es": "Aguas cálidas y abiertas de ambas costas, a menudo cerca de troncos y algas flotantes."
    },
    "threats": {
      "en": "Lots of fishing, though it grows so fast that its numbers can recover quickly.",
      "es": "Mucha pesca, aunque crece tan rápido que su población se puede recuperar pronto."
    },
    "help": {
      "en": [
        "Choose seafood from responsible fisheries, and never eat undersized fish.",
        "Practice catch-and-release when you go sportfishing.",
        "Keep plastic and trash out of the ocean."
      ],
      "es": [
        "Escoge mariscos de pesca responsable y nunca comas peces demasiado pequeños.",
        "Practica la pesca de captura y liberación cuando vayas a pescar.",
        "No dejes que el plástico ni la basura lleguen al mar."
      ]
    },
    "funFact": {
      "en": "It can change color in seconds, and the males have a tall, square forehead.",
      "es": "Puede cambiar de color en segundos, y los machos tienen la frente alta y cuadrada."
    },
    "wiki": "Mahi-mahi",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/237990889/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/237990889/large.jpeg",
      "author": "Attila Oláh",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/237990889",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "roosterfish",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Nematistius pectoralis",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Roosterfish",
      "es": "Pez Gallo"
    },
    "summary": {
      "en": "A Pacific fish with seven long spines on its back that stand up just like a rooster's comb.",
      "es": "Un pez del Pacífico con siete espinas largas en la espalda que se paran igualito que la cresta de un gallo."
    },
    "where": {
      "en": "Sandy beaches and shallow waters of the Pacific coast.",
      "es": "Playas arenosas y aguas poco profundas de la costa del Pacífico."
    },
    "threats": {
      "en": "Fishing. It is popular with sport fishers, who usually release it.",
      "es": "La pesca. Es muy popular en la pesca deportiva, donde normalmente lo liberan."
    },
    "help": {
      "en": [
        "Choose seafood from responsible fisheries, and never eat undersized fish.",
        "Practice catch-and-release when you go sportfishing.",
        "Keep plastic and trash out of the ocean."
      ],
      "es": [
        "Escoge mariscos de pesca responsable y nunca comas peces demasiado pequeños.",
        "Practica la pesca de captura y liberación cuando vayas a pescar.",
        "No dejes que el plástico ni la basura lleguen al mar."
      ]
    },
    "funFact": {
      "en": "It is the only species in its whole family, and it lives only in the eastern Pacific Ocean.",
      "es": "Es la única especie de toda su familia, y solo vive en el océano Pacífico oriental."
    },
    "wiki": "Roosterfish",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/611277606/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/611277606/large.jpg",
      "author": "Kai Murphy",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/611277606",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "king-angelfish",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Holacanthus passer",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "King Angelfish",
      "es": "Pez Ángel Rey"
    },
    "summary": {
      "en": "A bright blue reef fish with a bold white stripe on its side and a yellow tail.",
      "es": "Un pez de arrecife azul brillante con una franja blanca llamativa en el costado y la cola amarilla."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, Caño Island and Cocos Island.",
      "es": "Arrecifes rocosos de la costa del Pacífico, la Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "Being collected for home aquariums, and damage to reefs.",
      "es": "La captura para acuarios caseros y el daño a los arrecifes."
    },
    "help": {
      "en": [
        "Never touch or stand on coral when you snorkel or dive.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Never take shells, coral or animals from the reef."
      ],
      "es": [
        "Nunca toques ni te pares sobre el coral cuando hagas snorkel o buceo.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Nunca te lleves conchas, coral ni animales del arrecife."
      ]
    },
    "funFact": {
      "en": "Babies look completely different: orange with thin blue stripes. They change colors as they grow up.",
      "es": "Las crías se ven totalmente distintas: anaranjadas con rayitas azules. Cambian de color al crecer."
    },
    "wiki": "King_angelfish",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/458750807/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/458750807/large.jpeg",
      "author": "Matt Berger",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/458750807",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "porcupine-pufferfish",
    "group": "sea",
    "emoji": "🐡",
    "scientific": "Diodon holocanthus",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Porcupine Pufferfish",
      "es": "Pez Erizo"
    },
    "summary": {
      "en": "When it is scared, it gulps water and puffs up into a spiky balloon that predators can't swallow.",
      "es": "Cuando se asusta, traga agua y se infla como un globo lleno de espinas que los depredadores no pueden tragar."
    },
    "where": {
      "en": "Reefs and rocky areas on both coasts and at Cocos Island.",
      "es": "Arrecifes y zonas rocosas de ambas costas y de la Isla del Coco."
    },
    "threats": {
      "en": "Being caught and dried to sell as souvenirs, and damage to reefs.",
      "es": "La captura para secarlos y venderlos como recuerdos, y el daño a los arrecifes."
    },
    "help": {
      "en": [
        "Never buy dried pufferfish souvenirs.",
        "Never try to make a pufferfish puff up: it is very stressful for it.",
        "Keep plastic and trash out of the ocean."
      ],
      "es": [
        "Nunca compres peces erizo secos como recuerdo.",
        "Nunca intentes que un pez erizo se infle: le causa mucho estrés.",
        "No dejes que el plástico ni la basura lleguen al mar."
      ]
    },
    "funFact": {
      "en": "Its teeth are joined into a strong beak that cracks open snails and crabs.",
      "es": "Sus dientes están unidos en un pico fuerte que rompe caracoles y cangrejos."
    },
    "wiki": "Long-spine_porcupinefish",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/590275315/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/590275315/large.jpg",
      "author": "Uma Mezzanotte",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/590275315",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "rainbow-parrotfish",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Scarus guacamaia",
    "status": "NT",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Rainbow Parrotfish",
      "es": "Pez Loro Arcoíris"
    },
    "summary": {
      "en": "The biggest parrotfish in the Atlantic, with green, orange and bronze colors. It uses its beak-like teeth to scrape coral.",
      "es": "El pez loro más grande del Atlántico, de colores verde, anaranjado y bronce. Usa sus dientes en forma de pico para raspar el coral."
    },
    "where": {
      "en": "Caribbean reefs. Young ones grow up in mangroves, like those of Gandoca-Manzanillo.",
      "es": "Arrecifes del Caribe. Los jóvenes crecen en manglares, como los de Gandoca-Manzanillo."
    },
    "threats": {
      "en": "Fishing, and the loss of the mangroves it needs as a baby.",
      "es": "La pesca y la pérdida de los manglares que necesita cuando es pequeño."
    },
    "help": {
      "en": [
        "Never touch or stand on coral when you snorkel or dive.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Never take shells, coral or animals from the reef."
      ],
      "es": [
        "Nunca toques ni te pares sobre el coral cuando hagas snorkel o buceo.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Nunca te lleves conchas, coral ni animales del arrecife."
      ]
    },
    "funFact": {
      "en": "Parrotfish crunch rock and coral and poop out fine white sand. Some of the white sand on Caribbean beaches was made by parrotfish!",
      "es": "Los peces loro trituran roca y coral y hacen popó de arena blanca fina. ¡Parte de la arena blanca de las playas del Caribe la hicieron los peces loro!"
    },
    "wiki": "Rainbow_parrotfish",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/197075557/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/197075557/large.jpg",
      "author": "Pauline Walsh Jacobson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/197075557",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "zebra-moray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Gymnomuraena zebra",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Zebra Moray Eel",
      "es": "Morena Cebra"
    },
    "summary": {
      "en": "A shy eel with black and white stripes, like a zebra, that hides in rocky cracks.",
      "es": "Una morena tímida con rayas negras y blancas, como una cebra, que se esconde en las grietas de las rocas."
    },
    "where": {
      "en": "Rocky reefs at Cocos Island and the southern Pacific coast.",
      "es": "Arrecifes rocosos de la Isla del Coco y la costa del Pacífico Sur."
    },
    "threats": {
      "en": "Damage to reefs and being collected for aquariums.",
      "es": "El daño a los arrecifes y la captura para acuarios."
    },
    "help": {
      "en": [
        "Never touch or stand on coral when you snorkel or dive.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Never take shells, coral or animals from the reef."
      ],
      "es": [
        "Nunca toques ni te pares sobre el coral cuando hagas snorkel o buceo.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Nunca te lleves conchas, coral ni animales del arrecife."
      ]
    },
    "funFact": {
      "en": "Instead of sharp fangs like other morays, it has flat, pebble-like teeth for crushing crabs.",
      "es": "En vez de colmillos filosos como otras morenas, tiene dientes planos como piedritas para triturar cangrejos."
    },
    "wiki": "Zebra_moray",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/458206022/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/458206022/large.jpeg",
      "author": "Lukas Zangl",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/458206022",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "moorish-idol",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Zanclus cornutus",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Moorish Idol",
      "es": "Ídolo Moro"
    },
    "summary": {
      "en": "A striking black, white and yellow fish with a long, flowing fin on its back.",
      "es": "Un pez llamativo negro, blanco y amarillo con una aleta larga y ondulante en la espalda."
    },
    "where": {
      "en": "Rocky and coral reefs of the Pacific coast and Cocos Island.",
      "es": "Arrecifes rocosos y de coral de la costa del Pacífico y la Isla del Coco."
    },
    "threats": {
      "en": "Damage to reefs and being collected for aquariums, where it rarely survives.",
      "es": "El daño a los arrecifes y la captura para acuarios, donde casi nunca sobrevive."
    },
    "help": {
      "en": [
        "Never touch or stand on coral when you snorkel or dive.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Never take shells, coral or animals from the reef."
      ],
      "es": [
        "Nunca toques ni te pares sobre el coral cuando hagas snorkel o buceo.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Nunca te lleves conchas, coral ni animales del arrecife."
      ]
    },
    "funFact": {
      "en": "It lives in reefs all the way from Africa to the Americas, one of the widest homes of any reef fish.",
      "es": "Vive en arrecifes desde África hasta América, uno de los territorios más grandes de cualquier pez de arrecife."
    },
    "wiki": "Moorish_idol",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/399212403/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/399212403/large.jpg",
      "author": "Nick Tobler (Cowturtle)",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/399212403",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "scorpionfish",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Scorpaena plumieri",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Spotted Scorpionfish",
      "es": "Pez Escorpión"
    },
    "summary": {
      "en": "A master of camouflage that looks just like an algae-covered rock, with venomous spines on its back.",
      "es": "Un maestro del camuflaje que parece una roca cubierta de algas, con espinas venenosas en la espalda."
    },
    "where": {
      "en": "Rocky and coral reefs of the Caribbean coast.",
      "es": "Arrecifes rocosos y de coral de la costa del Caribe."
    },
    "threats": {
      "en": "Damage to reefs and pollution.",
      "es": "El daño a los arrecifes y la contaminación."
    },
    "help": {
      "en": [
        "Never touch or stand on coral when you snorkel or dive.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Never take shells, coral or animals from the reef."
      ],
      "es": [
        "Nunca toques ni te pares sobre el coral cuando hagas snorkel o buceo.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Nunca te lleves conchas, coral ni animales del arrecife."
      ]
    },
    "funFact": {
      "en": "It waits perfectly still, then opens its mouth so fast that it sucks in a passing fish in a blink!",
      "es": "Espera perfectamente quieto y luego abre la boca tan rápido que se traga a un pez en un parpadeo."
    },
    "wiki": "Spotted_scorpionfish",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/680510975/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/680510975/large.jpg",
      "author": "Nigel Hoadley",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/680510975",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "yellowhead-jawfish",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Opistognathus aurifrons",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Yellowhead Jawfish",
      "es": "Pez Bocón Cabeza Amarilla"
    },
    "summary": {
      "en": "A small fish with a yellow head that digs a burrow in the sand and peeks its head out.",
      "es": "Un pez pequeño de cabeza amarilla que excava una madriguera en la arena y asoma la cabeza."
    },
    "where": {
      "en": "Sandy and rubble areas near Caribbean reefs.",
      "es": "Zonas de arena y cascajo cerca de los arrecifes del Caribe."
    },
    "threats": {
      "en": "Being collected for aquariums and damage to reefs.",
      "es": "La captura para acuarios y el daño a los arrecifes."
    },
    "help": {
      "en": [
        "Never touch or stand on coral when you snorkel or dive.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Never take shells, coral or animals from the reef."
      ],
      "es": [
        "Nunca toques ni te pares sobre el coral cuando hagas snorkel o buceo.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Nunca te lleves conchas, coral ni animales del arrecife."
      ]
    },
    "funFact": {
      "en": "The dad keeps the eggs safe inside his mouth until they hatch!",
      "es": "¡El papá guarda los huevos dentro de su boca hasta que nacen!"
    },
    "wiki": "Yellowhead_jawfish",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/613491833/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/613491833/large.jpg",
      "author": "Daniel Z",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/613491833",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "staghorn-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Acropora cervicornis",
    "status": "CR",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Staghorn Coral",
      "es": "Coral Cuerno de Ciervo"
    },
    "summary": {
      "en": "A coral that grows in branches that look like deer antlers. It was once one of the main builders of Caribbean reefs.",
      "es": "Un coral que crece en ramas parecidas a los cuernos de un venado. Antes era uno de los principales constructores de los arrecifes del Caribe."
    },
    "where": {
      "en": "Shallow Caribbean reefs, like those of Cahuita.",
      "es": "Arrecifes poco profundos del Caribe, como los de Cahuita."
    },
    "threats": {
      "en": "Coral diseases, warmer seas that cause bleaching, pollution and mud washing in from rivers.",
      "es": "Las enfermedades del coral, los mares más calientes que causan blanqueamiento, la contaminación y el lodo que llega de los ríos."
    },
    "help": {
      "en": [
        "Never touch, break or stand on coral.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Save energy at home: a cooler planet means fewer coral bleaching events."
      ],
      "es": [
        "Nunca toques, quiebres ni te pares sobre el coral.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Ahorra energía en casa: un planeta más fresco significa menos blanqueamiento del coral."
      ]
    },
    "funFact": {
      "en": "It is one of the fastest-growing corals. People now grow pieces in underwater 'coral nurseries' to replant reefs.",
      "es": "Es uno de los corales que crecen más rápido. Hoy la gente cultiva pedacitos en 'viveros de coral' bajo el agua para replantar arrecifes."
    },
    "wiki": "Staghorn_coral",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/693041474/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/693041474/large.jpg",
      "author": "Gregor Bailar",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/693041474",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "elkhorn-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Acropora palmata",
    "status": "CR",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Elkhorn Coral",
      "es": "Coral Cuerno de Alce"
    },
    "summary": {
      "en": "A coral with big, flat branches like the antlers of an elk. Its thick thickets protect coastlines from big waves.",
      "es": "Un coral con ramas grandes y planas como los cuernos de un alce. Sus matorrales protegen las costas de las olas grandes."
    },
    "where": {
      "en": "Shallow, wavy Caribbean reefs, like those of Cahuita.",
      "es": "Arrecifes poco profundos y con oleaje del Caribe, como los de Cahuita."
    },
    "threats": {
      "en": "Coral diseases, warmer seas that cause bleaching, storms and pollution.",
      "es": "Las enfermedades del coral, los mares más calientes que causan blanqueamiento, las tormentas y la contaminación."
    },
    "help": {
      "en": [
        "Never touch, break or stand on coral.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Save energy at home: a cooler planet means fewer coral bleaching events."
      ],
      "es": [
        "Nunca toques, quiebres ni te pares sobre el coral.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Ahorra energía en casa: un planeta más fresco significa menos blanqueamiento del coral."
      ]
    },
    "funFact": {
      "en": "Coral is not a plant or a rock: it is made of thousands of tiny animals called polyps!",
      "es": "El coral no es una planta ni una roca: ¡está formado por miles de animalitos llamados pólipos!"
    },
    "wiki": "Elkhorn_coral",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/41235504/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/41235504/large.jpeg",
      "author": "lukeromaine",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/41235504",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "pillar-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Dendrogyra cylindrus",
    "status": "CR",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Pillar Coral",
      "es": "Coral Pilar"
    },
    "summary": {
      "en": "A coral that grows straight up from the sea floor in tall columns, like underwater towers.",
      "es": "Un coral que crece hacia arriba desde el fondo del mar en columnas altas, como torres bajo el agua."
    },
    "where": {
      "en": "Caribbean reefs, where it has always been rare.",
      "es": "Arrecifes del Caribe, donde siempre ha sido raro."
    },
    "threats": {
      "en": "A coral disease that arrived in 2014 and kills it fast, plus bleaching. Its numbers fell by more than 80% since 1990.",
      "es": "Una enfermedad del coral que llegó en 2014 y lo mata rápido, además del blanqueamiento. Su población bajó más del 80% desde 1990."
    },
    "help": {
      "en": [
        "Never touch, break or stand on coral.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Save energy at home: a cooler planet means fewer coral bleaching events."
      ],
      "es": [
        "Nunca toques, quiebres ni te pares sobre el coral.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Ahorra energía en casa: un planeta más fresco significa menos blanqueamiento del coral."
      ]
    },
    "funFact": {
      "en": "Unlike most corals, it opens its tiny tentacles during the day, so its towers look soft and fuzzy.",
      "es": "A diferencia de la mayoría de los corales, abre sus tentáculos diminutos de día, así que sus torres se ven suaves y peluditas."
    },
    "wiki": "Pillar_coral",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/345234529/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/345234529/large.jpg",
      "author": "Pauline Walsh Jacobson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/345234529",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "boulder-star-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Orbicella annularis",
    "status": "EN",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Boulder Star Coral",
      "es": "Coral Estrella"
    },
    "summary": {
      "en": "A coral that forms massive, bumpy mounds. Some colonies are hundreds of years old.",
      "es": "Un coral que forma montículos enormes y abultados. Algunas colonias tienen cientos de años."
    },
    "where": {
      "en": "Caribbean reefs, like those of Cahuita and Gandoca-Manzanillo.",
      "es": "Arrecifes del Caribe, como los de Cahuita y Gandoca-Manzanillo."
    },
    "threats": {
      "en": "Bleaching from warmer seas, coral diseases, pollution and mud from rivers.",
      "es": "El blanqueamiento por mares más calientes, las enfermedades del coral, la contaminación y el lodo de los ríos."
    },
    "help": {
      "en": [
        "Never touch, break or stand on coral.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Save energy at home: a cooler planet means fewer coral bleaching events."
      ],
      "es": [
        "Nunca toques, quiebres ni te pares sobre el coral.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Ahorra energía en casa: un planeta más fresco significa menos blanqueamiento del coral."
      ]
    },
    "funFact": {
      "en": "It grows only about 1 cm per year, so a mound as big as a car may be older than your great-great-grandparents!",
      "es": "Crece solo como 1 cm por año, ¡así que un montículo del tamaño de un carro puede ser más viejo que tus tatarabuelos!"
    },
    "wiki": "Orbicella_annularis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/502113046/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/502113046/large.jpeg",
      "author": "Alex Doyle",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/502113046",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "cauliflower-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Pocillopora damicornis",
    "status": "NT",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Cauliflower Coral",
      "es": "Coral Coliflor"
    },
    "summary": {
      "en": "A branching coral that looks like a little cauliflower. It is one of the main reef builders on Costa Rica's Pacific coast.",
      "es": "Un coral ramificado que parece una coliflor pequeña. Es uno de los principales constructores de arrecifes de la costa del Pacífico de Costa Rica."
    },
    "where": {
      "en": "Pacific reefs like those of Bahía Culebra, Caño Island, Golfo Dulce and Cocos Island.",
      "es": "Arrecifes del Pacífico como los de Bahía Culebra, la Isla del Caño, el Golfo Dulce y la Isla del Coco."
    },
    "threats": {
      "en": "Bleaching during hot El Niño years, pollution and mud from the land.",
      "es": "El blanqueamiento en los años calientes de El Niño, la contaminación y el lodo que viene de tierra."
    },
    "help": {
      "en": [
        "Never touch, break or stand on coral.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Save energy at home: a cooler planet means fewer coral bleaching events."
      ],
      "es": [
        "Nunca toques, quiebres ni te pares sobre el coral.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Ahorra energía en casa: un planeta más fresco significa menos blanqueamiento del coral."
      ]
    },
    "funFact": {
      "en": "Tiny crabs and shrimp live between its branches and defend it from coral-eating sea stars!",
      "es": "¡Cangrejitos y camarones viven entre sus ramas y lo defienden de las estrellas de mar que comen coral!"
    },
    "wiki": "Pocillopora_damicornis",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/436074072/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/436074072/large.jpeg",
      "author": "Bob",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/436074072",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "grooved-brain-coral",
    "group": "sea",
    "emoji": "🧠",
    "scientific": "Diploria labyrinthiformis",
    "status": "CR",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Grooved Brain Coral",
      "es": "Coral Cerebro"
    },
    "summary": {
      "en": "A round coral covered in winding grooves that make it look just like a human brain.",
      "es": "Un coral redondo cubierto de surcos ondulados que lo hacen parecer igualito a un cerebro humano."
    },
    "where": {
      "en": "Caribbean reefs.",
      "es": "Arrecifes del Caribe."
    },
    "threats": {
      "en": "A deadly coral disease spreading through the Caribbean, plus bleaching and pollution.",
      "es": "Una enfermedad mortal del coral que se está extendiendo por el Caribe, además del blanqueamiento y la contaminación."
    },
    "help": {
      "en": [
        "Never touch, break or stand on coral.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Save energy at home: a cooler planet means fewer coral bleaching events."
      ],
      "es": [
        "Nunca toques, quiebres ni te pares sobre el coral.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Ahorra energía en casa: un planeta más fresco significa menos blanqueamiento del coral."
      ]
    },
    "funFact": {
      "en": "Each groove is a valley where many tiny coral animals live side by side, sharing the same mouth line.",
      "es": "Cada surco es un valle donde muchos animalitos de coral viven lado a lado, compartiendo una misma línea de bocas."
    },
    "wiki": "Diploria",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/520923185/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/520923185/large.jpg",
      "author": "Pauline Walsh Jacobson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/520923185",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "purple-sea-fan",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Gorgonia ventalina",
    "status": "NE",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Purple Sea Fan",
      "es": "Abanico de Mar Morado"
    },
    "summary": {
      "en": "A soft coral shaped like a giant purple fan that sways back and forth with the ocean current.",
      "es": "Un coral blando con forma de abanico morado gigante que se mece de un lado a otro con la corriente."
    },
    "where": {
      "en": "Shallow Caribbean reefs.",
      "es": "Arrecifes poco profundos del Caribe."
    },
    "threats": {
      "en": "A fungus disease, warmer seas and pollution.",
      "es": "Una enfermedad por hongos, los mares más calientes y la contaminación."
    },
    "help": {
      "en": [
        "Never touch, break or stand on coral.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Save energy at home: a cooler planet means fewer coral bleaching events."
      ],
      "es": [
        "Nunca toques, quiebres ni te pares sobre el coral.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Ahorra energía en casa: un planeta más fresco significa menos blanqueamiento del coral."
      ]
    },
    "funFact": {
      "en": "It always grows facing across the current, like a net, so its tiny polyps can catch more food floating by.",
      "es": "Siempre crece de frente a la corriente, como una red, para que sus pólipos diminutos atrapen más comida que pasa flotando."
    },
    "wiki": "Gorgonia_ventalina",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/413359789/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/413359789/large.jpeg",
      "author": "ritirene",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/413359789",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "giant-caribbean-anemone",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Condylactis gigantea",
    "status": "NE",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Giant Caribbean Sea Anemone",
      "es": "Anémona Gigante del Caribe"
    },
    "summary": {
      "en": "A big anemone with long tentacles, often with pink or purple tips. Its tentacles sting and catch small animals.",
      "es": "Una anémona grande con tentáculos largos, a menudo con puntas rosadas o moradas. Sus tentáculos pican y atrapan animalitos."
    },
    "where": {
      "en": "Caribbean reefs and seagrass beds, tucked into cracks in the rock.",
      "es": "Arrecifes y pastos marinos del Caribe, metida en grietas de las rocas."
    },
    "threats": {
      "en": "Being collected for aquariums, and damage to reefs.",
      "es": "La captura para acuarios y el daño a los arrecifes."
    },
    "help": {
      "en": [
        "Never touch or stand on coral when you snorkel or dive.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Never take shells, coral or animals from the reef."
      ],
      "es": [
        "Nunca toques ni te pares sobre el coral cuando hagas snorkel o buceo.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Nunca te lleves conchas, coral ni animales del arrecife."
      ]
    },
    "funFact": {
      "en": "Tiny shrimp live safely among its stinging tentacles, and some of them clean fish that visit!",
      "es": "¡Camaroncitos viven seguros entre sus tentáculos que pican, y algunos limpian a los peces que los visitan!"
    },
    "wiki": "Condylactis_gigantea",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/367521486/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/367521486/large.jpeg",
      "author": "R Vasconcellos",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/367521486",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "brown-sea-cucumber",
    "group": "sea",
    "emoji": "🥒",
    "scientific": "Isostichopus fuscus",
    "status": "EN",
    "checked": "2026-11-26",
    "needsCheck": false,
    "name": {
      "en": "Brown Sea Cucumber",
      "es": "Pepino de Mar Café"
    },
    "summary": {
      "en": "A soft, bumpy animal that works like an ocean vacuum cleaner, sifting through sand to recycle nutrients.",
      "es": "Un animal blando y lleno de bultos que funciona como una aspiradora del mar, cerniendo la arena para reciclar nutrientes."
    },
    "where": {
      "en": "Rocky reefs and sandy bottoms of the Pacific coast and Cocos Island.",
      "es": "Arrecifes rocosos y fondos arenosos de la costa del Pacífico y la Isla del Coco."
    },
    "threats": {
      "en": "Too much harvesting: it is sold dried as an expensive food in Asia.",
      "es": "La recolección excesiva: se vende seco como un alimento caro en Asia."
    },
    "help": {
      "en": [
        "Never buy dried sea cucumbers.",
        "Never pick up sea cucumbers on the beach or reef.",
        "Support marine protected areas."
      ],
      "es": [
        "Nunca compres pepinos de mar secos.",
        "Nunca recojas pepinos de mar en la playa o el arrecife.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Sea cucumbers breathe through their bottom! They pump water in and out through it.",
      "es": "¡Los pepinos de mar respiran por el trasero! Bombean agua hacia adentro y afuera por ahí."
    },
    "wiki": "Isostichopus_fuscus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/558531562/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/558531562/large.jpg",
      "author": "Uma Mezzanotte",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/558531562",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "caribbean-reef-octopus",
    "group": "sea",
    "emoji": "🐙",
    "scientific": "Octopus briareus",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Caribbean Reef Octopus",
      "es": "Pulpo de Arrecife del Caribe"
    },
    "summary": {
      "en": "A bright blue-green octopus that can change the color and texture of its skin in less than a second.",
      "es": "Un pulpo verde azulado brillante que puede cambiar el color y la textura de su piel en menos de un segundo."
    },
    "where": {
      "en": "Caribbean reefs, rocks and seagrass.",
      "es": "Arrecifes, rocas y pastos marinos del Caribe."
    },
    "threats": {
      "en": "Fishing and damage to reefs.",
      "es": "La pesca y el daño a los arrecifes."
    },
    "help": {
      "en": [
        "Never touch or stand on coral when you snorkel or dive.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Never take shells, coral or animals from the reef."
      ],
      "es": [
        "Nunca toques ni te pares sobre el coral cuando hagas snorkel o buceo.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Nunca te lleves conchas, coral ni animales del arrecife."
      ]
    },
    "funFact": {
      "en": "It hunts at night and wraps its webbed arms around crabs and fish like a net.",
      "es": "Caza de noche y envuelve a cangrejos y peces con sus brazos unidos por una membrana, como una red."
    },
    "wiki": "Caribbean_reef_octopus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/238188630/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/238188630/large.jpeg",
      "author": "Dan Schofield",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/238188630",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "pacific-striped-octopus",
    "group": "sea",
    "emoji": "🐙",
    "scientific": "Octopus chierchiae",
    "status": "NE",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Lesser Pacific Striped Octopus",
      "es": "Pulpo Rayado del Pacífico"
    },
    "summary": {
      "en": "A small, striped octopus of the Pacific coast. Like all octopuses, it is smart, has three hearts and blue blood.",
      "es": "Un pulpo pequeño y rayado de la costa del Pacífico. Como todos los pulpos, es inteligente, tiene tres corazones y sangre azul."
    },
    "where": {
      "en": "Shallow muddy and sandy bottoms of the Pacific coast, from Nicaragua to Colombia.",
      "es": "Fondos poco profundos de lodo y arena de la costa del Pacífico, desde Nicaragua hasta Colombia."
    },
    "threats": {
      "en": "Pollution and damage to shallow coastal habitats.",
      "es": "La contaminación y el daño a los hábitats costeros poco profundos."
    },
    "help": {
      "en": [
        "Look, but don't touch or pick up sea creatures in tide pools.",
        "Keep plastic and trash off the beach.",
        "Put rocks back the way you found them."
      ],
      "es": [
        "Mira, pero no toques ni levantes a los animales de las pozas de marea.",
        "No dejes plástico ni basura en la playa.",
        "Deja las piedras como las encontraste."
      ]
    },
    "funFact": {
      "en": "Most octopus moms lay eggs only once, but this one can lay eggs many times in her life, which surprised scientists!",
      "es": "La mayoría de las mamás pulpo ponen huevos una sola vez, pero esta puede poner huevos muchas veces en su vida, ¡y eso sorprendió a los científicos!"
    },
    "wiki": "Lesser_Pacific_striped_octopus",
    "photo": {
      "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Octopus_chierchiae.png?width=500",
      "large": "https://commons.wikimedia.org/wiki/Special:FilePath/Octopus_chierchiae.png?width=1024",
      "author": "Benjamin Liu, Leo Song, Saumitra Kelkar, Anna Ramji",
      "license": "CC BY",
      "page": "https://commons.wikimedia.org/wiki/File:Octopus_chierchiae.png",
      "source": "Wikimedia Commons",
      "cardOk": true
    }
  },
  {
    "id": "caribbean-reef-squid",
    "group": "sea",
    "emoji": "🦑",
    "scientific": "Sepioteuthis sepioidea",
    "status": "LC",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Caribbean Reef Squid",
      "es": "Calamar de Arrecife del Caribe"
    },
    "summary": {
      "en": "A squid that talks to other squid by flashing patterns of color across its skin.",
      "es": "Un calamar que se comunica con otros calamares mostrando dibujos de colores en su piel."
    },
    "where": {
      "en": "Shallow Caribbean reefs and seagrass, often in small groups.",
      "es": "Arrecifes poco profundos y pastos marinos del Caribe, a menudo en grupos pequeños."
    },
    "threats": {
      "en": "Pollution and damage to reefs and seagrass.",
      "es": "La contaminación y el daño a los arrecifes y pastos marinos."
    },
    "help": {
      "en": [
        "Never touch or stand on coral when you snorkel or dive.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Never take shells, coral or animals from the reef."
      ],
      "es": [
        "Nunca toques ni te pares sobre el coral cuando hagas snorkel o buceo.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Nunca te lleves conchas, coral ni animales del arrecife."
      ]
    },
    "funFact": {
      "en": "Scientists have seen these squid shoot out of the water and glide through the air, like flying fish!",
      "es": "¡Los científicos han visto a estos calamares salir disparados del agua y planear por el aire, como peces voladores!"
    },
    "wiki": "Caribbean_reef_squid",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/382542455/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/382542455/large.jpg",
      "author": "Pauline Walsh Jacobson",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/382542455",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "moon-jellyfish",
    "group": "sea",
    "emoji": "🪼",
    "scientific": "Aurelia aurita",
    "status": "NE",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Moon Jellyfish",
      "es": "Medusa Luna"
    },
    "summary": {
      "en": "A see-through jellyfish with four horseshoe-shaped rings visible inside its glowing bell.",
      "es": "Una medusa transparente con cuatro anillos en forma de herradura que se ven dentro de su campana brillante."
    },
    "where": {
      "en": "Coastal waters of both coasts, sometimes in huge groups.",
      "es": "Aguas costeras de ambas costas, a veces en grupos enormes."
    },
    "threats": {
      "en": "Not in danger. In fact, warmer and polluted seas can make jellyfish more common.",
      "es": "No está en peligro. De hecho, los mares más calientes y contaminados pueden hacer que haya más medusas."
    },
    "help": {
      "en": [
        "Keep plastic bags out of the ocean: sea turtles mistake them for jellyfish.",
        "Look, but never touch a jellyfish, even one washed up on the beach.",
        "Help keep the sea clean and healthy."
      ],
      "es": [
        "No dejes que las bolsas plásticas lleguen al mar: las tortugas marinas las confunden con medusas.",
        "Mira, pero nunca toques una medusa, ni siquiera una que esté en la playa.",
        "Ayuda a mantener el mar limpio y sano."
      ]
    },
    "funFact": {
      "en": "The four rings are its reproductive organs. Jellyfish have no brain, no heart and no bones!",
      "es": "Los cuatro anillos son sus órganos reproductivos. ¡Las medusas no tienen cerebro, ni corazón, ni huesos!"
    },
    "wiki": "Aurelia_aurita",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/305558239/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/305558239/large.jpeg",
      "author": "Andra Waagmeester",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/305558239",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "cannonball-jellyfish",
    "group": "sea",
    "emoji": "🪼",
    "scientific": "Stomolophus meleagris",
    "status": "NE",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Cannonball Jellyfish",
      "es": "Medusa Bola de Cañón"
    },
    "summary": {
      "en": "A firm, round jellyfish shaped like a dome, without the long dangling tentacles of other jellies.",
      "es": "Una medusa firme y redonda con forma de cúpula, sin los tentáculos largos que cuelgan en otras medusas."
    },
    "where": {
      "en": "Coastal waters, sometimes in huge swarms near the beach.",
      "es": "Aguas costeras, a veces en enjambres enormes cerca de la playa."
    },
    "threats": {
      "en": "Not in danger, but too much fishing for it in some countries could hurt local swarms.",
      "es": "No está en peligro, pero la pesca excesiva en algunos países podría afectar los enjambres locales."
    },
    "help": {
      "en": [
        "Keep plastic bags out of the ocean: sea turtles mistake them for jellyfish.",
        "Look, but never touch a jellyfish, even one washed up on the beach.",
        "Help keep the sea clean and healthy."
      ],
      "es": [
        "No dejes que las bolsas plásticas lleguen al mar: las tortugas marinas las confunden con medusas.",
        "Mira, pero nunca toques una medusa, ni siquiera una que esté en la playa.",
        "Ayuda a mantener el mar limpio y sano."
      ]
    },
    "funFact": {
      "en": "It is a favorite food of the leatherback sea turtle, the biggest turtle in the world.",
      "es": "Es una de las comidas favoritas de la tortuga baula, la tortuga más grande del mundo."
    },
    "wiki": "Cannonball_jellyfish",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/368252768/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/368252768/large.jpeg",
      "author": "Nonbinary-Naturalist",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/368252768",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "portuguese-man-o-war",
    "group": "sea",
    "emoji": "🪼",
    "scientific": "Physalia physalis",
    "status": "NE",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Portuguese Man o' War",
      "es": "Carabela Portuguesa"
    },
    "summary": {
      "en": "It looks like a floating blue bubble, but it is not one animal: it is a colony of tiny animals working together.",
      "es": "Parece una burbuja azul flotante, pero no es un solo animal: es una colonia de animalitos que trabajan juntos."
    },
    "where": {
      "en": "Floating on the surface of the open ocean. Winds sometimes blow many onto beaches.",
      "es": "Flotando en la superficie del océano abierto. A veces el viento empuja muchas a las playas."
    },
    "threats": {
      "en": "Not in danger.",
      "es": "No está en peligro."
    },
    "help": {
      "en": [
        "Never touch one, even if it is dead on the beach: it still stings!",
        "Tell a lifeguard if you see them on the beach.",
        "Keep plastic out of the ocean."
      ],
      "es": [
        "Nunca toques una, aunque esté muerta en la playa: ¡todavía pica!",
        "Avísale a un salvavidas si las ves en la playa.",
        "No dejes que el plástico llegue al mar."
      ]
    },
    "funFact": {
      "en": "Its bubble works like a sail, and its stinging tentacles can be more than 10 m long!",
      "es": "Su burbuja funciona como una vela, y sus tentáculos que pican pueden medir más de 10 m."
    },
    "wiki": "Portuguese_man_o'_war",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/713264658/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/713264658/large.jpg",
      "author": "Federico Muñoz",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/713264658",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "agassiz-nudibranch",
    "group": "sea",
    "emoji": "🐌",
    "scientific": "Hypselodoris agassizii",
    "status": "NE",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Agassiz's Nudibranch",
      "es": "Nudibranquio de Agassiz"
    },
    "summary": {
      "en": "A tiny, colorful sea slug, dark blue with bright yellow-orange stripes, that crawls over Pacific reefs.",
      "es": "Una babosa de mar diminuta y colorida, azul oscuro con rayas amarillo anaranjado, que se arrastra por los arrecifes del Pacífico."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast and Cocos Island.",
      "es": "Arrecifes rocosos de la costa del Pacífico y la Isla del Coco."
    },
    "threats": {
      "en": "Damage to reefs and pollution.",
      "es": "El daño a los arrecifes y la contaminación."
    },
    "help": {
      "en": [
        "Never touch or stand on coral when you snorkel or dive.",
        "Use reef-safe sunscreen, or wear a shirt in the water.",
        "Never take shells, coral or animals from the reef."
      ],
      "es": [
        "Nunca toques ni te pares sobre el coral cuando hagas snorkel o buceo.",
        "Usa bloqueador seguro para arrecifes, o una camisa en el agua.",
        "Nunca te lleves conchas, coral ni animales del arrecife."
      ]
    },
    "funFact": {
      "en": "Its bright colors are a warning: 'I taste terrible!' It gets bad-tasting chemicals from the sponges it eats.",
      "es": "Sus colores brillantes son una advertencia: '¡Sé horrible!'. Saca químicos de mal sabor de las esponjas que come."
    },
    "wiki": "Hypselodoris_agassizii",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/613179545/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/613179545/large.jpg",
      "author": "Uma Mezzanotte",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/613179545",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "chocolate-chip-sea-star",
    "group": "sea",
    "emoji": "⭐",
    "scientific": "Nidorellia armata",
    "status": "NE",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Chocolate Chip Sea Star",
      "es": "Estrella Chispas de Chocolate"
    },
    "summary": {
      "en": "A plump, five-sided sea star covered in dark brown spines that look like chocolate chips.",
      "es": "Una estrella de mar gordita de cinco lados, cubierta de espinas café oscuro que parecen chispas de chocolate."
    },
    "where": {
      "en": "Rocky reefs and sandy bottoms of the Pacific coast and Cocos Island.",
      "es": "Arrecifes rocosos y fondos arenosos de la costa del Pacífico y la Isla del Coco."
    },
    "threats": {
      "en": "Being collected as souvenirs, and warmer seas.",
      "es": "La recolección como recuerdo y los mares más calientes."
    },
    "help": {
      "en": [
        "Look, but don't touch or pick up sea creatures in tide pools.",
        "Keep plastic and trash off the beach.",
        "Put rocks back the way you found them."
      ],
      "es": [
        "Mira, pero no toques ni levantes a los animales de las pozas de marea.",
        "No dejes plástico ni basura en la playa.",
        "Deja las piedras como las encontraste."
      ]
    },
    "funFact": {
      "en": "A sea star eats by pushing its stomach out of its mouth and onto its food!",
      "es": "¡Una estrella de mar come sacando el estómago por la boca y poniéndolo sobre su comida!"
    },
    "wiki": "Nidorellia_armata",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/448668237/medium.jpeg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/448668237/large.jpeg",
      "author": "Chris Spain",
      "license": "CC0",
      "page": "https://www.inaturalist.org/photos/448668237",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "caribbean-spiny-lobster",
    "group": "sea",
    "emoji": "🦞",
    "scientific": "Panulirus argus",
    "status": "DD",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Caribbean Spiny Lobster",
      "es": "Langosta Espinosa del Caribe"
    },
    "summary": {
      "en": "A lobster with no big claws. Instead, it uses its long, spiky antennae to fight off predators.",
      "es": "Una langosta sin tenazas grandes. En cambio, usa sus antenas largas y espinosas para defenderse de los depredadores."
    },
    "where": {
      "en": "Caribbean reefs, rocks and seagrass, hiding in cracks during the day.",
      "es": "Arrecifes, rocas y pastos marinos del Caribe, escondida en grietas durante el día."
    },
    "threats": {
      "en": "Too much fishing, especially of young lobsters and of females carrying eggs.",
      "es": "La pesca excesiva, sobre todo de langostas jóvenes y de hembras con huevos."
    },
    "help": {
      "en": [
        "Never eat lobster during the closed season, when they are having babies.",
        "Never buy lobsters that are too small or carrying eggs.",
        "Support marine protected areas."
      ],
      "es": [
        "Nunca comas langosta en época de veda, cuando están teniendo crías.",
        "Nunca compres langostas muy pequeñas o con huevos.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "In autumn, spiny lobsters migrate in long single-file lines, each one touching the one in front, like a conga line!",
      "es": "En otoño, las langostas migran en largas filas, cada una tocando a la de adelante, ¡como un trencito!"
    },
    "wiki": "Caribbean_spiny_lobster",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/304319157/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/304319157/large.jpg",
      "author": "Robin White",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/304319157",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": false
    }
  },
  {
    "id": "sally-lightfoot-crab",
    "group": "sea",
    "emoji": "🦀",
    "scientific": "Grapsus grapsus",
    "status": "NE",
    "checked": "2026-11-26",
    "needsCheck": true,
    "name": {
      "en": "Sally Lightfoot Crab",
      "es": "Cangrejo Zayapa"
    },
    "summary": {
      "en": "A bright red and yellow crab that scuttles super fast across dark, wet rocks along the shore.",
      "es": "Un cangrejo rojo y amarillo brillante que corre súper rápido por las rocas oscuras y mojadas de la costa."
    },
    "where": {
      "en": "Rocky shores of the Pacific coast and Cocos Island, just above the waves.",
      "es": "Costas rocosas del Pacífico y la Isla del Coco, justo arriba de las olas."
    },
    "threats": {
      "en": "Not in danger, but pollution on rocky shores can hurt it.",
      "es": "No está en peligro, pero la contaminación en las costas rocosas le puede hacer daño."
    },
    "help": {
      "en": [
        "Look, but don't touch or pick up sea creatures in tide pools.",
        "Keep plastic and trash off the beach.",
        "Put rocks back the way you found them."
      ],
      "es": [
        "Mira, pero no toques ni levantes a los animales de las pozas de marea.",
        "No dejes plástico ni basura en la playa.",
        "Deja las piedras como las encontraste."
      ]
    },
    "funFact": {
      "en": "Young ones are dark, to hide on black rocks. They turn bright red as they grow up. They can even jump from rock to rock!",
      "es": "Los jóvenes son oscuros para esconderse en las rocas negras, y se vuelven rojo brillante al crecer. ¡Hasta pueden saltar de roca en roca!"
    },
    "wiki": "Grapsus_grapsus",
    "photo": {
      "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/32225395/medium.jpg",
      "large": "https://inaturalist-open-data.s3.amazonaws.com/photos/32225395/large.jpg",
      "author": "Don Loarie",
      "license": "CC BY",
      "page": "https://www.inaturalist.org/photos/32225395",
      "source": "iNaturalist",
      "cardOk": true,
      "inCostaRica": true
    }
  },
  {
    "id": "massive-starlet-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Siderastrea siderea",
    "status": "CR",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Massive Starlet Coral",
      "es": "Coral estrella masivo"
    },
    "summary": {
      "en": "A round, boulder-shaped coral covered in tiny star-shaped cups. Each cup is home to one little coral animal, called a polyp.",
      "es": "Un coral redondo, como una roca, cubierto de copitas en forma de estrella. Cada copita es el hogar de un animalito de coral, llamado pólipo."
    },
    "where": {
      "en": "Caribbean reefs, especially Cahuita National Park and Gandoca-Manzanillo.",
      "es": "Arrecifes del Caribe, sobre todo el Parque Nacional Cahuita y Gandoca-Manzanillo."
    },
    "threats": {
      "en": "Hotter ocean water makes corals lose their colorful algae and turn white ('bleaching'), and a new coral disease has killed many in the Caribbean.",
      "es": "El agua más caliente hace que los corales pierdan sus algas de colores y se pongan blancos ('blanqueamiento'), y una nueva enfermedad ha matado a muchos en el Caribe."
    },
    "help": {
      "en": [
        "Never touch, stand on or take corals when snorkeling.",
        "Use reef-safe sunscreen or a long-sleeve shirt.",
        "Keep mud and trash out of rivers: it all ends up on the reef."
      ],
      "es": [
        "Nunca toques, te pares ni te lleves corales al bucear.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga.",
        "Evita que el barro y la basura lleguen a los ríos: todo termina en el arrecife."
      ]
    },
    "funFact": {
      "en": "Corals are animals, not plants or rocks! Each colony is made of thousands of tiny animals living together.",
      "es": "¡Los corales son animales, no plantas ni rocas! Cada colonia está formada por miles de animalitos que viven juntos."
    },
    "wiki": "Siderastrea_siderea"
  },
  {
    "id": "blade-fire-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Millepora complanata",
    "status": "CR",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Blade Fire Coral",
      "es": "Coral de fuego laminar"
    },
    "summary": {
      "en": "A yellowish 'coral' made of flat blades. Careful: it stings like fire if you touch it! It's actually a cousin of jellyfish.",
      "es": "Un 'coral' amarillento formado por láminas planas. ¡Cuidado: arde como fuego si lo tocas! En realidad es primo de las medusas."
    },
    "where": {
      "en": "Shallow Caribbean reefs with waves, like Cahuita.",
      "es": "Arrecifes poco profundos del Caribe con oleaje, como Cahuita."
    },
    "threats": {
      "en": "Bleaching from hot water, pollution and damage from boats and people.",
      "es": "El blanqueamiento por agua caliente, la contaminación y el daño de botes y personas."
    },
    "help": {
      "en": [
        "Look but don't touch: it stings and it's fragile.",
        "Never anchor boats on reefs.",
        "Choose tour operators that protect the reef."
      ],
      "es": [
        "Mira pero no toques: arde y es frágil.",
        "Nunca anclen botes sobre los arrecifes.",
        "Escoge operadores turísticos que protejan el arrecife."
      ]
    },
    "funFact": {
      "en": "It isn't a true coral: it's a hydrozoan, more closely related to jellyfish and Portuguese man o' war.",
      "es": "No es un coral verdadero: es un hidrozoo, más emparentado con las medusas y la fragata portuguesa."
    },
    "wiki": "Millepora_complanata"
  },
  {
    "id": "symmetrical-brain-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Pseudodiploria strigosa",
    "status": "CR",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Symmetrical Brain Coral",
      "es": "Coral cerebro simétrico"
    },
    "summary": {
      "en": "A round coral covered in winding grooves that make it look just like a giant brain.",
      "es": "Un coral redondo cubierto de surcos ondulados que lo hacen ver igualito a un cerebro gigante."
    },
    "where": {
      "en": "Caribbean reefs, like Cahuita and Gandoca-Manzanillo.",
      "es": "Arrecifes del Caribe, como Cahuita y Gandoca-Manzanillo."
    },
    "threats": {
      "en": "A fast-spreading coral disease, plus bleaching from hot water, has made it critically endangered.",
      "es": "Una enfermedad de corales que se propaga rápido, más el blanqueamiento por agua caliente, lo han puesto en peligro crítico."
    },
    "help": {
      "en": [
        "Never touch corals: even a touch can spread disease.",
        "Use reef-safe sunscreen.",
        "Support Cahuita National Park."
      ],
      "es": [
        "Nunca toques los corales: hasta un roce puede regar enfermedades.",
        "Usa bloqueador amigable con los arrecifes.",
        "Apoya el Parque Nacional Cahuita."
      ]
    },
    "funFact": {
      "en": "A brain coral as big as a car can be hundreds of years old.",
      "es": "Un coral cerebro del tamaño de un carro puede tener cientos de años."
    },
    "wiki": "Pseudodiploria_strigosa"
  },
  {
    "id": "knobby-brain-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Pseudodiploria clivosa",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Knobby Brain Coral",
      "es": "Coral cerebro nudoso"
    },
    "summary": {
      "en": "A lumpy brain coral that grows in bumpy mounds and crusts in shallow water.",
      "es": "Un coral cerebro lleno de bultos que crece en montículos y costras en aguas poco profundas."
    },
    "where": {
      "en": "Shallow Caribbean reefs, like Cahuita.",
      "es": "Arrecifes poco profundos del Caribe, como Cahuita."
    },
    "threats": {
      "en": "Hot water, coral disease and mud from rivers.",
      "es": "El agua caliente, las enfermedades de corales y el barro de los ríos."
    },
    "help": {
      "en": [
        "Snorkel without touching or standing on the reef.",
        "Plant trees along rivers to stop mud reaching the sea.",
        "Pick up trash on beaches."
      ],
      "es": [
        "Bucea sin tocar ni pararte en el arrecife.",
        "Siembra árboles a la orilla de los ríos para que el barro no llegue al mar.",
        "Recoge la basura de las playas."
      ]
    },
    "funFact": {
      "en": "At night, corals stretch out tiny tentacles to catch plankton drifting by.",
      "es": "De noche, los corales sacan tentaculitos para atrapar el plancton que pasa flotando."
    },
    "wiki": "Pseudodiploria_clivosa"
  },
  {
    "id": "giant-pavona-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Pavona gigantea",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Giant Pavona Coral",
      "es": "Coral gigante"
    },
    "summary": {
      "en": "A big, sturdy coral of the Pacific that grows in massive mounds and helps build reefs.",
      "es": "Un coral grande y resistente del Pacífico que crece en montículos enormes y ayuda a construir arrecifes."
    },
    "where": {
      "en": "Pacific reefs, like Isla del Coco, Isla del Caño, Golfo Dulce and Guanacaste.",
      "es": "Arrecifes del Pacífico, como la Isla del Coco, Isla del Caño, el golfo Dulce y Guanacaste."
    },
    "threats": {
      "en": "Strong El Niño years heat the water and cause bleaching.",
      "es": "Los años de El Niño fuertes calientan el agua y causan blanqueamiento."
    },
    "help": {
      "en": [
        "Never touch corals when diving.",
        "Support marine protected areas.",
        "Use reef-safe sunscreen."
      ],
      "es": [
        "Nunca toques los corales al bucear.",
        "Apoya las áreas marinas protegidas.",
        "Usa bloqueador amigable con los arrecifes."
      ]
    },
    "funFact": {
      "en": "Pacific corals in Costa Rica live in some of the most changeable waters on Earth, so they're tough survivors.",
      "es": "Los corales del Pacífico de Costa Rica viven en unas de las aguas más cambiantes del planeta, así que son sobrevivientes muy fuertes."
    },
    "wiki": "Pavona_gigantea"
  },
  {
    "id": "thin-leaf-lettuce-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Agaricia tenuifolia",
    "status": "CR",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Thin Leaf Lettuce Coral",
      "es": "Coral lechuga delgado"
    },
    "summary": {
      "en": "A coral made of thin, wavy plates that stand up like the leaves of a lettuce.",
      "es": "Un coral formado por placas delgadas y onduladas que se paran como las hojas de una lechuga."
    },
    "where": {
      "en": "Caribbean reefs, like Cahuita and Manzanillo.",
      "es": "Arrecifes del Caribe, como Cahuita y Manzanillo."
    },
    "threats": {
      "en": "Bleaching from hot water and coral diseases.",
      "es": "El blanqueamiento por agua caliente y las enfermedades de corales."
    },
    "help": {
      "en": [
        "Keep fins away from the reef when snorkeling.",
        "Never take coral pieces as souvenirs.",
        "Use reef-safe sunscreen."
      ],
      "es": [
        "Mantén las aletas lejos del arrecife al bucear.",
        "Nunca te lleves pedazos de coral de recuerdo.",
        "Usa bloqueador amigable con los arrecifes."
      ]
    },
    "funFact": {
      "en": "Its thin plates break easily, so one careless kick can destroy years of growth.",
      "es": "Sus placas delgadas se quiebran fácil, así que una patada descuidada puede destruir años de crecimiento."
    },
    "wiki": "Agaricia_tenuifolia"
  },
  {
    "id": "mountainous-star-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Orbicella faveolata",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Mountainous Star Coral",
      "es": "Coral estrella montañoso"
    },
    "summary": {
      "en": "One of the great reef-builders of the Caribbean. It grows in huge mounds and columns covered with little star-shaped polyps.",
      "es": "Uno de los grandes constructores de arrecifes del Caribe. Crece en enormes montículos y columnas cubiertos de pólipos como estrellitas."
    },
    "where": {
      "en": "Caribbean reefs, like Cahuita and Gandoca-Manzanillo.",
      "es": "Arrecifes del Caribe, como Cahuita y Gandoca-Manzanillo."
    },
    "threats": {
      "en": "Bleaching, coral diseases and pollution have made it disappear from many reefs.",
      "es": "El blanqueamiento, las enfermedades y la contaminación lo han hecho desaparecer de muchos arrecifes."
    },
    "help": {
      "en": [
        "Support coral restoration projects.",
        "Never touch corals.",
        "Keep rivers clean: they flow to the reef."
      ],
      "es": [
        "Apoya los proyectos de restauración de corales.",
        "Nunca toques los corales.",
        "Mantén los ríos limpios: desembocan en el arrecife."
      ]
    },
    "funFact": {
      "en": "Some colonies are as big as a small house and many centuries old.",
      "es": "Algunas colonias son tan grandes como una casita y tienen muchos siglos de edad."
    },
    "wiki": "Orbicella_faveolata"
  },
  {
    "id": "boulder-brain-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Colpophyllia natans",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Boulder Brain Coral",
      "es": "Coral cerebro grande"
    },
    "summary": {
      "en": "A huge brain coral with wide, deep valleys. Fish love to hide around it.",
      "es": "Un coral cerebro enorme con valles anchos y profundos. A los peces les encanta esconderse a su alrededor."
    },
    "where": {
      "en": "Caribbean reefs, like Cahuita.",
      "es": "Arrecifes del Caribe, como Cahuita."
    },
    "threats": {
      "en": "Coral diseases and hot water.",
      "es": "Las enfermedades de corales y el agua caliente."
    },
    "help": {
      "en": [
        "Never touch corals.",
        "Support Cahuita National Park.",
        "Learn about coral bleaching and share it."
      ],
      "es": [
        "Nunca toques los corales.",
        "Apoya el Parque Nacional Cahuita.",
        "Aprende sobre el blanqueamiento de corales y compártelo."
      ]
    },
    "funFact": {
      "en": "It can grow more than 2 meters across, one of the biggest brain corals in the world.",
      "es": "Puede medir más de 2 metros de ancho: uno de los corales cerebro más grandes del mundo."
    },
    "wiki": "Colpophyllia_natans"
  },
  {
    "id": "chiriqui-pavona-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Pavona chiriquiensis",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Chiriquí Pavona Coral",
      "es": "Coral de Chiriquí"
    },
    "summary": {
      "en": "A small, rare Pacific coral first described from the Gulf of Chiriquí, Panama.",
      "es": "Un coral pequeño y raro del Pacífico, descrito primero en el golfo de Chiriquí, Panamá."
    },
    "where": {
      "en": "Pacific reefs, like Isla del Caño, Golfo Dulce and Isla del Coco.",
      "es": "Arrecifes del Pacífico, como Isla del Caño, el golfo Dulce y la Isla del Coco."
    },
    "threats": {
      "en": "Bleaching in hot El Niño years and reef damage.",
      "es": "El blanqueamiento en años calientes de El Niño y el daño a los arrecifes."
    },
    "help": {
      "en": [
        "Support marine protected areas.",
        "Never touch corals.",
        "Use reef-safe sunscreen."
      ],
      "es": [
        "Apoya las áreas marinas protegidas.",
        "Nunca toques los corales.",
        "Usa bloqueador amigable con los arrecifes."
      ]
    },
    "funFact": {
      "en": "It lives only in the eastern Pacific, from Mexico to Colombia.",
      "es": "Vive solo en el Pacífico oriental, de México a Colombia."
    },
    "wiki": "Pavona_chiriquiensis"
  },
  {
    "id": "lettuce-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Agaricia agaricites",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Lettuce Coral",
      "es": "Coral lechuga"
    },
    "summary": {
      "en": "A tan coral with ridges and plates like lettuce leaves. It can grow as flat plates, bumps or crusts.",
      "es": "Un coral café claro con crestas y placas como hojas de lechuga. Puede crecer en placas, bultos o costras."
    },
    "where": {
      "en": "Caribbean reefs, like Cahuita.",
      "es": "Arrecifes del Caribe, como Cahuita."
    },
    "threats": {
      "en": "Hot water, coral diseases and pollution.",
      "es": "El agua caliente, las enfermedades de corales y la contaminación."
    },
    "help": {
      "en": [
        "Float gently over the reef without touching.",
        "Never buy coral souvenirs.",
        "Keep beaches and rivers clean."
      ],
      "es": [
        "Flota suavemente sobre el arrecife sin tocar.",
        "Nunca compres recuerdos de coral.",
        "Mantén las playas y los ríos limpios."
      ]
    },
    "funFact": {
      "en": "It's one of the most common corals in the Caribbean, but even common corals are now in trouble.",
      "es": "Es uno de los corales más comunes del Caribe, pero hasta los corales comunes están ahora en problemas."
    },
    "wiki": "Agaricia_agaricites"
  },
  {
    "id": "elliptical-star-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Dichocoenia stokesii",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Elliptical Star Coral",
      "es": "Coral estrella elíptico"
    },
    "summary": {
      "en": "A round coral with oval, star-like cups that stick out from its surface like little volcanoes.",
      "es": "Un coral redondo con copas ovaladas como estrellas que sobresalen de su superficie como volcancitos."
    },
    "where": {
      "en": "Caribbean reefs, like Cahuita.",
      "es": "Arrecifes del Caribe, como Cahuita."
    },
    "threats": {
      "en": "Coral diseases and warming water.",
      "es": "Las enfermedades de corales y el calentamiento del agua."
    },
    "help": {
      "en": [
        "Never touch corals.",
        "Support reef protection.",
        "Use reef-safe sunscreen."
      ],
      "es": [
        "Nunca toques los corales.",
        "Apoya la protección de los arrecifes.",
        "Usa bloqueador amigable con los arrecifes."
      ]
    },
    "funFact": {
      "en": "Its Spanish name 'coral piña' means 'pineapple coral', because of its bumpy pattern.",
      "es": "También le dicen 'coral piña' por su patrón lleno de bultitos."
    },
    "wiki": "Dichocoenia"
  },
  {
    "id": "porkchop-coral",
    "group": "sea",
    "emoji": "🪸",
    "scientific": "Pavona duerdeni",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Porkchop Coral",
      "es": "Coral chuleta"
    },
    "summary": {
      "en": "A cream-colored Pacific coral that grows in rounded lobes shaped a bit like pork chops.",
      "es": "Un coral color crema del Pacífico que crece en lóbulos redondeados, con forma de chuletas."
    },
    "where": {
      "en": "Pacific reefs, especially around Isla del Coco.",
      "es": "Arrecifes del Pacífico, sobre todo alrededor de la Isla del Coco."
    },
    "threats": {
      "en": "Bleaching in hot years and damage to reefs.",
      "es": "El blanqueamiento en años calientes y el daño a los arrecifes."
    },
    "help": {
      "en": [
        "Support Isla del Coco National Park.",
        "Never touch corals.",
        "Learn about climate change and how to reduce it."
      ],
      "es": [
        "Apoya el Parque Nacional Isla del Coco.",
        "Nunca toques los corales.",
        "Aprende sobre el cambio climático y cómo reducirlo."
      ]
    },
    "funFact": {
      "en": "Its funny English name really does come from its shape!",
      "es": "¡Su nombre en inglés, 'chuleta de cerdo', de verdad viene de su forma!"
    },
    "wiki": "Pavona_duerdeni"
  },
  {
    "id": "longtail-stingray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Hypanus longus",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Longtail Stingray",
      "es": "Raya látigo"
    },
    "summary": {
      "en": "A big, diamond-shaped stingray with a very long whip-like tail. It rests on sandy bottoms near the shore.",
      "es": "Una raya grande con forma de rombo y una cola larguísima como un látigo. Descansa en fondos de arena cerca de la costa."
    },
    "where": {
      "en": "Sandy beaches and bays of the Pacific coast, from Guanacaste to Osa.",
      "es": "Playas arenosas y bahías de la costa pacífica, de Guanacaste a Osa."
    },
    "threats": {
      "en": "It's often caught by fishing nets and lines along the coast.",
      "es": "A menudo cae en redes y líneas de pesca a lo largo de la costa."
    },
    "help": {
      "en": [
        "Do the 'stingray shuffle': slide your feet in shallow water so rays swim away.",
        "Eat seafood from responsible fisheries.",
        "Never keep rays caught by accident."
      ],
      "es": [
        "Arrastra los pies en el agua bajita para que las rayas se alejen.",
        "Consume mariscos de pesca responsable.",
        "Nunca te quedes con rayas atrapadas por accidente."
      ]
    },
    "funFact": {
      "en": "Stingrays don't attack: they only use their tail spine if someone steps on them.",
      "es": "Las rayas no atacan: solo usan la espina de su cola si alguien las pisa."
    },
    "wiki": "Longtail_stingray"
  },
  {
    "id": "pacific-eagle-ray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Aetobatus laticeps",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Pacific White-spotted Eagle Ray",
      "es": "Raya águila del Pacífico"
    },
    "summary": {
      "en": "A dark ray covered with white spots that 'flies' through the water flapping its wings like a bird.",
      "es": "Una raya oscura cubierta de manchas blancas que 'vuela' en el agua moviendo las aletas como un ave."
    },
    "where": {
      "en": "Pacific bays and reefs, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Bahías y arrecifes del Pacífico, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "Fishing nets catch many, and they grow slowly with few babies.",
      "es": "Las redes de pesca atrapan a muchas, y crecen despacio con pocas crías."
    },
    "help": {
      "en": [
        "Support marine protected areas.",
        "Eat seafood from responsible fisheries.",
        "Watch rays without chasing them."
      ],
      "es": [
        "Apoya las áreas marinas protegidas.",
        "Consume mariscos de pesca responsable.",
        "Observa las rayas sin perseguirlas."
      ]
    },
    "funFact": {
      "en": "Eagle rays sometimes leap high out of the water, landing with a big splash!",
      "es": "¡Las rayas águila a veces saltan alto fuera del agua y caen con un gran chapuzón!"
    },
    "wiki": "Aetobatus_laticeps"
  },
  {
    "id": "caribbean-whiptail-stingray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Styracura schmardae",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Caribbean Whiptail Stingray",
      "es": "Raya látigo del Caribe"
    },
    "summary": {
      "en": "A round, dark stingray with pale spots. It's actually a relative of river stingrays from South America.",
      "es": "Una raya redonda y oscura con manchas claras. En realidad es pariente de las rayas de río de Sudamérica."
    },
    "where": {
      "en": "Sandy and seagrass areas of the Caribbean coast, like Cahuita.",
      "es": "Fondos de arena y pastos marinos de la costa caribe, como Cahuita."
    },
    "threats": {
      "en": "Fishing and loss of seagrass beds and mangroves.",
      "es": "La pesca y la pérdida de pastos marinos y manglares."
    },
    "help": {
      "en": [
        "Shuffle your feet in shallow water.",
        "Protect seagrass and mangroves.",
        "Never touch rays."
      ],
      "es": [
        "Arrastra los pies en el agua bajita.",
        "Protege los pastos marinos y los manglares.",
        "Nunca toques las rayas."
      ]
    },
    "funFact": {
      "en": "Unlike most stingrays, it doesn't have a fin at the end of its tail.",
      "es": "A diferencia de la mayoría de las rayas, no tiene aleta en la punta de la cola."
    },
    "wiki": "Styracura_schmardae"
  },
  {
    "id": "golden-cownose-ray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Rhinoptera steindachneri",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Golden Cownose Ray",
      "es": "Raya tecolote"
    },
    "summary": {
      "en": "A golden-brown ray with a square forehead like a cow's nose. Big groups swim together in schools.",
      "es": "Una raya café dorado con la frente cuadrada como el hocico de una vaca. Grupos grandes nadan juntos en cardúmenes."
    },
    "where": {
      "en": "Pacific bays and coasts, like the Gulf of Papagayo and Gulf of Nicoya.",
      "es": "Bahías y costas del Pacífico, como el golfo de Papagayo y el golfo de Nicoya."
    },
    "threats": {
      "en": "Fishing nets catch whole schools at once.",
      "es": "Las redes de pesca atrapan cardúmenes enteros de una vez."
    },
    "help": {
      "en": [
        "Support fishing rules that protect rays.",
        "Eat seafood from responsible fisheries.",
        "Report big ray schools to scientists."
      ],
      "es": [
        "Apoya las reglas de pesca que protegen a las rayas.",
        "Consume mariscos de pesca responsable.",
        "Reporta los cardúmenes grandes de rayas a los científicos."
      ]
    },
    "funFact": {
      "en": "It crushes clams and snails with flat teeth that work like a nutcracker.",
      "es": "Tritura almejas y caracoles con dientes planos que funcionan como un cascanueces."
    },
    "wiki": "Golden_cownose_ray"
  },
  {
    "id": "nurse-shark",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Ginglymostoma cirratum",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Nurse Shark",
      "es": "Tiburón gata"
    },
    "summary": {
      "en": "A slow, brown shark that rests on the sea floor and under ledges in the daytime. It sucks up food like a vacuum cleaner.",
      "es": "Un tiburón café y lento que descansa en el fondo del mar y bajo las rocas de día. Aspira su comida como una aspiradora."
    },
    "where": {
      "en": "Reefs and rocky areas on both coasts, especially the Caribbean and Isla del Coco.",
      "es": "Arrecifes y zonas rocosas en ambas costas, sobre todo el Caribe y la Isla del Coco."
    },
    "threats": {
      "en": "Fishing and damage to reefs where it lives.",
      "es": "La pesca y el daño a los arrecifes donde vive."
    },
    "help": {
      "en": [
        "Never touch or feed sharks.",
        "Support marine protected areas.",
        "Learn that most sharks are not dangerous to people."
      ],
      "es": [
        "Nunca toques ni alimentes tiburones.",
        "Apoya las áreas marinas protegidas.",
        "Aprende que la mayoría de los tiburones no son peligrosos para la gente."
      ]
    },
    "funFact": {
      "en": "Unlike many sharks, it can pump water over its gills, so it can rest without swimming.",
      "es": "A diferencia de muchos tiburones, puede bombear agua por sus branquias, así que puede descansar sin nadar."
    },
    "wiki": "Nurse_shark"
  },
  {
    "id": "gorgona-guitarfish",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Pseudobatos prahli",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Gorgona Guitarfish",
      "es": "Guitarra de Gorgona"
    },
    "summary": {
      "en": "A flat fish shaped like a guitar: half ray, half shark. It lies on sandy bottoms near the shore.",
      "es": "Un pez plano con forma de guitarra: mitad raya, mitad tiburón. Se acuesta en fondos de arena cerca de la costa."
    },
    "where": {
      "en": "Sandy coasts of the Pacific, from Guanacaste to the south.",
      "es": "Costas arenosas del Pacífico, de Guanacaste al sur."
    },
    "threats": {
      "en": "It is caught by shrimp nets and other fishing near the coast.",
      "es": "Cae en las redes de pesca de camarón y otras pesquerías cerca de la costa."
    },
    "help": {
      "en": [
        "Support shrimp fishing that uses safer nets.",
        "Shuffle your feet in shallow water.",
        "Eat seafood from responsible fisheries."
      ],
      "es": [
        "Apoya la pesca de camarón con redes más seguras.",
        "Arrastra los pies en el agua bajita.",
        "Consume mariscos de pesca responsable."
      ]
    },
    "funFact": {
      "en": "Guitarfish are rays, even though their tail and fins look like a shark's.",
      "es": "Las guitarras son rayas, aunque su cola y aletas parezcan de tiburón."
    },
    "wiki": "Pseudobatos_prahli"
  },
  {
    "id": "silvertip-shark",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Carcharhinus albimarginatus",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Silvertip Shark",
      "es": "Tiburón puntas plateadas"
    },
    "summary": {
      "en": "A big, sleek gray shark with bright white tips on its fins. It patrols offshore reefs and islands.",
      "es": "Un tiburón gris grande y elegante con puntas blancas brillantes en las aletas. Patrulla arrecifes e islas mar adentro."
    },
    "where": {
      "en": "Isla del Coco and offshore Pacific reefs.",
      "es": "La Isla del Coco y arrecifes del Pacífico mar adentro."
    },
    "threats": {
      "en": "Fishing, especially for shark fins.",
      "es": "La pesca, sobre todo por sus aletas."
    },
    "help": {
      "en": [
        "Never buy shark fin products.",
        "Support Isla del Coco National Park.",
        "Teach friends that sharks keep oceans healthy."
      ],
      "es": [
        "Nunca compres productos de aleta de tiburón.",
        "Apoya el Parque Nacional Isla del Coco.",
        "Enséñales a tus amigos que los tiburones mantienen sanos los océanos."
      ]
    },
    "funFact": {
      "en": "Divers at Isla del Coco can sometimes see silvertips close up near the island's reefs.",
      "es": "Los buzos en la Isla del Coco a veces pueden ver tiburones puntas plateadas de cerca en los arrecifes."
    },
    "wiki": "Silvertip_shark"
  },
  {
    "id": "longnose-stingray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Hypanus guttatus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Longnose Stingray",
      "es": "Raya hocicuda"
    },
    "summary": {
      "en": "A brown stingray with a pointed snout that rests on sandy and muddy bottoms of the Caribbean.",
      "es": "Una raya café con el hocico puntiagudo que descansa en fondos de arena y lodo del Caribe."
    },
    "where": {
      "en": "Shallow sandy areas and river mouths of the Caribbean coast.",
      "es": "Zonas arenosas poco profundas y desembocaduras de la costa caribe."
    },
    "threats": {
      "en": "Fishing near the coast catches many.",
      "es": "La pesca cerca de la costa atrapa a muchas."
    },
    "help": {
      "en": [
        "Shuffle your feet in shallow water.",
        "Eat seafood from responsible fisheries.",
        "Never keep rays caught by accident."
      ],
      "es": [
        "Arrastra los pies en el agua bajita.",
        "Consume mariscos de pesca responsable.",
        "Nunca te quedes con rayas atrapadas por accidente."
      ]
    },
    "funFact": {
      "en": "It can live in salty seawater and in the less salty water of river mouths.",
      "es": "Puede vivir en agua de mar salada y en el agua menos salada de las desembocaduras."
    },
    "wiki": "Longnose_stingray"
  },
  {
    "id": "ocellated-eagle-ray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Aetobatus ocellatus",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Ocellated Eagle Ray",
      "es": "Raya águila ocelada"
    },
    "summary": {
      "en": "A spotted eagle ray with a long tail. In Costa Rica it's rarely seen, so every sighting is special.",
      "es": "Una raya águila manchada con la cola larga. En Costa Rica casi no se ve, así que cada avistamiento es especial."
    },
    "where": {
      "en": "Rarely seen in Pacific waters. Most live in the Indian and western Pacific Oceans.",
      "es": "Se ve rara vez en aguas del Pacífico. La mayoría vive en el océano Índico y el Pacífico occidental."
    },
    "threats": {
      "en": "Heavy fishing in much of its range.",
      "es": "La pesca intensa en gran parte de su área."
    },
    "help": {
      "en": [
        "Support marine protected areas.",
        "Report ray sightings with photos to scientists.",
        "Eat seafood from responsible fisheries."
      ],
      "es": [
        "Apoya las áreas marinas protegidas.",
        "Reporta avistamientos de rayas con fotos a los científicos.",
        "Consume mariscos de pesca responsable."
      ]
    },
    "funFact": {
      "en": "Its white spots often have dark rings, like little eyes, which is what 'ocellated' means.",
      "es": "Sus manchas blancas a menudo tienen anillos oscuros, como ojitos: eso significa 'ocelada'."
    },
    "wiki": "Ocellated_eagle_ray"
  },
  {
    "id": "blacktip-shark",
    "group": "sea",
    "emoji": "🦈",
    "scientific": "Carcharhinus limbatus",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Blacktip Shark",
      "es": "Tiburón puntas negras"
    },
    "summary": {
      "en": "A fast gray shark with black tips on its fins. It sometimes spins and leaps out of the water chasing fish.",
      "es": "Un tiburón gris y rápido con puntas negras en las aletas. A veces gira y salta fuera del agua persiguiendo peces."
    },
    "where": {
      "en": "Coastal waters of both coasts, including bays and river mouths.",
      "es": "Aguas costeras de ambas costas, incluidas bahías y desembocaduras."
    },
    "threats": {
      "en": "Overfishing for meat and fins.",
      "es": "La sobrepesca por su carne y sus aletas."
    },
    "help": {
      "en": [
        "Never buy shark fin products.",
        "Eat seafood from responsible fisheries.",
        "Support shark research."
      ],
      "es": [
        "Nunca compres productos de aleta de tiburón.",
        "Consume mariscos de pesca responsable.",
        "Apoya la investigación de tiburones."
      ]
    },
    "funFact": {
      "en": "Young blacktips grow up in shallow bays called nurseries, safe from bigger sharks.",
      "es": "Los tiburoncitos crecen en bahías poco profundas llamadas criaderos, a salvo de tiburones más grandes."
    },
    "wiki": "Blacktip_shark"
  },
  {
    "id": "giant-electric-ray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Narcine entemedor",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Giant Electric Ray",
      "es": "Raya eléctrica gigante"
    },
    "summary": {
      "en": "A round, flat ray that can make electric shocks to stun prey and defend itself. Don't step on it!",
      "es": "Una raya redonda y plana que produce descargas eléctricas para aturdir presas y defenderse. ¡No la pises!"
    },
    "where": {
      "en": "Sandy bottoms of the Pacific coast.",
      "es": "Fondos de arena de la costa pacífica."
    },
    "threats": {
      "en": "It's caught by shrimp nets and other coastal fishing.",
      "es": "Cae en las redes camaroneras y otras pesquerías costeras."
    },
    "help": {
      "en": [
        "Shuffle your feet in shallow water.",
        "Support safer shrimp nets.",
        "Never touch rays."
      ],
      "es": [
        "Arrastra los pies en el agua bajita.",
        "Apoya las redes camaroneras más seguras.",
        "Nunca toques las rayas."
      ]
    },
    "funFact": {
      "en": "It has special muscles that work like batteries to make electricity.",
      "es": "Tiene músculos especiales que funcionan como baterías para producir electricidad."
    },
    "wiki": "Giant_electric_ray"
  },
  {
    "id": "longsnout-butterfly-ray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Gymnura crebripunctata",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Longsnout Butterfly Ray",
      "es": "Raya mariposa"
    },
    "summary": {
      "en": "A very wide, flat ray shaped like a butterfly, with a short tail. It hides under the sand.",
      "es": "Una raya muy ancha y plana con forma de mariposa y la cola corta. Se esconde bajo la arena."
    },
    "where": {
      "en": "Sandy coasts of the Pacific.",
      "es": "Costas arenosas del Pacífico."
    },
    "threats": {
      "en": "Coastal fishing nets.",
      "es": "Las redes de pesca costeras."
    },
    "help": {
      "en": [
        "Shuffle your feet in shallow water.",
        "Support safer fishing nets.",
        "Eat seafood from responsible fisheries."
      ],
      "es": [
        "Arrastra los pies en el agua bajita.",
        "Apoya redes de pesca más seguras.",
        "Consume mariscos de pesca responsable."
      ]
    },
    "funFact": {
      "en": "Its body is much wider than it is long, just like butterfly wings.",
      "es": "Su cuerpo es mucho más ancho que largo, igual que las alas de una mariposa."
    },
    "wiki": "Gymnura_crebripunctata"
  },
  {
    "id": "bentfin-devil-ray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Mobula thurstoni",
    "status": "CR",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Bentfin Devil Ray",
      "es": "Manta doblada"
    },
    "summary": {
      "en": "A small manta relative with bent wing tips. Schools glide through the open sea and sometimes leap out of the water.",
      "es": "Un pariente pequeño de la manta con las puntas de las aletas dobladas. Los cardúmenes planean en mar abierto y a veces saltan fuera del agua."
    },
    "where": {
      "en": "Open Pacific waters, sometimes near the coast and around Isla del Coco.",
      "es": "Aguas abiertas del Pacífico, a veces cerca de la costa y alrededor de la Isla del Coco."
    },
    "threats": {
      "en": "It's caught in fishing nets and for its gill plates, which are sold in some countries.",
      "es": "Cae en redes de pesca y la capturan por sus placas branquiales, que se venden en algunos países."
    },
    "help": {
      "en": [
        "Never buy products made from rays.",
        "Support marine protected areas.",
        "Report devil ray sightings."
      ],
      "es": [
        "Nunca compres productos hechos de rayas.",
        "Apoya las áreas marinas protegidas.",
        "Reporta los avistamientos de mantas."
      ]
    },
    "funFact": {
      "en": "Devil rays have two 'horns' on their heads that unroll to help guide food into their mouths.",
      "es": "Las mantas tienen dos 'cuernos' en la cabeza que se desenrollan para guiar la comida a su boca."
    },
    "wiki": "Bentfin_devil_ray"
  },
  {
    "id": "southern-banded-guitarfish",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Zapteryx xyster",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Southern Banded Guitarfish",
      "es": "Guitarra bruja"
    },
    "summary": {
      "en": "A small guitarfish with dark bands across its back and tail. It lives on sandy and rocky bottoms.",
      "es": "Una guitarra pequeña con bandas oscuras en la espalda y la cola. Vive en fondos de arena y roca."
    },
    "where": {
      "en": "Pacific coastal waters.",
      "es": "Aguas costeras del Pacífico."
    },
    "threats": {
      "en": "It's caught by shrimp nets and small-scale fishing.",
      "es": "Cae en redes camaroneras y en la pesca artesanal."
    },
    "help": {
      "en": [
        "Support safer shrimp nets.",
        "Eat seafood from responsible fisheries.",
        "Shuffle your feet in shallow water."
      ],
      "es": [
        "Apoya las redes camaroneras más seguras.",
        "Consume mariscos de pesca responsable.",
        "Arrastra los pies en el agua bajita."
      ]
    },
    "funFact": {
      "en": "Its Spanish name 'guitarra bruja' means 'witch guitar'.",
      "es": "Le dicen 'guitarra bruja' por sus marcas oscuras."
    },
    "wiki": "Zapteryx_xyster"
  },
  {
    "id": "speckled-guitarfish",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Pseudobatos glaucostigma",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Speckled Guitarfish",
      "es": "Guitarra punteada"
    },
    "summary": {
      "en": "A guitar-shaped ray covered in tiny pale specks. It eats shrimp and crabs on the sea floor.",
      "es": "Una raya con forma de guitarra cubierta de puntitos claros. Come camarones y cangrejos en el fondo del mar."
    },
    "where": {
      "en": "Sandy Pacific coasts, especially the Gulf of Nicoya.",
      "es": "Costas arenosas del Pacífico, sobre todo el golfo de Nicoya."
    },
    "threats": {
      "en": "It's caught by shrimp nets.",
      "es": "Cae en las redes camaroneras."
    },
    "help": {
      "en": [
        "Support safer shrimp fishing.",
        "Shuffle your feet in shallow water.",
        "Eat seafood from responsible fisheries."
      ],
      "es": [
        "Apoya la pesca de camarón más segura.",
        "Arrastra los pies en el agua bajita.",
        "Consume mariscos de pesca responsable."
      ]
    },
    "funFact": {
      "en": "Guitarfish babies grow inside their mother and are born ready to swim.",
      "es": "Las crías de guitarra crecen dentro de su mamá y nacen listas para nadar."
    },
    "wiki": "Pseudobatos_glaucostigma"
  },
  {
    "id": "starry-round-ray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Urotrygon asterias",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Starry Round Ray",
      "es": "Raya redonda estrellada"
    },
    "summary": {
      "en": "A small round stingray covered with tiny spots like stars. It lives on sandy bottoms near the coast.",
      "es": "Una raya redonda y pequeña cubierta de puntitos como estrellas. Vive en fondos de arena cerca de la costa."
    },
    "where": {
      "en": "Shallow sandy areas of the Pacific coast.",
      "es": "Zonas arenosas poco profundas de la costa pacífica."
    },
    "threats": {
      "en": "It's often caught in shrimp nets.",
      "es": "A menudo cae en las redes camaroneras."
    },
    "help": {
      "en": [
        "Shuffle your feet in shallow water.",
        "Support safer shrimp nets.",
        "Never touch rays."
      ],
      "es": [
        "Arrastra los pies en el agua bajita.",
        "Apoya las redes camaroneras más seguras.",
        "Nunca toques las rayas."
      ]
    },
    "funFact": {
      "en": "Round rays have a short tail with a spine, so be careful when wading.",
      "es": "Las rayas redondas tienen la cola corta con una espina, así que ten cuidado al caminar en el agua."
    },
    "wiki": "Urotrygon_asterias"
  },
  {
    "id": "sicklefin-devil-ray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Mobula tarapacana",
    "status": "CR",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Sicklefin Devil Ray",
      "es": "Manta cornuda"
    },
    "summary": {
      "en": "A large devil ray with olive-brown back and curved, sickle-shaped fins. It travels the open ocean.",
      "es": "Una manta grande con la espalda café oliva y aletas curvas como hoces. Recorre el mar abierto."
    },
    "where": {
      "en": "Open Pacific waters, especially around Isla del Coco.",
      "es": "Aguas abiertas del Pacífico, sobre todo alrededor de la Isla del Coco."
    },
    "threats": {
      "en": "Fishing nets and the trade in ray gill plates.",
      "es": "Las redes de pesca y el comercio de placas branquiales de rayas."
    },
    "help": {
      "en": [
        "Never buy ray products.",
        "Support Isla del Coco National Park.",
        "Report sightings to scientists."
      ],
      "es": [
        "Nunca compres productos de rayas.",
        "Apoya el Parque Nacional Isla del Coco.",
        "Reporta los avistamientos a los científicos."
      ]
    },
    "funFact": {
      "en": "It can dive more than 1,000 meters deep into the cold, dark ocean.",
      "es": "Puede bucear a más de 1000 metros de profundidad en el océano frío y oscuro."
    },
    "wiki": "Chilean_devil_ray"
  },
  {
    "id": "cimar-round-ray",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Urotrygon cimar",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Cimar Round Ray",
      "es": "Raya redonda del Cimar"
    },
    "summary": {
      "en": "A small round ray found only in the eastern Pacific, named after a Costa Rican ocean science center.",
      "es": "Una raya redonda y pequeña que solo vive en el Pacífico oriental, nombrada en honor a un centro costarricense de ciencias del mar."
    },
    "where": {
      "en": "Sandy and muddy bottoms of the Pacific coast, like the Gulf of Nicoya.",
      "es": "Fondos de arena y lodo de la costa pacífica, como el golfo de Nicoya."
    },
    "threats": {
      "en": "It's caught in shrimp nets.",
      "es": "Cae en las redes camaroneras."
    },
    "help": {
      "en": [
        "Support safer shrimp fishing.",
        "Shuffle your feet in shallow water.",
        "Learn about Costa Rican ocean science."
      ],
      "es": [
        "Apoya la pesca de camarón más segura.",
        "Arrastra los pies en el agua bajita.",
        "Aprende sobre la ciencia marina costarricense."
      ]
    },
    "funFact": {
      "en": "Its name honors CIMAR, the University of Costa Rica's marine research center.",
      "es": "Su nombre honra al CIMAR, el centro de investigación marina de la Universidad de Costa Rica."
    },
    "wiki": "Urotrygon_cimar"
  },
  {
    "id": "whitesnout-guitarfish",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Pseudobatos leucorhynchus",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Whitesnout Guitarfish",
      "es": "Guitarra trompa blanca"
    },
    "summary": {
      "en": "A guitarfish with a pale, see-through snout. It hunts small animals in the sand.",
      "es": "Una guitarra con el hocico claro y casi transparente. Caza animalitos en la arena."
    },
    "where": {
      "en": "Sandy Pacific coasts.",
      "es": "Costas arenosas del Pacífico."
    },
    "threats": {
      "en": "Shrimp nets and coastal fishing.",
      "es": "Las redes camaroneras y la pesca costera."
    },
    "help": {
      "en": [
        "Support safer fishing nets.",
        "Eat seafood from responsible fisheries.",
        "Shuffle your feet in shallow water."
      ],
      "es": [
        "Apoya redes de pesca más seguras.",
        "Consume mariscos de pesca responsable.",
        "Arrastra los pies en el agua bajita."
      ]
    },
    "funFact": {
      "en": "Guitarfish bury themselves in sand with only their eyes showing.",
      "es": "Las guitarras se entierran en la arena dejando solo los ojos afuera."
    },
    "wiki": "Pseudobatos_leucorhynchus"
  },
  {
    "id": "lace-brachy",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Brachyrhaphis rhabdophora",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Lace Brachy",
      "es": "Olomina rayada"
    },
    "summary": {
      "en": "A small, slim river fish with dark bars on its sides, found only in Costa Rica. It darts around in clear streams.",
      "es": "Un pez de río pequeño y delgado, con barras oscuras en los costados, que solo vive en Costa Rica. Se mueve rápido en quebradas claras."
    },
    "where": {
      "en": "Streams and small rivers of northwestern and central Costa Rica.",
      "es": "Quebradas y ríos pequeños del noroeste y el centro de Costa Rica."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Toothcarps are livebearers: instead of laying eggs, the mothers give birth to tiny baby fish that can swim right away.",
      "es": "Las olominas son vivíparas: en vez de poner huevos, las mamás dan a luz pececitos que ya saben nadar."
    },
    "wiki": "Brachyrhaphis_rhabdophora"
  },
  {
    "id": "cocos-wrasse",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Halichoeres discolor",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Cocos Wrasse",
      "es": "Señorita de Cocos"
    },
    "summary": {
      "en": "A colorful reef fish found only around Isla del Coco. It swims over rocks and corals looking for tiny animals to eat.",
      "es": "Un pez de arrecife colorido que solo vive alrededor de la Isla del Coco. Nada sobre rocas y corales buscando animalitos para comer."
    },
    "where": {
      "en": "Only the reefs of Isla del Coco.",
      "es": "Solo los arrecifes de la Isla del Coco."
    },
    "threats": {
      "en": "Living around just one island means warm El Niño years or reef damage there can hurt the whole species.",
      "es": "Vivir alrededor de una sola isla significa que los años calientes de El Niño o el daño al arrecife pueden afectar a toda la especie."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Support marine protected areas like Isla del Coco.",
        "Never buy reef fish caught from the wild for aquariums."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Apoya las áreas marinas protegidas como la Isla del Coco.",
        "Nunca compres peces de arrecife sacados de la naturaleza para acuarios."
      ]
    },
    "funFact": {
      "en": "Many wrasses start life as females and can later change into males!",
      "es": "¡Muchas señoritas empiezan su vida como hembras y luego pueden convertirse en machos!"
    },
    "wiki": "Halichoeres_discolor"
  },
  {
    "id": "t-bar-cichlid",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Amatitlania sajica",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "T-bar Cichlid",
      "es": "Congo de barra en T"
    },
    "summary": {
      "en": "A small cichlid with a dark bar on its side shaped like a T. It lives only in rivers of southern Costa Rica.",
      "es": "Un cíclido pequeño con una barra oscura en el costado en forma de T. Solo vive en ríos del sur de Costa Rica."
    },
    "where": {
      "en": "Rivers and streams of the South Pacific slope.",
      "es": "Ríos y quebradas de la vertiente del Pacífico Sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Cichlid parents guard their eggs and babies together, chasing away any fish that gets too close.",
      "es": "Los papás cíclidos cuidan juntos sus huevos y crías, y persiguen a cualquier pez que se acerque demasiado."
    },
    "wiki": "Amatitlania_sajica"
  },
  {
    "id": "diquis-cichlid",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Cribroheros diquis",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Diquís Cichlid",
      "es": "Mojarra del Diquís"
    },
    "summary": {
      "en": "A cichlid named after the Diquís region (the Térraba River valley) in southern Costa Rica, where it lives.",
      "es": "Un cíclido nombrado por la región del Diquís (el valle del río Térraba) en el sur de Costa Rica, donde vive."
    },
    "where": {
      "en": "Rivers of the South Pacific, especially the Térraba basin.",
      "es": "Ríos del Pacífico Sur, sobre todo la cuenca del Térraba."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Cichlid parents guard their eggs and babies together, chasing away any fish that gets too close.",
      "es": "Los papás cíclidos cuidan juntos sus huevos y crías, y persiguen a cualquier pez que se acerque demasiado."
    },
    "wiki": "Cribroheros_diquis"
  },
  {
    "id": "red-striped-wrasse",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Halichoeres salmofasciatus",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Red-striped Wrasse",
      "es": "Señorita rayada"
    },
    "summary": {
      "en": "A bright reef fish with salmon-red stripes, found only around Isla del Coco.",
      "es": "Un pez de arrecife brillante con rayas rojo salmón, que solo vive alrededor de la Isla del Coco."
    },
    "where": {
      "en": "Only the reefs of Isla del Coco.",
      "es": "Solo los arrecifes de la Isla del Coco."
    },
    "threats": {
      "en": "Its only home is one island's reefs, which warm El Niño years can damage.",
      "es": "Su único hogar son los arrecifes de una isla, que los años calientes de El Niño pueden dañar."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Support marine protected areas like Isla del Coco.",
        "Never buy reef fish caught from the wild for aquariums."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Apoya las áreas marinas protegidas como la Isla del Coco.",
        "Nunca compres peces de arrecife sacados de la naturaleza para acuarios."
      ]
    },
    "funFact": {
      "en": "Wrasses sleep at night buried in the sand or tucked into cracks in the rocks.",
      "es": "Las señoritas duermen de noche enterradas en la arena o metidas en grietas de las rocas."
    },
    "wiki": "Halichoeres_salmofasciatus"
  },
  {
    "id": "terraba-brachy",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Brachyrhaphis terrabensis",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Térraba Brachy",
      "es": "Olomina del Térraba"
    },
    "summary": {
      "en": "A small livebearer fish of the Térraba River area. Males have colorful fins they show off to females.",
      "es": "Un pez vivíparo pequeño de la zona del río Térraba. Los machos tienen aletas coloridas que presumen ante las hembras."
    },
    "where": {
      "en": "Streams of the South Pacific, around the Térraba River.",
      "es": "Quebradas del Pacífico Sur, alrededor del río Térraba."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Toothcarps are livebearers: instead of laying eggs, the mothers give birth to tiny baby fish that can swim right away.",
      "es": "Las olominas son vivíparas: en vez de poner huevos, las mamás dan a luz pececitos que ya saben nadar."
    },
    "wiki": "Brachyrhaphis_terrabensis"
  },
  {
    "id": "holdridges-brachy",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Brachyrhaphis holdridgei",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Holdridge's Brachy",
      "es": "Olomina de Holdridge"
    },
    "summary": {
      "en": "A small livebearer fish named after Leslie Holdridge, a famous scientist who studied Costa Rica's forests.",
      "es": "Un pez vivíparo pequeño nombrado por Leslie Holdridge, un famoso científico que estudió los bosques de Costa Rica."
    },
    "where": {
      "en": "Streams in Costa Rica and nearby Panama.",
      "es": "Quebradas de Costa Rica y el Panamá cercano."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Toothcarps are livebearers: instead of laying eggs, the mothers give birth to tiny baby fish that can swim right away.",
      "es": "Las olominas son vivíparas: en vez de poner huevos, las mamás dan a luz pececitos que ya saben nadar."
    },
    "wiki": "Brachyrhaphis_holdridgei"
  },
  {
    "id": "cocos-triplefin",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Axoclinus cocoensis",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Cocos Triplefin",
      "es": "Tres aletas de Cocos"
    },
    "summary": {
      "en": "A tiny fish with three back fins that perches on rocks with its belly fins, found only at Isla del Coco.",
      "es": "Un pez diminuto con tres aletas en la espalda que se posa en las rocas usando sus aletas del vientre. Solo vive en la Isla del Coco."
    },
    "where": {
      "en": "Only the rocky shores and reefs of Isla del Coco.",
      "es": "Solo las costas rocosas y arrecifes de la Isla del Coco."
    },
    "threats": {
      "en": "Its tiny range makes it sensitive to warm El Niño years and reef damage.",
      "es": "Su área tan pequeña lo hace sensible a los años calientes de El Niño y al daño de los arrecifes."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Support marine protected areas like Isla del Coco.",
        "Never buy reef fish caught from the wild for aquariums."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Apoya las áreas marinas protegidas como la Isla del Coco.",
        "Nunca compres peces de arrecife sacados de la naturaleza para acuarios."
      ]
    },
    "funFact": {
      "en": "Triplefins are named for their back fin, which is split into three separate parts.",
      "es": "Se llaman tres aletas porque su aleta de la espalda está dividida en tres partes separadas."
    },
    "wiki": "Axoclinus_cocoensis"
  },
  {
    "id": "sailfin-grouper",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Mycteroperca olfax",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Sailfin Grouper",
      "es": "Bacalao de Galápagos"
    },
    "summary": {
      "en": "A big, strong grouper with a tall back fin. It hunts fish on rocky reefs of the open Pacific islands.",
      "es": "Un mero grande y fuerte con una aleta alta en la espalda. Caza peces en arrecifes rocosos de las islas del Pacífico."
    },
    "where": {
      "en": "Isla del Coco, and the Galápagos Islands.",
      "es": "La Isla del Coco y las islas Galápagos."
    },
    "threats": {
      "en": "It has been heavily fished, and big groupers take many years to grow.",
      "es": "Ha sido pescado intensamente, y los meros grandes tardan muchos años en crecer."
    },
    "help": {
      "en": [
        "Eat seafood from responsible fisheries, and only adult fish.",
        "Respect closed fishing seasons (vedas).",
        "Support marine protected areas."
      ],
      "es": [
        "Consume mariscos de pesca responsable, y solo peces adultos.",
        "Respeta las vedas de pesca.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Groupers can change from female to male as they get older and bigger.",
      "es": "Los meros pueden cambiar de hembra a macho cuando se hacen mayores y más grandes."
    },
    "wiki": "Sailfin_grouper"
  },
  {
    "id": "golden-teddy",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Xenophallus umbratilis",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Golden Teddy",
      "es": "Olomina dorada"
    },
    "summary": {
      "en": "A tiny golden livebearer fish that lives in shady forest streams.",
      "es": "Un pececito vivíparo dorado que vive en quebradas sombreadas del bosque."
    },
    "where": {
      "en": "Forest streams of the northern plains and Caribbean, near the Nicaragua border.",
      "es": "Quebradas de bosque de las llanuras del norte y el Caribe, cerca de la frontera con Nicaragua."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Toothcarps are livebearers: instead of laying eggs, the mothers give birth to tiny baby fish that can swim right away.",
      "es": "Las olominas son vivíparas: en vez de poner huevos, las mamás dan a luz pececitos que ya saben nadar."
    },
    "wiki": "Xenophallus_umbratilis"
  },
  {
    "id": "buroca-toothcarp",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Poeciliopsis retropinna",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Buroca Toothcarp",
      "es": "Olomina de Buroca"
    },
    "summary": {
      "en": "A small livebearer fish of rivers in southern Costa Rica and western Panama.",
      "es": "Un pez vivíparo pequeño de los ríos del sur de Costa Rica y el oeste de Panamá."
    },
    "where": {
      "en": "Rivers and streams of the South Pacific.",
      "es": "Ríos y quebradas del Pacífico Sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Toothcarps are livebearers: instead of laying eggs, the mothers give birth to tiny baby fish that can swim right away.",
      "es": "Las olominas son vivíparas: en vez de poner huevos, las mamás dan a luz pececitos que ya saben nadar."
    },
    "wiki": "Poeciliopsis_retropinna"
  },
  {
    "id": "longjaw-tetra",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Astyanax bransfordii",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Longjaw Tetra",
      "es": "Sardina de quijada larga"
    },
    "summary": {
      "en": "A small, silvery river fish with a long jaw that hunts tiny animals in streams.",
      "es": "Un pez plateado y pequeño de río, con la quijada larga, que caza animalitos en las quebradas."
    },
    "where": {
      "en": "Rivers of the Caribbean side and northern plains.",
      "es": "Ríos del lado caribe y las llanuras del norte."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Tetras swim in shiny groups called schools, which makes it harder for predators to pick just one.",
      "es": "Las sardinitas nadan en grupos brillantes llamados cardúmenes, así a los depredadores les cuesta escoger solo una."
    },
    "wiki": "Astyanax_bransfordii"
  },
  {
    "id": "candela",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Lebiasina boruca",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Candela",
      "es": "Candela"
    },
    "summary": {
      "en": "A slim river fish with a bright spot, found only in southern Costa Rica. Its name means 'candle'.",
      "es": "Un pez de río delgado con una mancha brillante, que solo vive en el sur de Costa Rica."
    },
    "where": {
      "en": "Streams of the Térraba and Boruca area, in the South Pacific.",
      "es": "Quebradas de la zona del Térraba y Boruca, en el Pacífico Sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Its scientific name honors the Boruca people, whose lands are where it lives.",
      "es": "Su nombre científico honra al pueblo boruca, en cuyas tierras vive."
    },
    "wiki": "Lebiasina_boruca"
  },
  {
    "id": "topaz-cichlid",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Amatitlania myrnae",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Topaz Cichlid",
      "es": "Congo topacio"
    },
    "summary": {
      "en": "A small cichlid with golden, shiny scales like the topaz gem, found only in Costa Rica.",
      "es": "Un cíclido pequeño con escamas doradas y brillantes como la gema topacio, que solo vive en Costa Rica."
    },
    "where": {
      "en": "Streams of the Caribbean slope.",
      "es": "Quebradas de la vertiente caribe."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Cichlid parents guard their eggs and babies together, chasing away any fish that gets too close.",
      "es": "Los papás cíclidos cuidan juntos sus huevos y crías, y persiguen a cualquier pez que se acerque demasiado."
    },
    "wiki": "Amatitlania_myrnae"
  },
  {
    "id": "black-wrasse",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Halichoeres adustus",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Black Wrasse",
      "es": "Señorita negra"
    },
    "summary": {
      "en": "A dark wrasse of the rocky shores of eastern Pacific islands, like Isla del Coco.",
      "es": "Una señorita oscura de las costas rocosas de islas del Pacífico oriental, como la Isla del Coco."
    },
    "where": {
      "en": "Shallow rocky reefs of Isla del Coco.",
      "es": "Arrecifes rocosos poco profundos de la Isla del Coco."
    },
    "threats": {
      "en": "It lives around only a few islands, so warm El Niño years and reef damage are dangers.",
      "es": "Vive alrededor de pocas islas, así que los años calientes de El Niño y el daño a los arrecifes son peligros."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Support marine protected areas like Isla del Coco.",
        "Never buy reef fish caught from the wild for aquariums."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Apoya las áreas marinas protegidas como la Isla del Coco.",
        "Nunca compres peces de arrecife sacados de la naturaleza para acuarios."
      ]
    },
    "funFact": {
      "en": "Wrasses swim mostly with their front fins, flapping them like little wings.",
      "es": "Las señoritas nadan sobre todo con sus aletas delanteras, moviéndolas como alitas."
    },
    "wiki": "Black_wrasse"
  },
  {
    "id": "tufted-blenny",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Mccoskerichthys sandae",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Tufted Blenny",
      "es": "Trambollo copetudo"
    },
    "summary": {
      "en": "A tiny, colorful fish with a feathery tuft on its head that lives inside empty worm tubes on rocks.",
      "es": "Un pez diminuto y colorido con un copete plumoso en la cabeza que vive dentro de tubos vacíos de gusanos en las rocas."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast.",
      "es": "Arrecifes rocosos de la costa pacífica."
    },
    "threats": {
      "en": "It lives in a small area of the eastern Pacific and depends on healthy reefs.",
      "es": "Vive en un área pequeña del Pacífico oriental y depende de arrecifes sanos."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Support marine protected areas like Isla del Coco.",
        "Never buy reef fish caught from the wild for aquariums."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Apoya las áreas marinas protegidas como la Isla del Coco.",
        "Nunca compres peces de arrecife sacados de la naturaleza para acuarios."
      ]
    },
    "funFact": {
      "en": "It pokes just its head out of its little tube home to watch for food.",
      "es": "Solo saca la cabeza de su casita de tubo para buscar comida."
    },
    "wiki": "Mccoskerichthys"
  },
  {
    "id": "atlantic-tarpon",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Megalops atlanticus",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Atlantic Tarpon",
      "es": "Sábalo"
    },
    "summary": {
      "en": "A huge silver fish with big shiny scales that can leap high out of the water. It can gulp air from the surface!",
      "es": "¡Un pez plateado enorme con escamas grandes y brillantes que puede saltar alto fuera del agua. Puede tomar aire de la superficie!"
    },
    "where": {
      "en": "Rivers, lagoons and coasts of the Caribbean, like Barra del Colorado, Tortuguero and the Río San Juan.",
      "es": "Ríos, lagunas y costas del Caribe, como Barra del Colorado, Tortuguero y el río San Juan."
    },
    "threats": {
      "en": "Overfishing and the loss of mangroves and lagoons where young tarpon grow.",
      "es": "La sobrepesca y la pérdida de manglares y lagunas donde crecen los sábalos jóvenes."
    },
    "help": {
      "en": [
        "Eat seafood from responsible fisheries, and only adult fish.",
        "Respect closed fishing seasons (vedas).",
        "Support marine protected areas."
      ],
      "es": [
        "Consume mariscos de pesca responsable, y solo peces adultos.",
        "Respeta las vedas de pesca.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Tarpon can live more than 50 years and weigh more than an adult person.",
      "es": "Los sábalos pueden vivir más de 50 años y pesar más que una persona adulta."
    },
    "wiki": "Atlantic_tarpon"
  },
  {
    "id": "cardinal-brachy",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Brachyrhaphis roseni",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Cardinal Brachy",
      "es": "Olomina cardenal"
    },
    "summary": {
      "en": "A small livebearer fish whose males have bright red-orange fins, like a cardinal bird.",
      "es": "Un pez vivíparo pequeño cuyos machos tienen aletas rojo anaranjado brillante, como un cardenal."
    },
    "where": {
      "en": "Streams of the South Pacific and western Panama.",
      "es": "Quebradas del Pacífico Sur y el oeste de Panamá."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Toothcarps are livebearers: instead of laying eggs, the mothers give birth to tiny baby fish that can swim right away.",
      "es": "Las olominas son vivíparas: en vez de poner huevos, las mamás dan a luz pececitos que ya saben nadar."
    },
    "wiki": "Brachyrhaphis_roseni"
  },
  {
    "id": "parismina-bishop",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Hiatirhaphis parismina",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Parismina Bishop",
      "es": "Olomina del Parismina"
    },
    "summary": {
      "en": "A tiny livebearer fish named after the Parismina River on the Caribbean side.",
      "es": "Un pececito vivíparo nombrado por el río Parismina, en el lado caribe."
    },
    "where": {
      "en": "Streams of the Caribbean lowlands.",
      "es": "Quebradas de las tierras bajas del Caribe."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Toothcarps are livebearers: instead of laying eggs, the mothers give birth to tiny baby fish that can swim right away.",
      "es": "Las olominas son vivíparas: en vez de poner huevos, las mamás dan a luz pececitos que ya saben nadar."
    },
    "wiki": "Brachyrhaphis_parismina"
  },
  {
    "id": "few-spotted-toothcarp",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Poeciliopsis paucimaculata",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Few-spotted Toothcarp",
      "es": "Olomina de pocas manchas"
    },
    "summary": {
      "en": "A small livebearer fish with only a few dark spots, found only in Costa Rica.",
      "es": "Un pez vivíparo pequeño con solo unas pocas manchas oscuras, que solo vive en Costa Rica."
    },
    "where": {
      "en": "A few streams of the Pacific slope.",
      "es": "Unas pocas quebradas de la vertiente pacífica."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Toothcarps are livebearers: instead of laying eggs, the mothers give birth to tiny baby fish that can swim right away.",
      "es": "Las olominas son vivíparas: en vez de poner huevos, las mamás dan a luz pececitos que ya saben nadar."
    },
    "wiki": "Poeciliopsis_paucimaculata"
  },
  {
    "id": "american-eel",
    "group": "sea",
    "emoji": "🐍",
    "scientific": "Anguilla rostrata",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "American Eel",
      "es": "Anguila americana"
    },
    "summary": {
      "en": "A long, snake-like fish that grows up in rivers and then swims thousands of kilometers to the Sargasso Sea to lay its eggs.",
      "es": "Un pez largo, parecido a una serpiente, que crece en los ríos y luego nada miles de kilómetros hasta el mar de los Sargazos para poner sus huevos."
    },
    "where": {
      "en": "Rivers and lagoons of the Caribbean side.",
      "es": "Ríos y lagunas del lado caribe."
    },
    "threats": {
      "en": "Dams block its way up rivers, and overfishing of baby eels has made it endangered.",
      "es": "Las represas le bloquean el paso por los ríos, y la sobrepesca de anguilas bebés la ha puesto en peligro."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Every American eel in the world was born in the same part of the ocean: the Sargasso Sea.",
      "es": "Todas las anguilas americanas del mundo nacieron en la misma parte del océano: el mar de los Sargazos."
    },
    "wiki": "American_eel"
  },
  {
    "id": "lane-snapper",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Lutjanus synagris",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Lane Snapper",
      "es": "Pargo rubia"
    },
    "summary": {
      "en": "A pinkish snapper with yellow stripes along its sides and a dark spot near its tail.",
      "es": "Un pargo rosado con rayas amarillas en los costados y una mancha oscura cerca de la cola."
    },
    "where": {
      "en": "Reefs, seagrass and sandy bottoms of the Caribbean coast.",
      "es": "Arrecifes, pastos marinos y fondos de arena de la costa caribe."
    },
    "threats": {
      "en": "It's caught a lot, including young fish that haven't had babies yet.",
      "es": "Lo pescan mucho, incluidos peces jóvenes que todavía no han tenido crías."
    },
    "help": {
      "en": [
        "Eat seafood from responsible fisheries, and only adult fish.",
        "Respect closed fishing seasons (vedas).",
        "Support marine protected areas."
      ],
      "es": [
        "Consume mariscos de pesca responsable, y solo peces adultos.",
        "Respeta las vedas de pesca.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Young snappers grow up in seagrass and mangroves before moving to reefs.",
      "es": "Los pargos jóvenes crecen en pastos marinos y manglares antes de mudarse a los arrecifes."
    },
    "wiki": "Lane_snapper"
  },
  {
    "id": "hubbs-silverside",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Atherinella hubbsi",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Hubbs' Silverside",
      "es": "Plateadito centroamericano"
    },
    "summary": {
      "en": "A small, see-through fish with a shiny silver stripe on its side that swims in groups near the surface.",
      "es": "Un pez pequeño y transparente con una raya plateada brillante en el costado, que nada en grupos cerca de la superficie."
    },
    "where": {
      "en": "Rivers and lagoons of the Caribbean and northern plains.",
      "es": "Ríos y lagunas del Caribe y las llanuras del norte."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Silversides are food for many bigger fish and birds, so they're an important part of the river food web.",
      "es": "Los plateaditos son comida de muchos peces y aves más grandes, así que son una parte importante de la red alimenticia del río."
    },
    "wiki": "Atherinella"
  },
  {
    "id": "bussings-cichlid",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Cribroheros bussingi",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Bussing's Cichlid",
      "es": "Mojarra de Bussing"
    },
    "summary": {
      "en": "A cichlid found only in Costa Rica, named after William Bussing, who studied Costa Rica's freshwater fish.",
      "es": "Un cíclido que solo vive en Costa Rica, nombrado por William Bussing, quien estudió los peces de agua dulce del país."
    },
    "where": {
      "en": "A few rivers of Costa Rica.",
      "es": "Unos pocos ríos de Costa Rica."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Cichlid parents guard their eggs and babies together, chasing away any fish that gets too close.",
      "es": "Los papás cíclidos cuidan juntos sus huevos y crías, y persiguen a cualquier pez que se acerque demasiado."
    },
    "wiki": "Cribroheros"
  },
  {
    "id": "savage-tetra",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Hyphessobrycon savagei",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Savage's Tetra",
      "es": "Sardinita de Savage"
    },
    "summary": {
      "en": "A tiny tetra found only in southern Costa Rica, named after Jay Savage, an expert on Costa Rica's wildlife.",
      "es": "Una sardinita diminuta que solo vive en el sur de Costa Rica, nombrada por Jay Savage, experto en la fauna del país."
    },
    "where": {
      "en": "Streams of the South Pacific.",
      "es": "Quebradas del Pacífico Sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Tetras swim in shiny groups called schools, which makes it harder for predators to pick just one.",
      "es": "Las sardinitas nadan en grupos brillantes llamados cardúmenes, así a los depredadores les cuesta escoger solo una."
    },
    "wiki": "Hyphessobrycon_savagei"
  },
  {
    "id": "lyons-cichlid",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Amphilophus lyonsi",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Lyons' Cichlid",
      "es": "Mojarra de Lyons"
    },
    "summary": {
      "en": "A cichlid of rivers in southern Costa Rica and western Panama. Adults can grow a bump on their forehead.",
      "es": "Un cíclido de los ríos del sur de Costa Rica y el oeste de Panamá. Los adultos pueden tener un chichón en la frente."
    },
    "where": {
      "en": "Rivers of the South Pacific.",
      "es": "Ríos del Pacífico Sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Cichlid parents guard their eggs and babies together, chasing away any fish that gets too close.",
      "es": "Los papás cíclidos cuidan juntos sus huevos y crías, y persiguen a cualquier pez que se acerque demasiado."
    },
    "wiki": "Amphilophus_lyonsi"
  },
  {
    "id": "rooster-hind",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Hyporthodus acanthistius",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Rooster Hind",
      "es": "Baqueta"
    },
    "summary": {
      "en": "A reddish grouper with a big mouth that lives on rocky bottoms. It's prized by fishers.",
      "es": "Un mero rojizo con una boca grande que vive en fondos rocosos. Los pescadores lo buscan mucho."
    },
    "where": {
      "en": "Rocky bottoms along the Pacific coast.",
      "es": "Fondos rocosos de la costa pacífica."
    },
    "threats": {
      "en": "Heavy fishing, and it grows slowly.",
      "es": "La pesca intensa, y además crece despacio."
    },
    "help": {
      "en": [
        "Eat seafood from responsible fisheries, and only adult fish.",
        "Respect closed fishing seasons (vedas).",
        "Support marine protected areas."
      ],
      "es": [
        "Consume mariscos de pesca responsable, y solo peces adultos.",
        "Respeta las vedas de pesca.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Groupers like this can live for decades if they are not caught.",
      "es": "Los meros como este pueden vivir décadas si no los pescan."
    },
    "wiki": "Rooster_hind"
  },
  {
    "id": "panama-convict-cichlid",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Amatitlania kanna",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Panama Convict Cichlid",
      "es": "Congo de Panamá"
    },
    "summary": {
      "en": "A small striped cichlid with dark bars like an old-fashioned prison uniform.",
      "es": "Un cíclido pequeño y rayado, con barras oscuras como un viejo uniforme de prisionero."
    },
    "where": {
      "en": "Streams of the southern Caribbean, near the Panama border.",
      "es": "Quebradas del Caribe sur, cerca de la frontera con Panamá."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Cichlid parents guard their eggs and babies together, chasing away any fish that gets too close.",
      "es": "Los papás cíclidos cuidan juntos sus huevos y crías, y persiguen a cualquier pez que se acerque demasiado."
    },
    "wiki": "Amatitlania_kanna"
  },
  {
    "id": "ilses-tetra",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Roeboides ilseae",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Ilse's Tetra",
      "es": "Sardina de Ilse"
    },
    "summary": {
      "en": "A see-through tetra found only in Costa Rica. It's known for nibbling scales off other fish!",
      "es": "¡Una sardina transparente que solo vive en Costa Rica. Es conocida por mordisquear escamas de otros peces!"
    },
    "where": {
      "en": "Rivers of the South Pacific.",
      "es": "Ríos del Pacífico Sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Some Roeboides tetras eat the scales of other fish, taking a quick bite and darting away.",
      "es": "Algunas sardinas Roeboides comen escamas de otros peces: dan un mordisco rápido y se van."
    },
    "wiki": "Roeboides"
  },
  {
    "id": "arenal-rivulus",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Cynodonichthys fuscolineatus",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Arenal Rivulus",
      "es": "Rívulo del Arenal"
    },
    "summary": {
      "en": "A small killifish with dark lines that lives in shallow forest streams around Arenal, found only in Costa Rica.",
      "es": "Un killi pequeño con líneas oscuras que vive en quebradas poco profundas del bosque alrededor del Arenal. Solo existe en Costa Rica."
    },
    "where": {
      "en": "Streams in the Arenal area and the northern plains.",
      "es": "Quebradas de la zona del Arenal y las llanuras del norte."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Rivulus killifish can wriggle across wet ground from one puddle to another, and even jump out of the water!",
      "es": "¡Los rívulos pueden culebrear por el suelo mojado de un charco a otro, y hasta saltar fuera del agua!"
    },
    "wiki": "Cynodonichthys"
  },
  {
    "id": "pearl-cichlid",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Cribroheros rhytisma",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Pearl Cichlid",
      "es": "Mojarra perla"
    },
    "summary": {
      "en": "A cichlid with shiny pale spots like little pearls. It lives in rivers of the Caribbean slope.",
      "es": "Un cíclido con manchitas claras y brillantes como perlas. Vive en ríos de la vertiente caribe."
    },
    "where": {
      "en": "Rivers of the southern Caribbean.",
      "es": "Ríos del Caribe sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Cichlid parents guard their eggs and babies together, chasing away any fish that gets too close.",
      "es": "Los papás cíclidos cuidan juntos sus huevos y crías, y persiguen a cualquier pez que se acerque demasiado."
    },
    "wiki": "Cribroheros"
  },
  {
    "id": "siegfrieds-rivulus",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Cynodonichthys siegfriedi",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Siegfried's Rivulus",
      "es": "Rívulo de Siegfried"
    },
    "summary": {
      "en": "A small killifish found only in Costa Rica, living in tiny streams and puddles in the forest.",
      "es": "Un killi pequeño que solo vive en Costa Rica, en quebraditas y charcos del bosque."
    },
    "where": {
      "en": "Forest streams of Costa Rica.",
      "es": "Quebradas de bosque de Costa Rica."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Rivulus killifish can wriggle across wet ground from one puddle to another, and even jump out of the water!",
      "es": "¡Los rívulos pueden culebrear por el suelo mojado de un charco a otro, y hasta saltar fuera del agua!"
    },
    "wiki": "Cynodonichthys"
  },
  {
    "id": "creek-tetra",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Eretmobrycon terrabensis",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Creek Tetra",
      "es": "Sardina del Térraba"
    },
    "summary": {
      "en": "A silvery tetra of the Térraba River area, found only in Costa Rica.",
      "es": "Una sardina plateada de la zona del río Térraba, que solo vive en Costa Rica."
    },
    "where": {
      "en": "Streams of the South Pacific.",
      "es": "Quebradas del Pacífico Sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Tetras swim in shiny groups called schools, which makes it harder for predators to pick just one.",
      "es": "Las sardinitas nadan en grupos brillantes llamados cardúmenes, así a los depredadores les cuesta escoger solo una."
    },
    "wiki": "Bryconamericus"
  },
  {
    "id": "striated-blenny",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Hypsoblennius striatus",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Striated Blenny",
      "es": "Trambollo estriado"
    },
    "summary": {
      "en": "A small, big-eyed fish with stripes that hides in holes and cracks of rocky shores.",
      "es": "Un pez pequeño de ojos grandes con rayas, que se esconde en huecos y grietas de las costas rocosas."
    },
    "where": {
      "en": "Rocky shores of the Pacific coast.",
      "es": "Costas rocosas del Pacífico."
    },
    "threats": {
      "en": "It depends on healthy rocky reefs and clean coastal water.",
      "es": "Depende de arrecifes rocosos sanos y agua costera limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Support marine protected areas like Isla del Coco.",
        "Never buy reef fish caught from the wild for aquariums."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Apoya las áreas marinas protegidas como la Isla del Coco.",
        "Nunca compres peces de arrecife sacados de la naturaleza para acuarios."
      ]
    },
    "funFact": {
      "en": "Blennies can perch on rocks using their fins, watching the world with their big eyes.",
      "es": "Los trambollos se posan en las rocas usando sus aletas, mirando el mundo con sus ojos grandes."
    },
    "wiki": "Hypsoblennius_striatus"
  },
  {
    "id": "semaphore-tetra",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Pterobrycon myrnae",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Semaphore Tetra",
      "es": "Sardina semáforo"
    },
    "summary": {
      "en": "A small tetra found only in Costa Rica. Males have special scales that they flash like signal flags.",
      "es": "Una sardina pequeña que solo vive en Costa Rica. Los machos tienen escamas especiales que muestran como banderas de señales."
    },
    "where": {
      "en": "Streams of the South Pacific.",
      "es": "Quebradas del Pacífico Sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Its name comes from the 'semaphore', a way of sending messages with flags.",
      "es": "Su nombre viene del 'semáforo' de banderas, una forma de enviar mensajes con banderines."
    },
    "wiki": "Pterobrycon_myrnae"
  },
  {
    "id": "nicaragua-gizzard-shad",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Dorosoma chavesi",
    "status": "NT",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Nicaragua Gizzard Shad",
      "es": "Sardina de Nicaragua"
    },
    "summary": {
      "en": "A silvery, deep-bodied fish that filters tiny food from the water. It lives in big lakes and rivers.",
      "es": "Un pez plateado de cuerpo alto que filtra comida diminuta del agua. Vive en lagos y ríos grandes."
    },
    "where": {
      "en": "The Río San Juan area and northern plains, connected to Lake Nicaragua.",
      "es": "La zona del río San Juan y las llanuras del norte, conectadas al lago de Nicaragua."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Its stomach has a tough part called a gizzard, like a chicken's, to grind its food.",
      "es": "Su estómago tiene una parte dura llamada molleja, como la de las gallinas, para moler la comida."
    },
    "wiki": "Dorosoma_chavesi"
  },
  {
    "id": "red-dotted-rivulus",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Cynodonichthys rubripunctatus",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Red-dotted Rivulus",
      "es": "Rívulo de puntos rojos"
    },
    "summary": {
      "en": "A small killifish covered in little red dots that lives in tiny forest streams.",
      "es": "Un killi pequeño cubierto de puntitos rojos que vive en quebraditas del bosque."
    },
    "where": {
      "en": "Forest streams of the Caribbean slope.",
      "es": "Quebradas de bosque de la vertiente caribe."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Rivulus killifish can wriggle across wet ground from one puddle to another, and even jump out of the water!",
      "es": "¡Los rívulos pueden culebrear por el suelo mojado de un charco a otro, y hasta saltar fuera del agua!"
    },
    "wiki": "Cynodonichthys"
  },
  {
    "id": "flame-rivulus",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Cynodonichthys uroflammeus",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Flame Rivulus",
      "es": "Rívulo de cola de fuego"
    },
    "summary": {
      "en": "A small killifish found only in Costa Rica, with a fiery orange tail.",
      "es": "Un killi pequeño que solo vive en Costa Rica, con una cola anaranjada como fuego."
    },
    "where": {
      "en": "Forest streams of Costa Rica.",
      "es": "Quebradas de bosque de Costa Rica."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Rivulus killifish can wriggle across wet ground from one puddle to another, and even jump out of the water!",
      "es": "¡Los rívulos pueden culebrear por el suelo mojado de un charco a otro, y hasta saltar fuera del agua!"
    },
    "wiki": "Cynodonichthys"
  },
  {
    "id": "costa-rica-river-goby",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Sicydium adelum",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Costa Rican Climbing Goby",
      "es": "Tití costarricense"
    },
    "summary": {
      "en": "A small goby found only in Costa Rica that climbs up rocky rivers using a suction cup on its belly.",
      "es": "Un gobio pequeño que solo vive en Costa Rica y sube por ríos rocosos usando una ventosa en su panza."
    },
    "where": {
      "en": "Rocky rivers of Costa Rica.",
      "es": "Ríos rocosos de Costa Rica."
    },
    "threats": {
      "en": "Dams and polluted rivers block its trip between the sea and the mountains.",
      "es": "Las represas y los ríos contaminados bloquean su viaje entre el mar y las montañas."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Its babies drift out to sea, then the young fish climb back up rivers, even up waterfalls!",
      "es": "¡Sus crías bajan hasta el mar, y luego los pececitos vuelven a subir los ríos, hasta por cataratas!"
    },
    "wiki": "Sicydium"
  },
  {
    "id": "four-spotted-merry-widow",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Phallichthys quadripunctatus",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Four-spotted Merry Widow",
      "es": "Olomina de cuatro puntos"
    },
    "summary": {
      "en": "A tiny livebearer fish found only in Costa Rica, with four dark spots on its side.",
      "es": "Un pececito vivíparo que solo vive en Costa Rica, con cuatro puntos oscuros en el costado."
    },
    "where": {
      "en": "Streams of the southern Caribbean.",
      "es": "Quebradas del Caribe sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Toothcarps are livebearers: instead of laying eggs, the mothers give birth to tiny baby fish that can swim right away.",
      "es": "Las olominas son vivíparas: en vez de poner huevos, las mamás dan a luz pececitos que ya saben nadar."
    },
    "wiki": "Phallichthys"
  },
  {
    "id": "terraba-tetra",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Pseudocheirodon terrabae",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Térraba Tetra",
      "es": "Sardinita del Térraba"
    },
    "summary": {
      "en": "A tiny tetra found only in the Térraba River area of southern Costa Rica.",
      "es": "Una sardinita diminuta que solo vive en la zona del río Térraba, en el sur de Costa Rica."
    },
    "where": {
      "en": "Streams of the Térraba basin, South Pacific.",
      "es": "Quebradas de la cuenca del Térraba, Pacífico Sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Tetras swim in shiny groups called schools, which makes it harder for predators to pick just one.",
      "es": "Las sardinitas nadan en grupos brillantes llamados cardúmenes, así a los depredadores les cuesta escoger solo una."
    },
    "wiki": "Pseudocheirodon"
  },
  {
    "id": "santa-elena-toothcarp",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Poeciliopsis santaelena",
    "status": "VU",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Santa Elena Toothcarp",
      "es": "Olomina de Santa Elena"
    },
    "summary": {
      "en": "A small livebearer fish found only in the Santa Elena Peninsula area of Guanacaste.",
      "es": "Un pez vivíparo pequeño que solo vive en la zona de la península de Santa Elena, en Guanacaste."
    },
    "where": {
      "en": "Streams of the Santa Elena Peninsula, in Guanacaste.",
      "es": "Quebradas de la península de Santa Elena, en Guanacaste."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Toothcarps are livebearers: instead of laying eggs, the mothers give birth to tiny baby fish that can swim right away.",
      "es": "Las olominas son vivíparas: en vez de poner huevos, las mamás dan a luz pececitos que ya saben nadar."
    },
    "wiki": "Poeciliopsis"
  },
  {
    "id": "sixaola-tetra",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Astyanax anai",
    "status": "EN",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Sixaola River Tetra",
      "es": "Sardina del Sixaola"
    },
    "summary": {
      "en": "A small silvery tetra found only in the Sixaola River area, on the border with Panama.",
      "es": "Una sardina plateada pequeña que solo vive en la zona del río Sixaola, en la frontera con Panamá."
    },
    "where": {
      "en": "The Sixaola River basin, in the southern Caribbean.",
      "es": "La cuenca del río Sixaola, en el Caribe sur."
    },
    "threats": {
      "en": "It lives in only a few rivers, so pollution, dams, mud from deforestation and invasive fish like tilapia are big dangers.",
      "es": "Vive en pocos ríos, así que la contaminación, las represas, el barro de la deforestación y peces invasores como la tilapia son grandes peligros."
    },
    "help": {
      "en": [
        "Keep rivers and streams clean: never throw trash or chemicals in them.",
        "Protect the trees along riverbanks: their shade keeps the water cool.",
        "Never release aquarium fish into rivers."
      ],
      "es": [
        "Mantén limpios los ríos y quebradas: nunca tires basura ni químicos en ellos.",
        "Protege los árboles de las orillas: su sombra mantiene fresca el agua.",
        "Nunca sueltes peces de acuario en los ríos."
      ]
    },
    "funFact": {
      "en": "Tetras swim in shiny groups called schools, which makes it harder for predators to pick just one.",
      "es": "Las sardinitas nadan en grupos brillantes llamados cardúmenes, así a los depredadores les cuesta escoger solo una."
    },
    "wiki": "Astyanax_anai"
  },
  {
    "id": "panamic-sergeant-major",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Abudefduf troschelii",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Panamic Sergeant Major",
      "es": "Petaca banderita"
    },
    "summary": {
      "en": "A yellow-and-silver fish with five black stripes, like a sergeant's badge. Big groups swim around rocky reefs.",
      "es": "Un pez amarillo y plateado con cinco rayas negras, como las insignias de un sargento. Grupos grandes nadan alrededor de los arrecifes rocosos."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Males guard purple egg patches on the rocks and turn darker blue while they're on duty.",
      "es": "Los machos cuidan parches de huevos morados en las rocas y se ponen azul oscuro mientras están de guardia."
    },
    "wiki": "Abudefduf_troschelii"
  },
  {
    "id": "guineafowl-puffer",
    "group": "sea",
    "emoji": "🐡",
    "scientific": "Arothron meleagris",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Guineafowl Puffer",
      "es": "Botete de puntos blancos"
    },
    "summary": {
      "en": "A round pufferfish covered in white polka dots. Some are bright golden yellow! It can blow itself up like a balloon.",
      "es": "¡Un pez globo redondo cubierto de lunares blancos. Algunos son amarillo dorado brillante! Puede inflarse como un globo."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Its body contains a strong poison, so never eat pufferfish or touch one.",
      "es": "Su cuerpo tiene un veneno fuerte, así que nunca comas ni toques un pez globo."
    },
    "wiki": "Guineafowl_puffer"
  },
  {
    "id": "acapulco-damselfish",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Stegastes acapulcoensis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Acapulco Damselfish",
      "es": "Jaqueta acapulqueña"
    },
    "summary": {
      "en": "A dark, feisty little fish that 'farms' patches of algae on rocks and chases away anything that comes close, even divers!",
      "es": "¡Un pez pequeño, oscuro y peleón que 'cultiva' parches de algas en las rocas y espanta a todo el que se acerca, hasta a los buzos!"
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Its algae garden is so important to it that it will nip at fish much bigger than itself.",
      "es": "Su jardín de algas le importa tanto que muerde a peces mucho más grandes que él."
    },
    "wiki": "Stegastes_acapulcoensis"
  },
  {
    "id": "cortez-rainbow-wrasse",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Thalassoma lucasanum",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Cortez Rainbow Wrasse",
      "es": "Señorita arcoíris"
    },
    "summary": {
      "en": "A small fish with bright stripes of yellow, red and blue. Schools zip over the reef like a moving rainbow.",
      "es": "Un pez pequeño con rayas brillantes amarillas, rojas y azules. Los cardúmenes pasan sobre el arrecife como un arcoíris en movimiento."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Some of these wrasses clean other fish, picking off tiny parasites.",
      "es": "Algunas de estas señoritas limpian a otros peces, quitándoles parásitos diminutos."
    },
    "wiki": "Cortez_rainbow_wrasse"
  },
  {
    "id": "giant-damselfish",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Microspathodon dorsalis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Giant Damselfish",
      "es": "Jaqueta gigante"
    },
    "summary": {
      "en": "A big, dark blue-gray damselfish with long fin tips. Adults guard their own territories on rocky reefs.",
      "es": "Una jaqueta grande, azul grisácea oscura, con puntas largas en las aletas. Los adultos cuidan su propio territorio en los arrecifes."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Young ones are dark blue with bright blue spots, looking completely different from adults.",
      "es": "Los jóvenes son azul oscuro con puntos azul brillante, y se ven totalmente distintos a los adultos."
    },
    "wiki": "Giant_damselfish"
  },
  {
    "id": "mexican-hogfish",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Bodianus diplotaenia",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Mexican Hogfish",
      "es": "Vieja mexicana"
    },
    "summary": {
      "en": "A colorful wrasse with a pointed snout. Big males grow a bump on their forehead and long streamers on their fins.",
      "es": "Una señorita colorida con el hocico puntiagudo. Los machos grandes tienen un chichón en la frente y largas puntas en las aletas."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Hogfish root around in the sand with their snouts, a bit like pigs, which gives them their name.",
      "es": "Las viejas escarban la arena con el hocico, un poco como los cerdos, y de ahí viene su nombre en inglés."
    },
    "wiki": "Mexican_hogfish"
  },
  {
    "id": "barberfish",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Johnrandallia nigrirostris",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Barberfish",
      "es": "Mariposa barbero"
    },
    "summary": {
      "en": "A yellow butterflyfish with a black nose and a black line along its back. It works as a 'barber', cleaning other fish.",
      "es": "Un pez mariposa amarillo con la nariz negra y una línea negra en la espalda. Trabaja como 'barbero', limpiando a otros peces."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Big fish, even sharks, line up at 'cleaning stations' and let barberfish pick parasites off them.",
      "es": "Peces grandes, hasta tiburones, hacen fila en 'estaciones de limpieza' y dejan que el barbero les quite parásitos."
    },
    "wiki": "Barberfish"
  },
  {
    "id": "yellowfin-surgeonfish",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Acanthurus xanthopterus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Yellowfin Surgeonfish",
      "es": "Cirujano aleta amarilla"
    },
    "summary": {
      "en": "A purple-gray fish with yellow on its fins and a sharp 'scalpel' spine near its tail, which gave surgeonfish their name.",
      "es": "Un pez gris morado con amarillo en las aletas y una espina afilada como bisturí cerca de la cola, por eso se llaman cirujanos."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Never grab a surgeonfish: its tail spine can give a deep cut.",
      "es": "Nunca agarres un pez cirujano: la espina de su cola puede cortar profundo."
    },
    "wiki": "Yellowfin_surgeonfish"
  },
  {
    "id": "orangeside-triggerfish",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Sufflamen verres",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Orangeside Triggerfish",
      "es": "Cochito naranja"
    },
    "summary": {
      "en": "A triggerfish with an orange patch on its side. It can lock its back spine upright to wedge itself into cracks.",
      "es": "Un pez ballesta con una mancha anaranjada en el costado. Puede trabar la espina de su espalda para atorarse en las grietas."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Triggerfish blow jets of water at the sand to uncover hidden food.",
      "es": "Los peces ballesta soplan chorros de agua a la arena para descubrir comida escondida."
    },
    "wiki": "Sufflamen_verres"
  },
  {
    "id": "white-spotted-puffer",
    "group": "sea",
    "emoji": "🐡",
    "scientific": "Arothron hispidus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "White-spotted Puffer",
      "es": "Botete de manchas blancas"
    },
    "summary": {
      "en": "A big pufferfish with white spots on its back and stripes on its belly. It inflates when scared.",
      "es": "Un pez globo grande con manchas blancas en la espalda y rayas en la panza. Se infla cuando se asusta."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Pufferfish have beak-like teeth strong enough to crunch crabs and sea urchins.",
      "es": "Los peces globo tienen dientes como pico, tan fuertes que trituran cangrejos y erizos."
    },
    "wiki": "White-spotted_puffer"
  },
  {
    "id": "starry-grouper",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Epinephelus labriformis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Starry Grouper",
      "es": "Cabrilla piedrera"
    },
    "summary": {
      "en": "A reddish-brown grouper sprinkled with white spots like stars. It waits among rocks to ambush small fish.",
      "es": "Un mero café rojizo salpicado de manchas blancas como estrellas. Espera entre las rocas para emboscar peces pequeños."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Eat seafood from responsible fisheries, and only adult fish.",
        "Respect closed fishing seasons (vedas).",
        "Support marine protected areas."
      ],
      "es": [
        "Consume mariscos de pesca responsable, y solo peces adultos.",
        "Respeta las vedas de pesca.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "It can change its colors quickly to blend in with the rocks.",
      "es": "Puede cambiar sus colores rápido para camuflarse con las rocas."
    },
    "wiki": "Starry_grouper"
  },
  {
    "id": "razor-surgeonfish",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Prionurus laticlavius",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Razor Surgeonfish",
      "es": "Cirujano barbero"
    },
    "summary": {
      "en": "A gray fish with a bright yellow tail and black spots near the tail where its sharp spines are.",
      "es": "Un pez gris con la cola amarillo brillante y manchas negras cerca de la cola, donde tiene sus espinas afiladas."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Big schools graze on algae together, helping keep the reef clean.",
      "es": "Cardúmenes grandes comen algas juntos, ayudando a mantener limpio el arrecife."
    },
    "wiki": "Prionurus_laticlavius"
  },
  {
    "id": "spotted-sharpnose-puffer",
    "group": "sea",
    "emoji": "🐡",
    "scientific": "Canthigaster punctatissima",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Spotted Sharpnose Puffer",
      "es": "Botete bonito"
    },
    "summary": {
      "en": "A small, cute puffer with a pointy nose, covered in tiny white dots.",
      "es": "Un pez globo pequeño y bonito, de nariz puntiaguda, cubierto de puntitos blancos."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "It's tiny but toxic, so most predators learn to leave it alone.",
      "es": "Es chiquito pero tóxico, así que la mayoría de los depredadores aprenden a dejarlo en paz."
    },
    "wiki": "Canthigaster_punctatissima"
  },
  {
    "id": "ember-parrotfish",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Scarus rubroviolaceus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Ember Parrotfish",
      "es": "Pez loro bicolor"
    },
    "summary": {
      "en": "A big parrotfish with a beak-like mouth. Males are green and blue, females reddish. It scrapes algae off rocks and corals.",
      "es": "Un pez loro grande con la boca como pico. Los machos son verdes y azules, las hembras rojizas. Raspa algas de rocas y corales."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Parrotfish poop out fine sand made from the coral rock they nibble, helping make white sandy beaches!",
      "es": "¡Los peces loro hacen popó de arena fina hecha del coral que mordisquean, y ayudan a formar playas de arena blanca!"
    },
    "wiki": "Ember_parrotfish"
  },
  {
    "id": "machaca",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Brycon costaricensis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Machaca",
      "es": "Machaca"
    },
    "summary": {
      "en": "A strong silvery river fish that leaps for fruit and seeds falling from trees into the water.",
      "es": "Un pez plateado y fuerte de río que salta por frutas y semillas que caen de los árboles al agua."
    },
    "where": {
      "en": "Rivers of the Caribbean side, like Tortuguero, Sarapiquí and the Reventazón.",
      "es": "Ríos del lado caribe, como Tortuguero, Sarapiquí y el Reventazón."
    },
    "threats": {
      "en": "It isn't in danger, but dams and polluted rivers hurt it.",
      "es": "No está en peligro, pero las represas y los ríos contaminados la afectan."
    },
    "help": {
      "en": [
        "Keep rivers clean.",
        "Protect trees along rivers: they drop the fruit machacas eat.",
        "Fish only with permits and return small fish."
      ],
      "es": [
        "Mantén los ríos limpios.",
        "Protege los árboles de las orillas: dejan caer la fruta que comen las machacas.",
        "Pesca solo con permiso y devuelve los peces pequeños."
      ]
    },
    "funFact": {
      "en": "By eating fruits and pooping out seeds downstream, machacas help plant riverside forests.",
      "es": "Al comer frutas y hacer popó de las semillas río abajo, las machacas ayudan a sembrar los bosques de las orillas."
    },
    "wiki": "Brycon"
  },
  {
    "id": "dusky-sergeant",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Abudefduf concolor",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Dusky Sergeant",
      "es": "Petaca oscura"
    },
    "summary": {
      "en": "A dark brown damselfish that lives in shallow, wave-splashed rocky areas.",
      "es": "Una jaqueta café oscuro que vive en zonas rocosas poco profundas golpeadas por las olas."
    },
    "where": {
      "en": "Rocky shores and tide pools of the Pacific coast.",
      "es": "Costas rocosas y pozas de marea de la costa pacífica."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Kids can often spot it in tide pools at low tide, without even getting wet.",
      "es": "Los niños a menudo pueden verla en las pozas de marea con la marea baja, sin mojarse."
    },
    "wiki": "Dusky_sergeant"
  },
  {
    "id": "beaubrummel",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Stegastes flavilatus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Beaubrummel",
      "es": "Jaqueta de dos colores"
    },
    "summary": {
      "en": "A small damselfish with a blue-gray front and a yellow back end, like it's wearing two outfits.",
      "es": "Una jaqueta pequeña con la parte de adelante azul grisácea y la de atrás amarilla, como si tuviera dos trajes."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "'Beau Brummell' was a famous fashionable man, and this fish got his name for its stylish colors.",
      "es": "'Beau Brummell' fue un hombre famoso por su elegancia, y este pez recibió su nombre por sus colores tan llamativos."
    },
    "wiki": "Stegastes_flavilatus"
  },
  {
    "id": "pacific-graysby",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Cephalopholis panamensis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Pacific Graysby",
      "es": "Cabrilla enjambre"
    },
    "summary": {
      "en": "A small reddish-brown grouper with dark bars and blue spots on its face. It hides in caves and cracks.",
      "es": "Un mero pequeño café rojizo con barras oscuras y puntos azules en la cara. Se esconde en cuevas y grietas."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Eat seafood from responsible fisheries, and only adult fish.",
        "Respect closed fishing seasons (vedas).",
        "Support marine protected areas."
      ],
      "es": [
        "Consume mariscos de pesca responsable, y solo peces adultos.",
        "Respeta las vedas de pesca.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "It's one of the most common groupers on Pacific reefs, often seen peeking out of holes.",
      "es": "Es uno de los meros más comunes en los arrecifes del Pacífico, a menudo asomándose de los huecos."
    },
    "wiki": "Cephalopholis_panamensis"
  },
  {
    "id": "southern-blenny",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Malacoctenus sudensis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Southern Blenny",
      "es": "Trambollo sureño"
    },
    "summary": {
      "en": "A small, spotted blenny that sits on rocks and coral using its fins like little legs.",
      "es": "Un trambollo pequeño y manchado que se sienta en rocas y corales usando sus aletas como patitas."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Blennies have no scales on their skin, which feels a bit slippery.",
      "es": "Los trambollos no tienen escamas en la piel, que se siente un poco resbalosa."
    },
    "wiki": "Malacoctenus"
  },
  {
    "id": "yellow-snapper",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Lutjanus argentiventris",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Yellow Snapper",
      "es": "Pargo amarillo"
    },
    "summary": {
      "en": "A snapper that is pinkish in front and bright yellow at the back. It hangs around rocky reefs in groups.",
      "es": "Un pargo rosado adelante y amarillo brillante atrás. Anda en grupos alrededor de los arrecifes rocosos."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Eat seafood from responsible fisheries, and only adult fish.",
        "Respect closed fishing seasons (vedas).",
        "Support marine protected areas."
      ],
      "es": [
        "Consume mariscos de pesca responsable, y solo peces adultos.",
        "Respeta las vedas de pesca.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Young yellow snappers can live in mangroves and even swim up into rivers.",
      "es": "Los pargos amarillos jóvenes pueden vivir en manglares y hasta subir por los ríos."
    },
    "wiki": "Lutjanus_argentiventris"
  },
  {
    "id": "bluefin-trevally",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Caranx melampygus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Bluefin Trevally",
      "es": "Jurel aleta azul"
    },
    "summary": {
      "en": "A fast, silvery hunter with electric-blue fins. Groups race around reefs chasing small fish.",
      "es": "Un cazador rápido y plateado con aletas azul eléctrico. Los grupos corren por los arrecifes persiguiendo peces pequeños."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Eat seafood from responsible fisheries, and only adult fish.",
        "Respect closed fishing seasons (vedas).",
        "Support marine protected areas."
      ],
      "es": [
        "Consume mariscos de pesca responsable, y solo peces adultos.",
        "Respeta las vedas de pesca.",
        "Apoya las áreas marinas protegidas."
      ]
    },
    "funFact": {
      "en": "Trevallies sometimes follow other hunters, like eels, to grab fish they scare out.",
      "es": "Los jureles a veces siguen a otros cazadores, como las morenas, para atrapar los peces que espantan."
    },
    "wiki": "Bluefin_trevally"
  },
  {
    "id": "giant-hawkfish",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Cirrhitus rivulatus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Giant Hawkfish",
      "es": "Chino mero"
    },
    "summary": {
      "en": "A big, mottled fish that perches on rocks like a hawk on a branch, then pounces on passing prey.",
      "es": "Un pez grande y moteado que se posa en las rocas como un gavilán en una rama, y luego se lanza sobre sus presas."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Hawkfish have no swim bladder, so they rest on the bottom instead of floating.",
      "es": "Los peces halcón no tienen vejiga natatoria, así que descansan en el fondo en vez de flotar."
    },
    "wiki": "Giant_hawkfish"
  },
  {
    "id": "three-banded-butterflyfish",
    "group": "sea",
    "emoji": "🐠",
    "scientific": "Chaetodon humeralis",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Three-banded Butterflyfish",
      "es": "Mariposa muñeca"
    },
    "summary": {
      "en": "A white butterflyfish with three dark bands, often swimming in pairs over rocky reefs.",
      "es": "Un pez mariposa blanco con tres bandas oscuras, que a menudo nada en parejas sobre los arrecifes."
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Butterflyfish pairs often stay together for a long time.",
      "es": "Las parejas de peces mariposa suelen quedarse juntas mucho tiempo."
    },
    "wiki": "Three-banded_butterflyfish"
  },
  {
    "id": "spotted-porcupinefish",
    "group": "sea",
    "emoji": "🐡",
    "scientific": "Diodon hystrix",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": false,
    "name": {
      "en": "Spotted Porcupinefish",
      "es": "Pez erizo pecoso"
    },
    "summary": {
      "en": "A big pufferfish covered in spines. When it puffs up, it becomes a spiky ball that no predator wants to swallow!",
      "es": "¡Un pez globo grande cubierto de espinas. Cuando se infla, se vuelve una bola de púas que ningún depredador quiere tragarse!"
    },
    "where": {
      "en": "Rocky reefs of the Pacific coast, like Guanacaste, Isla del Caño and Isla del Coco.",
      "es": "Arrecifes rocosos de la costa pacífica, como Guanacaste, Isla del Caño y la Isla del Coco."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Its spines usually lie flat, and only stand up when it inflates.",
      "es": "Sus espinas normalmente están acostadas, y solo se paran cuando se infla."
    },
    "wiki": "Spot-fin_porcupinefish"
  },
  {
    "id": "panamic-frillfin",
    "group": "sea",
    "emoji": "🐟",
    "scientific": "Bathygobius ramosus",
    "status": "LC",
    "checked": "2026-12-17",
    "needsCheck": true,
    "name": {
      "en": "Panamic Frillfin",
      "es": "Mapo panámico"
    },
    "summary": {
      "en": "A small spotted goby that lives in tide pools and can hop from pool to pool when the tide goes out.",
      "es": "Un gobio pequeño y manchado que vive en las pozas de marea y puede saltar de poza en poza cuando baja la marea."
    },
    "where": {
      "en": "Tide pools and rocky shores of the Pacific coast.",
      "es": "Pozas de marea y costas rocosas de la costa pacífica."
    },
    "threats": {
      "en": "It isn't in danger, but it depends on healthy reefs and clean water.",
      "es": "No está en peligro, pero depende de arrecifes sanos y agua limpia."
    },
    "help": {
      "en": [
        "Snorkel without touching fish or corals.",
        "Never feed fish: it changes how they behave.",
        "Use reef-safe sunscreen or a long-sleeve shirt."
      ],
      "es": [
        "Bucea sin tocar peces ni corales.",
        "Nunca alimentes a los peces: cambia su comportamiento.",
        "Usa bloqueador amigable con los arrecifes o una camisa de manga larga."
      ]
    },
    "funFact": {
      "en": "Frillfin gobies can remember the shape of their tide pool area to find the way between pools.",
      "es": "Los gobios pueden recordar la forma de su zona de pozas para encontrar el camino entre una y otra."
    },
    "wiki": "Bathygobius"
  }
];
