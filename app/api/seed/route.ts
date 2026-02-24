import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Trip from '@/models/Trip';
import Booking from '@/models/Booking';
import Destination from '@/models/Destination';

const TRIPS = [
    {
        title: 'Kerala Houseboat & Backwaters',
        description: 'Drift through serene backwaters on a traditional Kerala houseboat. Experience lush greenery, village life, and authentic Keralan cuisine on this unforgettable 7-day journey.',
        destination: 'Alleppey', country: 'India', price: 14999, duration: 7,
        maxGroupSize: 12, category: 'cultural', difficulty: 'easy', rating: 4.9, reviewCount: 128,
        featured: true,
        images: ['https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800'],
        includes: ['Houseboat stay (AC room)', 'All meals', 'Village tour', 'Canoe ride', 'Airport pickup'],
        excludes: ['Airfare', 'Personal expenses', 'Travel insurance'],
        itinerary: [
            { day: 1, title: 'Arrival in Kochi', description: 'Arrive at Cochin International Airport, check in to your hotel, and explore Fort Kochi in the evening.' },
            { day: 2, title: 'Munnar Tea Gardens', description: 'Drive to Munnar and visit sprawling tea plantations, the Tea Museum, and enjoy breathtaking hill views.' },
            { day: 3, title: 'Wildlife & Waterfalls', description: 'Visit the Mattupetty Dam, Kundala Lake, and spot wildlife at Eravikulam National Park.' },
            { day: 4, title: 'Alleppey Backwaters', description: 'Board your private houseboat and cruise through the enchanting backwaters of Alleppey (Alappuzha).' },
            { day: 5, title: 'Houseboat Sunrise', description: 'Wake up to sunrise over the backwaters, enjoy a traditional breakfast, and visit lakeside villages.' },
            { day: 6, title: 'Kovalam Beach', description: 'Travel to Kovalam and relax on two picturesque crescents of beach. Optional Ayurvedic massage available.' },
            { day: 7, title: 'Departure', description: 'Enjoy a final breakfast before being transferred to Trivandrum International Airport for your departure.' },
        ],
    },
    {
        title: 'Himalayan Trekking Adventure',
        description: 'Challenge yourself with a high-altitude trek through the majestic Himalayan ranges. Cross alpine meadows, ancient monasteries, and breathtaking passes on this epic 10-day expedition.',
        destination: 'Manali', country: 'India', price: 22999, duration: 10,
        maxGroupSize: 8, category: 'adventure', difficulty: 'challenging', rating: 4.8, reviewCount: 76,
        featured: true,
        images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'],
        includes: ['All accommodation', 'Meals during trek', 'Experienced guide', 'Camping equipment', 'Permits'],
        excludes: ['Airfare to Manali', 'Personal gear', 'Insurance', 'Altitude sickness medication'],
        itinerary: [
            { day: 1, title: 'Arrive Manali', description: 'Arrive in Manali, acclimatize, and attend a trek briefing session with your guide.' },
            { day: 2, title: 'Solang Valley Warmup', description: 'Easy hike to Solang Valley. Enjoy paragliding and cable car views of the snow-capped peaks.' },
            { day: 3, title: 'Trek to Beas Kund', description: 'Trek through dense pine forests and grassy meadows to reach Beas Kund glacial lake.' },
            { day: 4, title: 'Hampta Pass Approach', description: 'Ascend through rocky terrain and glacial moraines towards Hampta Pass base camp.' },
            { day: 5, title: 'Cross Hampta Pass (4270m)', description: 'The most challenging day — cross the high-altitude pass and descend into the Lahaul Valley.' },
            { day: 6, title: 'Chandratal Lake', description: 'Visit the stunning crescent-shaped Chandratal Lake at 4300m, also known as the Moon Lake.' },
            { day: 7, title: 'Spiti Valley Exploration', description: 'Explore ancient Buddhist monasteries and remote Spiti Valley villages.' },
            { day: 8, title: 'Key Monastery', description: 'Visit Key Monastery, the largest in Spiti Valley, perched dramatically on a hilltop.' },
            { day: 9, title: 'Return Journey', description: 'Scenic drive back through mountain roads, stopping at Pin Valley National Park.' },
            { day: 10, title: 'Departure', description: 'Transfer to airport or bus station. End of trek.' },
        ],
    },
    {
        title: 'Rajasthan Royal Heritage Tour',
        description: 'Immerse yourself in the royal grandeur of Rajasthan — magnificent forts, ornate palaces, vibrant bazaars, and the golden Thar Desert on a 8-day cultural odyssey.',
        destination: 'Jaipur', country: 'India', price: 18499, duration: 8,
        maxGroupSize: 16, category: 'cultural', difficulty: 'easy', rating: 4.7, reviewCount: 203,
        featured: true,
        images: ['https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800'],
        includes: ['Heritage hotel stays', 'AC vehicle', 'English guide', 'Camel safari', 'All breakfasts'],
        excludes: ['Airfare', 'Dinner (except Day 1)', 'Monument entry fees', 'Personal shopping'],
        itinerary: [
            { day: 1, title: 'Arrive Jaipur — Pink City', description: 'Check in to your heritage hotel. Evening walk through the vibrant bazaars and welcome dinner.' },
            { day: 2, title: 'Amber Fort & City Palace', description: 'Ride an elephant to majestic Amber Fort, visit City Palace and the astronomical marvel of Jantar Mantar.' },
            { day: 3, title: 'Jaipur to Pushkar', description: 'Drive to Pushkar — circle the holy Pushkar Lake and visit the Brahma Temple.' },
            { day: 4, title: 'Jodhpur — Blue City', description: 'Explore the mighty Mehrangarh Fort and the blue-washed lanes of the old city.' },
            { day: 5, title: 'Desert Safari', description: 'Drive to Jaisalmer and embark on a camel safari into the Thar Desert. Sleep under the stars at a desert camp.' },
            { day: 6, title: 'Golden City', description: 'Explore the stunning Jaisalmer Fort, intricately carved havelis, and Patwon Ki Haveli.' },
            { day: 7, title: 'Udaipur — City of Lakes', description: 'Fly or drive to Udaipur. Enjoy a romantic sunset boat ride on Lake Pichola.' },
            { day: 8, title: 'Departure', description: 'Visit the City Palace before your airport transfer. End of tour.' },
        ],
    },
    {
        title: 'Goa Beach & Culture Escape',
        description: 'Sun, sand, spice and colonial charm — Goa is India\'s coastal gem. Discover pristine beaches, Portuguese-era churches, fresh seafood, and vibrant nightlife on this 5-day escape.',
        destination: 'Goa', country: 'India', price: 9999, duration: 5,
        maxGroupSize: 20, category: 'beach', difficulty: 'easy', rating: 4.6, reviewCount: 315,
        featured: false,
        images: ['https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800'],
        includes: ['Beach resort stay', 'Breakfast daily', 'Water sports session', 'Spice plantation tour', 'Airport transfers'],
        excludes: ['Airfare', 'Lunches & dinners', 'Bar expenses', 'Personal shopping'],
        itinerary: [
            { day: 1, title: 'Arrive & Unwind', description: 'Check in to your beach resort. Spend the afternoon relaxing on Calangute or Baga Beach.' },
            { day: 2, title: 'North Goa Heritage', description: 'Visit the Basilica of Bom Jesus, Se Cathedral, Old Goa churches, and explore Anjuna flea market.' },
            { day: 3, title: 'Water Sports Day', description: 'Enjoy jet ski, parasailing, banana boat rides, and snorkeling. Sunset cruise with drinks.' },
            { day: 4, title: 'South Goa Beaches', description: 'Explore the quieter beaches of Palolem, Agonda, and Colva. Visit a spice plantation.' },
            { day: 5, title: 'Departure', description: 'Last morning on the beach before airport transfer.' },
        ],
    },
    {
        title: 'Andaman Island Paradise',
        description: 'Crystal-clear turquoise waters, pristine coral reefs, and untouched white-sand beaches await on this 7-day island escape to the Andaman & Nicobar Islands.',
        destination: 'Port Blair', country: 'India', price: 32999, duration: 7,
        maxGroupSize: 10, category: 'beach', difficulty: 'easy', rating: 4.9, reviewCount: 89,
        featured: true,
        images: ['https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800'],
        includes: ['All accommodation', 'Breakfast & dinner', 'Ferry tickets', 'Scuba diving (2 dives)', 'Nature guide'],
        excludes: ['Airfare', 'Lunches', 'Additional dives', 'Underwater photography package'],
        itinerary: [
            { day: 1, title: 'Port Blair Arrival', description: 'Land at Veer Savarkar Airport. Visit the historic Cellular Jail and attend the stunning Sound & Light show.' },
            { day: 2, title: 'Ross & North Bay', description: 'Ferry to Ross Island (abandoned British headquarters) and North Bay for coral reef snorkeling.' },
            { day: 3, title: 'Havelock Island', description: 'Ferry to Havelock Island — home to Radhanagar Beach, voted Asia\'s best beach.' },
            { day: 4, title: 'Scuba Diving', description: 'Two guided scuba dives at Elephant Beach with experienced PADI instructors.' },
            { day: 5, title: 'Neil Island', description: 'Day trip to Neil Island — explore natural rock formations, lagoons, and mangrove forests.' },
            { day: 6, title: 'Baratang Limestone Caves', description: 'Exciting speedboat and jungle trek to the Baratang limestone formations and mud volcanoes.' },
            { day: 7, title: 'Departure', description: 'Last morning on the beach before airport transfer from Port Blair.' },
        ],
    },
    {
        title: 'Golden Triangle Explorer',
        description: 'India\'s iconic Golden Triangle connects three world-wonders: Delhi\'s Mughal grandeur, Jaipur\'s royal splendor, and Agra\'s undying monument to love — the Taj Mahal.',
        destination: 'Delhi', country: 'India', price: 13499, duration: 6,
        maxGroupSize: 18, category: 'cultural', difficulty: 'easy', rating: 4.7, reviewCount: 412,
        featured: false,
        images: ['https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800'],
        includes: ['4-star hotels', 'AC vehicle with driver', 'English guide', 'Taj Mahal entry', 'All breakfasts'],
        excludes: ['Airfare', 'Other monument entries', 'Meals not mentioned', 'Tips'],
        itinerary: [
            { day: 1, title: 'Old & New Delhi', description: 'Explore Red Fort, Jama Masjid, Chandni Chowk, India Gate, and Humayun\'s Tomb.' },
            { day: 2, title: 'Delhi — Agra', description: 'Drive to Agra via Yamuna Expressway. Visit Agra Fort and the local marble crafts market.' },
            { day: 3, title: 'Sunrise at Taj Mahal', description: 'Experience the incomparable beauty of the Taj Mahal at sunrise before the crowds arrive.' },
            { day: 4, title: 'Agra — Jaipur via Fatehpur Sikri', description: 'En route to Jaipur, stop at the UNESCO-listed ghost city of Fatehpur Sikri.' },
            { day: 5, title: 'Pink City Jaipur', description: 'Visit Amber Fort, Hawa Mahal, City Palace, and shop in the colorful bazaars.' },
            { day: 6, title: 'Return to Delhi', description: 'Drive back to Delhi. Airport or hotel drop-off.' },
        ],
    },
    {
        title: 'Bali Tropical Bliss',
        description: 'Discover the Island of the Gods — Bali\'s terraced rice paddies, ancient temples, world-class surf beaches, and vibrant arts scene make it Southeast Asia\'s most enchanting destination.',
        destination: 'Bali', country: 'Indonesia', price: 39999, duration: 8,
        maxGroupSize: 12, category: 'beach', difficulty: 'easy', rating: 4.8, reviewCount: 256,
        featured: true,
        images: ['https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800'],
        includes: ['Villa or boutique hotel', 'Breakfast daily', 'Private driver', 'Temple tours', 'Cooking class'],
        excludes: ['International airfare', 'Visa fees', 'Lunches & dinners', 'Spa treatments'],
        itinerary: [
            { day: 1, title: 'Arrive Bali', description: 'Transfer to Ubud. Evening Kecak fire dance performance at Uluwatu Temple.' },
            { day: 2, title: 'Ubud Culture Day', description: 'Monkey Forest, Tegallalang rice terraces, silver jewelry workshop, and traditional dance.' },
            { day: 3, title: 'Sacred Temples', description: 'Visit Tirta Empul, Besakih Mother Temple, and hike to Kintamani volcano viewpoint.' },
            { day: 4, title: 'Cooking & Spa', description: 'Morning Balinese cooking class. Afternoon traditional massage at an Ubud spa.' },
            { day: 5, title: 'Seminyak Beach', description: 'Move to Seminyak. Beach clubs, sunset cocktails, and world-famous Ku De Ta.' },
            { day: 6, title: 'Nusa Penida Day Trip', description: 'Boat to Nusa Penida — visit Kelingking Beach, Broken Beach, and Angel\'s Billabong.' },
            { day: 7, title: 'Canggu Surf', description: 'Surf lesson at Echo Beach or relax at a Canggu beach club. Night market dinner.' },
            { day: 8, title: 'Departure', description: 'Final morning stroll and transfer to Ngurah Rai International Airport.' },
        ],
    },
    {
        title: 'Ladakh Motorcycle Expedition',
        description: 'Ride the world\'s highest motorable roads through the moon-like landscapes of Ladakh. This 12-day motorcycle expedition through Khardung La, Pangong Tso, and Nubra Valley is the ultimate two-wheel adventure.',
        destination: 'Leh', country: 'India', price: 41999, duration: 12,
        maxGroupSize: 8, category: 'adventure', difficulty: 'challenging', rating: 4.9, reviewCount: 52,
        featured: true,
        images: ['https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=800'],
        includes: ['Royal Enfield Himalayan rental', 'All fuel', 'Accommodation', 'Support vehicle', 'Mechanic', 'Permits'],
        excludes: ['Flights to Leh', 'Personal gear', 'Insurance', 'Meals not at camps'],
        itinerary: [
            { day: 1, title: 'Arrive Leh', description: 'Arrive at Leh Airport (3524m). Rest day for acclimatization. No riding on Day 1.' },
            { day: 2, title: 'Acclimatize & Briefing', description: 'Short sightseeing in Leh town. Equipment inspection and ride briefing.' },
            { day: 3, title: 'Khardung La (5359m)', description: 'Conquer one of the world\'s highest motorable passes and descend into Nubra Valley.' },
            { day: 4, title: 'Nubra Dunes', description: 'Ride the cold desert of Nubra Valley. Double-humped camel safari at Hunder.' },
            { day: 5, title: 'Diskit Monastery', description: 'Visit the 14th-century Diskit Monastery with its giant Maitreya Buddha statue.' },
            { day: 6, title: 'Pangong Tso', description: 'Epic ride to Pangong Lake (4350m) — famous for its ever-changing shades of blue.' },
            { day: 7, title: 'Lake Morning & Hanle', description: 'Sunrise at Pangong, then ride to Hanle to visit India\'s highest observatory.' },
            { day: 8, title: 'Tso Moriri', description: 'Ride to Tso Moriri Lake through remote highland plains and barren passes.' },
            { day: 9, title: 'Korzok Monastery', description: 'Explore the monastery at Korzok and the pristine banks of Tso Moriri.' },
            { day: 10, title: 'Tanglang La (5328m)', description: 'Summit Tanglang La, the second-highest pass on the Manali-Leh Highway.' },
            { day: 11, title: 'Return to Leh', description: 'Last day of riding. Farewell dinner with the team in Leh.' },
            { day: 12, title: 'Departure', description: 'Airport transfer. End of expedition.' },
        ],
    },
    {
        title: 'Coorg Coffee & Wildlife',
        description: 'Escape to India\'s Scotland — Coorg (Kodagu) with its misty coffee estates, tumbling waterfalls, dense forests, and the rare chance to spot wild elephants in Nagarhole.',
        destination: 'Coorg', country: 'India', price: 11499, duration: 4,
        maxGroupSize: 14, category: 'wildlife', difficulty: 'easy', rating: 4.6, reviewCount: 144,
        featured: false,
        images: ['https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800'],
        includes: ['Coffee estate homestay', 'All meals', 'Plantation walk', 'Jeep safari', 'Waterfall trek'],
        excludes: ['Airfare', 'Travel insurance', 'Wildlife photography fees'],
        itinerary: [
            { day: 1, title: 'Arrive Coorg', description: 'Drive from Bangalore/Mysore. Check in to your coffee estate homestay and evening plantation walk.' },
            { day: 2, title: 'Nagarhole Wildlife', description: '4-wheel drive jeep safari in Nagarhole National Park. Spot elephants, leopards, and exotic birds.' },
            { day: 3, title: 'Abbey Falls & Iruppu', description: 'Trek to the dramatic Abbey Falls, visit Raja\'s Seat garden, and hike to Iruppu Falls.' },
            { day: 4, title: 'Coffee Heritage & Departure', description: 'Learn about the coffee-making process, buy fresh Coorg coffee, and head home.' },
        ],
    },
    {
        title: 'Varanasi Spiritual Journey',
        description: 'Step into one of the world\'s oldest living cities. Witness the mesmerizing Ganga Aarti, take a dawn boat ride on the sacred river, visit ancient ghats and temples on this profound 4-day experience.',
        destination: 'Varanasi', country: 'India', price: 8999, duration: 4,
        maxGroupSize: 15, category: 'cultural', difficulty: 'easy', rating: 4.5, reviewCount: 189,
        featured: false,
        images: ['https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800'],
        includes: ['Heritage guesthouse on Ganga', 'All breakfasts', 'Boat rides', 'Temple guide', 'Cooking class'],
        excludes: ['Airfare', 'Lunches & dinners', 'Aarti donation', 'Camera fees at temples'],
        itinerary: [
            { day: 1, title: 'Arrive Varanasi', description: 'Transfer to riverside guesthouse. Evening Ganga Aarti at Dashashwamedh Ghat.' },
            { day: 2, title: 'Dawn on the Ganga', description: 'Pre-dawn boat ride as the city wakes — witness bathing rituals, burning cremation ghats, and temple bells.' },
            { day: 3, title: 'Sarnath', description: 'Visit Sarnath where the Buddha gave his first sermon. Explore Dhamek Stupa and the archaeological museum.' },
            { day: 4, title: 'Final Aarti & Departure', description: 'One last sunrise or evening aarti. Transfer to airport or train station.' },
        ],
    },
];

const DESTINATIONS = [
    { name: 'Kerala', country: 'India', description: 'God\'s Own Country — backwaters, beaches, and ayurveda.', image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=600', tripCount: 3, featured: true },
    { name: 'Rajasthan', country: 'India', description: 'Land of Kings — forts, palaces, and the golden Thar Desert.', image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600', tripCount: 2, featured: true },
    { name: 'Himalayas', country: 'India', description: 'Roof of the world — treks, monasteries, and mountain lakes.', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600', tripCount: 3, featured: true },
    { name: 'Goa', country: 'India', description: 'Beach capital of India — sun, surf, and Portuguese heritage.', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600', tripCount: 1, featured: true },
    { name: 'Andaman Islands', country: 'India', description: 'Tropical island paradise with coral reefs and turquoise waters.', image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=600', tripCount: 1, featured: true },
    { name: 'Bali', country: 'Indonesia', description: 'Island of the Gods — temples, rice paddies, and vibrant culture.', image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600', tripCount: 1, featured: true },
];

const BOOKINGS_TEMPLATE = [
    { name: 'Rahul Sharma', email: 'rahul@example.com', phone: '+91 98765 43210', travelers: 2, status: 'confirmed', notes: 'Honeymoon couple — please arrange flowers in room.' },
    { name: 'Priya Patel', email: 'priya@example.com', phone: '+91 87654 32109', travelers: 4, status: 'pending', notes: 'Family with 2 kids (8 and 11). Need child beds.' },
    { name: 'Ananya Singh', email: 'ananya@example.com', phone: '+91 76543 21098', travelers: 1, status: 'confirmed', notes: '' },
    { name: 'Kunal Mehta', email: 'kunal@example.com', phone: '+91 65432 10987', travelers: 6, status: 'pending', notes: 'Corporate group. Need team-building activities.' },
    { name: 'Deepika Nair', email: 'deepika@example.com', phone: '+91 54321 09876', travelers: 3, status: 'cancelled', notes: 'Cancelled due to visa issues. Refund requested.' },
];

export async function GET() {
    try {
        await connectDB();

        // Clear existing data
        await Promise.all([
            Trip.deleteMany({}),
            Booking.deleteMany({}),
            Destination.deleteMany({}),
        ]);

        // Insert destinations
        const insertedDestinations = await Destination.insertMany(DESTINATIONS);

        // Insert trips
        const insertedTrips = await Trip.insertMany(TRIPS);

        // Insert sample bookings tied to real trips
        const bookings = BOOKINGS_TEMPLATE.map((b, i) => {
            const trip = insertedTrips[i % insertedTrips.length];
            const travelDate = new Date();
            travelDate.setDate(travelDate.getDate() + (i + 1) * 14);
            return {
                ...b,
                tripId: trip._id.toString(),
                tripTitle: trip.title,
                travelDate,
                totalPrice: trip.price * b.travelers,
                createdAt: new Date(),
            };
        });
        const insertedBookings = await Booking.insertMany(bookings);

        return NextResponse.json({
            success: true,
            inserted: {
                trips: insertedTrips.length,
                destinations: insertedDestinations.length,
                bookings: insertedBookings.length,
            },
        });
    } catch (error: any) {
        console.error('Seed error:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Seed failed' },
            { status: 500 }
        );
    }
}
