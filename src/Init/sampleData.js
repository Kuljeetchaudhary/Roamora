
const sampleListings = [
    {
        title: "Cozy Mountain Cabin",
        description: "A peaceful wooden cabin surrounded by pine trees, perfect for a quiet getaway.",
        price: 4200,
        image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
        location: "Manali",
        country: "India"
    },
    {
        title: "Modern Beachfront Villa",
        description: "A bright villa with open living spaces and beautiful ocean views.",
        price: 12500,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        location: "Goa",
        country: "India"
    },
    {
        title: "Minimalist City Apartment",
        description: "A clean, modern apartment close to cafes, shops, and public transport.",
        price: 5600,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
        location: "Bengaluru",
        country: "India"
    },
    {
        title: "Lakeview Cottage",
        description: "A charming cottage with a relaxing view of the lake and nearby hills.",
        price: 6800,
        image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
        location: "Nainital",
        country: "India"
    },
    {
        title: "Luxury Penthouse Stay",
        description: "A spacious penthouse with elegant interiors and a private terrace.",
        price: 15800,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        location: "Mumbai",
        country: "India"
    },
    {
        title: "Rustic Farmhouse Retreat",
        description: "A quiet farmhouse with a garden and plenty of space to unwind.",
        price: 7200,
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
        location: "Jaipur",
        country: "India"
    },
    {
        title: "Heritage Haveli Room",
        description: "A traditional-style stay with detailed architecture and warm decor.",
        price: 4900,
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
        location: "Udaipur",
        country: "India"
    },
    {
        title: "Forest Edge Wooden Home",
        description: "A peaceful wooden home near walking trails and scenic forest views.",
        price: 6100,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
        location: "Shimla",
        country: "India"
    },
    {
        title: "Sunny Studio Apartment",
        description: "A compact studio with a comfortable bed and a well-equipped kitchenette.",
        price: 3200,
        image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80",
        location: "Pune",
        country: "India"
    },
    {
        title: "Desert View Villa",
        description: "A spacious stay with earthy interiors and views of the desert landscape.",
        price: 8900,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        location: "Jaisalmer",
        country: "India"
    },
    {
        title: "Riverside Guesthouse",
        description: "A welcoming guesthouse with a calm atmosphere near the river.",
        price: 3800,
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
        location: "Rishikesh",
        country: "India"
    },
    {
        title: "Contemporary Family Home",
        description: "A comfortable family home with a large lounge and a fully equipped kitchen.",
        price: 7600,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        location: "Hyderabad",
        country: "India"
    },
    {
        title: "Hilltop Glass House",
        description: "A modern glass-fronted home with panoramic mountain scenery.",
        price: 9800,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
        location: "Mussoorie",
        country: "India"
    },
    {
        title: "Old Town Courtyard Stay",
        description: "A character-filled home with a peaceful private courtyard.",
        price: 5300,
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
        location: "Lucknow",
        country: "India"
    },
    {
        title: "Garden View Bungalow",
        description: "A relaxed bungalow surrounded by greenery and outdoor seating.",
        price: 6500,
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
        location: "Chandigarh",
        country: "India"
    },
    {
        title: "Elegant Downtown Loft",
        description: "An airy loft with stylish furnishings in a lively city neighborhood.",
        price: 8400,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
        location: "Delhi",
        country: "India"
    },
    {
        title: "Seaside Balcony Apartment",
        description: "A breezy apartment with a balcony and easy access to the beach.",
        price: 5900,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        location: "Kochi",
        country: "India"
    },
    {
        title: "Alpine Wooden Chalet",
        description: "A warm chalet with timber details and a scenic mountain setting.",
        price: 7900,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
        location: "Srinagar",
        country: "India"
    },
    {
        title: "Peaceful Countryside Cottage",
        description: "A simple countryside cottage with open views and a cozy living area.",
        price: 4600,
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
        location: "Coorg",
        country: "India"
    },
    {
        title: "Designer Apartment with Terrace",
        description: "A thoughtfully designed apartment with a private outdoor terrace.",
        price: 9100,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        location: "Gurugram",
        country: "India"
    },
    {
        title: "Tropical Garden Villa",
        description: "A tropical-style villa with leafy surroundings and bright interiors.",
        price: 10500,
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
        location: "Alibaug",
        country: "India"
    },
    {
        title: "Compact Work-Friendly Stay",
        description: "A quiet apartment with a dedicated desk and comfortable workspace.",
        price: 3500,
        image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80",
        location: "Noida",
        country: "India"
    },
    {
        title: "Traditional Mountain Homestay",
        description: "A welcoming homestay with traditional touches and mountain views.",
        price: 4100,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
        location: "Dharamshala",
        country: "India"
    },
    {
        title: "Poolside Holiday Home",
        description: "A spacious holiday home with a relaxing poolside lounge area.",
        price: 13200,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        location: "Lonavala",
        country: "India"
    },
    {
        title: "Bright Scandinavian-Style Flat",
        description: "A light-filled flat with simple decor and comfortable furnishings.",
        price: 5700,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
        location: "Chennai",
        country: "India"
    },
    {
        title: "Modern Waterfront Condo",
        description: "A polished condo with large windows and views over the waterfront.",
        price: 11800,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        location: "Kochi",
        country: "India"
    },
    {
        title: "Boutique City Guest Suite",
        description: "A private guest suite with tasteful decor in a convenient location.",
        price: 4400,
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
        location: "Indore",
        country: "India"
    },
    {
        title: "Peaceful Orchard Cottage",
        description: "A cozy cottage set beside fruit trees and quiet garden paths.",
        price: 5200,
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
        location: "Kullu",
        country: "India"
    },
    {
        title: "Luxury Hill View Residence",
        description: "A spacious residence with refined interiors and beautiful hill views.",
        price: 14500,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
        location: "Ooty",
        country: "India"
    },
    {
        title: "Urban Family Apartment",
        description: "A practical apartment with multiple bedrooms and a comfortable dining area.",
        price: 6900,
        image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80",
        location: "Ahmedabad",
        country: "India"
    },
    {
        title: "Coastal Whitewashed Home",
        description: "A bright whitewashed home with relaxed coastal-inspired interiors.",
        price: 8700,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        location: "Pondicherry",
        country: "India"
    },
    {
        title: "Quiet Lakefront Retreat",
        description: "A relaxing retreat with a deck and peaceful lake surroundings.",
        price: 9400,
        image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
        location: "Bhimtal",
        country: "India"
    },
    {
        title: "Chic Business Suite",
        description: "A modern suite suited to short city visits and work trips.",
        price: 6300,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
        location: "Kolkata",
        country: "India"
    },
    {
        title: "Open-Plan Luxury Home",
        description: "A spacious open-plan home with contemporary furniture and natural light.",
        price: 11200,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        location: "Surat",
        country: "India"
    },
    {
        title: "Warm Wooden Attic Stay",
        description: "A characterful attic space with warm wood finishes and a snug lounge.",
        price: 4800,
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
        location: "Darjeeling",
        country: "India"
    },
    {
        title: "Private Courtyard Villa",
        description: "A private villa with a peaceful courtyard and comfortable interiors.",
        price: 9900,
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
        location: "Jodhpur",
        country: "India"
    },
    {
        title: "Modern Studio Near Metro",
        description: "A neat studio apartment with easy access to public transport.",
        price: 3700,
        image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80",
        location: "Ghaziabad",
        country: "India"
    },
    {
        title: "Panoramic Mountain Apartment",
        description: "A modern apartment with wide mountain views and a cozy lounge.",
        price: 7100,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
        location: "Gangtok",
        country: "India"
    },
    {
        title: "Secluded Garden Cottage",
        description: "A small cottage with a private garden and a calm atmosphere.",
        price: 5500,
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
        location: "Wayanad",
        country: "India"
    },
    {
        title: "Premium Sea View Residence",
        description: "A premium residence with large windows facing the sea.",
        price: 14900,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        location: "Vizag",
        country: "India"
    },
    {
        title: "Historic District Apartment",
        description: "A comfortable apartment in a walkable historic neighborhood.",
        price: 6200,
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
        location: "Amritsar",
        country: "India"
    },
    {
        title: "Eco-Friendly Forest Lodge",
        description: "A nature-inspired lodge with simple interiors and forest surroundings.",
        price: 8300,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
        location: "Munnar",
        country: "India"
    },
    {
        title: "Spacious Suburban Home",
        description: "A roomy home with a full kitchen and space for a family stay.",
        price: 7800,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        location: "Faridabad",
        country: "India"
    },
    {
        title: "Charming Riverside Cottage",
        description: "A cozy cottage near the water with a peaceful outdoor sitting area.",
        price: 5900,
        image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
        location: "Haridwar",
        country: "India"
    },
    {
        title: "Luxury Garden Penthouse",
        description: "A stylish penthouse with a landscaped terrace and premium furnishings.",
        price: 16700,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        location: "New Delhi",
        country: "India"
    },
    {
        title: "Bright Beachside Studio",
        description: "A sunny studio with a simple layout close to the shoreline.",
        price: 4700,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        location: "Gokarna",
        country: "India"
    },
    {
        title: "Mountain View Family Lodge",
        description: "A comfortable lodge with multiple rooms and scenic surroundings.",
        price: 8600,
        image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
        location: "Kasauli",
        country: "India"
    },
    {
        title: "Artistic Bohemian Apartment",
        description: "A colorful apartment with curated decor and a relaxed living space.",
        price: 6400,
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
        location: "Jaipur",
        country: "India"
    },
    {
        title: "Peaceful Tea Garden Stay",
        description: "A quiet home surrounded by green tea gardens and rolling hills.",
        price: 6900,
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
        location: "Darjeeling",
        country: "India"
    },
    {
        title: "Modern Villa with Courtyard",
        description: "A contemporary villa with a private courtyard and airy common spaces.",
        price: 12100,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
        location: "Bhopal",
        country: "India"
    },
    {
        title: "Cozy Weekend Hideaway",
        description: "A comfortable hideaway for a restful weekend away from busy streets.",
        price: 5000,
        image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80",
        location: "Mathura",
        country: "India"
    }
];

 const newUpdatedListings = sampleListings.map((list) => ({
    ...list,
    owner: "6b11445fc04a17f5b1e862bd"
})
)


module.exports = { data: newUpdatedListings };
