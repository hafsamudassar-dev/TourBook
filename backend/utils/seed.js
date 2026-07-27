import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Destination from '../models/Destination.js';
import Tour from '../models/Tour.js';
import Coupon from '../models/Coupon.js';
import connectDB from '../config/db.js';

dotenv.config();

const categories = [
  { name: 'Adventure', description: 'Thrilling outdoor experiences', icon: '🏔️' },
  { name: 'Beach', description: 'Relaxing coastal getaways', icon: '🏖️' },
  { name: 'Cultural', description: 'Heritage and cultural tours', icon: '🏛️' },
  { name: 'Wildlife', description: 'Safari and nature expeditions', icon: '🦁' },
  { name: 'City Tours', description: 'Urban exploration', icon: '🏙️' },
  { name: 'Cruise', description: 'Luxury water voyages', icon: '🚢' },
];

const destinations = [
  { name: 'Bali', country: 'Indonesia', description: 'Tropical paradise', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4' },
  { name: 'Paris', country: 'France', description: 'City of lights', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34' },
  { name: 'Tokyo', country: 'Japan', description: 'Modern meets traditional', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf' },
  { name: 'New York', country: 'USA', description: 'The Big Apple', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9' },
  { name: 'Maldives', country: 'Maldives', description: 'Island paradise', image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8' },
  { name: 'Dubai', country: 'UAE', description: 'Luxury and modernity', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c' },
  { name: 'Rome', country: 'Italy', description: 'Ancient wonders', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5' },
  { name: 'Kenya', country: 'Kenya', description: 'Safari capital', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801' },
  { name: 'Iceland', country: 'Iceland', description: 'Land of fire and ice', image: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927' },
  { name: 'Bangkok', country: 'Thailand', description: 'Vibrant city life', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365' },
];

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Category.deleteMany({});
    await Destination.deleteMany({});
    await Tour.deleteMany({});
    await Coupon.deleteMany({});

    // Create Admin User
    console.log('👤 Creating admin user...');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@tour.com',
      password: 'Admin123!',
      role: 'admin',
      phone: '+1234567890',
    });
    console.log('✅ Admin created: admin@tour.com / Admin123!');

    // Create Categories
    console.log('📂 Creating categories...');
    const createdCategories = await Category.insertMany(categories);

    // Create Destinations
    console.log('🌍 Creating destinations...');
    const createdDestinations = await Destination.insertMany(destinations);

    // Create Tours
    console.log('🎫 Creating tours...');
    const tours = [
      {
        title: 'Magical Bali Island Escape',
        description: 'Experience the enchanting beauty of Bali with pristine beaches, ancient temples, and lush rice terraces. This comprehensive tour includes visits to Ubud, Seminyak, and the famous Tanah Lot temple.',
        price: 1299,
        duration: 7,
        maxGroupSize: 12,
        difficulty: 'easy',
        category: createdCategories[1]._id, // Beach
        destination: createdDestinations[0]._id, // Bali
        images: [
          'https://images.unsplash.com/photo-1537996194471-e657df975ab4',
          'https://images.unsplash.com/photo-1555400038-63f5ba517a47',
        ],
        featured: true,
        highlights: ['Private beach access', 'Temple tours', 'Traditional Balinese dinner', 'Rice terrace trekking'],
        included: ['Accommodation', 'Breakfast', 'Tour guide', 'Airport transfers'],
        excluded: ['Flights', 'Travel insurance', 'Personal expenses'],
        itinerary: [
          { day: 1, title: 'Arrival in Bali', description: 'Airport pickup and hotel check-in. Welcome dinner.' },
          { day: 2, title: 'Ubud Exploration', description: 'Visit monkey forest, rice terraces, and art markets.' },
          { day: 3, title: 'Temple Tour', description: 'Tanah Lot and Uluwatu temple visits.' },
        ],
        availableDates: [new Date('2025-07-15'), new Date('2025-08-20'), new Date('2025-09-10')],
      },
      {
        title: 'Paris Romance & Culture',
        description: 'Fall in love with the City of Lights. Explore iconic landmarks including the Eiffel Tower, Louvre Museum, Notre-Dame, and cruise along the Seine River.',
        price: 1899,
        duration: 5,
        maxGroupSize: 15,
        difficulty: 'easy',
        category: createdCategories[2]._id, // Cultural
        destination: createdDestinations[1]._id, // Paris
        images: [
          'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
          'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f',
        ],
        featured: true,
        highlights: ['Eiffel Tower visit', 'Louvre Museum tour', 'Seine River cruise', 'French cooking class'],
        included: ['4-star hotel', 'Daily breakfast', 'Museum tickets', 'City tour guide'],
        excluded: ['Flights', 'Lunch and dinner', 'Travel insurance'],
        itinerary: [
          { day: 1, title: 'Arrival & Eiffel Tower', description: 'Check-in and evening Eiffel Tower visit.' },
          { day: 2, title: 'Louvre & Latin Quarter', description: 'Explore world-famous museum and historic neighborhood.' },
          { day: 3, title: 'Versailles Palace', description: 'Day trip to magnificent palace and gardens.' },
        ],
        availableDates: [new Date('2025-06-20'), new Date('2025-07-25'), new Date('2025-08-15')],
      },
      {
        title: 'Tokyo Modern Marvel',
        description: 'Discover the perfect blend of ancient tradition and cutting-edge technology in Japan\'s vibrant capital. Visit temples, anime districts, and enjoy authentic Japanese cuisine.',
        price: 2199,
        duration: 8,
        maxGroupSize: 10,
        difficulty: 'moderate',
        category: createdCategories[4]._id, // City Tours
        destination: createdDestinations[2]._id, // Tokyo
        images: [
          'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
          'https://images.unsplash.com/photo-1513407030348-c983a97b98d8',
        ],
        featured: true,
        highlights: ['Mt. Fuji day trip', 'Sushi making class', 'Traditional tea ceremony', 'Shibuya crossing experience'],
        included: ['Central Tokyo hotel', 'Breakfast daily', 'JR Pass for travel', 'English-speaking guide'],
        excluded: ['International flights', 'Some meals', 'Personal shopping'],
        itinerary: [
          { day: 1, title: 'Arrival & Shinjuku', description: 'Hotel check-in and Shinjuku exploration.' },
          { day: 2, title: 'Asakusa & Akihabara', description: 'Senso-ji temple and anime district.' },
          { day: 4, title: 'Mt. Fuji Excursion', description: 'Day trip to iconic mountain.' },
        ],
        availableDates: [new Date('2025-10-05'), new Date('2025-11-12'), new Date('2025-12-08')],
      },
      {
        title: 'New York City Experience',
        description: 'The ultimate NYC adventure covering Manhattan landmarks, Brooklyn neighborhoods, and exclusive rooftop experiences. Broadway show included!',
        price: 1799,
        duration: 6,
        maxGroupSize: 20,
        difficulty: 'easy',
        category: createdCategories[4]._id, // City Tours
        destination: createdDestinations[3]._id, // New York
        images: [
          'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9',
          'https://images.unsplash.com/photo-1522083165195-3424ed129620',
        ],
        featured: false,
        highlights: ['Statue of Liberty cruise', 'Broadway show tickets', 'Central Park tour', 'Top of the Rock'],
        included: ['Manhattan hotel', 'Breakfast', 'All attraction tickets', 'Metro card'],
        excluded: ['Flights', 'Lunch & dinner', 'Tips'],
        itinerary: [
          { day: 1, title: 'Times Square & Broadway', description: 'City orientation and evening show.' },
          { day: 2, title: 'Statue of Liberty', description: 'Ferry ride and Ellis Island visit.' },
          { day: 3, title: 'Brooklyn Exploration', description: 'Brooklyn Bridge walk and DUMBO district.' },
        ],
        availableDates: [new Date('2025-09-01'), new Date('2025-10-15'), new Date('2025-11-20')],
      },
      {
        title: 'Maldives Luxury Retreat',
        description: 'Indulge in paradise with overwater villas, crystal-clear lagoons, and world-class diving. Perfect for honeymooners and luxury seekers.',
        price: 3499,
        duration: 7,
        maxGroupSize: 8,
        difficulty: 'easy',
        category: createdCategories[1]._id, // Beach
        destination: createdDestinations[4]._id, // Maldives
        images: [
          'https://images.unsplash.com/photo-1514282401047-d79a71a590e8',
          'https://images.unsplash.com/photo-1573843981267-be1999ff37cd',
        ],
        featured: true,
        highlights: ['Overwater villa', 'Scuba diving', 'Private island picnic', 'Sunset cruise'],
        included: ['Luxury resort stay', 'All meals', 'Water sports', 'Spa treatment'],
        excluded: ['Flights', 'Alcohol', 'Additional spa services'],
        itinerary: [
          { day: 1, title: 'Arrival & Resort Check-in', description: 'Seaplane transfer to resort.' },
          { day: 2, title: 'Diving Adventure', description: 'Explore vibrant coral reefs.' },
          { day: 3, title: 'Island Hopping', description: 'Visit local islands and sandbanks.' },
        ],
        availableDates: [new Date('2025-12-10'), new Date('2026-01-15'), new Date('2026-02-20')],
      },
      {
        title: 'Dubai Extravaganza',
        description: 'Experience the ultimate luxury destination with desert safaris, sky-high buildings, and opulent shopping. Visit Burj Khalifa, gold souks, and more.',
        price: 2299,
        duration: 6,
        maxGroupSize: 15,
        difficulty: 'easy',
        category: createdCategories[4]._id, // City Tours
        destination: createdDestinations[5]._id, // Dubai
        images: [
          'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
          'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5',
        ],
        featured: true,
        highlights: ['Burj Khalifa at the Top', 'Desert safari with BBQ', 'Dubai Marina cruise', 'Gold souk visit'],
        included: ['5-star hotel', 'Breakfast', 'All tours', 'Desert safari'],
        excluded: ['Flights', 'Additional meals', 'Shopping'],
        itinerary: [
          { day: 1, title: 'Arrival & Burj Khalifa', description: 'Hotel check-in and world\'s tallest building.' },
          { day: 2, title: 'Desert Safari', description: 'Dune bashing and traditional dinner.' },
          { day: 3, title: 'Palm Jumeirah & Mall', description: 'Atlantis visit and Dubai Mall.' },
        ],
        availableDates: [new Date('2025-11-05'), new Date('2025-12-18'), new Date('2026-01-22')],
      },
      {
        title: 'Ancient Rome Discovery',
        description: 'Walk through 2000 years of history in the Eternal City. Explore the Colosseum, Vatican Museums, Roman Forum, and indulge in authentic Italian cuisine.',
        price: 1699,
        duration: 5,
        maxGroupSize: 12,
        difficulty: 'moderate',
        category: createdCategories[2]._id, // Cultural
        destination: createdDestinations[6]._id, // Rome
        images: [
          'https://images.unsplash.com/photo-1552832230-c0197dd311b5',
          'https://images.unsplash.com/photo-1531572753322-ad063cecc140',
        ],
        featured: false,
        highlights: ['Colosseum & Forum tour', 'Vatican Museums', 'Sistine Chapel', 'Cooking class'],
        included: ['Central hotel', 'Breakfast', 'Skip-the-line tickets', 'Expert guide'],
        excluded: ['Flights', 'Most meals', 'Tips'],
        itinerary: [
          { day: 1, title: 'Colosseum & Roman Forum', description: 'Ancient Rome exploration.' },
          { day: 2, title: 'Vatican City', description: 'Museums, Sistine Chapel, St. Peter\'s.' },
          { day: 3, title: 'Trastevere & Cooking', description: 'Food tour and pasta making class.' },
        ],
        availableDates: [new Date('2025-05-10'), new Date('2025-06-15'), new Date('2025-09-20')],
      },
      {
        title: 'Kenya Safari Adventure',
        description: 'Witness the Great Migration and Big Five in their natural habitat. Luxury safari lodges, game drives, and Maasai cultural experiences.',
        price: 3899,
        duration: 10,
        maxGroupSize: 8,
        difficulty: 'moderate',
        category: createdCategories[3]._id, // Wildlife
        destination: createdDestinations[7]._id, // Kenya
        images: [
          'https://images.unsplash.com/photo-1516426122078-c23e76319801',
          'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e',
        ],
        featured: true,
        highlights: ['Masai Mara game drives', 'Big Five spotting', 'Maasai village visit', 'Hot air balloon safari'],
        included: ['Luxury safari lodges', 'All meals', 'Game drives', 'Park fees'],
        excluded: ['International flights', 'Visa fees', 'Tips for guides'],
        itinerary: [
          { day: 1, title: 'Nairobi Arrival', description: 'Meet and transfer to hotel.' },
          { day: 2, title: 'To Masai Mara', description: 'Drive to reserve, evening game drive.' },
          { day: 3, title: 'Full Day Safari', description: 'Morning and evening game drives.' },
        ],
        availableDates: [new Date('2025-08-01'), new Date('2025-09-10'), new Date('2026-07-15')],
      },
      {
        title: 'Iceland Northern Lights',
        description: 'Chase the Aurora Borealis in the land of fire and ice. Visit geothermal pools, waterfalls, glaciers, and experience the magical Northern Lights.',
        price: 2799,
        duration: 8,
        maxGroupSize: 10,
        difficulty: 'moderate',
        category: createdCategories[0]._id, // Adventure
        destination: createdDestinations[8]._id, // Iceland
        images: [
          'https://images.unsplash.com/photo-1504829857797-ddff29c27927',
          'https://images.unsplash.com/photo-1531366936337-7c912a4589a7',
        ],
        featured: true,
        highlights: ['Northern Lights tour', 'Blue Lagoon spa', 'Golden Circle', 'Glacier hiking'],
        included: ['Accommodation', 'Breakfast', '4x4 transport', 'All activities'],
        excluded: ['Flights', 'Most meals', 'Travel insurance'],
        itinerary: [
          { day: 1, title: 'Reykjavik Arrival', description: 'City exploration and Blue Lagoon.' },
          { day: 2, title: 'Golden Circle', description: 'Geysir, Gullfoss, Thingvellir.' },
          { day: 3, title: 'South Coast', description: 'Waterfalls and black sand beaches.' },
        ],
        availableDates: [new Date('2025-11-01'), new Date('2025-12-15'), new Date('2026-01-10')],
      },
      {
        title: 'Bangkok Street Food & Temples',
        description: 'Immerse yourself in Thailand\'s vibrant capital. Explore ancient temples, floating markets, and embark on an unforgettable street food journey.',
        price: 999,
        duration: 5,
        maxGroupSize: 15,
        difficulty: 'easy',
        category: createdCategories[2]._id, // Cultural
        destination: createdDestinations[9]._id, // Bangkok
        images: [
          'https://images.unsplash.com/photo-1508009603885-50cf7c579365',
          'https://images.unsplash.com/photo-1563492065213-89d6ccb9eb0d',
        ],
        featured: false,
        highlights: ['Grand Palace visit', 'Floating market', 'Street food tour', 'Thai massage'],
        included: ['3-star hotel', 'Breakfast', 'Temple tickets', 'Food tour'],
        excluded: ['Flights', 'Some meals', 'Shopping'],
        itinerary: [
          { day: 1, title: 'Grand Palace & Wat Pho', description: 'Royal palace and reclining Buddha.' },
          { day: 2, title: 'Floating Market', description: 'Traditional water market experience.' },
          { day: 3, title: 'Street Food Tour', description: 'Sample authentic Thai cuisine.' },
        ],
        availableDates: [new Date('2025-06-05'), new Date('2025-07-18'), new Date('2025-08-22')],
      },
      {
        title: 'Swiss Alps Hiking Expedition',
        description: 'Trek through breathtaking Alpine landscapes, visit charming mountain villages, and experience Swiss hospitality in Interlaken and Zermatt.',
        price: 2499,
        duration: 9,
        maxGroupSize: 12,
        difficulty: 'difficult',
        category: createdCategories[0]._id, // Adventure
        destination: createdDestinations[0]._id, // Using Bali's ID as placeholder
        images: [
          'https://images.unsplash.com/photo-1531366936337-7c912a4589a7',
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
        ],
        featured: false,
        highlights: ['Jungfrau summit', 'Matterhorn views', 'Alpine hiking', 'Swiss chocolate tour'],
        included: ['Mountain lodges', 'Breakfast', 'Cable car tickets', 'Hiking guide'],
        excluded: ['Flights', 'Lunch & dinner', 'Equipment rental'],
        itinerary: [
          { day: 1, title: 'Arrive Interlaken', description: 'Orientation and gear check.' },
          { day: 2, title: 'Jungfraujoch', description: 'Top of Europe excursion.' },
          { day: 4, title: 'To Zermatt', description: 'Train journey and Matterhorn views.' },
        ],
        availableDates: [new Date('2025-06-20'), new Date('2025-07-15'), new Date('2025-08-10')],
      },
      {
        title: 'Morocco Desert & Medinas',
        description: 'Journey through imperial cities, ride camels in Sahara dunes, and explore colorful souks in Marrakech, Fes, and Chefchaouen.',
        price: 1599,
        duration: 10,
        maxGroupSize: 14,
        difficulty: 'moderate',
        category: createdCategories[2]._id, // Cultural
        destination: createdDestinations[1]._id, // Using Paris ID as placeholder
        images: [
          'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43',
          'https://images.unsplash.com/photo-1517488629431-6427e0ee1e5f',
        ],
        featured: false,
        highlights: ['Sahara camel trek', 'Marrakech medina', 'Blue city Chefchaouen', 'Traditional riad stay'],
        included: ['Riads & desert camp', 'Breakfast & some dinners', 'All transport', 'Local guides'],
        excluded: ['Flights', 'Some meals', 'Tips'],
        itinerary: [
          { day: 1, title: 'Marrakech Arrival', description: 'Medina exploration.' },
          { day: 3, title: 'To Sahara Desert', description: 'Camel trek and overnight camp.' },
          { day: 5, title: 'Fes Exploration', description: 'Ancient medina and tanneries.' },
        ],
        availableDates: [new Date('2025-10-05'), new Date('2025-11-12'), new Date('2026-03-08')],
      },
      {
        title: 'Greece Island Hopping',
        description: 'Sail through the Aegean Sea visiting Santorini, Mykonos, and Crete. Experience stunning sunsets, white-washed villages, and ancient ruins.',
        price: 2199,
        duration: 12,
        maxGroupSize: 16,
        difficulty: 'easy',
        category: createdCategories[5]._id, // Cruise
        destination: createdDestinations[2]._id, // Using Tokyo ID as placeholder
        images: [
          'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e',
          'https://images.unsplash.com/photo-1533105079780-92b9be482077',
        ],
        featured: true,
        highlights: ['Santorini sunset', 'Mykonos nightlife', 'Catamaran cruise', 'Ancient Knossos palace'],
        included: ['Island accommodations', 'Breakfast', 'Ferry tickets', 'Some tours'],
        excluded: ['Flights', 'Most meals', 'Beach activities'],
        itinerary: [
          { day: 1, title: 'Athens Arrival', description: 'Acropolis visit.' },
          { day: 3, title: 'Ferry to Santorini', description: 'Oia sunset viewing.' },
          { day: 7, title: 'Mykonos Party', description: 'Beach clubs and nightlife.' },
        ],
        availableDates: [new Date('2025-06-01'), new Date('2025-07-20'), new Date('2025-08-25')],
      },
      {
        title: 'Peru Machu Picchu Trek',
        description: 'Hike the legendary Inca Trail to the Lost City of the Incas. Experience Cusco, Sacred Valley, and breathtaking mountain scenery.',
        price: 1999,
        duration: 8,
        maxGroupSize: 12,
        difficulty: 'difficult',
        category: createdCategories[0]._id, // Adventure
        destination: createdDestinations[3]._id, // Using New York ID as placeholder
        images: [
          'https://images.unsplash.com/photo-1587595431973-160d0d94add1',
          'https://images.unsplash.com/photo-1526392060635-9d6019884377',
        ],
        featured: true,
        highlights: ['Inca Trail trek', 'Machu Picchu sunrise', 'Sacred Valley tour', 'Cusco exploration'],
        included: ['Hotels & camping', 'All meals on trek', 'Permits', 'Professional guides'],
        excluded: ['International flights', 'Sleeping bags', 'Tips'],
        itinerary: [
          { day: 1, title: 'Cusco Acclimatization', description: 'City tour and altitude adjustment.' },
          { day: 3, title: 'Inca Trail Day 1', description: 'Start of 4-day trek.' },
          { day: 6, title: 'Machu Picchu', description: 'Sunrise at the citadel.' },
        ],
        availableDates: [new Date('2025-05-10'), new Date('2025-06-15'), new Date('2025-09-08')],
      },
      {
        title: 'Vietnam Heritage Tour',
        description: 'Explore the best of Vietnam from Hanoi to Ho Chi Minh City. Cruise Ha Long Bay, discover ancient Hoi An, and experience vibrant street culture.',
        price: 1499,
        duration: 12,
        maxGroupSize: 16,
        difficulty: 'easy',
        category: createdCategories[2]._id, // Cultural
        destination: createdDestinations[4]._id, // Using Maldives ID as placeholder
        images: [
          'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b',
          'https://images.unsplash.com/photo-1557750255-c76072a7aad1',
        ],
        featured: false,
        highlights: ['Ha Long Bay cruise', 'Hoi An lantern town', 'Mekong Delta', 'Cu Chi tunnels'],
        included: ['Hotels & cruise', 'Breakfast', 'Most tours', 'Domestic flights'],
        excluded: ['International flights', 'Some meals', 'Visa'],
        itinerary: [
          { day: 1, title: 'Hanoi Old Quarter', description: 'Street food and culture.' },
          { day: 3, title: 'Ha Long Bay', description: 'Overnight cruise.' },
          { day: 7, title: 'Hoi An Ancient Town', description: 'Tailor shops and lanterns.' },
        ],
        availableDates: [new Date('2025-10-01'), new Date('2025-11-15'), new Date('2026-02-10')],
      },
      {
        title: 'Norway Fjords Expedition',
        description: 'Navigate the majestic Norwegian fjords by boat and train. Experience Bergen, Flåm Railway, and the stunning Geirangerfjord.',
        price: 2899,
        duration: 8,
        maxGroupSize: 14,
        difficulty: 'moderate',
        category: createdCategories[5]._id, // Cruise
        destination: createdDestinations[5]._id, // Using Dubai ID as placeholder
        images: [
          'https://images.unsplash.com/photo-1513519245088-0e12902e35ca',
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4',
        ],
        featured: false,
        highlights: ['Geirangerfjord cruise', 'Flåm Railway', 'Bergen harbor', 'Midnight sun'],
        included: ['Hotels', 'Breakfast', 'Fjord cruise', 'Train tickets'],
        excluded: ['Flights', 'Most meals', 'Activities'],
        itinerary: [
          { day: 1, title: 'Bergen Arrival', description: 'Bryggen wharf exploration.' },
          { day: 3, title: 'Flåm Railway', description: 'Scenic mountain train journey.' },
          { day: 5, title: 'Geirangerfjord', description: 'Cruise through UNESCO fjord.' },
        ],
        availableDates: [new Date('2025-06-15'), new Date('2025-07-20'), new Date('2025-08-10')],
      },
      {
        title: 'Egypt Pyramids & Nile Cruise',
        description: 'Uncover ancient mysteries from Cairo to Aswan. Visit the Pyramids, Sphinx, Valley of the Kings, and cruise the legendary Nile River.',
        price: 1899,
        duration: 10,
        maxGroupSize: 20,
        difficulty: 'easy',
        category: createdCategories[2]._id, // Cultural
        destination: createdDestinations[6]._id, // Using Rome ID as placeholder
        images: [
          'https://images.unsplash.com/photo-1572252009286-268acec5ca0a',
          'https://images.unsplash.com/photo-1539768942893-daf53e448371',
        ],
        featured: true,
        highlights: ['Pyramids of Giza', 'Nile River cruise', 'Valley of Kings', 'Luxor temples'],
        included: ['Hotels & cruise', 'All meals on cruise', 'Egyptologist guide', 'All sites'],
        excluded: ['Flights', 'Some meals', 'Tips', 'Visa'],
        itinerary: [
          { day: 1, title: 'Cairo & Pyramids', description: 'Giza plateau and Sphinx.' },
          { day: 3, title: 'Fly to Aswan', description: 'Board Nile cruise.' },
          { day: 6, title: 'Luxor Temples', description: 'Karnak and Valley of Kings.' },
        ],
        availableDates: [new Date('2025-10-15'), new Date('2025-11-20'), new Date('2026-03-10')],
      },
      {
        title: 'Australia Great Barrier Reef',
        description: 'Dive into the world\'s largest coral reef system. Explore Cairns, snorkel pristine waters, and experience Australian rainforest.',
        price: 2699,
        duration: 7,
        maxGroupSize: 12,
        difficulty: 'moderate',
        category: createdCategories[3]._id, // Wildlife
        destination: createdDestinations[7]._id, // Using Kenya ID as placeholder
        images: [
          'https://images.unsplash.com/photo-1624414038118-a1b3b3ee8d7a',
          'https://images.unsplash.com/photo-1588159343745-445ae0b8ea72',
        ],
        featured: false,
        highlights: ['Reef snorkeling', 'Scuba diving', 'Rainforest tour', 'Island hopping'],
        included: ['Resort stay', 'Breakfast', 'Reef tours', 'Equipment'],
        excluded: ['Flights', 'Some meals', 'Dive certification'],
        itinerary: [
          { day: 1, title: 'Cairns Arrival', description: 'Resort check-in.' },
          { day: 2, title: 'Great Barrier Reef', description: 'Full-day snorkeling trip.' },
          { day: 4, title: 'Daintree Rainforest', description: 'Ancient rainforest exploration.' },
        ],
        availableDates: [new Date('2025-09-10'), new Date('2025-10-22'), new Date('2025-11-15')],
      },
      {
        title: 'New Zealand Adventure Combo',
        description: 'Experience the ultimate adventure in Middle-earth. Bungee jumping, glacier hiking, Milford Sound, and Hobbiton movie set tour.',
        price: 3299,
        duration: 14,
        maxGroupSize: 10,
        difficulty: 'difficult',
        category: createdCategories[0]._id, // Adventure
        destination: createdDestinations[8]._id, // Using Iceland ID as placeholder
        images: [
          'https://images.unsplash.com/photo-1507699622108-4be3abd695ad',
          'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800',
        ],
        featured: true,
        highlights: ['Queenstown bungee', 'Milford Sound cruise', 'Hobbiton tour', 'Glacier hiking'],
        included: ['Accommodations', 'Breakfast', 'Activities', 'Transfers'],
        excluded: ['Flights', 'Most meals', 'Travel insurance'],
        itinerary: [
          { day: 1, title: 'Auckland Arrival', description: 'City orientation.' },
          { day: 4, title: 'Queenstown Adventures', description: 'Bungee and jet boat.' },
          { day: 8, title: 'Milford Sound', description: 'Fiordland cruise.' },
        ],
        availableDates: [new Date('2025-11-01'), new Date('2025-12-15'), new Date('2026-01-20')],
      },
      {
        title: 'Spain Flamenco & Tapas',
        description: 'Dance through Spain experiencing passionate flamenco, world-class art, and incredible cuisine from Barcelona to Seville.',
        price: 1799,
        duration: 9,
        maxGroupSize: 16,
        difficulty: 'easy',
        category: createdCategories[2]._id, // Cultural
        destination: createdDestinations[9]._id, // Using Bangkok ID as placeholder
        images: [
          'https://images.unsplash.com/photo-1543783207-ec64e4d95325',
          'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62',
        ],
        featured: false,
        highlights: ['Sagrada Familia', 'Flamenco show', 'Tapas tour', 'Alhambra palace'],
        included: ['Hotels', 'Breakfast', 'High-speed trains', 'City tours'],
        excluded: ['Flights', 'Most meals', 'Museum extras'],
        itinerary: [
          { day: 1, title: 'Barcelona & Gaudí', description: 'Architecture tour.' },
          { day: 4, title: 'Madrid Museums', description: 'Prado and Royal Palace.' },
          { day: 7, title: 'Seville Flamenco', description: 'Authentic performance.' },
        ],
        availableDates: [new Date('2025-05-15'), new Date('2025-06-20'), new Date('2025-09-10')],
      },
    ];

    const createdTours = await Tour.insertMany(tours);
    console.log(`✅ ${createdTours.length} tours created!`);

    // Create Sample Coupons
    console.log('🎟️  Creating coupons...');
    const coupons = [
      {
        code: 'WELCOME10',
        discount: 10,
        validFrom: new Date('2025-01-01'),
        validUntil: new Date('2025-12-31'),
        maxUses: 1000,
        minPurchase: 500,
        active: true,
      },
      {
        code: 'SUMMER25',
        discount: 25,
        validFrom: new Date('2025-06-01'),
        validUntil: new Date('2025-08-31'),
        maxUses: 500,
        minPurchase: 1500,
        active: true,
      },
      {
        code: 'EARLY50',
        discount: 50,
        validFrom: new Date('2025-01-01'),
        validUntil: new Date('2025-03-31'),
        maxUses: 100,
        minPurchase: 2000,
        active: true,
      },
    ];

    await Coupon.insertMany(coupons);
    console.log('✅ Coupons created!');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Summary:');
    console.log(`   - Admin: admin@tour.com / Admin123!`);
    console.log(`   - Categories: ${createdCategories.length}`);
    console.log(`   - Destinations: ${createdDestinations.length}`);
    console.log(`   - Tours: ${createdTours.length}`);
    console.log(`   - Coupons: ${coupons.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
