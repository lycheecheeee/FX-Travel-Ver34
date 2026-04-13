require('dotenv').config();
const axios = require('axios');

module.exports = async (req, res) => {
  // 允許跨域
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: '缺少文字內容' });
  }

  try {
    const response = await axios.post(
      'https://cantonese.ai/api/tts',
      {
        api_key: process.env.CANTONESE_AI_KEY,
        text: text,
        frame_rate: "24000",
        speed: 1.0,
        pitch: 0,
        language: "cantonese",
        voice_id: process.env.CANTONESE_AI_VOICE_ID || '2725cf0f-efe2-4132-9e06-62ad84b2973d',
        should_return_timestamp: false
      },
      {
        responseType: 'arraybuffer'
      }
    );

    res.setHeader('Content-Type', 'audio/mpeg');
    res.send(response.data);

  } catch (error) {
    console.error('Cantonese.AI API 錯誤:', error.response?.data || error.message);
    res.status(500).json({ error: '語音生成失敗' });
  }
};
