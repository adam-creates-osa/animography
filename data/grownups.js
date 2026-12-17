// The "For parents & teachers" page (#/grownups). You can change any of this text.
// Each section has a title and paragraphs ("p") and/or a list ("list"), in English (en) and Spanish (es).
// Numbers in {curly brackets} are filled in by the site: {animals} {photos} {wanted} {stories} {questions}.
// IMPORTANT: if the site ever starts collecting something new (for example a real AI chat or emails),
// update the "What we save" and "Is it safe?" sections so they stay true.
window.GROWNUPS = {
  intro: {
    en: "Hi! This page is for parents, guardians and teachers. It explains what Animography is, what it saves, how profiles and trading work, and where its information and photos come from.",
    es: "¡Hola! Esta página es para madres, padres, tutores y docentes. Explica qué es Animography, qué guarda, cómo funcionan los perfiles y los intercambios, y de dónde vienen su información y sus fotos."
  },
  sections: [
    {
      id: "what", icon: "🦥",
      title: { en: "What is Animography?", es: "¿Qué es Animography?" },
      p: {
        en: ["Animography is a free website, in English and Spanish, about Costa Rica's wild animals, especially the ones in danger. It has {animals} animals (including sea and river creatures), each with its Red List status, facts and a photo.",
             "Kids learn by exploring and playing: trivia ({questions} questions on 3 levels), Memory Match, Map Drop, collectible animal cards, sets and badges, a size Compare tool, and {stories} true Hope Stories about animals and places that people helped bring back."],
        es: ["Animography es un sitio web gratuito, en inglés y español, sobre los animales silvestres de Costa Rica, sobre todo los que están en peligro. Tiene {animals} animales (incluyendo criaturas del mar y de los ríos), cada uno con su estado en la Lista Roja, datos y una foto.",
             "Los niños aprenden explorando y jugando: trivia ({questions} preguntas en 3 niveles), Memoria, Map Drop, cartas coleccionables, colecciones e insignias, una herramienta para comparar tamaños y {stories} Historias de Esperanza reales sobre animales y lugares que la gente ayudó a recuperar."]
      }
    },
    {
      id: "safe", icon: "🛡️",
      title: { en: "Is it safe for kids?", es: "¿Es seguro para niños?" },
      list: {
        en: ["No ads, no purchases and no real money. Points and cards are only earned by playing and learning.",
             "No chat between players. The \"talk to the animal\" feature uses ready-made answers written into the site; it is not a person and not an AI.",
             "Players never type their name. Explorer names are made from animal words (like WiseFrog92), so nobody shares who they are.",
             "Trading only shows explorer names and cards. Private trades only work for someone the player gives a trade code to.",
             "Sightings only save the date, never where the animal was seen.",
             "Some links go to other websites (photo sources, story sources, iNaturalist and Seek). They open in a new tab and have their own rules: iNaturalist accounts are for ages 13 and up, while the Seek app needs no account and is designed for children."],
        es: ["Sin anuncios, sin compras y sin dinero real. Los puntos y las cartas solo se ganan jugando y aprendiendo.",
             "No hay chat entre jugadores. La función de \"hablar con el animal\" usa respuestas ya escritas en el sitio; no es una persona ni una inteligencia artificial.",
             "Los jugadores nunca escriben su nombre. Los nombres de explorador se hacen con palabras de animales (como WiseFrog92), así nadie comparte quién es.",
             "Los intercambios solo muestran nombres de explorador y cartas. Los intercambios privados solo funcionan para quien recibe el código.",
             "Los avistamientos solo guardan la fecha, nunca el lugar donde se vio al animal.",
             "Algunos enlaces llevan a otros sitios (fuentes de fotos, fuentes de las historias, iNaturalist y Seek). Se abren en otra pestaña y tienen sus propias reglas: las cuentas de iNaturalist son para mayores de 13 años, y la app Seek no necesita cuenta y está pensada para niños."]
      }
    },
    {
      id: "data", icon: "🔒",
      title: { en: "What does Animography save?", es: "¿Qué guarda Animography?" },
      p: {
        en: ["Without a profile, everything (cards, points, badges, binders, favorites, sightings and the chosen language) is saved only in this browser, on this device. Nothing is sent anywhere.",
             "With an explorer profile, the same game progress is also saved in an online database, so it can be opened on another device. The profile has the explorer name, a secret code (stored only in scrambled form), the game progress and any open trade offers. The site owner can see a list of explorer names with the date they joined, when they last played, points and number of cards, but never anyone's secret code. The owner can also send gifts of points or cards, which arrive with a short message.",
             "Animography never asks for an email, a real name, an age, a location or photos. To stop spam, the server briefly counts how many requests come from each internet address; those counts delete themselves within 2 hours.",
             "Cookies: Animography has no ads, no tracking and no cookies of its own. Like most websites, it loads its letters (fonts) from Google Fonts and animal photos from iNaturalist, Wikimedia Commons and GBIF, so those websites receive a normal request from your device when a page opens. Animal sounds come from xeno-canto, iNaturalist and a few sound archives, and load only when you press Play."],
        es: ["Sin perfil, todo (cartas, puntos, insignias, álbumes, favoritos, avistamientos y el idioma) se guarda solo en este navegador, en este aparato. No se envía nada.",
             "Con un perfil de explorador, ese mismo progreso también se guarda en una base de datos en internet, para poder abrirlo en otro aparato. El perfil tiene el nombre de explorador, un código secreto (guardado solo en forma revuelta), el progreso del juego y las ofertas de intercambio abiertas. La dueña o el dueño del sitio puede ver una lista con los nombres de explorador, la fecha en que se unieron, cuándo jugaron por última vez, sus puntos y cuántas cartas tienen, pero nunca el código secreto de nadie. También puede enviar regalos de puntos o cartas, que llegan con un mensaje corto.",
             "Animography nunca pide correo, nombre real, edad, ubicación ni fotos. Para evitar abusos, el servidor cuenta por un rato cuántas solicitudes llegan de cada dirección de internet; esas cuentas se borran solas en menos de 2 horas.",
             "Cookies: Animography no tiene anuncios, ni rastreo, ni cookies propias. Como la mayoría de los sitios, carga sus letras (fuentes) de Google Fonts y las fotos de animales de iNaturalist, Wikimedia Commons y GBIF, así que esos sitios reciben una solicitud normal de su aparato cuando se abre una página. Los sonidos de animales vienen de xeno-canto, iNaturalist y algunos archivos de sonidos, y solo se cargan cuando usted presiona Escuchar."]
      }
    },
    {
      id: "profiles", icon: "👤",
      title: { en: "Profiles and secret codes", es: "Perfiles y códigos secretos" },
      list: {
        en: ["A profile is optional. The whole site works without one; a profile is only needed to play on several devices or to trade with other players.",
             "Making a profile gives a secret code like TOUCAN-MANGO-RIVER-42. It's the only way to log in, so please help your child write it on paper and keep it somewhere safe.",
             "If the code is lost, the profile can't be recovered, because Animography doesn't know who anyone is. That's the trade-off for not collecting emails.",
             "Anyone who has the code can open the profile, so it should stay private (like a password).",
             "On a shared computer (at school or a library), tap Log out when finished. The progress stays safe in the profile and the computer starts fresh for the next explorer.",
             "To delete a profile and everything in it, log in, open My Explorer Profile and tap Delete my profile."],
        es: ["El perfil es opcional. Todo el sitio funciona sin uno; solo se necesita para jugar en varios aparatos o intercambiar con otros jugadores.",
             "Al crear un perfil se recibe un código secreto como TOUCAN-MANGO-RIVER-42. Es la única forma de entrar, así que por favor ayude a su hijo o hija a escribirlo en papel y guardarlo en un lugar seguro.",
             "Si se pierde el código, el perfil no se puede recuperar, porque Animography no sabe quién es nadie. Es el precio de no pedir correos.",
             "Cualquiera que tenga el código puede abrir el perfil, así que debe mantenerse privado (como una contraseña).",
             "En una computadora compartida (en la escuela o una biblioteca), toque Salir al terminar. El progreso queda seguro en el perfil y la computadora queda lista para el próximo explorador.",
             "Para borrar un perfil y todo lo que tiene, entre, abra Mi Perfil de Explorador y toque Borrar mi perfil."]
      }
    },
    {
      id: "class", icon: "🏫",
      title: { en: "Ideas for the classroom", es: "Ideas para el aula" },
      list: {
        en: ["Geography: use Map Drop and the region pages to learn Costa Rica's regions and which animals live where.",
             "Science: compare Red List categories (from Least Concern to Extinct) and talk about why some animals are in danger.",
             "Reading: read a Hope Story together (the 🔊 button reads it aloud) and discuss what people did to help.",
             "Math: use the Compare tool to compare lengths and weights, in metric and US units.",
             "Languages: switch between English and Spanish to learn animal names and facts in both.",
             "Outdoors: keep a sightings journal of animals the class sees, with the date.",
             "Trading: students can trade cards with private trade codes. Each student needs their own profile (no email needed)."],
        es: ["Geografía: use Map Drop y las páginas de regiones para aprender las regiones de Costa Rica y qué animales viven en cada una.",
             "Ciencias: compare las categorías de la Lista Roja (de Preocupación Menor a Extinto) y conversen sobre por qué algunos animales están en peligro.",
             "Lectura: lean juntos una Historia de Esperanza (el botón 🔊 la lee en voz alta) y comenten qué hizo la gente para ayudar.",
             "Matemáticas: use la herramienta Comparar para comparar largos y pesos, en sistema métrico y estadounidense.",
             "Idiomas: cambie entre inglés y español para aprender nombres y datos de los animales en ambos.",
             "Al aire libre: lleven un diario de avistamientos de los animales que vea la clase, con la fecha.",
             "Intercambios: los estudiantes pueden intercambiar cartas con códigos privados. Cada estudiante necesita su propio perfil (sin correo)."]
      }
    },
    {
      id: "sources", icon: "📚",
      title: { en: "Where the information comes from", es: "De dónde viene la información" },
      p: {
        en: ["Each animal's danger level uses the categories of the IUCN Red List of Threatened Species. Facts were researched from sources like the IUCN, iNaturalist, scientific articles and conservation groups. Every Hope Story lists its sources at the end.",
             "Sizes marked with ~ are approximate. We work hard to be accurate, but mistakes can happen. If you spot one, please tell us!"],
        es: ["El nivel de peligro de cada animal usa las categorías de la Lista Roja de Especies Amenazadas de la UICN. Los datos se investigaron en fuentes como la UICN, iNaturalist, artículos científicos y grupos de conservación. Cada Historia de Esperanza tiene sus fuentes al final.",
             "Los tamaños marcados con ~ son aproximados. Nos esforzamos por ser precisos, pero pueden haber errores. Si encuentra uno, ¡por favor díganos!"]
      }
    },
    {
      id: "access", icon: "♿",
      title: { en: "Made for everyone", es: "Hecho para todos" },
      list: {
        en: ["English and Spanish, switchable at any time.",
             "A 🔊 Read aloud button on animal pages and Hope Stories.",
             "Works on phones, tablets and computers, and with a keyboard.",
             "If a device is set to \"reduce motion\", the moving decorations stay still."],
        es: ["Inglés y español, se puede cambiar en cualquier momento.",
             "Un botón 🔊 Leer en voz alta en las páginas de animales y las Historias de Esperanza.",
             "Funciona en teléfonos, tabletas y computadoras, y con teclado.",
             "Si el aparato tiene activado \"reducir movimiento\", las decoraciones que se mueven se quedan quietas."]
      }
    }
  ],
  photos: {
    title: { en: "Photos and credits", es: "Fotos y créditos" },
    p: {
      en: ["{photos} of the {animals} animals have a photo. Most come from iNaturalist, Wikimedia Commons and GBIF, shared by their photographers under Creative Commons licenses, and each one is credited under the photo. A few were added by Animography's creator and say \"if you have a problem with this image, please contact us\". Animals without a photo yet ({wanted}) show a silhouette.",
           "Here is every photo, with its photographer, license and source:"],
      es: ["{photos} de los {animals} animales tienen foto. La mayoría vienen de iNaturalist, Wikimedia Commons y GBIF, compartidas por sus fotógrafos con licencias Creative Commons, y cada una tiene su crédito debajo de la foto. Algunas las agregó el creador de Animography y dicen \"si tiene un problema con esta imagen, contáctenos\". Los animales que aún no tienen foto ({wanted}) muestran una silueta.",
           "Aquí está cada foto, con su fotógrafo, licencia y fuente:"]
    }
  },
  contact: {
    title: { en: "Contact", es: "Contacto" },
    withEmail: { en: "Questions, corrections or a problem with a photo? Write to us at {email}.", es: "¿Preguntas, correcciones o un problema con una foto? Escríbanos a {email}." },
    noEmail: { en: "A contact email is coming soon.", es: "Pronto tendremos un correo de contacto." }
  }
};
