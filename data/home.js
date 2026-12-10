// Front page settings: the photo on each big button, and what Lento says when you arrive.
// You can change any of these. Animal ids come from data/animals.js.
window.HOME = {
  // The animal photo behind each big button (if the animal has no photo, the button shows its icon on color).
  // "map: true" shows the Costa Rica regions map (the same one as on the Geography page) instead of a photo.
  buttons: [
    { href: "#/animals",   icon: "🐸", text: "animals",   desc: "homeAnimalsDesc", photo: "red-eyed-tree-frog" },
    { href: "#/geography", icon: "🗺️", text: "geography", desc: "homeGeoDesc",     map: true },   // shows the regions map from the Geography page
    { href: "#/games",     icon: "🎮", text: "gamesBtn",  desc: "homeGamesDesc",   photo: "keel-billed-toucan" },
    { href: "#/hope",      icon: "🌱", text: "hopeBtn",   desc: "homeHopeDesc",    photo: "green-sea-turtle", hope: true }
  ],

  // Lento's greeting on the front page. One is picked at random each visit.
  // "link" is optional: it adds a button that takes you somewhere.
  // {cards}, {points} and {badges} are filled in with the visitor's own numbers.
  greetings: {
    en: [
      { text: "¡Pura vida! Want to find a frog today? 🐸", link: "#/animals", label: "Let's go!" },
      { text: "I'm a sloth, so I move slowly… but I always get there! 🦥" },
      { text: "Did you know some animals came back after everyone thought they were gone? 🌱", link: "#/hope", label: "Read a Hope Story" },
      { text: "Can you match all the animal pairs? I bet you're faster than me! 🧠", link: "#/memory", label: "Play Memory Match" },
      { text: "Costa Rica is tiny, but it has about 5% of all the living things on Earth! 🌎" },
      { text: "Which is bigger, a jaguar or a tapir? Let's find out! ⚖️", link: "#/compare/jaguar/bairds-tapir", label: "Compare them" },
      { text: "Know where the animals live? Drop them on the map! 🗺️", link: "#/mapdrop", label: "Play Map Drop" },
      { text: "Seen a wild animal lately? Write it in your sightings! 👀", link: "#/sightings", label: "My Sightings" }
    ],
    es: [
      { text: "¡Pura vida! ¿Quieres encontrar una rana hoy? 🐸", link: "#/animals", label: "¡Vamos!" },
      { text: "Soy un perezoso, así que me muevo despacio… ¡pero siempre llego! 🦥" },
      { text: "¿Sabías que algunos animales regresaron cuando todos pensaban que ya no existían? 🌱", link: "#/hope", label: "Lee una Historia de Esperanza" },
      { text: "¿Puedes encontrar todos los pares de animales? ¡Seguro eres más rápido que yo! 🧠", link: "#/memory", label: "Jugar Memoria" },
      { text: "¡Costa Rica es pequeña, pero tiene cerca del 5% de todos los seres vivos de la Tierra! 🌎" },
      { text: "¿Quién es más grande, un jaguar o una danta? ¡Vamos a ver! ⚖️", link: "#/compare/jaguar/bairds-tapir", label: "Compararlos" },
      { text: "¿Sabes dónde viven los animales? ¡Ponlos en el mapa! 🗺️", link: "#/mapdrop", label: "Jugar Mapa" },
      { text: "¿Has visto un animal salvaje? ¡Anótalo en tus avistamientos! 👀", link: "#/sightings", label: "Mis Avistamientos" }
    ]
  },

  // Extra greetings for people who have played before (only used when the number is above 0)
  welcomeBack: {
    en: [
      { text: "Welcome back! Cards in your collection: {cards} 🃏", link: "#/cards", label: "See my cards", needs: "cards" },
      { text: "Welcome back! You have {points} ⭐ points. Ready for more?", link: "#/games", label: "Play a game", needs: "points" },
      { text: "Look at you, {badges} badges already! 🏅", link: "#/badges", label: "My Badges", needs: "badges" }
    ],
    es: [
      { text: "¡Qué bueno verte otra vez! Cartas en tu colección: {cards} 🃏", link: "#/cards", label: "Ver mis cartas", needs: "cards" },
      { text: "¡Bienvenido otra vez! Tienes {points} ⭐ puntos. ¿Listo para más?", link: "#/games", label: "Jugar", needs: "points" },
      { text: "¡Mírate, ya tienes {badges} insignias! 🏅", link: "#/badges", label: "Mis Insignias", needs: "badges" }
    ]
  }
};
