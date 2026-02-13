require('dotenv').config();
const { Destination, sequelize } = require('./models');

const refinementData = [
    {
        name: 'Bali Paradise',
        description: 'Escape to a world of emerald jungles and sapphire seas. Experience the spiritual heartbeat of Ubud, the golden sunsets of Seminyak, and ancient cliffside temples that stand the test of time. Your journey through Bali is a symphony of tranquil spa retreats and vibrant island culture.',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop',
        backdropImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1920&h=1080&fit=crop'
    },
    {
        name: 'Paris Romance',
        description: 'Sweep through the City of Light, where every cobblestone whispers a story of history and art. From the iron lace of the Eiffel Tower to the candlelit bistros of Montmartre, Paris offers an unparalleled blend of romantic high-fashion and world-renowned gastronomy.',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop',
        backdropImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920&h=1080&fit=crop'
    },
    {
        name: 'Tokyo Nights',
        description: 'Witness the neon pulse of the worlds most futuristic metropolis. Tokyo is a mesmerizing dance between ancient Shinto shrines and sprawling cyberpunk districts. Delve into the culinary mastery of Tsukiji, the eclectic fashion of Harajuku, and the high-speed symphony of the Shinkansen.',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop',
        backdropImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1920&h=1080&fit=crop'
    },
    {
        name: 'Swiss Alps Luxury',
        description: 'Ascend to the pinnacle of alpine elegance in the shadow of the Matterhorn. Zermatt offers a pristine sanctuary for winter sports enthusiasts and seekers of ultimate luxury. Enjoy fireside champagne in hand-crafted chalets and conquer the most iconic ski slopes in the world.',
        image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&h=600&fit=crop',
        backdropImage: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1920&h=1080&fit=crop'
    },
    {
        name: 'Santorini Dreams',
        description: 'Immerse yourself in the dazzling contrast of volcanic blue domes and whitewashed cliffs. Santorini is the crown jewel of the Aegean, offering infinity pools that blend into the horizon and sun-drenched vineyards that produce some of the worlds most unique wines.',
        image: 'https://images.unsplash.com/photo-1469796466635-455ede028ca8?w=800&h=600&fit=crop',
        backdropImage: 'https://images.unsplash.com/photo-1469796466635-455ede028ca8?w=1920&h=1080&fit=crop'
    },
    {
        name: 'Maldives Luxury',
        description: 'Surrender to the ultimate overwater sanctuary. The Maldives is a tapestry of coral atolls and turquoise lagoons, where your private villa floats above a vibrant marine universe. Experience world-class diving or simply lounge as the Indian Ocean laps at your doorstep.',
        image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&h=600&fit=crop',
        backdropImage: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&h=1080&fit=crop'
    },
    {
        name: 'Dubai Extravaganza',
        description: 'A playground of architectural marvels and desert wonders. From the dizzying heights of the Burj Khalifa to the man-made splendor of Palm Jumeirah, Dubai is a testament to human ambition. Indulge in designer shopping, world-class nightlife, and dune-bashing adventures.',
        image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&h=600&fit=crop',
        backdropImage: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1920&h=1080&fit=crop'
    },
    {
        name: 'Marina Beach',
        description: 'Bask in the golden glow of the worlds second-longest urban beach. Marina Beach in Chennai offers a vibrant cultural experience where the Bay of Bengal meets the bustling rhythm of South India. Enjoy sunset strolls, local street food delights, and the historic charm of Fort St. George.',
        image: 'https://images.unsplash.com/photo-1581452174950-89689df90119?w=800&h=600&fit=crop',
        backdropImage: 'https://images.unsplash.com/photo-1581452174950-89689df90119?w=1920&h=1080&fit=crop'
    },
    {
        name: 'Amalfi Coast Luxury',
        description: 'Experience the pinnacle of Italian coastal elegance. Positano welcomes you with its clifftop pastel villages, turquoise waters, and world-class lemon groves. Explore the coast by yacht, indulge in Michelin-starred dining, and surrender to the timeless allure of the Mediterranean.',
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&h=600&fit=crop',
        backdropImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1920&h=1080&fit=crop'
    }
];

async function refineContent() {
    try {
        for (const data of refinementData) {
            const [affectedRows] = await Destination.update(
                {
                    description: data.description,
                    image: data.image,
                    backdropImage: data.backdropImage
                },
                { where: { name: data.name } }
            );

            if (affectedRows > 0) {
                console.log(`✅ Refined: ${data.name}`);
            } else {
                console.log(`⚠️ Skip: ${data.name} (Not found in DB)`);
            }
        }
        console.log('\n✨ Content refinement complete!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error refining content:', error);
        process.exit(1);
    }
}

refineContent();
