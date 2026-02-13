const axios = require('axios');

async function checkSystem() {
    console.log('--- Trip Mania System Diagnostics ---');

    // Check Backend Server
    try {
        console.log('1. Checking Backend Server (http://localhost:5000)...');
        const rootRes = await axios.get('http://localhost:5000/');
        console.log('   ✅ Backend is UP:', rootRes.data.message);
    } catch (error) {
        console.log('   ❌ Backend is DOWN or unreachable.');
        console.log('   💡 TIP: Run "npm run dev" in the "server" directory.');
    }

    // Check Chatbot Endpoint
    try {
        console.log('\n2. Checking Chatbot Endpoint (/api/chatbot)...');
        const chatRes = await axios.post('http://localhost:5000/api/chatbot', {
            message: 'ping',
            history: []
        });
        console.log('   ✅ Chatbot respond successfully.');
        console.log('   ✅ Mode:', chatRes.data.isDemo ? 'DEMO (MOCK)' : 'AI (GEMINI)');
        console.log('   ✅ Sample Response:', chatRes.data.message.substring(0, 50) + '...');
    } catch (error) {
        console.log('   ❌ Chatbot endpoint failed.');
        if (error.response) {
            console.log(`   ❌ Status: ${error.response.status}`);
            console.log('   ❌ Error:', error.response.data.message || error.response.data.error || 'Unknown error');
        } else {
            console.log('   ❌ Error:', error.message);
        }
    }

    // Check Database (indirectly via auth status if possible, but let's just stick to chatbot for now)
}

checkSystem();
