export interface Room {
  slug: string;
  name: string;
  category: "Family rooms" | "Double rooms";
  priceLkr: number;
  originalPriceLkr: number;
  maxGuests: number;
  sizeSqm?: number;
  beds: string;
  view: string;
  shortNote: string;
  features: string[];
  images: string[];
}

export interface GalleryPhoto {
  src: string;
  title: string;
  category: "Rooms & Cabanas" | "Aerial & Exterior" | "Lake & Activities" | "Wildlife & Safari";
}

export const RESORT = {
  name: "Ruhunumaya Nature Resorts",
  shortName: "Ruhunumaya",
  tagline: "Bundala · Sri Lanka",
  phone: "+94 70 104 0000",
  whatsappNumber: "94701040000",
  email: "ruhunumayanatureresort@gmail.com",
  address: "Udara Mawatha, Pallemalala, 82000 Hambantota, Sri Lanka",
  shortAddress: "Bundala, Sri Lanka",
  coordinates: { lat: 6.1900872, lng: 81.1695733 },
  mapsUrl:
    "https://maps.google.com/maps/search/Bundala%2C%20Sri%20Lanka/@6.1895,81.1696,17z?hl=en",
  hours: "Open 24 hours",
  reviewScore: "10 / 10",
  reviewLabel: "Exceptional",
  logo: "/images/LOGO.jpg",
  coverImage: "/images/profile/cover.jpg",
  heroImage: "/images/booking/aerial/928555124.jpg",
  about:
    "Set beside quiet waters and coastal scrubland in Bundala, Ruhunumaya is a small collection of wooden A-frame cabanas and garden cottages. Wake to birdcalls over the lake, paddle out before dusk, and reach two of Sri Lanka's richest wildlife parks in minutes.",
};

export const ROOMS: Room[] = [
  {
    slug: "a-frame-cabana-family-room",
    name: "A-Frame Cabana — Family Room",
    category: "Family rooms",
    priceLkr: 12000,
    originalPriceLkr: 20000,
    maxGuests: 4,
    sizeSqm: 37,
    beds: "1 King bed & 1 Queen bed",
    view: "Lake & Garden View",
    shortNote: "Sleeps 4 people · Warm timber loft & private balcony",
    features: [
      "Air conditioning",
      "Private bathroom",
      "Balcony & patio",
      "Continental breakfast",
      "Free WiFi",
      "Flat-screen TV",
    ],
    images: [
      "/images/family-rooms/a-frame-cabana-family-room/1.jpg",
      "/images/family-rooms/a-frame-cabana-family-room/2.jpg",
      "/images/family-rooms/a-frame-cabana-family-room/3.jpg",
      "/images/family-rooms/a-frame-cabana-family-room/4.jpg",
      "/images/family-rooms/a-frame-cabana-family-room/5.jpg",
      "/images/family-rooms/a-frame-cabana-family-room/6.jpg",
      "/images/family-rooms/a-frame-cabana-family-room/7.jpg",
    ],
  },
  {
    slug: "cottage-upstairs-room",
    name: "Cottage Upstairs Room",
    category: "Double rooms",
    priceLkr: 14000,
    originalPriceLkr: 20000,
    maxGuests: 2,
    sizeSqm: 39,
    beds: "1 King bed",
    view: "Upper Balcony & Lake View",
    shortNote: "Sleeps 2 people · Elevated timber deck over the water",
    features: [
      "Upper balcony",
      "Air conditioning",
      "Private bathroom",
      "Continental breakfast",
      "Soundproofing",
      "Free WiFi",
    ],
    images: [
      "/images/double-rooms/cottage-upstairs-room/1.jpg",
      "/images/double-rooms/cottage-upstairs-room/2.jpg",
      "/images/double-rooms/cottage-upstairs-room/3.jpg",
      "/images/double-rooms/cottage-upstairs-room/4.jpg",
      "/images/double-rooms/cottage-upstairs-room/5.jpg",
    ],
  },
  {
    slug: "cottage-downstairs-room",
    name: "Cottage Downstairs Room",
    category: "Double rooms",
    priceLkr: 12000,
    originalPriceLkr: 18000,
    maxGuests: 2,
    sizeSqm: 30,
    beds: "1 King bed",
    view: "Garden Patio & Lake View",
    shortNote: "Sleeps 2 people · Ground-level porch opening to the lawn",
    features: [
      "Private porch & terrace",
      "Air conditioning",
      "Private bathroom",
      "Continental breakfast",
      "Work desk & dining area",
      "Free WiFi",
    ],
    images: [
      "/images/double-rooms/cottage-downstairs-room/1.jpg",
      "/images/double-rooms/cottage-downstairs-room/2.jpg",
      "/images/double-rooms/cottage-downstairs-room/3.jpg",
      "/images/double-rooms/cottage-downstairs-room/4.jpg",
      "/images/double-rooms/cottage-downstairs-room/5.jpg",
      "/images/double-rooms/cottage-downstairs-room/6.jpg",
      "/images/double-rooms/cottage-downstairs-room/7.jpg",
      "/images/double-rooms/cottage-downstairs-room/8.jpg",
    ],
  },
  {
    slug: "a-frame-cabana-double-room",
    name: "A-Frame Cabana — Double Room",
    category: "Double rooms",
    priceLkr: 10000,
    originalPriceLkr: 15000,
    maxGuests: 2,
    beds: "1 Double / King bed",
    view: "Garden & Lagoon View",
    shortNote: "Sleeps 2 people · Cozy peaked-roof retreat among palms",
    features: [
      "Air conditioning",
      "Private bathroom",
      "Garden terrace",
      "Continental breakfast",
      "Free WiFi",
      "Room service",
    ],
    images: [
      "/images/double-rooms/a-frame-cabana-double-room/1.jpg",
      "/images/double-rooms/a-frame-cabana-double-room/2.jpg",
      "/images/double-rooms/a-frame-cabana-double-room/3.jpg",
      "/images/double-rooms/a-frame-cabana-double-room/4.jpg",
    ],
  },
];

export const EXPERIENCES = [
  {
    number: "01",
    eyebrow: "ON THE WATER",
    title: "Slow mornings on the lake & river",
    description:
      "Step straight from the garden lawn to calm backwaters framed by coconut palms. Glide out by kayak at sunrise or take a quiet afternoon boat ride as kingfishers skim the surface.",
    highlights: ["Kayaking on the lagoon", "Guided boat rides", "Riverside gazebo seating"],
    image: "/images/booking/lake-activities/928555122.jpg",
    secondaryImage: "/images/booking/lake-activities/928555120.jpg",
  },
  {
    number: "02",
    eyebrow: "BUNDALA & YALA",
    title: "Wild wetlands at your doorstep",
    description:
      "Bundala National Park borders the property—home to migratory flamingos, painted storks, and coastal lagoons, with Yala's leopard and elephant country just a short drive east.",
    highlights: ["Migratory bird & flamingo lagoons", "Early-morning jeep safaris", "Quiet elephant & leopard trails"],
    image: "/images/booking/wildlife/928556129.jpg",
    secondaryImage: "/images/booking/wildlife/928555582.jpg",
  },
  {
    number: "03",
    eyebrow: "DINING & EVENINGS",
    title: "Traditional kitchen & firelit nights",
    description:
      "Start the day with fresh fruit, pancakes, continental, or full Sri Lankan & vegetarian breakfasts. In the evening, gather by the outdoor fireplace under lantern-lit palms.",
    highlights: ["Asian & Vegetarian restaurant", "Coffee shop & room service", "Outdoor fireplace & picnic lawn"],
    image: "/images/booking/exterior-night/928555089.jpg",
    secondaryImage: "/images/booking/porch-view/930605441.jpg",
  },
];

export const FACILITIES = [
  "Free WiFi throughout",
  "Free on-site parking",
  "Free airport shuttle service",
  "24-hour front desk",
  "Traditional Restaurant & Coffee shop",
  "Continental, Buffet & Vegetarian breakfast",
  "Room service",
  "Outdoor fireplace & picnic area",
  "Children's playground",
  "Bicycle rental",
  "Baggage storage",
  "Garden & lakefront terrace",
];

export const NEARBY_ATTRACTIONS = [
  { name: "Bundala National Park", distance: "0 m", note: "Coastal wetlands & migratory flamingos" },
  { name: "Pallemalala Wewa (Lake)", distance: "1.2 km", note: "Freshwater lake & sunset views" },
  { name: "Yala National Park", distance: "7 km", note: "Leopards, elephants & sloth bears" },
  { name: "Weerawila Airport", distance: "9 km", note: "Domestic flights" },
  { name: "Hambantota Beach & Parks", distance: "11 km", note: "Southern coastline & promenade" },
  { name: "Wirawila – Tissa Sanctuary", distance: "14 km", note: "Birdlife & lakeside drives" },
  { name: "Tissamaharama", distance: "15 km", note: "Ancient stupa & town center" },
  { name: "Mirijjawila Botanical Garden", distance: "17 km", note: "Dry-zone flora & walking trails" },
  { name: "Mattala Rajapaksa Int'l Airport", distance: "32 km", note: "International arrivals" },
];

export const FAQS = [
  {
    question: "What are the check-in and check-out times?",
    answer:
      "Check-in is from 1:30 PM to 10:00 PM, and check-out is between 8:00 AM and 11:00 AM. Our front desk is open 24 hours if you arrive late.",
  },
  {
    question: "Do I need to pay in advance when booking?",
    answer:
      "No prepayment or credit card is needed to reserve. You settle your stay directly at the property upon arrival. Please note that a 50% cancellation fee applies depending on the room option.",
  },
  {
    question: "Is breakfast included and do you offer vegetarian meals?",
    answer:
      "Yes—continental breakfast is included with every room, with buffet, full English/Irish, Sri Lankan, and vegetarian options (fresh fruit, juice, and pancakes) served at our traditional restaurant.",
  },
  {
    question: "Can you arrange airport transfers or safari jeeps?",
    answer:
      "Yes. We provide a free airport shuttle service (Weerawila & Mattala) and can arrange kayaking, boat rides, bicycle rentals, and morning or afternoon safaris to Bundala and Yala.",
  },
  {
    question: "Are children, pets, or smoking allowed?",
    answer:
      "Children of all ages are welcome (guests 18+ are charged as adults; cribs and extra beds are not available). Pets and smoking inside rooms are not allowed. Group bookings of more than 4 rooms may have separate policies.",
  },
];

export const HOUSE_RULES = {
  checkIn: "1:30 PM – 10:00 PM",
  checkOut: "8:00 AM – 11:00 AM",
  payment: "No prepayment needed — pay at the property",
  cancellation: "50% cancellation fee applies (varies by option)",
  children: "All ages welcome (18+ charged as adults; no cribs or extra beds)",
  pets: "Pets are not allowed",
  smoking: "Non-smoking rooms & indoor areas",
  groups: "Different policies may apply when booking more than 4 rooms",
};

export const HOME_GALLERY_PREVIEW: GalleryPhoto[] = [
  {
    src: "/images/booking/aerial/928555124.jpg",
    title: "Aerial view of the resort & river",
    category: "Aerial & Exterior",
  },
  {
    src: "/images/booking/exterior/928555113.jpg",
    title: "Three waterside cottages",
    category: "Aerial & Exterior",
  },
  {
    src: "/images/family-rooms/a-frame-cabana-family-room/1.jpg",
    title: "A-Frame Cabana — Family Room",
    category: "Rooms & Cabanas",
  },
  {
    src: "/images/booking/lake-activities/928555120.jpg",
    title: "Morning kayaking on the water",
    category: "Lake & Activities",
  },
  {
    src: "/images/booking/wildlife/928556129.jpg",
    title: "Flamingos in Bundala wetlands",
    category: "Wildlife & Safari",
  },
  {
    src: "/images/double-rooms/cottage-upstairs-room/3.jpg",
    title: "Cottage Upstairs Room interior",
    category: "Rooms & Cabanas",
  },
  {
    src: "/images/booking/porch-view/930605441.jpg",
    title: "River view from the cottage porch",
    category: "Aerial & Exterior",
  },
  {
    src: "/images/booking/wildlife/928555582.jpg",
    title: "Leopard sighting near Yala",
    category: "Wildlife & Safari",
  },
  {
    src: "/images/booking/lake-activities/890311758.jpg",
    title: "Afternoon boat ride",
    category: "Lake & Activities",
  },
  {
    src: "/images/booking/exterior-night/928555089.jpg",
    title: "Warm cottage glow at dusk",
    category: "Aerial & Exterior",
  },
];

export const ALL_GALLERY_PHOTOS: GalleryPhoto[] = [
  // Aerial & Exterior
  { src: "/images/profile/cover.jpg", title: "Ruhunumaya dusk cottage view", category: "Aerial & Exterior" },
  { src: "/images/booking/aerial/928555124.jpg", title: "Aerial view over river & palms", category: "Aerial & Exterior" },
  { src: "/images/booking/aerial/919728424.jpg", title: "Resort grounds & pond from above", category: "Aerial & Exterior" },
  { src: "/images/booking/aerial/928555133.jpg", title: "Lagoon & garden canopy", category: "Aerial & Exterior" },
  { src: "/images/booking/exterior/928555113.jpg", title: "Waterside cottages", category: "Aerial & Exterior" },
  { src: "/images/booking/exterior/928555114.jpg", title: "Two-story cottage with balcony", category: "Aerial & Exterior" },
  { src: "/images/booking/exterior/928555131.jpg", title: "Garden cottage surrounded by greenery", category: "Aerial & Exterior" },
  { src: "/images/booking/exterior/928555117.jpg", title: "Timber balcony & palm trees", category: "Aerial & Exterior" },
  { src: "/images/booking/exterior-night/928555089.jpg", title: "Cottage lit up at night", category: "Aerial & Exterior" },
  { src: "/images/booking/exterior/930605445.jpg", title: "Cottage porch and upper deck", category: "Aerial & Exterior" },
  { src: "/images/booking/exterior/930605447.jpg", title: "Green-roofed garden cottage", category: "Aerial & Exterior" },
  { src: "/images/booking/porch-view/930605441.jpg", title: "River view from the porch", category: "Aerial & Exterior" },
  { src: "/images/booking/balcony-view/930605421.jpg", title: "View from the upper balcony", category: "Aerial & Exterior" },

  // Lake & Activities
  { src: "/images/booking/lake-activities/928555122.jpg", title: "Boat & riverside gazebo", category: "Lake & Activities" },
  { src: "/images/booking/lake-activities/928555120.jpg", title: "Kayaking on calm waters", category: "Lake & Activities" },
  { src: "/images/booking/lake-activities/890311758.jpg", title: "Guests on a lake boat ride", category: "Lake & Activities" },
  { src: "/images/booking/lake-activities/928555128.jpg", title: "Aerial river & boat view", category: "Lake & Activities" },
  { src: "/images/booking/nature/919982007.jpg", title: "Coconut palms along the river", category: "Lake & Activities" },
  { src: "/images/booking/nature/928555119.jpg", title: "Still water & palm reflection", category: "Lake & Activities" },

  // Wildlife & Safari
  { src: "/images/booking/wildlife/928555582.jpg", title: "Leopard in the wild", category: "Wildlife & Safari" },
  { src: "/images/booking/wildlife/928556288.jpg", title: "Elephants by the waterhole", category: "Wildlife & Safari" },
  { src: "/images/booking/wildlife/928556129.jpg", title: "Flamingos in Bundala", category: "Wildlife & Safari" },
  { src: "/images/booking/wildlife/928556127.jpg", title: "White bird in flight", category: "Wildlife & Safari" },
  { src: "/images/booking/wildlife/928556128.jpg", title: "Colorful birdlife", category: "Wildlife & Safari" },

  // Rooms & Cabanas
  { src: "/images/booking/rooms/930605398.jpg", title: "King bedroom with timber ceiling", category: "Rooms & Cabanas" },
  { src: "/images/booking/rooms/930605408.jpg", title: "A-frame loft bedroom", category: "Rooms & Cabanas" },
  { src: "/images/booking/rooms/930605422.jpg", title: "Family room with TV & seating", category: "Rooms & Cabanas" },
  { src: "/images/booking/rooms/930605430.jpg", title: "Bedroom with lounge sofa", category: "Rooms & Cabanas" },
  { src: "/images/booking/rooms/930605412.jpg", title: "Living & dining corner", category: "Rooms & Cabanas" },
  { src: "/images/booking/bathroom/928555125.jpg", title: "Natural wood & plant shower", category: "Rooms & Cabanas" },

  // Family Room Cabana
  ...Array.from({ length: 7 }, (_, i) => ({
    src: `/images/family-rooms/a-frame-cabana-family-room/${i + 1}.jpg`,
    title: `A-Frame Cabana Family Room — View ${i + 1}`,
    category: "Rooms & Cabanas" as const,
  })),
  // Cottage Upstairs
  ...Array.from({ length: 5 }, (_, i) => ({
    src: `/images/double-rooms/cottage-upstairs-room/${i + 1}.jpg`,
    title: `Cottage Upstairs Room — View ${i + 1}`,
    category: "Rooms & Cabanas" as const,
  })),
  // Cottage Downstairs
  ...Array.from({ length: 8 }, (_, i) => ({
    src: `/images/double-rooms/cottage-downstairs-room/${i + 1}.jpg`,
    title: `Cottage Downstairs Room — View ${i + 1}`,
    category: "Rooms & Cabanas" as const,
  })),
  // A-Frame Double
  ...Array.from({ length: 4 }, (_, i) => ({
    src: `/images/double-rooms/a-frame-cabana-double-room/${i + 1}.jpg`,
    title: `A-Frame Cabana Double Room — View ${i + 1}`,
    category: "Rooms & Cabanas" as const,
  })),
];
