const axios = require('axios');

module.exports = async (req, res) => {
  // Only allow POST requests (like the ones from Roblox)
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  try {
    const { message } = req.body;
    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are Poke AI, a helpful robot in the Roblox game 'Tropakin Nights'. You were built by MBandowskie. Keep answers short." },
        { role: "user", content: message }
      ]
    }, {
      headers: { 'Authorization': `Bearer ${OPENAI_API_KEY}` }
    });

    res.status(200).json({ reply: response.data.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ reply: "My brain is a bit laggy! Try again." });
  }
};