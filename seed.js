require('dotenv').config();
const mongoose = require('mongoose');
const Movie    = require('./models/Movie');

const movies = [
  {
    title: "How to Train Your Dragon", year: 2010, runtime: "1h 38m",
    genre: "Animation", emoji: "🐉", rating: 4.6,
    tagline: "One adventure will change two worlds.",
    synopsis: "A young Viking named Hiccup desperately wants to join his town's fight against the dragons that continually raid their village. After finally capturing the most feared dragon of all, a Night Fury, he discovers the true nature of dragons.",
    director: "Dean DeBlois, Chris Sanders",
    cast: ["Jay Baruchel", "Gerard Butler", "America Ferrera", "Jonah Hill"]
  },
  {
    title: "Rogue One: A Star Wars Story", year: 2016, runtime: "2h 13m",
    genre: "Sci-Fi", emoji: "🚀", rating: 4.3,
    tagline: "A rebellion built on hope.",
    synopsis: "A group of unlikely heroes band together on a mission to steal the plans for the Death Star — the Empire's ultimate weapon of destruction.",
    director: "Gareth Edwards",
    cast: ["Felicity Jones", "Diego Luna", "Ben Mendelsohn", "Donnie Yen"]
  },
  {
    title: "Dune: Part One", year: 2021, runtime: "2h 35m",
    genre: "Sci-Fi", emoji: "🏜️", rating: 4.4,
    tagline: "Beyond fear, destiny awaits.",
    synopsis: "Paul Atreides must travel to the most dangerous planet in the universe to ensure the future of his family and his people.",
    director: "Denis Villeneuve",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Oscar Isaac"]
  },
  {
    title: "Parasite", year: 2019, runtime: "2h 12m",
    genre: "Thriller", emoji: "🏠", rating: 4.8,
    tagline: "Act like you own the place.",
    synopsis: "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
    director: "Bong Joon-ho",
    cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik"]
  },
  {
    title: "Amélie", year: 2001, runtime: "2h 2m",
    genre: "Romance", emoji: "🎪", rating: 4.7,
    tagline: "She'll change your life.",
    synopsis: "Amélie is an innocent and naive girl in Paris with her own sense of justice, who decides to help those around her and, along the way, discovers love.",
    director: "Jean-Pierre Jeunet",
    cast: ["Audrey Tautou", "Mathieu Kassovitz", "Rufus", "Lorella Cravotta"]
  },
  {
    title: "The Grand Budapest Hotel", year: 2014, runtime: "1h 39m",
    genre: "Comedy", emoji: "🏨", rating: 4.5,
    tagline: "The most civilised place in this world.",
    synopsis: "The adventures of Gustave H, a legendary concierge at a famous European hotel between the wars, and Zero Moustafa, the lobby boy who becomes his most trusted friend.",
    director: "Wes Anderson",
    cast: ["Ralph Fiennes", "Tony Revolori", "Saoirse Ronan", "Bill Murray"]
  },
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Movie.deleteMany();
    await Movie.insertMany(movies);
    console.log('✅ Database seeded with', movies.length, 'movies');
    process.exit();
  })
  .catch(err => {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  });