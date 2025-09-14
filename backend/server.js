const express = require('express');
const cors = require('cors');
const {GoogleGenerativeAI} = require('@google/generative-ai');
const config = require('./config');
const app = express();
const PORT = config.PORT;
const genAI = new GoogleGenerativeAI(config.API_KEY);

app.use(cors());
app.use(express.json());
app.post('/api/chat',async(req,res) => {
  try {
    const {message}=req.body;
    
    if (!message){
      return res.status(400).json({ error:'Message is required'});
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(message);
    const response = await result.response;
    const text = response.text();

    res.json({ 
      response: text,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error generating response:', error.message);
    res.status(500).json({ 
      error: 'Failed to generate response',
      details: error.message
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Chatbot API is running' });
});

app.listen(PORT,()=>{
  console.log(`Server running on port ${PORT}`);
});
