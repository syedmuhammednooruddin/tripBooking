const axios = require('axios');

async function testChatbot() {
    try {
        const response = await axios.post('http://localhost:5000/api/chatbot', {
            message: 'Hello, I want to travel to Paris',
            history: []
        });
        console.log('Response status:', response.status);
        console.log('Response data:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error testing chatbot:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.error(error.message);
        }
    }
}

testChatbot();
