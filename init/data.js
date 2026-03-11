// initialise database
const sampleListings = [
  {
    title: "Modern Loft in Downtown",
    description: "Stay in the heart of the city in this stylish modern loft. Perfect for urban explorers and professionals.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
    },
    price: 1200,
    location: "New York City",
    country: "United States",
  },
  {
    title: "Mountain Retreat",
    description: "A peaceful mountain retreat surrounded by nature. Ideal for hikers and nature lovers.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },
    price: 900,
    location: "Manali",
    country: "India",
  },
  {
    title: "Luxury Villa with Pool",
    description: "Experience luxury living in this private villa with a swimming pool and garden.",
      image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      },
    price: 2500,
    location: "Goa",
    country: "India",
  },
  {
    title: "Rustic Countryside Home",
    description: "Enjoy slow living in this rustic countryside home with scenic views and fresh air.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    },
    price: 700,
    location: "Tuscany",
    country: "Italy",
  },
  {
    title: "Desert Safari Camp",
    description: "Stay under the stars in a luxury desert camp with traditional food and cultural experiences.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    price: 1100,
    location: "Jaisalmer",
    country: "India",
  },
  {
    title: "Lake View Wooden Cabin",
    description: "A peaceful wooden cabin beside the lake, perfect for a quiet getaway and nature lovers.",
    image: {
    filename : "listingimage",
     url :"https://images.unsplash.com/photo-1475856033578-76b659b3b8bc?w=800&auto=format&fit=crop",
    },
    price: 1000,
    location: "Nainital",
    country: "India",
  },
  {
    title: "Minimal Studio Apartment",
    description: "A clean and minimal studio apartment ideal for solo travelers and remote workers.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop",
  },
    price: 850,
    location: "Bangalore",
    country: "India",
  },
  {
    title: "Snowy Alpine Chalet",
    description: "A beautiful alpine chalet surrounded by snow-capped mountains and stunning views.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop",
  },
    price: 2200,
    location: "Zermatt",
    country: "Switzerland",
  },
  {
    title: "Beachfront Bungalow",
    description: "Wake up to the sound of waves in this private beachfront bungalow with amazing sunset views.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1493558103817-58b2924bce98?w=800&auto=format&fit=crop",
    },
     price: 1800,
    location: "Goa",
    country: "India",
  },
  {
    title: "City Center Condo",
    description: "Modern condo in the heart of the city, walking distance to cafes, restaurants, and nightlife.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&auto=format&fit=crop",
    },
     price: 1300,
    location: "Chicago",
    country: "United States",
  },
  {
    title: "City Center Condo",
    description: "Modern condo in the heart of the city, walking distance to cafes, restaurants, and nightlife.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1?w=800&auto=format&fit=crop",
    },
    price: 1300,
    location: "Chicago",
    country: "United States",
  },
  {
    title: "Cozy Countryside Cottage",
    description: "Small, cozy cottage surrounded by green fields, ideal for weekend getaways.",
    image: {
    filename : "listingimage",
     url :"https://images.unsplash.com/photo-1505691938895-6a5f7e6e9e2e?w=800&auto=format&fit=crop",
    },
     price: 650,
    location: "Cotswolds",
    country: "United Kingdom",
  },
  {
    title: "Jungle Treehouse",
    description: "Unique treehouse stay in the middle of a lush jungle, perfect for adventure seekers.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&auto=format&fit=crop",
    },
     price: 1200,
    location: "Kerala",
    country: "India",
  },
  {
    title: "Penthouse with Skyline View",
    description: "Luxury penthouse with floor-to-ceiling windows and stunning skyline views.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop",
  },
    price: 3000,
    location: "Dubai",
    country: "UAE",
  },
  {
    title: "Coastal Villa",
    description: "Spacious villa with a private terrace overlooking the ocean, ideal for family vacations.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&auto=format&fit=crop",
  },
    price: 2000,
    location: "Malibu",
    country: "United States",
  },
  {
    title: "Forest Cabin Retreat",
    description: "Rustic cabin in a dense forest, perfect for disconnecting and relaxing in nature.",
   image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1519817650390-64a93db51195?w=800&auto=format&fit=crop",
    
  },price: 950,
    location: "Sikkim",
    country: "India",
  },
  {
    title: "Historic Castle Stay",
    description: "Experience royalty by staying in a beautifully restored historic castle.",
    image: {
    filename : "listingimage",
     url : "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?w=800&auto=format&fit=crop",
    },
     price: 2800,
    location: "Edinburgh",
    country: "Scotland",
  }
];

module.exports = { sampleListings };