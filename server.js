const express    = require('express');
const mongoose   = require('mongoose');
const cors       = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',
    /\.vercel\.app$/
  ]
}));
app.use(express.json());

// Routes
app.use('/api/auth',    require('./routes/auth'));
app.use('/api/movies',  require('./routes/movies'));
app.use('/api/logs',    require('./routes/logs'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/ai',      require('./routes/ai'));

// Health check
app.get('/', (req, res) => res.send('Velvet API running'));

// Connect to MongoDB then start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  })
  .catch(err => console.error('MongoDB connection error:', err));

  app.use('/api/ai', require('./routes/ai'));
