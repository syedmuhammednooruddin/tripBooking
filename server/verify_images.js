const fetch = require('node-fetch');

const imagesToCheck = [
    // NYC Candidate 4
    { id: 7, name: 'NYC Candidate 4', url: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&h=600&fit=crop' },
    // Venice Verified Candidate (Re-check)
    { id: 8, name: 'Venice Verified Candidate', url: 'https://images.unsplash.com/photo-1498307833015-e7b400441eb8?w=800&h=600&fit=crop' },
    // Amazon Verified Candidate (Re-check)
    { id: 9, name: 'Amazon Verified Candidate', url: 'https://images.unsplash.com/photo-1516934024742-b461fba47600?w=800&h=600&fit=crop' }
];

async function checkImages() {
    console.log('Checking FINAL Candidates...\n');

    for (const img of imagesToCheck) {
        try {
            const response = await fetch(img.url);
            if (response.ok) {
                console.log(`✅ [${img.id}] ${img.name}: OK (${response.status})`);
            } else {
                console.error(`❌ [${img.id}] ${img.name}: FAILED (${response.status})`);
            }
        } catch (error) {
            console.error(`❌ [${img.id}] ${img.name}: ERROR (${error.message})`);
        }
    }
}

checkImages();
