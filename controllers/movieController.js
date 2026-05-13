const Review = require('../models/Review');
const FALLBACK_MOVIES = [
  { tmdbId: 27205, title: "Inception", year: 2010, genre: "Action, Sci-Fi", synopsis: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.", rating: 4.4, poster: null },
  { tmdbId: 157336, title: "Interstellar", year: 2014, genre: "Adventure, Drama, Sci-Fi", synopsis: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", rating: 4.3, poster: null },
  { tmdbId: 550, title: "Fight Club", year: 1999, genre: "Drama, Thriller", synopsis: "An insomniac office worker and a devil-may-care soap maker form an underground fight club.", rating: 4.2, poster: null },
  { tmdbId: 13, title: "Forrest Gump", year: 1994, genre: "Drama, Romance", synopsis: "The presidencies of Kennedy and Johnson, Vietnam, Watergate, and other historical events unfold through the perspective of an Alabama man.", rating: 4.3, poster: null },
  { tmdbId: 238, title: "The Godfather", year: 1972, genre: "Drama, Crime", synopsis: "The aging patriarch of an organized crime dynasty transfers control to his reluctant son.", rating: 4.7, poster: null },
  { tmdbId: 424, title: "Schindler's List", year: 1993, genre: "Drama, History, War", synopsis: "In German-occupied Poland during World War II, Oskar Schindler gradually becomes concerned for his Jewish workforce.", rating: 4.6, poster: null },
];

const TMDB_BASE = 'https://api.themoviedb.org/3';
const TMDB_KEY  = process.env.TMDB_API_KEY;
const TMDB_IMG  = 'https://image.tmdb.org/t/p/w500';

// TMDB genre ID to name mapping
const GENRE_MAP = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
  80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
  14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
  9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi', 10770: 'TV Movie',
  53: 'Thriller', 10752: 'War', 37: 'Western'
};

async function tmdb(path) {
  const sep = path.includes('?') ? '&' : '?';
  const res = await fetch(`${TMDB_BASE}${path}${sep}api_key=${TMDB_KEY}`);
  return res.json();
}

function formatMovie(m) {
  const genres = m.genres
    ? m.genres.map(g => g.name)
    : (m.genre_ids || []).map(id => GENRE_MAP[id]).filter(Boolean);

  return {
    tmdbId:   m.id,
    title:    m.title,
    year:     m.release_date ? parseInt(m.release_date.split('-')[0]) : null,
    genre:    genres.join(', ') || 'Unknown',
    synopsis: m.overview,
    rating:   m.vote_average ? parseFloat((m.vote_average / 2).toFixed(1)) : 0,
    poster:   m.poster_path    ? `${TMDB_IMG}${m.poster_path}` : null,
    backdrop: m.backdrop_path  ? `https://image.tmdb.org/t/p/w1280${m.backdrop_path}` : null,
    popularity: m.popularity,
  };
}

// GET /api/movies?q=&genre=
exports.getMovies = async (req, res) => {
  try {
    const { q, genre, sort } = req.query;

    // Map sort param to TMDB sort_by value
    const sortMap = {
      popularity: 'popularity.desc',
      rating:     'vote_average.desc',
      newest:     'primary_release_date.desc',
      oldest:     'primary_release_date.asc',
    };
    const tmdbSort = sortMap[sort] || 'popularity.desc';

    let data;

    if (q && q.trim()) {
      data = await tmdb(`/search/movie?query=${encodeURIComponent(q.trim())}&language=en-US`);
    } else if (genre && genre !== 'All') {
      const genreId = Object.entries(GENRE_MAP).find(([, name]) => name === genre)?.[0];
      if (genreId) {
        data = await tmdb(`/discover/movie?with_genres=${genreId}&sort_by=${tmdbSort}&language=en-US`);
      } else {
        data = await tmdb(`/discover/movie?sort_by=${tmdbSort}&language=en-US`);
      }
    } else {
      data = await tmdb(`/discover/movie?sort_by=${tmdbSort}&language=en-US`);
    }

    const movies = (data.results || [])
      .map(formatMovie)
      .filter(m => m.poster);

    res.json(movies);

  } catch (err) {
    console.error('Movies error:', err.message);
    console.log('Using fallback movies');
    res.json(FALLBACK_MOVIES);
  }
};

// GET /api/movies/:id
exports.getMovie = async (req, res) => {
  try {
    const id = req.params.id;

    const [details, credits] = await Promise.all([
      tmdb(`/movie/${id}?language=en-US`),
      tmdb(`/movie/${id}/credits?language=en-US`)
    ]);

    if (details.success === false) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    const movie = {
      ...formatMovie(details),
      tagline:  details.tagline  || '',
      runtime:  details.runtime  ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m` : '',
      director: credits.crew     ? credits.crew.filter(c => c.job === 'Director').map(c => c.name).join(', ') : '',
      cast:     credits.cast     ? credits.cast.slice(0, 8).map(c => c.name) : [],
    };

    const reviews = await Review.find({ tmdbId: String(id) })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json({ ...movie, reviews });
  } catch (err) {
    console.error('Movie error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};