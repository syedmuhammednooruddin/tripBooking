import axios from 'axios';

async function checkApi() {
    try {
        console.log('Fetching destinations...');
        const response = await axios.get('http://localhost:5000/api/destinations');
        const destinations = response.data;

        if (destinations.length > 0) {
            const first = destinations[0];
            console.log('First destination:', JSON.stringify(first, null, 2));
            console.log('Duration present:', 'duration' in first);
            console.log('Offers present:', 'offers' in first);
        } else {
            console.log('No destinations found.');
        }
    } catch (error) {
        console.error('Error:', error.message);
    }
}

checkApi();
