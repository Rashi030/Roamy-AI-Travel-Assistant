// Comprehensive travel packages data with accurate locations and detailed information
export const packagesData = [
  {
    id: 1,
    name: "Dubrovnik & Croatian Coast",
    location: "Dubrovnik, Croatia",
    duration: "7 days / 6 nights",
    rating: 4.5,
    reviewCount: 128,
    price: 1699.99,
    originalPrice: 1999.99,
    discount: 15,
    tag: "Beach",
    image: "https://images.unsplash.com/photo-1555993539-1732b0258235?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Explore the stunning Adriatic coastline, historic cities, and island beauty of Croatia. Discover the 'Pearl of the Adriatic' with its medieval walls, crystal-clear waters, and charming old town.",
    highlights: [
      "Dubrovnik Old Town UNESCO World Heritage Site",
      "Hvar Island with lavender fields",
      "Split with Diocletian's Palace",
      "Korčula Island - Marco Polo's birthplace",
      "Plitvice Lakes National Park",
      "Game of Thrones filming locations"
    ],
    included: [
      "6 nights accommodation in 4-star hotels",
      "All breakfasts and 3 dinners",
      "Professional English-speaking guide",
      "All transportation and transfers",
      "Entrance fees to all attractions",
      "Boat trips to islands",
      "Travel insurance"
    ],
    excluded: [
      "International flights",
      "Personal expenses and souvenirs",
      "Alcoholic beverages",
      "Optional activities not mentioned",
      "Tips for guide and driver"
    ],
    maxGroupSize: 16,
    difficulty: "Easy",
    season: "Spring, Summer, Fall",
    isPopular: true,
    limitedSeats: false,
    coordinates: { lat: 42.6507, lng: 18.0944 }
  },
  {
    id: 2,
    name: "Swiss Alps Adventure",
    location: "Interlaken, Switzerland",
    duration: "5 days / 4 nights",
    rating: 4.8,
    reviewCount: 95,
    price: 2899.99,
    originalPrice: 3199.99,
    discount: 9,
    tag: "Mountain",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Experience the breathtaking beauty of the Swiss Alps with snow-capped peaks, pristine lakes, and charming mountain villages. Perfect for adventure seekers and nature lovers.",
    highlights: [
      "Jungfraujoch - Top of Europe",
      "Interlaken between two lakes",
      "Cable car rides with panoramic views",
      "Traditional Swiss mountain villages",
      "Crystal clear alpine lakes",
      "Swiss chocolate and cheese tasting"
    ],
    included: [
      "4 nights in mountain resort",
      "All breakfasts and 2 dinners",
      "Jungfraujoch railway tickets",
      "Cable car and funicular rides",
      "Professional mountain guide",
      "All transportation passes",
      "Welcome gift pack"
    ],
    excluded: [
      "International flights",
      "Lunch and some dinners",
      "Ski equipment rental",
      "Optional paragliding",
      "Personal shopping",
      "Travel insurance"
    ],
    maxGroupSize: 12,
    difficulty: "Medium",
    season: "Year-round",
    isPopular: true,
    limitedSeats: true,
    coordinates: { lat: 46.6863, lng: 7.8632 }
  },
  {
    id: 3,
    name: "Bali Escape",
    location: "Bali, Indonesia",
    duration: "8 days / 7 nights",
    rating: 4.6,
    reviewCount: 203,
    price: 1299.99,
    originalPrice: 1499.99,
    discount: 13,
    tag: "Beach",
    image: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Discover the tropical paradise of Bali with its stunning beaches, ancient temples, lush rice terraces, and vibrant culture. A perfect blend of relaxation and adventure.",
    highlights: [
      "Ubud rice terraces and monkey forest",
      "Tanah Lot sea temple at sunset",
      "Seminyak and Canggu beaches",
      "Mount Batur sunrise trek",
      "Traditional Balinese cooking class",
      "Uluwatu temple and Kecak dance"
    ],
    included: [
      "7 nights in luxury beachfront resort",
      "All breakfasts and 4 dinners",
      "Airport transfers",
      "Private driver and guide",
      "All temple entrance fees",
      "Traditional cooking class",
      "Spa treatment voucher"
    ],
    excluded: [
      "International flights",
      "Lunch and some dinners",
      "Optional activities",
      "Personal expenses",
      "Alcoholic beverages",
      "Travel insurance"
    ],
    maxGroupSize: 20,
    difficulty: "Easy",
    season: "Dry season (April-October)",
    isPopular: true,
    limitedSeats: false,
    coordinates: { lat: -8.3405, lng: 115.0920 }
  },
  {
    id: 4,
    name: "Tokyo Cultural Experience",
    location: "Tokyo, Japan",
    duration: "6 days / 5 nights",
    rating: 4.7,
    reviewCount: 156,
    price: 2199.99,
    originalPrice: 2399.99,
    discount: 8,
    tag: "City",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Immerse yourself in the vibrant culture of Tokyo, from ancient temples to modern skyscrapers, traditional tea ceremonies to high-tech districts.",
    highlights: [
      "Senso-ji Temple in Asakusa",
      "Shibuya Crossing and Hachiko statue",
      "Tsukiji Fish Market experience",
      "Traditional tea ceremony",
      "Tokyo Skytree observation deck",
      "Harajuku fashion district"
    ],
    included: [
      "5 nights in central Tokyo hotel",
      "All breakfasts and 2 dinners",
      "JR Pass for local transport",
      "Professional English-speaking guide",
      "All temple and museum entrance fees",
      "Traditional tea ceremony",
      "Welcome orientation"
    ],
    excluded: [
      "International flights",
      "Lunch and some dinners",
      "Personal shopping",
      "Optional activities",
      "Alcoholic beverages",
      "Travel insurance"
    ],
    maxGroupSize: 15,
    difficulty: "Easy",
    season: "Spring, Fall",
    isPopular: false,
    limitedSeats: false,
    coordinates: { lat: 35.6762, lng: 139.6503 }
  },
  {
    id: 5,
    name: "Safari Adventure Kenya",
    location: "Nairobi, Kenya",
    duration: "9 days / 8 nights",
    rating: 4.9,
    reviewCount: 87,
    price: 3499.99,
    originalPrice: 3899.99,
    discount: 10,
    tag: "Wildlife",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Experience the ultimate African safari adventure with the Big Five, Maasai culture, and breathtaking landscapes. A once-in-a-lifetime wildlife experience.",
    highlights: [
      "Big Five game drives in Maasai Mara",
      "Amboseli National Park with Mount Kilimanjaro",
      "Lake Nakuru flamingo spectacle",
      "Maasai village cultural experience",
      "Hot air balloon safari",
      "Nairobi National Park city safari"
    ],
    included: [
      "8 nights in luxury safari lodges",
      "All meals and drinks",
      "Professional safari guide and driver",
      "All park entrance fees",
      "Game drives in 4x4 vehicles",
      "Hot air balloon safari",
      "Cultural village visit"
    ],
    excluded: [
      "International flights",
      "Visa fees",
      "Personal expenses",
      "Optional activities",
      "Tips and gratuities",
      "Travel insurance"
    ],
    maxGroupSize: 8,
    difficulty: "Medium",
    season: "Dry season (June-October)",
    isPopular: true,
    limitedSeats: true,
    coordinates: { lat: -1.2921, lng: 36.8219 }
  },
  {
    id: 6,
    name: "Iceland Northern Lights",
    location: "Reykjavik, Iceland",
    duration: "6 days / 5 nights",
    rating: 4.8,
    reviewCount: 142,
    price: 2599.99,
    originalPrice: 2799.99,
    discount: 7,
    tag: "Adventure",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Chase the magical Northern Lights across Iceland's dramatic landscapes. Experience geysers, glaciers, waterfalls, and the aurora borealis in this winter wonderland.",
    highlights: [
      "Northern Lights hunting with expert guide",
      "Blue Lagoon geothermal spa",
      "Golden Circle tour with Geysir",
      "Gullfoss waterfall",
      "Thingvellir National Park",
      "Glacier hiking experience"
    ],
    included: [
      "5 nights in Reykjavik hotel",
      "All breakfasts and 2 dinners",
      "Northern Lights tour with guide",
      "Golden Circle day tour",
      "Blue Lagoon entrance and towel",
      "All transportation",
      "Warm clothing rental"
    ],
    excluded: [
      "International flights",
      "Lunch and some dinners",
      "Optional activities",
      "Personal expenses",
      "Alcoholic beverages",
      "Travel insurance"
    ],
    maxGroupSize: 12,
    difficulty: "Medium",
    season: "Winter (October-March)",
    isPopular: false,
    limitedSeats: false,
    coordinates: { lat: 64.1466, lng: -21.9426 }
  },
  {
    id: 7,
    name: "Santorini Sunset Romance",
    location: "Santorini, Greece",
    duration: "5 days / 4 nights",
    rating: 4.9,
    reviewCount: 178,
    price: 1899.99,
    originalPrice: 2099.99,
    discount: 10,
    tag: "Beach",
    image: "https://images.unsplash.com/photo-1570077188660-24722c28de82?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Experience the romance of Santorini with its iconic white-washed buildings, blue domes, and spectacular sunsets. Perfect for couples and honeymooners.",
    highlights: [
      "Oia sunset viewing",
      "Fira capital exploration",
      "Red Beach and Black Beach",
      "Wine tasting at local wineries",
      "Boat trip to volcanic islands",
      "Traditional Greek cooking class"
    ],
    included: [
      "4 nights in cliffside hotel",
      "All breakfasts and 2 dinners",
      "Airport transfers",
      "Wine tasting experience",
      "Boat trip to volcanic islands",
      "Cooking class with local chef",
      "Sunset photography session"
    ],
    excluded: [
      "International flights",
      "Lunch and some dinners",
      "Optional activities",
      "Personal expenses",
      "Alcoholic beverages",
      "Travel insurance"
    ],
    maxGroupSize: 14,
    difficulty: "Easy",
    season: "Spring, Summer, Fall",
    isPopular: true,
    limitedSeats: false,
    coordinates: { lat: 36.3932, lng: 25.4615 }
  },
  {
    id: 8,
    name: "Machu Picchu Trek",
    location: "Cusco, Peru",
    duration: "7 days / 6 nights",
    rating: 4.7,
    reviewCount: 134,
    price: 2299.99,
    originalPrice: 2599.99,
    discount: 12,
    tag: "Adventure",
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Trek to the ancient Incan citadel of Machu Picchu through the Sacred Valley. Experience breathtaking mountain views and rich Andean culture.",
    highlights: [
      "Machu Picchu citadel exploration",
      "Sacred Valley day tour",
      "Inca Trail hiking experience",
      "Cusco historic center",
      "Local Andean communities",
      "Sunrise at Machu Picchu"
    ],
    included: [
      "6 nights accommodation",
      "All meals during trek",
      "Professional trekking guide",
      "Machu Picchu entrance fees",
      "Train tickets to Aguas Calientes",
      "All transportation",
      "Trekking equipment"
    ],
    excluded: [
      "International flights",
      "Personal expenses",
      "Optional activities",
      "Alcoholic beverages",
      "Tips and gratuities",
      "Travel insurance"
    ],
    maxGroupSize: 10,
    difficulty: "Hard",
    season: "Dry season (May-September)",
    isPopular: false,
    limitedSeats: true,
    coordinates: { lat: -13.1631, lng: -72.5450 }
  }
];

// Helper function to get packages by tag
export const getPackagesByTag = (tag) => {
  return packagesData.filter(pkg => pkg.tag.toLowerCase() === tag.toLowerCase());
};

// Helper function to get packages by location
export const getPackagesByLocation = (location) => {
  return packagesData.filter(pkg => 
    pkg.location.toLowerCase().includes(location.toLowerCase())
  );
};

// Helper function to get popular packages
export const getPopularPackages = () => {
  return packagesData.filter(pkg => pkg.isPopular);
};

// Helper function to get packages with discounts
export const getDiscountedPackages = () => {
  return packagesData.filter(pkg => pkg.discount > 0);
};


