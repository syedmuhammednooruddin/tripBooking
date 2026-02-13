const dotenv = require('dotenv');
dotenv.config();
const { User, Destination, Offer, sequelize } = require('./models');

const seedData = async () => {
    try {
        await sequelize.sync({ force: true });
        console.log('Database synchronized and tables cleared');

        const admin = await User.create({
            username: 'Admin',
            email: 'admin@tripmania.com',
            password: 'Admin@123',
            role: 'admin',
        });

        const manager = await User.create({
            username: 'Manager',
            email: 'manager@tripmania.com',
            password: 'Manager@123',
            role: 'manager',
        });

        console.log('Created Admin and Manager users');

        const destinationsData = [
            {
                name: 'Bali Paradise',
                location: 'Bali, Indonesia',
                description: 'Experience tropical paradise with pristine beaches, ancient temples, and vibrant culture.',
                price: 899,
                rating: 4.9,
                image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1920&h=1080&fit=crop',
                category: 'Beach',
                duration: 5,
                features: ['Infinity Pools', 'Balinese Spa', 'Surf Lessons'],
                images: [
                    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1573843507624-700519cee707?w=1200&h=800&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Paris Romance',
                location: 'Paris, France',
                description: 'Discover the city of love with iconic landmarks, world-class cuisine, and timeless elegance.',
                price: 1299,
                rating: 4.8,
                image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920&h=1080&fit=crop',
                category: 'City',
                duration: 4,
                features: ['Eiffel Tower View', 'Wine Tasting', 'Louvre Entry'],
                images: [
                    'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1431274172761-fca41d930114?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=1200&h=800&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Tokyo Nights',
                location: 'Tokyo, Japan',
                description: 'Immerse yourself in the perfect blend of ancient traditions and cutting-edge technology.',
                price: 1199,
                rating: 4.9,
                image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&h=600&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1920&h=1080&fit=crop',
                category: 'City',
                duration: 6,
                features: ['Shibuya Crossing', 'Robot Cafe', 'Sushi Making'],
                images: [
                    'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1536098565842-c45862c76752?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=1200&h=800&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Swiss Alps Luxury',
                location: 'Zermatt, Switzerland',
                description: 'Experience world-class skiing, luxury chalets, and breathtaking views of the Matterhorn.',
                price: 2499,
                rating: 5.0,
                image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&h=600&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1920&h=1080&fit=crop',
                category: 'Mountain',
                duration: 7,
                features: ['Ski Pass', 'Private Chalet', 'Glacier Tour'],
                images: [
                    'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1502613374390-8da7aa532177?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=1200&h=800&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Santorini Dreams',
                location: 'Santorini, Greece',
                description: 'Marvel at stunning sunsets, white-washed buildings, and crystal-clear Mediterranean waters.',
                price: 1899,
                rating: 4.9,
                image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&h=600&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1920&h=1080&fit=crop',
                category: 'Beach',
                duration: 4,
                features: ['Private Pool', 'Cave Dining', 'Wine Tour'],
                images: [
                    'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1469796466635-455ede028ca8?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&h=800&fit=crop',
                    'https://images.unsplash.com/photo-1516483601881-c44d72049e35?w=1200&h=800&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Banff Adventure',
                location: 'Alberta, Canada',
                description: 'Stunning turquoise lakes, snow-capped peaks, and endless adventure in the heart of the Rockies.',
                price: 1450,
                rating: 4.9,
                image: 'https://images.unsplash.com/photo-1439396087961-99bc12bd8829?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1439396087961-99bc12bd8829?w=1920&fit=crop',
                category: 'Mountain',
                duration: 6,
                features: ['Hiking', 'Wildlife Safari', 'Luxury Lodge'],
                images: [
                    'https://images.unsplash.com/photo-1439396087961-99bc12bd8829?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1506197357084-2a2816f1943c?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1510312305653-8ed496efbe75?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Amalfi Coast Luxury',
                location: 'Positano, Italy',
                description: 'Clifftop pastel villages and azure waters. The peak of Italian coastal elegance.',
                price: 2100,
                rating: 4.8,
                image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1920&fit=crop',
                category: 'Luxury',
                duration: 5,
                features: ['Yacht Tour', 'Cooking Class', 'Private Balcony'],
                images: [
                    'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1516483601881-c44d72049e35?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1514890547357-a9ee2887ad8e?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Egyptian Odyssey',
                location: 'Cairo, Egypt',
                description: 'Timeless monuments of the pharaohs. Explore the Pyramids and the Sphinx.',
                price: 1100,
                rating: 4.7,
                image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=1920&fit=crop',
                category: 'Culture',
                duration: 6,
                features: ['Pyramid Tour', 'Nile Cruise', 'Museum Tour'],
                images: [
                    'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1504159506876-f8338247a14a?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1523010152104-aa697cb1640b?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Kyoto Zen',
                location: 'Kyoto, Japan',
                description: 'Step back in time among golden temples, bamboo groves, and traditional geisha districts.',
                price: 980,
                rating: 4.9,
                image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1920&fit=crop',
                category: 'Culture',
                duration: 4,
                features: ['Tea Ceremony', 'Bamboo Grove', 'Zen Garden'],
                images: [
                    'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1464817739973-0128fe72a500?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Great Barrier Reef',
                location: 'Queensland, Australia',
                description: 'Dive into the worlds largest coral reef system. A vibrant underwater paradise.',
                price: 1600,
                rating: 4.8,
                image: 'https://images.unsplash.com/photo-1502791451862-7bd8c1df43a7?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1502791451862-7bd8c1df43a7?w=1920&fit=crop',
                category: 'Adventure',
                duration: 5,
                features: ['Scuba Diving', 'Island Hopping', 'Sailing'],
                images: [
                    'https://images.unsplash.com/photo-1502791451862-7bd8c1df43a7?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Bora Bora Resort',
                location: 'French Polynesia',
                description: 'Overwater bungalows and turquoise lagoons set against the backdrop of Mount Otemanu.',
                price: 3200,
                rating: 5.0,
                image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1920&fit=crop',
                category: 'Luxury',
                duration: 7,
                features: ['Overwater Suite', 'Private Dinner', 'Snorkeling'],
                images: [
                    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1516815231560-844f24c30c72?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Petra Archeology',
                location: 'Jordan',
                description: 'The Rose City. Explore ancient temples carved directly into desert sandstone cliffs.',
                price: 1300,
                rating: 4.8,
                image: 'https://images.unsplash.com/photo-1579606030136-2149733522c1?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1579606030136-2149733522c1?w=1920&fit=crop',
                category: 'Culture',
                duration: 4,
                features: ['Night Tour', 'Guided Hikes', 'Bedouin Camp'],
                images: [
                    'https://images.unsplash.com/photo-1579606030136-2149733522c1?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1549429188-662369666063?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1541432905476-e0c27a7dd851?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Tulum Retreat',
                location: 'Quintana Roo, Mexico',
                description: 'Boho-chic meets ancient Mayan ruins on the shores of the Caribbean Sea.',
                price: 750,
                rating: 4.6,
                image: 'https://images.unsplash.com/photo-1504730655501-24c39ac53f0e?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1504730655501-24c39ac53f0e?w=1920&fit=crop',
                category: 'Beach',
                duration: 5,
                features: ['Cenote Diving', 'Beach Yoga', 'Ruins Tour'],
                images: [
                    'https://images.unsplash.com/photo-1504730655501-24c39ac53f0e?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1534120247760-c44c3e4a62f1?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Prague Fairytale',
                location: 'Prague, Czech Republic',
                description: 'Medieval architecture, old town charm, and the majestic Charles Bridge.',
                price: 850,
                rating: 4.8,
                image: 'https://images.unsplash.com/photo-1519677100203-ad038283d959?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1519677100203-ad038283d959?w=1920&fit=crop',
                category: 'City',
                duration: 4,
                features: ['Castle Tour', 'River Cruise', 'Beer Spa'],
                images: [
                    'https://images.unsplash.com/photo-1519677100203-ad038283d959?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1541343672885-9be56236302a?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1464817739973-0128fe72a500?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1513581166391-887a96df91f7?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Serengeti Safari',
                location: 'Tanzania',
                description: 'Witness the Great Migration and the Big Five in Africans most iconic national park.',
                price: 2800,
                rating: 4.9,
                image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&fit=crop',
                category: 'Adventure',
                duration: 6,
                features: ['Game Drives', 'Hot Air Balloon', 'Luxury Tent'],
                images: [
                    'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1511993226957-cd166aba52d8?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1490750967868-88aa354d7ed?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Amsterdam Vibes',
                location: 'Netherlands',
                description: 'Canal-side cafes, tulip markets, and incredible art galleries.',
                price: 1050,
                rating: 4.7,
                image: 'https://images.unsplash.com/photo-1512470876302-972afd2aa9dd?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1512470876302-972afd2aa9dd?w=1920&fit=crop',
                category: 'City',
                duration: 4,
                features: ['Bike Tour', 'Museum Pass', 'Tulip Garden'],
                images: [
                    'https://images.unsplash.com/photo-1512470876302-972afd2aa9dd?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1468436139062-f60a71c5c892?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1534387435-09ef72bd3f5a?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1523306411751-bac3efb7a151?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Cappadocia Balloons',
                location: 'Turkey',
                description: 'Fairy chimneys and sunrise balloon rides over a surreal volcanic landscape.',
                price: 1400,
                rating: 5.0,
                image: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=1920&fit=crop',
                category: 'Adventure',
                duration: 3,
                features: ['Balloon Flight', 'Cave Hotel', 'ATV Safari'],
                images: [
                    'https://images.unsplash.com/photo-1527838832700-5059252407fa?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1544833058-e700519cee707?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1520106212299-d99c443e4568?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Phi Phi Bliss',
                location: 'Thailand',
                description: 'The ultimate island escape. Dramatic limestone cliffs and emerald lagoons.',
                price: 650,
                rating: 4.8,
                image: 'https://images.unsplash.com/photo-1528181304800-2f5408bb1265?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1528181304800-2f5408bb1265?w=1920&fit=crop',
                category: 'Beach',
                duration: 5,
                features: ['Longtail Boat', 'Full Moon Party', 'Snorkeling'],
                images: [
                    'https://images.unsplash.com/photo-1528181304800-2f5408bb1265?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Highland Escape',
                location: 'Isle of Skye, Scotland',
                description: 'Ethereal landscapes, lonely lochs, and ancient clans. Wild and rugged beauty.',
                price: 1250,
                rating: 4.7,
                image: 'https://images.unsplash.com/photo-1464817739973-0128fe72a500?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1464817739973-0128fe72a500?w=1920&fit=crop',
                category: 'Nature',
                duration: 6,
                features: ['Castle Stay', 'Whisky Tasting', 'Glen Hike'],
                images: [
                    'https://images.unsplash.com/photo-1464817739973-0128fe72a500?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1506377247377-2a5b3b0ca3ef?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
            {
                name: 'Marrakesh Nights',
                location: 'Morocco',
                description: 'A sensory explosion. Explore bustling souks, hidden riads, and vibrant palaces.',
                price: 890,
                rating: 4.9,
                image: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&fit=crop',
                backdropImage: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=1920&fit=crop',
                category: 'Culture',
                duration: 4,
                features: ['Riad Stay', 'Souk Tour', 'Desert Trip'],
                images: [
                    'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1548013146-72479768bbaa?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=1200&fit=crop',
                    'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?w=1200&fit=crop'
                ],
                managerId: manager.id,
            },
        ];

        const destinations = await Destination.bulkCreate(destinationsData, { returning: true });

        console.log('Created 20 sample destinations with galleries');

        await Offer.bulkCreate([
            {
                title: 'Summer Special - Bali',
                description: 'Get 20% off on Bali Paradise package!',
                discount: 20,
                destinationId: destinations[0].id,
                bannerImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&h=400&fit=crop',
                validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                isActive: true,
            },
            {
                title: 'Romantic Getaway - Paris',
                description: 'Special 15% discount for couples!',
                discount: 15,
                destinationId: destinations[1].id,
                bannerImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&h=400&fit=crop',
                validUntil: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
                isActive: true,
            },
        ]);

        console.log('Created sample offers');
        console.log('\n✅ Dataset expansion complete!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
