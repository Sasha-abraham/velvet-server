const Log = require('../models/Log');

async function callGemini(prompt) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    }
  );
  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  return data.candidates[0].content.parts[0].text;
}

// POST /api/ai/chat
exports.chat = async (req, res) => {
  try {
    const { message, history } = req.body;
    const userId = req.user.id;

    const logs = await Log.find({ user: userId });

    const watched   = logs.filter(l => l.status === 'watched').map(l => `${l.title} (rated ${l.rating || 'unrated'}/5)`);
    const watchlist = logs.filter(l => l.status === 'watchlist').map(l => l.title);

    const conversationHistory = (history || [])
      .map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
      .join('\n');

    const prompt = `You are Velvet's film assistant — a friendly, knowledgeable film chatbot built into a film discovery app.

User's watch history: ${watched.length > 0 ? watched.join(', ') : 'none yet'}
User's watchlist: ${watchlist.length > 0 ? watchlist.join(', ') : 'empty'}

Previous conversation:
${conversationHistory}

User: ${message}

Reply in 2-4 sentences max. Be conversational and helpful. You know about all films ever made, not just ones in our library. Use the user's watch history to personalise your response when relevant.`;

    const reply = await callGemini(prompt);
    res.json({ reply });

  } catch (err) {
    console.error('Gemini error:', err.message);
    res.status(500).json({ message: 'AI error', error: err.message });
  }
};

// GET /api/ai/recommendations
exports.getRecommendations = async (req, res) => {
  try {
    const userId = req.user.id;
    const logs   = await Log.find({ user: userId, status: 'watched' });

    const watched = logs.map(l => `${l.title} (rated ${l.rating || '?'}/5)`);

    if (watched.length === 0) {
      return res.json({
        recommendations: [],
        message: "Log some films first and I'll personalise your recommendations."
      });
    }

    const watchedTitles = logs.map(l => l.title);

    const prompt = `You are a film recommendation engine. Return ONLY a valid JSON object, no markdown, no backticks, no explanation.

The user has watched and rated: ${watched.join(', ')}

Recommend 3 films they have NOT watched yet that they would enjoy based on their taste. These can be any real films.

Return exactly this JSON structure:
{
  "recommendations": [
    { "title": "Film Title", "year": 2020, "genre": "Drama", "reason": "One sentence why they would love it based on their taste" },
    { "title": "Film Title", "year": 2018, "genre": "Thriller", "reason": "One sentence why they would love it based on their taste" },
    { "title": "Film Title", "year": 2022, "genre": "Comedy", "reason": "One sentence why they would love it based on their taste" }
  ]
}`;

    const raw     = await callGemini(prompt);
    const cleaned = raw.replace(/```json|```/g, '').trim();
    const data    = JSON.parse(cleaned);

    res.json({ recommendations: data.recommendations });

  } catch (err) {
    console.error('Recommendations error:', err.message);
    res.status(500).json({ message: 'AI error', error: err.message });
  }
};