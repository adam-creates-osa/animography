// ===== 🎒 Trip planner (js/trips.js) — FIRST DRAFT for you to check =====
// TRIP_BRING / TRIP_SAFETY / TRIP_KIND: every tip, in English and Spanish. Places list them by their key.
// TRIP_COMMON: tips that go on every trip.
// TRIP_PLACES: the kinds of places (beach, ocean...): what to bring, how to stay safe, how to be kind to nature,
//   and the natural regions where you can find them.
// TRIP_REGIONS: extra notes for the 8 natural regions (their names and animals come from data/regions.js).
// PLACE_ANIMALS: which animals you might spot in each kind of place. Add or remove animal ids to change it.
// Safety tips are general advice for kids and families: always follow park rangers, guides and lifeguards.
window.TRIP_BRING = {
  "water": {
    "en": "Reusable water bottle with plenty of water",
    "es": "Botella reutilizable con suficiente agua"
  },
  "sunscreen": {
    "en": "Sunscreen",
    "es": "Bloqueador solar"
  },
  "reefsafe": {
    "en": "Reef-safe sunscreen (one that doesn't harm corals)",
    "es": "Bloqueador que no dañe los corales"
  },
  "hat": {
    "en": "Hat or cap and sunglasses",
    "es": "Sombrero o gorra y lentes de sol"
  },
  "repellent": {
    "en": "Insect repellent",
    "es": "Repelente de insectos"
  },
  "rain": {
    "en": "Rain jacket or poncho",
    "es": "Capa o poncho para la lluvia"
  },
  "boots": {
    "en": "Closed shoes or rubber boots for muddy trails",
    "es": "Zapatos cerrados o botas de hule para senderos con barro"
  },
  "grip": {
    "en": "Hiking shoes with good grip",
    "es": "Zapatos de caminata que no resbalen"
  },
  "watershoes": {
    "en": "Water shoes or sandals with straps",
    "es": "Sandalias con tiras o zapatos para el agua"
  },
  "warm": {
    "en": "Warm layers: sweater, jacket and long pants",
    "es": "Ropa abrigada: suéter, jacket y pantalón largo"
  },
  "long": {
    "en": "Light long sleeves and long pants (for sun, bugs and scratches)",
    "es": "Camisa de manga larga y pantalón largo livianos (para el sol, los insectos y los rasguños)"
  },
  "binoculars": {
    "en": "Binoculars",
    "es": "Binoculares"
  },
  "camera": {
    "en": "Camera or phone (no flash near animals)",
    "es": "Cámara o celular (sin flash cerca de los animales)"
  },
  "snacks": {
    "en": "Snacks and lunch in reusable containers",
    "es": "Meriendas y almuerzo en recipientes reutilizables"
  },
  "trashbag": {
    "en": "A bag to carry your trash back home",
    "es": "Una bolsa para llevarte tu basura"
  },
  "firstaid": {
    "en": "Small first-aid kit",
    "es": "Botiquín pequeño"
  },
  "whistle": {
    "en": "A whistle, in case you get separated",
    "es": "Un silbato, por si te separas del grupo"
  },
  "redlight": {
    "en": "Flashlight with a red light (for night walks)",
    "es": "Linterna con luz roja (para caminatas nocturnas)"
  },
  "drybag": {
    "en": "Waterproof bag for phones and papers",
    "es": "Bolsa impermeable para celulares y documentos"
  },
  "towel": {
    "en": "Towel and dry clothes to change into",
    "es": "Toalla y ropa seca para cambiarse"
  },
  "swim": {
    "en": "Swimsuit",
    "es": "Traje de baño"
  },
  "snorkel": {
    "en": "Mask and snorkel (only with a grown-up and a guide)",
    "es": "Careta y snorkel (solo con una persona adulta y un guía)"
  },
  "seasick": {
    "en": "Ask a grown-up about something for seasickness if boats make you dizzy",
    "es": "Si los botes te marean, pregúntale a una persona adulta qué puedes tomar"
  },
  "tickets": {
    "en": "Park tickets bought online ahead of time, and ID",
    "es": "Entradas al parque compradas en línea con anticipación, e identificación"
  },
  "notebook": {
    "en": "Notebook and pencil to draw what you see",
    "es": "Libreta y lápiz para dibujar lo que veas"
  },
  "shade": {
    "en": "Umbrella or something for shade",
    "es": "Sombrilla o algo para hacer sombra"
  },
  "gloves": {
    "en": "Gloves and a warm hat for cold mornings",
    "es": "Guantes y gorro para las mañanas frías"
  }
};
window.TRIP_SAFETY = {
  "grownup": {
    "en": "Always go with a grown-up, and keep your group together.",
    "es": "Siempre ve con una persona adulta y mantengan el grupo unido."
  },
  "tell": {
    "en": "Tell someone where you're going and when you'll be back.",
    "es": "Avísale a alguien a dónde van y a qué hora regresan."
  },
  "e911": {
    "en": "In an emergency in Costa Rica, call 911 for police, ambulance or firefighters.",
    "es": "En una emergencia en Costa Rica, llama al 911 para policía, ambulancia o bomberos."
  },
  "rangers": {
    "en": "Follow the instructions of park rangers, guides and lifeguards.",
    "es": "Sigue las indicaciones de guardaparques, guías y salvavidas."
  },
  "trails": {
    "en": "Stay on the trails and respect closed areas.",
    "es": "Quédate en los senderos y respeta las zonas cerradas."
  },
  "checkopen": {
    "en": "Check that the park is open and whether you need to buy tickets online before you go.",
    "es": "Revisa que el parque esté abierto y si hay que comprar las entradas en línea antes de ir."
  },
  "rip": {
    "en": "Most beaches have no lifeguards, and many have strong rip currents. Only swim where it's safe, never alone, and with a grown-up watching.",
    "es": "La mayoría de las playas no tienen salvavidas y muchas tienen corrientes de resaca fuertes. Báñate solo donde sea seguro, nunca solo y con una persona adulta vigilando."
  },
  "ripescape": {
    "en": "If a current pulls you out to sea, don't fight it: stay calm, float, wave for help and swim along the shore, not toward it.",
    "es": "Si una corriente te jala mar adentro, no luches contra ella: mantén la calma, flota, pide ayuda con la mano y nada paralelo a la playa, no hacia ella."
  },
  "noon": {
    "en": "The sun is strongest from 10 a.m. to 3 p.m.: rest in the shade and drink water often.",
    "es": "El sol es más fuerte de 10 a.m. a 3 p.m.: descansa en la sombra y toma agua seguido."
  },
  "manzanillo": {
    "en": "Don't touch or sit under the manzanillo (manchineel) tree: its sap and little green apples are poisonous.",
    "es": "No toques ni te sientes debajo del árbol de manzanillo: su savia y sus manzanitas verdes son venenosas."
  },
  "jelly": {
    "en": "Don't touch jellyfish or Portuguese man o' war washed up on the sand, even if they look dead: they can still sting.",
    "es": "No toques las medusas ni las fragatas portuguesas que lleguen a la arena, aunque parezcan muertas: todavía pueden picar."
  },
  "rivermouth": {
    "en": "Don't swim near river mouths: crocodiles can live there.",
    "es": "No te bañes cerca de las desembocaduras de los ríos: ahí pueden vivir cocodrilos."
  },
  "lifejacket": {
    "en": "Wear a life jacket on every boat ride.",
    "es": "Usa chaleco salvavidas en cada paseo en bote."
  },
  "snorkelguide": {
    "en": "Snorkel or dive only with a certified guide and a grown-up, and stay close to them.",
    "es": "Haz snorkel o buceo solo con un guía certificado y una persona adulta, y quédate cerca de ellos."
  },
  "boatsun": {
    "en": "On a boat the sun and wind are strong: keep your hat on and drink water.",
    "es": "En el bote el sol y el viento son fuertes: no te quites la gorra y toma agua."
  },
  "crocs": {
    "en": "Crocodiles and caimans live here: stay in the boat or on the trail, keep your hands inside the boat and never swim.",
    "es": "Aquí viven cocodrilos y caimanes: quédate en el bote o en el sendero, mantén las manos dentro del bote y nunca te bañes."
  },
  "tides": {
    "en": "Tides change fast in mangroves: visit with a local guide.",
    "es": "Las mareas cambian rápido en los manglares: visítalos con un guía local."
  },
  "flood": {
    "en": "If it rains in the mountains, a river can rise suddenly (a \"cabeza de agua\"). Stay out of rivers when it rains, and never cross a river that is rising, turning brown or carrying branches.",
    "es": "Si llueve en las montañas, un río puede crecer de repente (una \"cabeza de agua\"). No te metas a los ríos cuando llueve y nunca cruces un río que esté creciendo, poniéndose café o arrastrando ramas."
  },
  "slippery": {
    "en": "Rocks near rivers and waterfalls are very slippery: don't climb them.",
    "es": "Las piedras cerca de ríos y cataratas son muy resbalosas: no te subas a ellas."
  },
  "rafting": {
    "en": "Go rafting or tubing only with certified companies, with a helmet and life jacket.",
    "es": "Haz rafting o tubing solo con empresas certificadas, con casco y chaleco salvavidas."
  },
  "snakes": {
    "en": "Watch where you step and where you put your hands: some snakes are venomous. Never touch or bother a snake.",
    "es": "Fíjate dónde pisas y dónde pones las manos: algunas serpientes son venenosas. Nunca toques ni molestes a una serpiente."
  },
  "bite": {
    "en": "If someone is bitten by a snake: keep them calm and still, call 911 and get to a hospital fast. Don't cut or suck the bite.",
    "es": "Si una serpiente muerde a alguien: mantenlo tranquilo y quieto, llama al 911 y vayan rápido al hospital. No cortes ni chupes la mordida."
  },
  "look": {
    "en": "Look before you lean on a tree or grab a vine: there can be ants, spines or wasps.",
    "es": "Mira antes de apoyarte en un árbol o agarrar un bejuco: puede haber hormigas, espinas o avispas."
  },
  "frogs": {
    "en": "Don't touch colorful frogs: some have poison on their skin.",
    "es": "No toques las ranas de colores: algunas tienen veneno en la piel."
  },
  "nightguide": {
    "en": "Go on night walks only with a guide.",
    "es": "Haz caminatas nocturnas solo con un guía."
  },
  "earlyrain": {
    "en": "It often rains in the afternoon: start early.",
    "es": "Muchas veces llueve en la tarde: empieza temprano."
  },
  "lost": {
    "en": "If you get lost, stay where you are and blow your whistle.",
    "es": "Si te pierdes, quédate donde estás y sopla tu silbato."
  },
  "heat": {
    "en": "It can get very hot: drink water often, rest in the shade and walk early in the morning or late in the afternoon.",
    "es": "Puede hacer mucho calor: toma agua seguido, descansa en la sombra y camina temprano en la mañana o al final de la tarde."
  },
  "thorns": {
    "en": "Some plants have sharp thorns and stinging ants: look before you touch.",
    "es": "Algunas plantas tienen espinas filosas y hormigas que pican: mira antes de tocar."
  },
  "cold": {
    "en": "It can be cold, windy and foggy, even on sunny days: dress in layers.",
    "es": "Puede hacer frío, viento y neblina, aunque esté soleado: vístete en capas."
  },
  "mud": {
    "en": "Trails can be muddy and slippery: walk slowly.",
    "es": "Los senderos pueden tener barro y ser resbalosos: camina despacio."
  },
  "altitude": {
    "en": "On very high mountains like Chirripó, go slowly and rest if you feel dizzy or out of breath.",
    "es": "En montañas muy altas como el Chirripó, camina despacio y descansa si te mareas o te falta el aire."
  },
  "bridges": {
    "en": "On hanging bridges, hold the rails and don't swing them.",
    "es": "En los puentes colgantes, agárrate de las barandas y no los muevas."
  },
  "volcanoopen": {
    "en": "Volcano parks can close with little warning when a volcano becomes more active: check that it's open before you go.",
    "es": "Los parques de volcanes pueden cerrar sin mucho aviso cuando el volcán se activa: revisa que esté abierto antes de ir."
  },
  "railings": {
    "en": "Stay behind the railings and at the viewpoints: craters have steep edges and dangerous gases.",
    "es": "Quédate detrás de las barandas y en los miradores: los cráteres tienen bordes empinados y gases peligrosos."
  },
  "gas": {
    "en": "If you smell strong sulfur (like rotten eggs), your eyes sting or it's hard to breathe, move away and tell a ranger.",
    "es": "Si hueles mucho azufre (como a huevo podrido), te arden los ojos o te cuesta respirar, aléjate y avísale a un guardaparques."
  },
  "mudpots": {
    "en": "Never step off the path near fumaroles or boiling mud pots: the ground can be thin and very hot.",
    "es": "Nunca te salgas del sendero cerca de fumarolas o pailas de barro hirviendo: el suelo puede ser delgado y estar muy caliente."
  },
  "earlyclouds": {
    "en": "Go early: clouds often cover the crater by late morning.",
    "es": "Ve temprano: muchas veces las nubes tapan el cráter a media mañana."
  }
};
window.TRIP_KIND = {
  "nofeed": {
    "en": "Never feed wild animals, not even monkeys, coatis or birds: our food makes them sick and less wild.",
    "es": "Nunca alimentes a los animales silvestres, ni siquiera a monos, pizotes o aves: nuestra comida los enferma y les quita lo silvestre."
  },
  "distance": {
    "en": "Watch animals from a distance and never touch them or pick them up.",
    "es": "Observa a los animales de lejos y nunca los toques ni los alces."
  },
  "quiet": {
    "en": "Keep your voice low: you'll see more animals!",
    "es": "Habla bajito: ¡vas a ver más animales!"
  },
  "notake": {
    "en": "Leave plants, shells, rocks and animals where you found them.",
    "es": "Deja las plantas, conchas, piedras y animales donde los encontraste."
  },
  "trash": {
    "en": "Take all your trash home with you.",
    "es": "Llévate toda tu basura a la casa."
  },
  "noflash": {
    "en": "No flash photos of animals.",
    "es": "No tomes fotos con flash a los animales."
  },
  "turtles": {
    "en": "On turtle nesting beaches, no lights or flash at night, and visit only with a certified guide.",
    "es": "En las playas donde anidan tortugas, nada de luces ni flash de noche, y visítalas solo con un guía certificado."
  },
  "corals": {
    "en": "Don't touch or stand on corals: they are living animals that break easily.",
    "es": "No toques ni te pares sobre los corales: son animales vivos que se quiebran fácilmente."
  },
  "whales": {
    "en": "Whale and dolphin boats must keep their distance and never chase the animals.",
    "es": "Los botes para ver ballenas y delfines deben mantener la distancia y nunca perseguir a los animales."
  },
  "nursery": {
    "en": "Mangroves are nurseries for baby fish: don't cut branches or leave trash.",
    "es": "Los manglares son guarderías de peces bebé: no cortes ramas ni dejes basura."
  },
  "nosoap": {
    "en": "Don't use soap or shampoo in rivers or streams.",
    "es": "No uses jabón ni champú en ríos o quebradas."
  },
  "nofire": {
    "en": "Never light fires: dry forests burn very easily in the dry season.",
    "es": "Nunca hagas fogatas: los bosques secos se queman muy fácilmente en la época seca."
  },
  "nests": {
    "en": "Don't get close to nesting birds.",
    "es": "No te acerques a las aves que están anidando."
  },
  "stayon": {
    "en": "Stay on the trails so you don't step on tiny frogs, salamanders or plants.",
    "es": "Quédate en los senderos para no pisar ranitas, salamandras o plantas."
  }
};
window.TRIP_COMMON = {"bring":["water","sunscreen","hat","repellent","snacks","trashbag","firstaid","camera","notebook"],"safety":["grownup","tell","rangers","trails","checkopen","e911"],"kind":["nofeed","distance","quiet","notake","trash","noflash"]};
window.TRIP_PLACES = [
  {
    "id": "beach",
    "emoji": "🏖️",
    "color": "#f4a300",
    "name": {
      "en": "Beach",
      "es": "Playa"
    },
    "desc": {
      "en": "Sandy and rocky shores where the land meets the sea: crabs, pelicans, iguanas, and sea turtles that come out at night to lay their eggs.",
      "es": "Costas de arena y roca donde la tierra se une con el mar: cangrejos, pelícanos, iguanas y tortugas marinas que salen de noche a poner sus huevos."
    },
    "bring": [
      "swim",
      "towel",
      "watershoes",
      "reefsafe",
      "shade"
    ],
    "safety": [
      "rip",
      "ripescape",
      "noon",
      "manzanillo",
      "jelly",
      "rivermouth"
    ],
    "kind": [
      "turtles"
    ],
    "regions": [
      "north-pacific",
      "central-pacific",
      "south-pacific",
      "caribbean"
    ]
  },
  {
    "id": "ocean",
    "emoji": "🌊",
    "color": "#1565c0",
    "name": {
      "en": "Ocean & coral reef",
      "es": "Océano y arrecife de coral"
    },
    "desc": {
      "en": "The open sea and the reefs along the coast: whales, dolphins, sharks, rays, colorful fish and corals.",
      "es": "El mar abierto y los arrecifes de la costa: ballenas, delfines, tiburones, rayas, peces de colores y corales."
    },
    "bring": [
      "swim",
      "towel",
      "reefsafe",
      "snorkel",
      "drybag",
      "seasick"
    ],
    "safety": [
      "lifejacket",
      "snorkelguide",
      "boatsun",
      "jelly"
    ],
    "kind": [
      "corals",
      "whales"
    ],
    "regions": [
      "north-pacific",
      "south-pacific",
      "caribbean",
      "cocos"
    ]
  },
  {
    "id": "mangrove",
    "emoji": "🌿",
    "color": "#2e7d32",
    "name": {
      "en": "Mangrove",
      "es": "Manglar"
    },
    "desc": {
      "en": "Forests that grow in salty water where rivers meet the sea, standing on tangled roots: herons, crocodiles, crabs and baby fish.",
      "es": "Bosques que crecen en agua salada donde los ríos llegan al mar, parados sobre raíces enredadas: garzas, cocodrilos, cangrejos y peces bebé."
    },
    "bring": [
      "long",
      "boots",
      "binoculars",
      "drybag"
    ],
    "safety": [
      "crocs",
      "tides",
      "lifejacket"
    ],
    "kind": [
      "nursery",
      "nests"
    ],
    "regions": [
      "north-pacific",
      "central-pacific",
      "south-pacific",
      "caribbean"
    ]
  },
  {
    "id": "rainforest",
    "emoji": "🌴",
    "color": "#1b5e20",
    "name": {
      "en": "Rainforest (jungle)",
      "es": "Bosque lluvioso (selva)"
    },
    "desc": {
      "en": "Hot, wet forests full of life, from the ground to the treetops: monkeys, sloths, toucans, frogs, snakes and blue morpho butterflies.",
      "es": "Bosques calientes y húmedos llenos de vida, desde el suelo hasta las copas: monos, perezosos, tucanes, ranas, serpientes y mariposas morfo."
    },
    "bring": [
      "rain",
      "boots",
      "long",
      "binoculars",
      "whistle",
      "redlight",
      "drybag"
    ],
    "safety": [
      "snakes",
      "bite",
      "look",
      "frogs",
      "nightguide",
      "earlyrain",
      "lost"
    ],
    "kind": [
      "stayon"
    ],
    "regions": [
      "central-pacific",
      "south-pacific",
      "caribbean",
      "northern-plains",
      "cocos"
    ]
  },
  {
    "id": "dry-forest",
    "emoji": "🌵",
    "color": "#e65100",
    "name": {
      "en": "Dry forest",
      "es": "Bosque seco"
    },
    "desc": {
      "en": "Forests of Guanacaste that lose their leaves in the dry season and turn green with the rains: deer, howler monkeys, parrots, iguanas and motmots.",
      "es": "Bosques de Guanacaste que botan las hojas en la época seca y reverdecen con las lluvias: venados, congos, loras, iguanas y momotos."
    },
    "bring": [
      "binoculars",
      "long",
      "grip",
      "whistle"
    ],
    "safety": [
      "heat",
      "snakes",
      "bite",
      "thorns",
      "noon"
    ],
    "kind": [
      "nofire",
      "stayon"
    ],
    "regions": [
      "north-pacific"
    ]
  },
  {
    "id": "cloud-forest",
    "emoji": "☁️",
    "color": "#5c6bc0",
    "name": {
      "en": "Cloud forest & mountains",
      "es": "Bosque nuboso y montañas"
    },
    "desc": {
      "en": "Cool, misty forests high in the mountains, covered in moss and orchids: quetzals, hummingbirds, tiny frogs and salamanders.",
      "es": "Bosques frescos y con neblina en lo alto de las montañas, cubiertos de musgo y orquídeas: quetzales, colibríes, ranitas y salamandras."
    },
    "bring": [
      "warm",
      "rain",
      "grip",
      "binoculars",
      "gloves",
      "redlight"
    ],
    "safety": [
      "cold",
      "mud",
      "altitude",
      "bridges",
      "snakes",
      "nightguide"
    ],
    "kind": [
      "stayon"
    ],
    "regions": [
      "central-mountains",
      "talamanca",
      "north-pacific"
    ]
  },
  {
    "id": "volcano",
    "emoji": "🌋",
    "color": "#c62828",
    "name": {
      "en": "Volcano",
      "es": "Volcán"
    },
    "desc": {
      "en": "Costa Rica has many volcanoes, some still active, with craters, hot springs and forests on their slopes: volcano hummingbirds, tapirs and coatis.",
      "es": "Costa Rica tiene muchos volcanes, algunos todavía activos, con cráteres, aguas termales y bosques en sus faldas: colibríes de volcán, dantas y pizotes."
    },
    "bring": [
      "warm",
      "rain",
      "grip",
      "tickets"
    ],
    "safety": [
      "volcanoopen",
      "railings",
      "gas",
      "mudpots",
      "earlyclouds",
      "cold"
    ],
    "kind": [
      "stayon"
    ],
    "regions": [
      "central-mountains",
      "north-pacific",
      "northern-plains"
    ]
  },
  {
    "id": "rivers",
    "emoji": "🏞️",
    "color": "#0277bd",
    "name": {
      "en": "Rivers & lakes",
      "es": "Ríos y lagos"
    },
    "desc": {
      "en": "Rivers, streams, waterfalls and lakes: otters, basilisks that run on water, kingfishers, crocodiles and glass frogs.",
      "es": "Ríos, quebradas, cataratas y lagos: nutrias, basiliscos que corren sobre el agua, martines pescadores, cocodrilos y ranas de vidrio."
    },
    "bring": [
      "watershoes",
      "towel",
      "drybag",
      "binoculars",
      "swim"
    ],
    "safety": [
      "flood",
      "crocs",
      "slippery",
      "rafting",
      "lifejacket"
    ],
    "kind": [
      "nosoap"
    ],
    "regions": [
      "northern-plains",
      "caribbean",
      "south-pacific",
      "central-pacific",
      "talamanca"
    ]
  },
  {
    "id": "wetlands",
    "emoji": "🦆",
    "color": "#00897b",
    "name": {
      "en": "Wetlands",
      "es": "Humedales"
    },
    "desc": {
      "en": "Marshes and lagoons that fill with water in the rainy season, like Palo Verde and Caño Negro: storks, spoonbills, caimans and turtles.",
      "es": "Pantanos y lagunas que se llenan de agua en la época lluviosa, como Palo Verde y Caño Negro: cigüeñones, espátulas rosadas, caimanes y tortugas."
    },
    "bring": [
      "binoculars",
      "long",
      "boots",
      "shade"
    ],
    "safety": [
      "crocs",
      "lifejacket",
      "heat"
    ],
    "kind": [
      "nests"
    ],
    "regions": [
      "north-pacific",
      "northern-plains",
      "caribbean"
    ]
  }
];
window.TRIP_REGIONS = {
  "north-pacific": {
    "places": [
      "beach",
      "dry-forest",
      "volcano",
      "mangrove",
      "wetlands",
      "cloud-forest"
    ],
    "notes": [
      {
        "en": "Very hot and dry from December to April, and very green in the rainy season.",
        "es": "Muy caliente y seco de diciembre a abril, y muy verde en la época lluviosa."
      },
      {
        "en": "Sea turtles nest on beaches like Ostional and Playa Grande: visit only with a certified guide.",
        "es": "Las tortugas marinas anidan en playas como Ostional y Playa Grande: visítalas solo con un guía certificado."
      }
    ]
  },
  "central-pacific": {
    "places": [
      "beach",
      "rainforest",
      "mangrove",
      "rivers"
    ],
    "notes": [
      {
        "en": "Popular parks like Manuel Antonio and Carara sell their tickets online: buy them before you go.",
        "es": "Parques muy visitados como Manuel Antonio y Carara venden sus entradas en línea: cómpralas antes de ir."
      },
      {
        "en": "Crocodiles live in the Tárcoles River: watch them from the bridge, never from the riverbank.",
        "es": "En el río Tárcoles viven cocodrilos: obsérvalos desde el puente, nunca desde la orilla."
      }
    ]
  },
  "south-pacific": {
    "places": [
      "rainforest",
      "beach",
      "ocean",
      "mangrove",
      "rivers"
    ],
    "notes": [
      {
        "en": "Corcovado National Park can only be visited with a certified guide.",
        "es": "El Parque Nacional Corcovado solo se puede visitar con un guía certificado."
      },
      {
        "en": "One of the rainiest places in the country: pack rain gear and dry bags.",
        "es": "Uno de los lugares más lluviosos del país: lleva ropa para la lluvia y bolsas impermeables."
      }
    ]
  },
  "central-mountains": {
    "places": [
      "cloud-forest",
      "volcano",
      "rivers"
    ],
    "notes": [
      {
        "en": "Volcano parks like Poás and Irazú sell their tickets online, and can close when the volcano is active.",
        "es": "Parques de volcanes como el Poás y el Irazú venden sus entradas en línea y pueden cerrar cuando el volcán está activo."
      },
      {
        "en": "Mornings are cold and clear; clouds and rain often come in the afternoon.",
        "es": "Las mañanas son frías y despejadas; las nubes y la lluvia suelen llegar en la tarde."
      }
    ]
  },
  "talamanca": {
    "places": [
      "cloud-forest",
      "rivers"
    ],
    "notes": [
      {
        "en": "Climbing Chirripó, the highest mountain in Costa Rica, needs a reservation and is a long, cold hike for strong walkers.",
        "es": "Subir el Chirripó, la montaña más alta de Costa Rica, necesita reservación y es una caminata larga y fría para buenos caminantes."
      },
      {
        "en": "High up it can get close to freezing at night: pack really warm clothes.",
        "es": "En lo alto puede hacer casi tanto frío como para congelarse de noche: lleva ropa bien abrigada."
      }
    ]
  },
  "northern-plains": {
    "places": [
      "rainforest",
      "wetlands",
      "rivers",
      "volcano"
    ],
    "notes": [
      {
        "en": "It rains a lot most of the year: pack rain gear.",
        "es": "Llueve mucho casi todo el año: lleva ropa para la lluvia."
      },
      {
        "en": "Boat trips on Caño Negro and Sarapiquí rivers are great for birds: wear a life jacket.",
        "es": "Los paseos en bote por Caño Negro y el río Sarapiquí son ideales para ver aves: usa chaleco salvavidas."
      }
    ]
  },
  "caribbean": {
    "places": [
      "rainforest",
      "beach",
      "ocean",
      "rivers",
      "wetlands",
      "mangrove"
    ],
    "notes": [
      {
        "en": "Rain can come in any month: pack rain gear.",
        "es": "La lluvia puede llegar cualquier mes: lleva ropa para la lluvia."
      },
      {
        "en": "Tortuguero is reached by boat, and turtle-nesting tours are only allowed with certified guides.",
        "es": "A Tortuguero se llega en bote, y los tours para ver tortugas anidando solo se permiten con guías certificados."
      }
    ]
  },
  "cocos": {
    "places": [
      "ocean",
      "rainforest"
    ],
    "notes": [
      {
        "en": "Cocos Island is more than 500 km out at sea. It can only be reached on long boat trips with special permits, mostly by experienced divers.",
        "es": "La Isla del Coco está a más de 500 km mar adentro. Solo se llega en viajes largos en barco con permisos especiales, sobre todo para buzos con experiencia."
      }
    ]
  }
};
window.PLACE_ANIMALS = {
  "beach": ["leatherback-turtle","hawksbill-turtle","squirrel-monkey","mantled-howler","white-faced-capuchin","three-toed-sloth","crab-eating-raccoon","white-nosed-coati","magnificent-frigatebird","brown-pelican","green-sea-turtle","olive-ridley","black-spiny-tailed-iguana","green-iguana","yellow-headed-gecko","four-lined-whiptail","roosterfish","cannonball-jellyfish","portuguese-man-o-war","chocolate-chip-sea-star","sally-lightfoot-crab"],
  "ocean": ["leatherback-turtle","hawksbill-turtle","caribbean-monk-seal","blue-whale","sperm-whale","humpback-whale","guiana-dolphin","bottlenose-dolphin","galapagos-sea-lion","false-killer-whale","spotted-dolphin","galapagos-petrel","pink-footed-shearwater","magnificent-frigatebird","brown-pelican","green-sea-turtle","olive-ridley","loggerhead-turtle","yellow-bellied-sea-snake","scalloped-hammerhead","great-hammerhead","oceanic-whitetip","whale-shark","pelagic-thresher","pacific-nurse-shark","bull-shark","silky-shark","whitetip-reef-shark","tiger-shark","giant-manta-ray","spotted-eagle-ray","munks-devil-ray","pacific-chupare","marble-ray","southern-stingray","goliath-grouper","pacific-seahorse","blue-marlin","cocos-barnacle-blenny","sailfish","yellowfin-tuna","mahi-mahi","roosterfish","king-angelfish","porcupine-pufferfish","rainbow-parrotfish","zebra-moray","moorish-idol","scorpionfish","yellowhead-jawfish","staghorn-coral","elkhorn-coral","pillar-coral","boulder-star-coral","cauliflower-coral","grooved-brain-coral","purple-sea-fan","giant-caribbean-anemone","brown-sea-cucumber","caribbean-reef-octopus","pacific-striped-octopus","caribbean-reef-squid","moon-jellyfish","cannonball-jellyfish","portuguese-man-o-war","agassiz-nudibranch","chocolate-chip-sea-star","caribbean-spiny-lobster","sally-lightfoot-crab"],
  "mangrove": ["hawksbill-turtle","white-faced-capuchin","silky-anteater","crab-eating-raccoon","greater-bulldog-bat","mangrove-hummingbird","yellow-billed-cotinga","roseate-spoonbill","bare-throated-tiger-heron","magnificent-frigatebird","american-crocodile","green-iguana","spectacled-caiman","boa","goliath-grouper","rainbow-parrotfish"],
  "rainforest": ["jaguar","bairds-tapir","great-green-macaw","scarlet-macaw","hawksbill-turtle","spider-monkey","squirrel-monkey","mantled-howler","white-faced-capuchin","white-lipped-peccary","west-indian-manatee","giant-anteater","van-gelders-bat","tacarcuna-bat","neotropical-otter","margay","ocelot","puma","two-toed-sloth","three-toed-sloth","northern-tamandua","silky-anteater","kinkajou","white-nosed-coati","tayra","collared-peccary","red-brocket","agouti","lowland-paca","hairy-dwarf-porcupine","variegated-squirrel","honduran-white-bat","spectral-bat","nine-banded-armadillo","humpback-whale","spotted-dolphin","turquoise-cotinga","bare-necked-umbrellabird","great-curassow","harpy-eagle","crested-eagle","ornate-hawk-eagle","black-cheeked-ant-tanager","agami-heron","cocos-finch","cocos-cuckoo","cocos-flycatcher","yellow-throated-toucan","keel-billed-motmot","rufous-vented-ground-cuckoo","bairds-trogon","great-tinamou","cerulean-warbler","wood-thrush","mealy-parrot","keel-billed-toucan","fiery-billed-aracari","montezuma-oropendola","king-vulture","snowcap","long-tailed-manakin","spectacled-owl","sungrebe","green-sea-turtle","narrow-bridged-mud-turtle","black-wood-turtle","brown-wood-turtle","black-headed-bushmaster","spectacled-caiman","eyelash-viper","fer-de-lance","central-american-bushmaster","boa","striped-basilisk","central-american-coral-snake","green-vine-snake","brown-vine-snake","helmeted-iguana","turnip-tailed-gecko","yellow-headed-gecko","hognosed-pitviper","parrot-snake","mussurana","tiger-rat-snake","blunt-headed-tree-snake","giant-green-anole","ground-anole","central-american-whiptail","white-lipped-mud-turtle","scorpion-mud-turtle","cloudy-snail-eater","cat-eyed-snake","variable-harlequin-toad","south-pacific-streamfrog","broad-headed-rainfrog","similar-robber-frog","granular-poison-frog","golfodulcean-poison-frog","horned-marsupial-frog","lemur-leaf-frog","lowland-brook-frog","copes-brown-treefrog","glass-frog","red-eyed-tree-frog","strawberry-poison-frog","chiriquita-shadowdamsel","limon-knobtail","horned-knobtail","helicopter-damselfly","blue-morpho","owl-butterfly","eighty-eight-butterfly","postman-butterfly","zebra-longwing","sara-longwing","tiger-longwing","doris-longwing","malachite-butterfly","banded-peacock","thoas-swallowtail","cattleheart","cloudless-sulphur","blue-frosted-banner","green-banded-urania","leafcutter-ant","bullet-ant","army-ant","mariola-bee","orchid-bee","hercules-beetle","elephant-beetle","harlequin-beetle","peanut-head-bug","thorn-bug","emerald-cicada","glowing-click-beetle","nasute-termite","leaf-mantis","giant-cockroach","giant-grasshopper"],
  "dry-forest": ["jaguar","bairds-tapir","spider-monkey","mantled-howler","white-faced-capuchin","margay","ocelot","puma","jaguarundi","northern-tamandua","kinkajou","white-nosed-coati","tayra","collared-peccary","white-tailed-deer","red-brocket","agouti","lowland-paca","hairy-dwarf-porcupine","variegated-squirrel","nine-banded-armadillo","great-curassow","yellow-naped-parrot","turquoise-browed-motmot","long-tailed-manakin","spectacled-owl","five-keeled-spiny-tailed-iguana","black-spiny-tailed-iguana","green-iguana","fer-de-lance","boa","central-american-coral-snake","green-vine-snake","brown-vine-snake","central-american-rattlesnake","turnip-tailed-gecko","mussurana","tiger-rat-snake","white-lipped-mud-turtle","painted-wood-turtle","cat-eyed-snake","indigo-snake","stream-robber-frog","blue-morpho","eighty-eight-butterfly","postman-butterfly","zebra-longwing","tiger-longwing","julia-butterfly","malachite-butterfly","banded-peacock","thoas-swallowtail","cloudless-sulphur","black-witch-moth","rothschildia-silk-moth","leafcutter-ant","acacia-ant","mariola-bee","emerald-cicada","glowing-click-beetle","nasute-termite"],
  "cloud-forest": ["jaguar","bairds-tapir","golden-toad","mantled-howler","oncilla","harris-rice-water-rat","rodriguez-harvest-mouse","dices-cottontail","talamancan-shrew","margay","puma","white-nosed-coati","three-wattled-bellbird","bare-necked-umbrellabird","solitary-eagle","red-fronted-parrotlet","resplendent-quetzal","black-guan","golden-winged-warbler","cerulean-warbler","olive-sided-flycatcher","clay-colored-thrush","volcano-hummingbird","eyelash-viper","green-spiny-lizard","side-striped-palm-pitviper","black-speckled-palm-pitviper","godmans-pitviper","jumping-pitviper","chiriqui-harlequin-frog","pass-stubfoot-toad","pico-blanco-toad","chompipe-toad","escoces-robber-frog","fleischmanns-robber-frog","angel-robber-frog","andi-robber-frog","catalina-robber-frog","chunky-robber-frog","mountain-stream-frog","golden-eyed-tree-frog","costa-rica-brook-frog","fringe-limbed-treefrog","torrent-treefrog","tica-treefrog","rivulet-treefrog","calypso-treefrog","narrow-lined-treefrog","isla-bonita-treefrog","painted-foot-treefrog","leglers-stream-frog","green-eyed-frog","talamanca-salamander","la-palma-salamander","tica-salamander","compact-salamander","marbled-salamander","blackish-salamander","shadow-salamander","giant-moss-salamander","tapanti-moss-salamander","guanacaste-moss-salamander","el-empalme-worm-salamander","glass-frog","volcano-knobtail","glasswing","rusty-tipped-page","hercules-beetle","golden-scarab"],
  "volcano": ["bairds-tapir","mantled-howler","puma","white-nosed-coati","guanacaste-hummingbird","three-wattled-bellbird","resplendent-quetzal","black-guan","clay-colored-thrush","volcano-hummingbird","eyelash-viper","green-spiny-lizard","godmans-pitviper","holdridges-toad","green-eyed-frog","la-palma-salamander","guanacaste-moss-salamander"],
  "rivers": ["west-indian-manatee","harris-rice-water-rat","neotropical-otter","crab-eating-raccoon","lowland-paca","greater-bulldog-bat","water-opossum","agami-heron","bare-throated-tiger-heron","sungrebe","american-crocodile","narrow-bridged-mud-turtle","black-wood-turtle","green-iguana","spectacled-caiman","green-basilisk","common-basilisk","striped-basilisk","water-anole","cat-eyed-snake","variable-harlequin-toad","chiriqui-harlequin-frog","stream-robber-frog","south-pacific-streamfrog","catalina-robber-frog","chunky-robber-frog","mountain-stream-frog","lowland-brook-frog","torrent-treefrog","isla-bonita-treefrog","painted-foot-treefrog","leglers-stream-frog","glass-frog","reventazon-shadowdamsel","chiriquita-shadowdamsel","black-backed-shadowdamsel","cacao-shadowdamsel","horned-knobtail","volcano-knobtail","cartago-knobtail","tico-knobtail","wagners-knobtail","dobsonfly","bull-shark"],
  "wetlands": ["west-indian-manatee","greater-bulldog-bat","agami-heron","jabiru","roseate-spoonbill","bare-throated-tiger-heron","sungrebe","american-crocodile","narrow-bridged-mud-turtle","black-wood-turtle","green-iguana","spectacled-caiman","white-lipped-mud-turtle","scorpion-mud-turtle","cat-eyed-snake"]
};
