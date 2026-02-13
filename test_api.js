
async function testApi() {
    const baseUrl = 'http://localhost:5000/api/destinations';

    console.log('--- Testing Destination 1 (Has Offers) ---');
    try {
        const res1 = await fetch(`${baseUrl}/1`);
        if (!res1.ok) throw new Error(`Status: ${res1.status}`);
        const data1 = await res1.json();
        console.log('Name:', data1.name);
        console.log('Offers:', data1.offers ? data1.offers.length : 'undefined');
    } catch (e) {
        console.error('Error fetching Dest 1:', e.message);
    }

    console.log('\n--- Testing Destination 3 (No Offers) ---');
    try {
        const res3 = await fetch(`${baseUrl}/3`);
        if (!res3.ok) throw new Error(`Status: ${res3.status}`);
        const data3 = await res3.json();
        console.log('Name:', data3.name);
        console.log('Offers:', data3.offers ? data3.offers.length : 'undefined');
    } catch (e) {
        console.error('Error fetching Dest 3:', e.message);
    }
}

testApi();
