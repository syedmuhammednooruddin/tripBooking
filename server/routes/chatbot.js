const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Helper to get Gemini AI instance
const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey.includes('your_gemini_api_key_here')) {
        return null;
    }
    return new GoogleGenerativeAI(apiKey);
};

// @route   POST /api/chatbot
// @desc    Get AI recommendations for destinations
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { message, history } = req.body;

        if (!message) {
            return res.status(400).json({ message: 'Message is required' });
        }

        // Get Gemini instance
        const genAI = getGenAI();

        if (!genAI) {
            // Fallback mock response if no API key is provided
            console.log('Gemini API key not found, using Demo Mode.');
            let mockResponse = "I'm currently in 'Demo Mode' because the Gemini API key isn't set. However, I can still tell you that Trip Mania offers amazing trips to Paris, Bali, and Rome! How can I help you explore these?";

            const msgLower = message.toLowerCase();
            if (msgLower.includes('budget')) {
                mockResponse = "For budget travelers, I highly recommend checking out our Bali packages! They offer the best value for money with incredible experiences.";
            } else if (msgLower.includes('paris') || msgLower.includes('france')) {
                mockResponse = "Paris is always a good idea! Our 'Romantic Paris' package starts at $1200 and includes a private tour of the Eiffel Tower.";
            } else if (msgLower.includes('price') || msgLower.includes('cost')) {
                mockResponse = "Our trip prices range from $800 for Bali to $2500 for luxury Maldivian retreats. You can find detailed pricing on each destination card!";
            }

            return res.json({
                message: mockResponse,
                timestamp: new Date(),
                isDemo: true
            });
        }

        // Initialize Gemini chat with history
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        // Format history for Gemini (roles: user, model)
        const chatHistory = history ? history.map(msg => ({
            role: msg.role === 'bot' ? 'model' : 'user',
            parts: [{ text: msg.content }],
        })) : [];

        const chat = model.startChat({
            history: chatHistory,
            generationConfig: {
                maxOutputTokens: 500,
            },
        });

        // Create base context if this is the start
        let finalMessage = message;
        if (chatHistory.length === 0) {
            finalMessage = `Context: You are a helpful travel assistant for Trip Mania. 
            Help users find destinations, provide budget tips, and answer travel queries. 
            Keep responses concise, friendly, and under 200 words.
            User Query: ${message}`;
        }

        const result = await chat.sendMessage(finalMessage);
        const response = await result.response;
        const aiResponse = response.text();

        res.json({
            message: aiResponse,
            timestamp: new Date(),
        });
    } catch (error) {
        console.error('Chatbot error:', error);
        res.status(500).json({
            message: 'Sorry, I encountered an error. Please try again.',
            error: error.message
        });
    }
});

module.exports = router;
