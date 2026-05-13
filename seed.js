require('dotenv').config();
const mongoose = require('mongoose');
const Movie    = require('./models/Movie');

const movies = [
  { title: "How to Train Your Dragon", year: 2010, runtime: "1h 38m", genre: "Animation", emoji: "🐉", rating: 4.6, tagline: "One adventure will change two worlds.", synopsis: "A young Viking named Hiccup discovers the true nature of dragons.", director: "Dean DeBlois, Chris Sanders", cast: ["Jay Baruchel", "Gerard Butler", "America Ferrera"] },
  { title: "Rogue One: A Star Wars Story", year: 2016, runtime: "2h 13m", genre: "Sci-Fi", emoji: "🚀", rating: 4.3, tagline: "A rebellion built on hope.", synopsis: "A group of rebels steal the plans for the Death Star.", director: "Gareth Edwards", cast: ["Felicity Jones", "Diego Luna", "Ben Mendelsohn"] },
  { title: "Dune: Part One", year: 2021, runtime: "2h 35m", genre: "Sci-Fi", emoji: "🏜️", rating: 4.4, tagline: "Beyond fear, destiny awaits.", synopsis: "Paul Atreides travels to the most dangerous planet in the universe.", director: "Denis Villeneuve", cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson"] },
  { title: "Parasite", year: 2019, runtime: "2h 12m", genre: "Thriller", emoji: "🏠", rating: 4.8, tagline: "Act like you own the place.", synopsis: "A poor family schemes to become employed by a wealthy family.", director: "Bong Joon-ho", cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"] },
  { title: "Amélie", year: 2001, runtime: "2h 2m", genre: "Romance", emoji: "🎪", rating: 4.7, tagline: "She'll change your life.", synopsis: "A Parisian woman decides to help those around her find happiness.", director: "Jean-Pierre Jeunet", cast: ["Audrey Tautou", "Mathieu Kassovitz"] },
  { title: "The Grand Budapest Hotel", year: 2014, runtime: "1h 39m", genre: "Comedy", emoji: "🏨", rating: 4.5, tagline: "The most civilised place in this world.", synopsis: "The adventures of a legendary hotel concierge and his lobby boy.", director: "Wes Anderson", cast: ["Ralph Fiennes", "Tony Revolori", "Saoirse Ronan"] },
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Movie.deleteMany();
    await Movie.insertMany(movies);
    console.log('Database seeded with', movies.length, 'movies');
    process.exit();
  })
  .catch(err => { console.error('Seed failed:', err.message); process.exit(1); });