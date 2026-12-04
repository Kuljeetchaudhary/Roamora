
const sampleListings = [
    {
        title: "Cozy Mountain Cabin",
        description: "A peaceful wooden cabin surrounded by pine trees, perfect for a quiet getaway.",
        price: 4200,
        image: {
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/cozy-mountain-cabin"
        },
        location: "Manali",
        country: "India"
    },
    {
        title: "Luxury Beach Villa",
        description: "A beautiful beachfront villa with ocean views and a private swimming pool.",
        price: 8500,
        image: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/luxury-beach-villa"
        },
        location: "Goa",
        country: "India"
    },
    {
        title: "Royal Jaipur Haveli",
        description: "Experience traditional Rajasthani architecture in this elegant heritage stay.",
        price: 5500,
        image: {
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/royal-jaipur-haveli"
        },
        location: "Jaipur",
        country: "India"
    },
    {
        title: "Lake View Cottage",
        description: "A charming cottage overlooking a beautiful lake and green mountains.",
        price: 3800,
        image: {
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/lake-view-cottage"
        },
        location: "Nainital",
        country: "India"
    },
    {
        title: "Modern City Apartment",
        description: "A stylish apartment in the heart of the city with modern amenities.",
        price: 3200,
        image: {
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/modern-city-apartment"
        },
        location: "Delhi",
        country: "India"
    },
    {
        title: "Wooden Forest Retreat",
        description: "Escape into nature with this peaceful wooden home surrounded by forests.",
        price: 4600,
        image: {
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/wooden-forest-retreat"
        },
        location: "Shimla",
        country: "India"
    },
    {
        title: "Desert Luxury Camp",
        description: "Enjoy a unique desert stay with beautiful sunset views and cultural experiences.",
        price: 6200,
        image: {
            url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/desert-luxury-camp"
        },
        location: "Jaisalmer",
        country: "India"
    },
    {
        title: "Peaceful Riverside Stay",
        description: "Relax beside a flowing river in this peaceful and scenic accommodation.",
        price: 3500,
        image: {
            url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/riverside-stay"
        },
        location: "Rishikesh",
        country: "India"
    },
    {
        title: "Hilltop Luxury Resort",
        description: "A premium hilltop resort with breathtaking mountain views and fresh air.",
        price: 7800,
        image: {
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/hilltop-luxury-resort"
        },
        location: "Mussoorie",
        country: "India"
    },
    {
        title: "Traditional Kerala House",
        description: "Stay in a traditional Kerala-style home surrounded by lush greenery.",
        price: 4900,
        image: {
            url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/traditional-kerala-house"
        },
        location: "Alleppey",
        country: "India"
    },
    {
        title: "Snow Valley Retreat",
        description: "A warm and cozy retreat with spectacular snow-covered mountain scenery.",
        price: 5200,
        image: {
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/snow-valley-retreat"
        },
        location: "Gulmarg",
        country: "India"
    },
    {
        title: "Goan Portuguese Villa",
        description: "A charming villa with Portuguese-inspired interiors near beautiful beaches.",
        price: 6800,
        image: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/goan-portuguese-villa"
        },
        location: "Candolim",
        country: "India"
    },
    {
        title: "Luxury Treehouse",
        description: "A unique treehouse stay surrounded by greenery and peaceful nature.",
        price: 5700,
        image: {
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/luxury-treehouse"
        },
        location: "Wayanad",
        country: "India"
    },
    {
        title: "Heritage Palace Stay",
        description: "Enjoy royal hospitality in a beautiful heritage-inspired palace property.",
        price: 9200,
        image: {
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/heritage-palace-stay"
        },
        location: "Udaipur",
        country: "India"
    },
    {
        title: "Minimalist Studio Apartment",
        description: "A clean and comfortable studio apartment ideal for couples and solo travelers.",
        price: 2500,
        image: {
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/minimalist-studio"
        },
        location: "Bangalore",
        country: "India"
    },
    {
        title: "Tea Garden Cottage",
        description: "Wake up to beautiful tea gardens and misty mountain landscapes.",
        price: 4400,
        image: {
            url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/tea-garden-cottage"
        },
        location: "Munnar",
        country: "India"
    },
    {
        title: "Ocean Breeze Apartment",
        description: "A modern seaside apartment with relaxing ocean views and comfortable interiors.",
        price: 3900,
        image: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/ocean-breeze-apartment"
        },
        location: "Pondicherry",
        country: "India"
    },
    {
        title: "Mountain View Homestay",
        description: "A welcoming homestay with panoramic views of the Himalayan mountains.",
        price: 3000,
        image: {
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/mountain-view-homestay"
        },
        location: "Dharamshala",
        country: "India"
    },
    {
        title: "Private Pool Villa",
        description: "A spacious private villa with a swimming pool and beautiful outdoor spaces.",
        price: 10500,
        image: {
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/private-pool-villa"
        },
        location: "Lonavala",
        country: "India"
    },
    {
        title: "Rustic Farmhouse",
        description: "Enjoy a relaxing countryside experience in this spacious farmhouse.",
        price: 4100,
        image: {
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/rustic-farmhouse"
        },
        location: "Pune",
        country: "India"
    },
    {
        title: "Luxury Houseboat",
        description: "Experience a memorable stay on a traditional houseboat with scenic water views.",
        price: 7500,
        image: {
            url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/luxury-houseboat"
        },
        location: "Srinagar",
        country: "India"
    },
    {
        title: "Modern Glass House",
        description: "A contemporary glass house surrounded by beautiful natural landscapes.",
        price: 8800,
        image: {
            url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/modern-glass-house"
        },
        location: "Kasauli",
        country: "India"
    },
    {
        title: "Coastal Family Cottage",
        description: "A spacious family-friendly cottage close to the beach and local attractions.",
        price: 3600,
        image: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/coastal-family-cottage"
        },
        location: "Gokarna",
        country: "India"
    },
    {
        title: "Premium Jungle Resort",
        description: "A peaceful jungle resort offering a relaxing nature-filled experience.",
        price: 6900,
        image: {
            url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/premium-jungle-resort"
        },
        location: "Coorg",
        country: "India"
    },
    {
        title: "Boutique Heritage Hotel",
        description: "A beautifully restored heritage property with elegant traditional interiors.",
        price: 6100,
        image: {
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/boutique-heritage-hotel"
        },
        location: "Jodhpur",
        country: "India"
    },
    {
        title: "Valley View Wooden Home",
        description: "A warm wooden home overlooking a peaceful valley and green hills.",
        price: 4300,
        image: {
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/valley-view-wooden-home"
        },
        location: "Kasol",
        country: "India"
    },
    {
        title: "Urban Luxury Penthouse",
        description: "A stylish penthouse with spacious interiors and impressive city views.",
        price: 9500,
        image: {
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/urban-luxury-penthouse"
        },
        location: "Mumbai",
        country: "India"
    },
    {
        title: "Peaceful Garden Villa",
        description: "A beautiful villa with a private garden and peaceful outdoor seating.",
        price: 5400,
        image: {
            url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/peaceful-garden-villa"
        },
        location: "Ooty",
        country: "India"
    },
    {
        title: "Riverside Wooden Cottage",
        description: "A cozy cottage beside a river, perfect for a relaxing weekend.",
        price: 3700,
        image: {
            url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/riverside-wooden-cottage"
        },
        location: "Tirthan Valley",
        country: "India"
    },
    {
        title: "Luxury Desert Palace",
        description: "A grand desert-inspired property with traditional architecture and modern comfort.",
        price: 8900,
        image: {
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/luxury-desert-palace"
        },
        location: "Bikaner",
        country: "India"
    },
    {
        title: "Scenic Mountain Resort",
        description: "A scenic resort offering comfortable rooms and beautiful mountain surroundings.",
        price: 6300,
        image: {
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/scenic-mountain-resort"
        },
        location: "Auli",
        country: "India"
    },
    {
        title: "Modern Beach House",
        description: "A modern beach house with bright interiors and relaxing coastal views.",
        price: 7200,
        image: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/modern-beach-house"
        },
        location: "Varkala",
        country: "India"
    },
    {
        title: "Countryside Luxury Stay",
        description: "A spacious countryside home with beautiful views and peaceful surroundings.",
        price: 4800,
        image: {
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/countryside-luxury-stay"
        },
        location: "Nashik",
        country: "India"
    },
    {
        title: "Elegant City Residence",
        description: "A premium city residence with modern furniture and a fully equipped kitchen.",
        price: 3400,
        image: {
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/elegant-city-residence"
        },
        location: "Hyderabad",
        country: "India"
    },
    {
        title: "Himalayan Snow Cabin",
        description: "A charming cabin surrounded by snowy peaks and beautiful mountain scenery.",
        price: 5900,
        image: {
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/himalayan-snow-cabin"
        },
        location: "Ladakh",
        country: "India"
    },
    {
        title: "Tropical Garden Retreat",
        description: "A tropical retreat with lush gardens and comfortable open spaces.",
        price: 4500,
        image: {
            url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/tropical-garden-retreat"
        },
        location: "Kochi",
        country: "India"
    },
    {
        title: "Luxury Lakefront Villa",
        description: "A beautiful villa with stunning lake views and relaxing outdoor spaces.",
        price: 8200,
        image: {
            url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/lakefront-villa"
        },
        location: "Udaipur",
        country: "India"
    },
    {
        title: "Traditional Village Home",
        description: "A peaceful village home offering a glimpse into traditional Indian living.",
        price: 2200,
        image: {
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/traditional-village-home"
        },
        location: "Almora",
        country: "India"
    },
    {
        title: "Contemporary Designer Home",
        description: "A designer home with elegant decor, open spaces and modern comforts.",
        price: 6500,
        image: {
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/contemporary-designer-home"
        },
        location: "Gurugram",
        country: "India"
    },
    {
        title: "Private Hillside Cottage",
        description: "A secluded hillside cottage with beautiful views and a peaceful atmosphere.",
        price: 3900,
        image: {
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/private-hillside-cottage"
        },
        location: "Chail",
        country: "India"
    },
    {
        title: "Luxury Tropical Villa",
        description: "A spacious tropical villa with a swimming pool and beautiful garden.",
        price: 9800,
        image: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/luxury-tropical-villa"
        },
        location: "South Goa",
        country: "India"
    },
    {
        title: "Cozy Valley Apartment",
        description: "A comfortable apartment with beautiful views of the surrounding valley.",
        price: 2800,
        image: {
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/cozy-valley-apartment"
        },
        location: "Dehradun",
        country: "India"
    },
    {
        title: "Forest Edge Resort",
        description: "A relaxing resort near the forest with peaceful outdoor spaces.",
        price: 5800,
        image: {
            url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/forest-edge-resort"
        },
        location: "Jim Corbett",
        country: "India"
    },
    {
        title: "Elegant Colonial Bungalow",
        description: "A spacious colonial-style bungalow with vintage decor and a garden.",
        price: 7100,
        image: {
            url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/colonial-bungalow"
        },
        location: "Darjeeling",
        country: "India"
    },
    {
        title: "Mountain Stream Homestay",
        description: "A peaceful homestay beside a mountain stream with scenic views.",
        price: 3300,
        image: {
            url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/mountain-stream-homestay"
        },
        location: "Sikkim",
        country: "India"
    },
    {
        title: "Premium Urban Loft",
        description: "A modern loft with stylish interiors and excellent city connectivity.",
        price: 4700,
        image: {
            url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/premium-urban-loft"
        },
        location: "Noida",
        country: "India"
    },
    {
        title: "Seaside Sunset Cottage",
        description: "Enjoy beautiful sunsets from this cozy cottage close to the sea.",
        price: 5100,
        image: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/seaside-sunset-cottage"
        },
        location: "Tarkarli",
        country: "India"
    },
    {
        title: "Luxury Garden Apartment",
        description: "A comfortable apartment with tasteful decor and a private garden.",
        price: 3600,
        image: {
            url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/luxury-garden-apartment"
        },
        location: "Chandigarh",
        country: "India"
    },
    {
        title: "Peaceful Orchard Stay",
        description: "A beautiful countryside stay surrounded by fruit orchards and green hills.",
        price: 4000,
        image: {
            url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/peaceful-orchard-stay"
        },
        location: "Himachal Pradesh",
        country: "India"
    },
    {
        title: "Luxury Mountain Lodge",
        description: "A premium lodge with warm interiors and breathtaking mountain scenery.",
        price: 7600,
        image: {
            url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/luxury-mountain-lodge"
        },
        location: "Pahalgam",
        country: "India"
    },
    {
        title: "Modern Riverside Villa",
        description: "A stylish riverside villa with spacious rooms and relaxing views.",
        price: 6400,
        image: {
            url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/modern-riverside-villa"
        },
        location: "Haridwar",
        country: "India"
    },
    {
        title: "Boutique Beach Resort",
        description: "A boutique resort with comfortable rooms and easy access to the beach.",
        price: 7300,
        image: {
            url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/boutique-beach-resort"
        },
        location: "Andaman",
        country: "India"
    },
    {
        title: "Scenic Countryside Villa",
        description: "A peaceful villa surrounded by open fields and beautiful countryside views.",
        price: 5300,
        image: {
            url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
            filename: "seed/scenic-countryside-villa"
        },
        location: "Mahabaleshwar",
        country: "India"
    }
];


module.exports = {data:sampleListings}