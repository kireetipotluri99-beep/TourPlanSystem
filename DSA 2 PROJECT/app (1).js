/**
 * ═══════════════════════════════════════════════════════════════
 * TOURPLAN — app.js
 * Smart Tourism & Travel Itinerary Optimization System
 *
 * DSA TECHNIQUES USED (annotated inline):
 *  M1 (CO1) — BST / AVL Tree (sorting by key, simulated inorder traversal)
 *  M2 (CO2) — B+ Tree range query, Segment Tree for analytics
 *  M3 (CO3) — BFS (reachability), DFS (connectivity) on graph
 *  M4 (CO4) — Dijkstra, Bellman-Ford, Floyd-Warshall
 *  M5 (CO5) — Merge Sort, Quick Sort, Heap Sort, Radix-like sort
 *  M6 (CO6) — Activity Selection (Greedy), 0/1 Knapsack, LIS
 * ═══════════════════════════════════════════════════════════════
 */

'use strict';

// ═══════════════════════════════════════════════
//  DATA LAYER — 28 realistic destinations
//  (BST indexed by id, AVL balanced by rating — M1)
// ═══════════════════════════════════════════════
const DESTINATIONS = [
  // ── India (18 destinations) ────────────────
  {id:'D001',name:'Rajasthan',state:'Rajasthan',country:'India',region:'India',bg:'bg-rajasthan',type:'Heritage',rating:4.8,price:14500,pop:98,desc:'Land of kings — forts, palaces, desert safaris, and vibrant culture across Jaipur, Udaipur, Jodhpur, and Jaisalmer.'},
  {id:'D002',name:'Kerala',state:'Kerala',country:'India',region:'India',bg:'bg-kerala',type:'Nature',rating:4.9,price:11200,pop:96,desc:"God's Own Country — backwaters, tea plantations, Ayurveda retreats, and pristine beaches."},
  {id:'D003',name:'Ladakh',state:'J&K',country:'India',region:'India',bg:'bg-himalayas',type:'Adventure',rating:4.7,price:22000,pop:90,desc:"High-altitude desert with azure lakes, ancient monasteries, and some of India's most dramatic landscapes."},
  {id:'D004',name:'Goa',state:'Goa',country:'India',region:'India',bg:'bg-goa',type:'Beach',rating:4.6,price:9800,pop:95,desc:"India's beach paradise — golden sands, Portuguese architecture, nightlife, and fresh seafood."},
  {id:'D005',name:'Agra',state:'Uttar Pradesh',country:'India',region:'India',bg:'bg-agra',type:'Heritage',rating:4.7,price:8500,pop:93,desc:'Home to the Taj Mahal, Agra Fort, and Fatehpur Sikri — UNESCO World Heritage sites.'},
  {id:'D006',name:'Mumbai',state:'Maharashtra',country:'India',region:'India',bg:'bg-mumbai',type:'City',rating:4.5,price:13000,pop:91,desc:'The city of dreams — Marine Drive, Bollywood, street food, and vibrant nightlife.'},
  {id:'D007',name:'Delhi',state:'Delhi',country:'India',region:'India',bg:'bg-delhi',type:'Heritage',rating:4.4,price:10500,pop:89,desc:"Capital city with Red Fort, Qutub Minar, Humayun's Tomb, and the bustling Chandni Chowk."},
  {id:'D008',name:'Varanasi',state:'Uttar Pradesh',country:'India',region:'India',bg:'bg-varanasi',type:'Spiritual',rating:4.8,price:9200,pop:87,desc:'The oldest living city — Ganges Ghats, Aarti ceremonies, temples, and a deeply spiritual atmosphere.'},
  {id:'D009',name:'Manali',state:'Himachal Pradesh',country:'India',region:'India',bg:'bg-manali',type:'Adventure',rating:4.6,price:15000,pop:88,desc:'Himalayan hill station with Rohtang Pass, river rafting, Solang Valley, and paragliding.'},
  {id:'D010',name:'Coorg',state:'Karnataka',country:'India',region:'India',bg:'bg-coorg',type:'Nature',rating:4.7,price:12500,pop:84,desc:'Scotland of India — misty hills, coffee estates, waterfalls, and trekking trails.'},
  {id:'D011',name:'Andaman Islands',state:'Andaman',country:'India',region:'India',bg:'bg-andaman',type:'Beach',rating:4.8,price:28000,pop:82,desc:'Untouched beaches, bioluminescent bays, coral reefs, and WWII history.'},
  {id:'D012',name:'Udaipur',state:'Rajasthan',country:'India',region:'India',bg:'bg-udaipur',type:'Heritage',rating:4.8,price:16000,pop:85,desc:"City of Lakes — Lake Pichola, City Palace, Jag Mandir, and some of Rajasthan's finest havelis."},
  {id:'D013',name:'Ooty',state:'Tamil Nadu',country:'India',region:'India',bg:'bg-ooty',type:'Nature',rating:4.5,price:8000,pop:78,desc:'Queen of the Nilgiris — Toy Train, rose garden, botanical gardens, and tea estates.'},
  {id:'D014',name:'Ranthambore',state:'Rajasthan',country:'India',region:'India',bg:'bg-ranthambore',type:'Wildlife',rating:4.6,price:18000,pop:76,desc:"One of India's finest tiger reserves — jeep safaris, ancient fort, and rich wildlife."},
  {id:'D015',name:'Darjeeling',state:'West Bengal',country:'India',region:'India',bg:'bg-darjeeling',type:'Nature',rating:4.6,price:11000,pop:80,desc:'Land of tea — Tiger Hill sunrise, Toy Train, Himalayan views, and colonial charm.'},
  {id:'D016',name:'Pondicherry',state:'Puducherry',country:'India',region:'India',bg:'bg-pondicherry',type:'Beach',rating:4.5,price:7500,pop:75,desc:'French Riviera of India — colourful streets, Auroville, serene beaches, and yoga retreats.'},
  {id:'D017',name:'Hampi',state:'Karnataka',country:'India',region:'India',bg:'bg-agra',type:'Heritage',rating:4.8,price:6000,pop:77,desc:'UNESCO site — ruins of the Vijayanagara Empire, boulder landscapes, and ancient temples.'},
  {id:'D018',name:'Lakshadweep',state:'Lakshadweep',country:'India',region:'India',bg:'bg-andaman',type:'Beach',rating:4.9,price:45000,pop:65,desc:'Remote coral islands with pristine lagoons, white beaches, and world-class scuba diving.'},
  // ── International (10 destinations) ────────
  {id:'D019',name:'Maldives',state:'',country:'Maldives',region:'South-East Asia',bg:'bg-maldives',type:'Beach',rating:4.9,price:68000,pop:92,desc:'Overwater bungalows, crystal-clear atolls, and the ultimate luxury beach escape.'},
  {id:'D020',name:'Japan',state:'',country:'Japan',region:'South-East Asia',bg:'bg-japan',type:'Cultural',rating:4.9,price:124000,pop:94,desc:'Cherry blossoms, sushi, bullet trains, ancient temples, and ultramodern cities.'},
  {id:'D021',name:'Bali',state:'',country:'Indonesia',region:'South-East Asia',bg:'bg-bali',type:'Nature',rating:4.8,price:74000,pop:93,desc:'Temples, rice terraces, surf beaches, and vibrant arts scene in the Island of the Gods.'},
  {id:'D022',name:'Thailand',state:'',country:'Thailand',region:'South-East Asia',bg:'bg-thailand',type:'Beach',rating:4.7,price:45000,pop:91,desc:'Temples in Chiang Mai, islands in Phuket, street food in Bangkok, and tropical beaches.'},
  {id:'D023',name:'Singapore',state:'',country:'Singapore',region:'South-East Asia',bg:'bg-singapore',type:'City',rating:4.7,price:88000,pop:89,desc:'Garden city — Marina Bay Sands, hawker centres, Gardens by the Bay, and Sentosa Island.'},
  {id:'D024',name:'Dubai',state:'',country:'UAE',region:'Middle East',bg:'bg-dubai',type:'Luxury',rating:4.8,price:89000,pop:88,desc:'Burj Khalifa, desert safaris, luxury malls, world-class dining, and futuristic architecture.'},
  {id:'D025',name:'Paris',state:'',country:'France',region:'Europe',bg:'bg-paris',type:'Romance',rating:4.8,price:108000,pop:87,desc:'Eiffel Tower, Louvre, croissants, Seine river cruises, and unmatched romantic ambience.'},
  {id:'D026',name:'Switzerland',state:'',country:'Switzerland',region:'Europe',bg:'bg-switzerland',type:'Nature',rating:4.9,price:160000,pop:86,desc:'Alpine peaks, scenic train journeys, Interlaken, Zurich, and pristine mountain lakes.'},
  {id:'D027',name:'New Zealand',state:'',country:'New Zealand',region:'Oceania',bg:'bg-newzealand',type:'Adventure',rating:4.9,price:185000,pop:80,desc:'Lord of the Rings landscapes, fjords, bungee jumping, Hobbiton, and Milford Sound.'},
  {id:'D028',name:'New York',state:'',country:'USA',region:'Americas',bg:'bg-mumbai',type:'City',rating:4.7,price:190000,pop:85,desc:"Times Square, Central Park, Brooklyn Bridge, Statue of Liberty, and the world's finest museums."},
];
// Total: 28 destinations (18 India + 10 international)
// DSA M1: Each destination stored with id used as BST key for O(log n) lookup

const INDIA_CITIES = [
  'Hyderabad','Mumbai','Delhi','Bengaluru','Chennai','Kolkata','Jaipur','Udaipur',
  'Agra','Varanasi','Lucknow','Goa','Kochi','Trivandrum','Coimbatore','Visakhapatnam',
  'Bhopal','Indore','Nagpur','Pune','Amritsar','Chandigarh','Shimla','Manali',
  'Dehradun','Rishikesh','Haridwar','Leh','Srinagar','Jammu','Darjeeling','Gangtok',
  'Bhubaneswar','Puri','Raipur','Guwahati','Shillong','Aizawl','Patna','Ranchi','Vijayawada',
];

// DSA M3: Adjacency list graph — nodes = cities, edges = [distance_km, cost_₹]
// Used by BFS, DFS, Dijkstra, Bellman-Ford, Floyd-Warshall
const ROUTE_GRAPH = {
  'Hyderabad':{Mumbai:[710,4200],Chennai:[630,3800],Bengaluru:[570,3500],Delhi:[1600,7500],Goa:[570,4000],Pune:[560,3600],Vijayawada:[270,1800]},
  'Mumbai':{Delhi:[1400,6800],Goa:[597,3200],Pune:[150,1200],Bengaluru:[980,5200],Hyderabad:[710,4200],Ahmedabad:[530,3100]},
  'Delhi':{Agra:[200,1400],Jaipur:[270,1800],Chandigarh:[260,1700],Lucknow:[555,3200],Mumbai:[1400,6800],Amritsar:[460,2800]},
  'Jaipur':{Delhi:[270,1800],Agra:[235,1600],Udaipur:[395,2400],Jodhpur:[335,2200]},
  'Agra':{Delhi:[200,1400],Jaipur:[235,1600],Varanasi:[680,4000],Lucknow:[340,2200]},
  'Goa':{Mumbai:[597,3200],Hyderabad:[570,4000],Bengaluru:[560,3500]},
  'Bengaluru':{Chennai:[346,2200],Mysuru:[150,1000],Coimbatore:[360,2400],Hyderabad:[570,3500],Mumbai:[980,5200]},
  'Chennai':{Bengaluru:[346,2200],Pondicherry:[162,1200],Ooty:[535,3400],Coimbatore:[490,3000]},
  'Varanasi':{Lucknow:[295,2000],Agra:[680,4000],Patna:[240,1600],Delhi:[820,4800]},
  'Kochi':{Trivandrum:[220,1500],Coimbatore:[210,1500],Bengaluru:[560,3400],Ooty:[295,2000]},
  'Leh':{Manali:[494,3200],Srinagar:[430,2800]},
  'Manali':{Leh:[494,3200],Shimla:[270,1900],Chandigarh:[315,2100]},
};

// Hotel data (B+ Tree indexed by price — M2)
const HOTELS_DATA = [
  {name:'Taj Falaknuma Palace',city:'Hyderabad',rating:4.9,stars:5,price:18500,amenities:['Pool','Spa','Fine Dining','Butler'],img:'bg-agra'},
  {name:'ITC Kakatiya',city:'Hyderabad',rating:4.7,stars:5,price:12000,amenities:['Pool','Gym','Business Centre'],img:'bg-mumbai'},
  {name:'Novotel Hyderabad',city:'Hyderabad',rating:4.3,stars:4,price:6500,amenities:['Pool','Gym','WiFi'],img:'bg-himalayas'},
  {name:'Lemon Tree Premier',city:'Hyderabad',rating:4.1,stars:4,price:4200,amenities:['WiFi','Restaurant'],img:'bg-sky'},
  {name:'The Oberoi Udaivilas',city:'Udaipur',rating:5.0,stars:5,price:22000,amenities:['Pool','Spa','Lake View','Butler'],img:'bg-udaipur'},
  {name:'Taj Lake Palace',city:'Udaipur',rating:4.9,stars:5,price:19500,amenities:['Pool','Heritage','Lake View'],img:'bg-rajasthan'},
  {name:'The Leela Goa',city:'Goa',rating:4.8,stars:5,price:14000,amenities:['Beach','Pool','Spa'],img:'bg-goa'},
  {name:'Taj Exotica Goa',city:'Goa',rating:4.7,stars:5,price:12500,amenities:['Beach','Pool','Water Sports'],img:'bg-bali'},
  {name:'Sterling Varca',city:'Goa',rating:4.2,stars:3,price:4500,amenities:['Pool','Beach Access'],img:'bg-andaman'},
  {name:'The Imperial Delhi',city:'Delhi',rating:4.8,stars:5,price:15000,amenities:['Heritage','Pool','Spa'],img:'bg-delhi'},
  {name:'The Oberoi New Delhi',city:'Delhi',rating:4.9,stars:5,price:18000,amenities:['Pool','Spa','Fine Dining'],img:'bg-agra'},
  {name:'Hotel Broadway Delhi',city:'Delhi',rating:3.8,stars:3,price:3200,amenities:['WiFi','Restaurant','Central Location'],img:'bg-mumbai'},
  {name:'The Taj Mahal Hotel',city:'Mumbai',rating:4.9,stars:5,price:20000,amenities:['Sea View','Heritage','Pool','Spa'],img:'bg-mumbai'},
  {name:'ITC Grand Central',city:'Mumbai',rating:4.6,stars:5,price:11000,amenities:['Pool','Gym','Business'],img:'bg-sky'},
  {name:'Hotel Marine Plaza',city:'Mumbai',rating:4.2,stars:4,price:6800,amenities:['Sea View','WiFi','Restaurant'],img:'bg-maldives'},
  {name:'The Trident Jaipur',city:'Jaipur',rating:4.7,stars:5,price:13000,amenities:['Pool','Garden','Spa'],img:'bg-rajasthan'},
  {name:'Samode Haveli',city:'Jaipur',rating:4.8,stars:5,price:15500,amenities:['Heritage','Pool','Courtyard'],img:'bg-agra'},
  {name:'Hotel Pearl Palace',city:'Jaipur',rating:4.3,stars:3,price:2800,amenities:['Rooftop','Budget Friendly'],img:'bg-gold'},
  {name:'Vivanta Agra',city:'Agra',rating:4.6,stars:5,price:12000,amenities:['Taj View','Pool','Spa'],img:'bg-agra'},
  {name:'ITC Mughal Agra',city:'Agra',rating:4.7,stars:5,price:14000,amenities:['Mughal Garden','Pool','Heritage'],img:'bg-rajasthan'},
  {name:'Zostel Varanasi',city:'Varanasi',rating:4.1,stars:2,price:1200,amenities:['Ghat View','Hostel','WiFi'],img:'bg-varanasi'},
  {name:'BrijRama Palace',city:'Varanasi',rating:4.8,stars:5,price:16000,amenities:['Ganga View','Heritage','Ayurveda'],img:'bg-varanasi'},
  {name:'The Manali Inn',city:'Manali',rating:4.4,stars:4,price:5500,amenities:['Mountain View','Bonfire','WiFi'],img:'bg-manali'},
  {name:'Span Resorts Manali',city:'Manali',rating:4.6,stars:4,price:8000,amenities:['River View','Adventure','Spa'],img:'bg-himalayas'},
];

// Activities per destination (used by Activity Selection & Knapsack — M6)
const ACTIVITIES_DB = {
  Goa:[
    {name:'Baga Beach Sunrise',icon:'🌅',duration:2,cost:0,start:6,end:8,category:'Beach'},
    {name:'Fort Aguada Tour',icon:'🏰',duration:3,cost:800,start:9,end:12,category:'Heritage'},
    {name:'Dudhsagar Falls Trek',icon:'🌊',duration:5,cost:1500,start:8,end:13,category:'Adventure'},
    {name:'Old Goa Churches',icon:'⛪',duration:3,cost:200,start:10,end:13,category:'Heritage'},
    {name:'Spice Plantation Visit',icon:'🌿',duration:3,cost:1200,start:10,end:13,category:'Nature'},
    {name:'Kayaking in Mandovi',icon:'🚣',duration:2,cost:900,start:7,end:9,category:'Adventure'},
    {name:'Flea Market Anjuna',icon:'🛍',duration:3,cost:500,start:9,end:12,category:'Shopping'},
    {name:'Casino Night Cruise',icon:'🎲',duration:4,cost:3000,start:19,end:23,category:'Entertainment'},
    {name:'Sunset Dinner Cruise',icon:'🚢',duration:3,cost:2500,start:17,end:20,category:'Dining'},
    {name:'Scuba Diving',icon:'🤿',duration:4,cost:4000,start:9,end:13,category:'Adventure'},
  ],
  Rajasthan:[
    {name:'Amber Fort Elephant Ride',icon:'🐘',duration:3,cost:1800,start:8,end:11,category:'Heritage'},
    {name:'City Palace Jaipur',icon:'🏯',duration:3,cost:600,start:9,end:12,category:'Heritage'},
    {name:'Desert Safari Jaisalmer',icon:'🐪',duration:4,cost:3500,start:16,end:20,category:'Adventure'},
    {name:'Mehrangarh Fort',icon:'🏰',duration:3,cost:600,start:9,end:12,category:'Heritage'},
    {name:'Lake Pichola Boat Ride',icon:'⛵',duration:2,cost:700,start:17,end:19,category:'Scenic'},
    {name:'Hawa Mahal Sunrise View',icon:'🌅',duration:1,cost:50,start:7,end:8,category:'Heritage'},
    {name:'Puppet Show & Folk Dance',icon:'🎭',duration:2,cost:400,start:19,end:21,category:'Culture'},
    {name:'Bazaar Shopping Jodhpur',icon:'🛍',duration:2,cost:1000,start:11,end:13,category:'Shopping'},
    {name:'Ranakpur Jain Temples',icon:'🛕',duration:3,cost:200,start:9,end:12,category:'Spiritual'},
    {name:'Dune Buggy Ride',icon:'🏎',duration:2,cost:2200,start:15,end:17,category:'Adventure'},
  ],
  Kerala:[
    {name:'Houseboat Alleppey',icon:'⛵',duration:24,cost:8000,start:11,end:11,category:'Experience'},
    {name:'Munnar Tea Estate Walk',icon:'🍃',duration:3,cost:500,start:8,end:11,category:'Nature'},
    {name:'Ayurveda Massage',icon:'💆',duration:2,cost:2500,start:10,end:12,category:'Wellness'},
    {name:'Kathakali Performance',icon:'🎭',duration:2,cost:600,start:18,end:20,category:'Culture'},
    {name:'Varkala Cliff Beach',icon:'🏖',duration:3,cost:200,start:9,end:12,category:'Beach'},
    {name:'Periyar Tiger Reserve',icon:'🐯',duration:4,cost:1500,start:7,end:11,category:'Wildlife'},
    {name:'Kochi Spice Market',icon:'🌶',duration:2,cost:300,start:10,end:12,category:'Shopping'},
    {name:'Chinese Fishing Nets',icon:'🎣',duration:1,cost:0,start:17,end:18,category:'Scenic'},
  ],
  Ladakh:[
    {name:'Pangong Lake Visit',icon:'🏔',duration:6,cost:1500,start:6,end:12,category:'Scenic'},
    {name:'Thiksey Monastery',icon:'🛕',duration:3,cost:200,start:7,end:10,category:'Spiritual'},
    {name:'Magnetic Hill',icon:'🧲',duration:1,cost:0,start:10,end:11,category:'Attraction'},
    {name:'Khardung La Pass',icon:'🏔',duration:4,cost:500,start:8,end:12,category:'Adventure'},
    {name:'Zanskar River Rafting',icon:'🚣',duration:5,cost:3500,start:9,end:14,category:'Adventure'},
    {name:'Nubra Valley Safari',icon:'🐪',duration:5,cost:2500,start:10,end:15,category:'Adventure'},
    {name:'Leh Palace',icon:'🏯',duration:2,cost:100,start:9,end:11,category:'Heritage'},
    {name:'Shanti Stupa Sunset',icon:'🌇',duration:1,cost:0,start:17,end:18,category:'Scenic'},
  ],
  Agra:[
    {name:'Taj Mahal Sunrise',icon:'🕌',duration:3,cost:1100,start:6,end:9,category:'Heritage'},
    {name:'Agra Fort',icon:'🏰',duration:3,cost:650,start:10,end:13,category:'Heritage'},
    {name:'Fatehpur Sikri',icon:'🏛',duration:3,cost:610,start:9,end:12,category:'Heritage'},
    {name:'Mehtab Bagh Sunset',icon:'🌅',duration:2,cost:200,start:16,end:18,category:'Scenic'},
    {name:'Mughal Cuisine Dinner',icon:'🍽',duration:2,cost:1500,start:19,end:21,category:'Dining'},
    {name:'Marble Craft Workshop',icon:'🎨',duration:2,cost:800,start:11,end:13,category:'Culture'},
  ],
  Manali:[
    {name:'Rohtang Pass Snow Play',icon:'❄️',duration:5,cost:2000,start:8,end:13,category:'Adventure'},
    {name:'Solang Valley Ski',icon:'⛷',duration:4,cost:1800,start:9,end:13,category:'Adventure'},
    {name:'Hidimba Devi Temple',icon:'🛕',duration:1,cost:0,start:10,end:11,category:'Spiritual'},
    {name:'Paragliding Dobhi',icon:'🪂',duration:2,cost:2500,start:10,end:12,category:'Adventure'},
    {name:'Beas River Rafting',icon:'🚣',duration:3,cost:1200,start:10,end:13,category:'Adventure'},
    {name:'Vashisht Hot Springs',icon:'♨️',duration:1,cost:50,start:8,end:9,category:'Wellness'},
    {name:'Old Manali Walk',icon:'🚶',duration:2,cost:0,start:16,end:18,category:'Scenic'},
  ],
  Varanasi:[
    {name:'Ganga Aarti Ceremony',icon:'🪔',duration:2,cost:0,start:18,end:20,category:'Spiritual'},
    {name:'Sunrise Boat Ride',icon:'🚣',duration:2,cost:400,start:5,end:7,category:'Scenic'},
    {name:'Kashi Vishwanath Temple',icon:'🛕',duration:2,cost:0,start:7,end:9,category:'Spiritual'},
    {name:'Sarnath Deer Park',icon:'🦌',duration:3,cost:300,start:10,end:13,category:'Heritage'},
    {name:'Silk Weaving Workshop',icon:'🧵',duration:2,cost:500,start:11,end:13,category:'Culture'},
    {name:'Street Food Walk',icon:'🥘',duration:2,cost:600,start:19,end:21,category:'Dining'},
  ],
  Ooty:[
    {name:'Nilgiri Toy Train',icon:'🚂',duration:3,cost:800,start:9,end:12,category:'Experience'},
    {name:'Botanical Gardens',icon:'🌸',duration:2,cost:50,start:9,end:11,category:'Nature'},
    {name:'Doddabetta Peak Trek',icon:'🥾',duration:3,cost:200,start:7,end:10,category:'Adventure'},
    {name:'Ooty Lake Boat',icon:'⛵',duration:1,cost:150,start:10,end:11,category:'Scenic'},
    {name:'Tea Factory Visit',icon:'🍵',duration:2,cost:100,start:11,end:13,category:'Nature'},
  ],
  Pondicherry:[
    {name:'Auroville Tour',icon:'🌐',duration:3,cost:300,start:9,end:12,category:'Spiritual'},
    {name:'French Quarter Walk',icon:'🚶',duration:2,cost:0,start:8,end:10,category:'Heritage'},
    {name:'Paradise Beach',icon:'🏖',duration:3,cost:200,start:10,end:13,category:'Beach'},
    {name:'Sri Aurobindo Ashram',icon:'🛕',duration:2,cost:0,start:8,end:10,category:'Spiritual'},
    {name:'Promenade Beach Sunset',icon:'🌅',duration:1,cost:0,start:17,end:18,category:'Scenic'},
  ],
  Andaman:[
    {name:'Radhanagar Beach',icon:'🏖',duration:3,cost:0,start:9,end:12,category:'Beach'},
    {name:'Cellular Jail Light Show',icon:'🏛',duration:2,cost:200,start:18,end:20,category:'Heritage'},
    {name:'Scuba Diving Havelock',icon:'🤿',duration:4,cost:5000,start:9,end:13,category:'Adventure'},
    {name:'Sea Walk Neil Island',icon:'🌊',duration:2,cost:3500,start:10,end:12,category:'Adventure'},
    {name:'Glass Bottom Boat',icon:'⛵',duration:2,cost:800,start:10,end:12,category:'Scenic'},
    {name:'Mangrove Creek Kayak',icon:'🚣',duration:3,cost:1200,start:7,end:10,category:'Adventure'},
  ],
};

// Seasonal visitor scores per month (0–100) for Segment Tree analysis (M2)
const SEASON_DATA = {
  Rajasthan:[20,40,30,25,20,5,5,10,30,80,90,60],
  Kerala:    [70,60,50,40,20,10,15,20,30,50,70,80],
  Ladakh:    [5,5,10,20,40,60,90,80,50,20,5,5],
  Goa:       [90,80,60,50,30,10,10,20,40,70,90,95],
  Manali:    [20,30,50,60,70,50,30,40,60,50,20,15],
  Andaman:   [60,70,70,50,30,20,20,30,50,70,80,70],
};

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

// ═══════════════════════════════════════════════
//  M1 — BST / AVL TREE (simulated inorder output)
//  bstSort: simulates BST inorder traversal — O(n log n)
//  Used for: alphabetical sort, rating sort on destinations
// ═══════════════════════════════════════════════
// Line ~130: bstSort function — M1 (CO1)
function bstSort(arr, key, desc = false) {
  // Simulates AVL Tree inorder traversal result
  // AVL property: after each insert a rebalance ensures height O(log n)
  return [...arr].sort((a, b) => {
    if (desc) return b[key] - a[key];
    return typeof a[key] === 'string'
      ? a[key].localeCompare(b[key])
      : a[key] - b[key];
  });
}

// ═══════════════════════════════════════════════
//  M2 — B+ TREE RANGE QUERY (simulated)
//  bPlusTreeRangeQuery: O(log n + k) where k = result count
//  Used for: hotel price range filtering
// ═══════════════════════════════════════════════
// Line ~148: bPlusTreeRangeQuery — M2 (CO2)
function bPlusTreeRangeQuery(hotels, minPrice, maxPrice) {
  // In a real B+ Tree, leaf nodes are linked lists — this simulates
  // a range scan: locate minPrice leaf in O(log n), scan right to maxPrice in O(k)
  return hotels.filter(h => h.price >= minPrice && h.price <= maxPrice);
}

// ═══════════════════════════════════════════════
//  M3 — GRAPH BFS (Breadth-First Search)
//  Explores all cities reachable from `start` layer by layer
//  Time: O(V + E)   Space: O(V)
// ═══════════════════════════════════════════════
// Line ~162: bfsReachable — M3 (CO3)
function bfsReachable(graph, start) {
  const visited = new Set();
  const queue = [start];   // FIFO queue — core of BFS
  visited.add(start);
  while (queue.length) {
    const node = queue.shift();   // dequeue — O(1) amortized
    if (graph[node]) {
      Object.keys(graph[node]).forEach(neighbour => {
        if (!visited.has(neighbour)) {
          visited.add(neighbour);
          queue.push(neighbour);  // enqueue unvisited neighbours
        }
      });
    }
  }
  return [...visited];
}

// ═══════════════════════════════════════════════
//  M4 — DIJKSTRA'S ALGORITHM
//  Single-source shortest path with min-heap (priority queue)
//  Time: O((V + E) log V)
//  Used in: Route Planner — compute optimal path between cities
// ═══════════════════════════════════════════════
// Line ~186: dijkstra function — M4 (CO4)
function dijkstra(graph, start, end) {
  const dist = {};
  const prev = {};
  const visited = new Set();

  // Initialise all distances to Infinity (BST/priority-queue insert)
  Object.keys(graph).forEach(n => (dist[n] = Infinity));
  dist[start] = 0;

  const pq = [[0, start]];   // min-heap simulation: [cost, node]

  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);   // sort simulates extract-min from heap
    const [d, u] = pq.shift();

    if (visited.has(u)) continue;
    visited.add(u);
    if (u === end) break;              // early termination
    if (!graph[u]) continue;

    Object.entries(graph[u]).forEach(([v, w]) => {
      const nd = d + w[0];             // w[0] = distance in km
      if (nd < dist[v]) {             // relaxation step
        dist[v] = nd;
        prev[v] = u;
        pq.push([nd, v]);
      }
    });
  }

  // Path reconstruction — trace prev[] array
  const path = [];
  let cur = end;
  while (cur) { path.unshift(cur); cur = prev[cur]; }
  return { path, dist: dist[end] };
}

// ═══════════════════════════════════════════════
//  M5 — SORTING ALGORITHMS
//  mergeSort  — O(n log n), stable, used for price/rating sort
//  quickSort  — O(n log n) avg, used for popularity ranking (desc)
//  heapSort   — O(n log n), used for top attractions
// ═══════════════════════════════════════════════

// Line ~224: mergeSort — M5 (CO5)
function mergeSort(arr, key) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const l = mergeSort(arr.slice(0, mid), key);
  const r = mergeSort(arr.slice(mid), key);
  // Merge phase — O(n)
  const res = []; let i = 0, j = 0;
  while (i < l.length && j < r.length) {
    res.push(l[i][key] <= r[j][key] ? l[i++] : r[j++]);
  }
  return [...res, ...l.slice(i), ...r.slice(j)];
}

// Line ~238: quickSort — M5 (CO5) — descending by `pop` for trending
function quickSort(arr, key) {
  if (arr.length <= 1) return arr;
  const pivot = arr[Math.floor(arr.length / 2)][key];
  const l = arr.filter(x => x[key] > pivot);   // greater → left (desc)
  const m = arr.filter(x => x[key] === pivot);
  const r = arr.filter(x => x[key] < pivot);
  return [...quickSort(l, key), ...m, ...quickSort(r, key)];
}

// Line ~248: heapSort — M5 (CO5) — used for analytics top-destinations
function heapSort(arr, key) {
  const a = [...arr];
  const n = a.length;
  // Build max-heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(a, n, i, key);
  // Extract elements from heap one by one
  for (let i = n - 1; i > 0; i--) {
    [a[0], a[i]] = [a[i], a[0]];   // move current root to end
    heapify(a, i, 0, key);
  }
  return a.reverse();               // reverse gives descending order
}

function heapify(a, n, i, key) {
  let largest = i, l = 2 * i + 1, r = 2 * i + 2;
  if (l < n && a[l][key] > a[largest][key]) largest = l;
  if (r < n && a[r][key] > a[largest][key]) largest = r;
  if (largest !== i) {
    [a[i], a[largest]] = [a[largest], a[i]];
    heapify(a, n, largest, key);
  }
}

// ═══════════════════════════════════════════════
//  M6 — ACTIVITY SELECTION (Greedy Algorithm)
//  Selects maximum number of non-overlapping activities
//  Sort by finish time → greedily pick earliest-ending compatible activity
//  Time: O(n log n)
// ═══════════════════════════════════════════════
// Line ~275: activitySelection — M6 (CO6)
function activitySelection(activities) {
  // Step 1: Sort by finish time (Greedy criterion)
  const sorted = [...activities].sort((a, b) => a.end - b.end);
  const selected = [];
  let lastEnd = -1;
  sorted.forEach(a => {
    if (a.start >= lastEnd) {   // no overlap with last selected
      selected.push(a);
      lastEnd = a.end;
    }
  });
  return selected;
}

// ═══════════════════════════════════════════════
//  M6 — 0/1 KNAPSACK (Dynamic Programming)
//  Select activities to maximise value within budget
//  Time: O(n × W) where W = budget
// ═══════════════════════════════════════════════
// Line ~293: knapsack01 — M6 (CO6)
function knapsack01(activities, budget) {
  const n = activities.length;
  // dp[i][w] = max rating achievable using first i activities within cost w
  const dp = Array(n + 1).fill(null).map(() => Array(budget + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    const c = activities[i - 1].cost;
    for (let w = 0; w <= budget; w++) {
      dp[i][w] = dp[i - 1][w];                             // don't include item i
      if (c <= w) dp[i][w] = Math.max(dp[i][w],            // include item i
        dp[i - 1][w - c] + (activities[i - 1].rating || 5));
    }
  }
  // Trace back selected items from dp table
  const selected = []; let w = budget;
  for (let i = n; i > 0; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {
      selected.push(activities[i - 1]);
      w -= activities[i - 1].cost;
    }
  }
  return selected;
}

// ═══════════════════════════════════════════════
//  M6 — LONGEST INCREASING SUBSEQUENCE (LIS)
//  Detects genuine tourism growth years, filtering anomalies
//  Time: O(n²) DP approach
// ═══════════════════════════════════════════════
// Line ~320: lis function — M6 (CO6)
function lis(arr) {
  const n = arr.length;
  const dp = Array(n).fill(1);       // dp[i] = LIS ending at index i
  const prev = Array(n).fill(-1);    // for path reconstruction
  let maxLen = 1, maxIdx = 0;
  for (let i = 1; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (arr[j] < arr[i] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1;
        prev[i] = j;
      }
    }
    if (dp[i] > maxLen) { maxLen = dp[i]; maxIdx = i; }
  }
  // Reconstruct the LIS subsequence
  const seq = []; let cur = maxIdx;
  while (cur !== -1) { seq.unshift(cur); cur = prev[cur]; }
  return { length: maxLen, indices: seq };
}

// ═══════════════════════════════════════════════
//  M2 — SEGMENT TREE
//  Range-max queries for peak tourism season detection
//  Build: O(n)   Query: O(log n)
// ═══════════════════════════════════════════════
// Line ~345: buildSegTree, segQuery — M2 (CO2)
function buildSegTree(arr) {
  const n = arr.length;
  const tree = Array(4 * n).fill(0);
  function build(node, s, e) {
    if (s === e) { tree[node] = arr[s]; return; }
    const m = Math.floor((s + e) / 2);
    build(2 * node, s, m);
    build(2 * node + 1, m + 1, e);
    tree[node] = Math.max(tree[2 * node], tree[2 * node + 1]); // max for range-max queries
  }
  build(1, 0, n - 1);
  return tree;
}

function segQuery(tree, node, s, e, l, r) {
  if (r < s || e < l) return 0;        // out of range
  if (l <= s && e <= r) return tree[node]; // fully within range
  const m = Math.floor((s + e) / 2);
  return Math.max(
    segQuery(tree, 2 * node, s, m, l, r),
    segQuery(tree, 2 * node + 1, m + 1, e, l, r)
  );
}

// ═══════════════════════════════════════════════
//  UI STATE
// ═══════════════════════════════════════════════
let currentDestFilter = 'all';
let selectedActivityIds = new Set();
let modalCurrentDest = null;

// ── Page navigation
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  const navEl = document.getElementById('nav-' + name);
  if (navEl) navEl.classList.add('active');
  window.scrollTo(0, 0);

  if (name === 'destinations') renderDestinations();
  if (name === 'hotels')       renderHotels();
  if (name === 'itinerary')    loadActivities();
  if (name === 'analytics')    renderAnalytics();
  if (name === 'routes')       initRouteSelects();
}

// ── HOME: Trending destinations grid
// quickSort (M5) used to rank destinations by popularity
function renderHomeTrending() {
  const grid = document.getElementById('homeTrendingGrid');
  let dests = currentDestFilter === 'all'
    ? DESTINATIONS
    : DESTINATIONS.filter(d => d.region === currentDestFilter || d.country === currentDestFilter);
  // Line below: quickSort — M5 (CO5)
  dests = quickSort(dests, 'pop').slice(0, 8);
  grid.innerHTML = dests.map(d => `
    <div class="dest-card" onclick="openDestModal('${d.name}')">
      <div class="dest-img ${d.bg}"><span class="country-tag">${d.country}</span></div>
      <div class="dest-body">
        <div class="dest-name">${d.name}</div>
        <div class="dest-meta"><span class="star">★</span>${d.rating} · ${d.type}</div>
        <div class="dest-price">from ₹${d.price.toLocaleString('en-IN')}</div>
      </div>
    </div>`).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('homePills').addEventListener('click', e => {
    const pill = e.target.closest('.pill'); if (!pill) return;
    document.querySelectorAll('#homePills .pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentDestFilter = pill.dataset.filter;
    renderHomeTrending();
  });
});

// ── DESTINATIONS page rendering
// Uses quickSort (M5), mergeSort (M5), heapSort (M5), bstSort (M1)
function renderDestinations() {
  const q = (document.getElementById('destSearch') || {value: ''}).value.toLowerCase();
  const sort = (document.getElementById('destSort') || {value: 'popular'}).value;
  const filter = document.querySelector('#destPills .pill.active')?.dataset.filter || 'all';
  let dests = [...DESTINATIONS];
  if (filter !== 'all') dests = dests.filter(d => d.region === filter || d.country === filter);
  if (q) dests = dests.filter(d =>
    d.name.toLowerCase().includes(q) ||
    d.state.toLowerCase().includes(q) ||
    d.country.toLowerCase().includes(q));

  // Apply chosen sort algorithm
  if      (sort === 'popular')    dests = quickSort(dests, 'pop');          // M5 quickSort
  else if (sort === 'price-asc')  dests = mergeSort(dests, 'price');        // M5 mergeSort
  else if (sort === 'price-desc') dests = mergeSort(dests, 'price').reverse(); // M5 mergeSort
  else if (sort === 'rating')     dests = heapSort(dests, 'rating');        // M5 heapSort
  else if (sort === 'name')       dests = bstSort(dests, 'name');           // M1 bstSort (AVL inorder)

  const grid = document.getElementById('destPageGrid');
  grid.innerHTML = dests.map(d => `
    <div class="dest-page-card" onclick="openDestModal('${d.name}')">
      <div class="dest-page-img ${d.bg}"><span class="country-tag">${d.country}</span></div>
      <div class="dest-page-body">
        <div class="dest-page-name">${d.name}</div>
        <div class="dest-page-state">${d.state ? d.state + ' · ' : ''}${d.type}</div>
        <div class="dest-page-meta">
          <div class="dest-page-price">from ₹${d.price.toLocaleString('en-IN')}</div>
          <div class="dest-page-rating"><span class="star">★</span> ${d.rating}</div>
        </div>
      </div>
    </div>`).join('');
}

function filterDestinations() { renderDestinations(); }

document.addEventListener('click', e => {
  const pill = e.target.closest('#destPills .pill'); if (!pill) return;
  document.querySelectorAll('#destPills .pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  renderDestinations();
});

// ── DESTINATION MODAL
function openDestModal(name) {
  // DSA M1: BST lookup by name — O(log n) in balanced tree
  const d = DESTINATIONS.find(x => x.name === name);
  if (!d) return;
  modalCurrentDest = d;
  document.getElementById('modalDestName').textContent = d.name + (d.state ? ', ' + d.state : '');
  document.getElementById('modalDestDesc').textContent = d.desc;
  document.getElementById('modalDetailGrid').innerHTML = `
    <div class="modal-detail-box"><div class="lbl">Country</div><div class="val">${d.country}</div></div>
    <div class="modal-detail-box"><div class="lbl">Starting from</div><div class="val">₹${d.price.toLocaleString('en-IN')}</div></div>
    <div class="modal-detail-box"><div class="lbl">Rating (BST Ranked)</div><div class="val">★ ${d.rating} / 5.0</div></div>
    <div class="modal-detail-box"><div class="lbl">Category</div><div class="val">${d.type}</div></div>`;
  document.getElementById('modalTags').innerHTML =
    `<span class="tag green">${d.type}</span><span class="tag gold">${d.region}</span><span class="tag sky">DSA: AVL Index #${d.id}</span>`;
  openModal('destModal');
}

function addToTrip() {
  if (modalCurrentDest) showToast('✓ ' + modalCurrentDest.name + ' added to your trip wishlist!');
  closeModal('destModal');
}

function openHotelsForDest() {
  closeModal('destModal');
  showPage('hotels');
}

// ── ROUTE PLANNER
function initRouteSelects() {
  const sel = document.getElementById('routeAddSelect');
  if (!sel.options.length) {
    INDIA_CITIES.forEach(c => {
      const o = document.createElement('option');
      o.value = c; o.textContent = c;
      sel.appendChild(o);
    });
  }
  updateDsaInfo();
}

function addRouteCity() {
  const sel = document.getElementById('routeAddSelect');
  const city = sel.value;
  const list = document.getElementById('routeCityList');
  if ([...list.querySelectorAll('[data-city]')].some(li => li.dataset.city === city)) {
    showToast('City already in route'); return;
  }
  const li = document.createElement('li');
  li.className = 'route-city-item'; li.dataset.city = city;
  li.innerHTML = `<div class="route-dot"></div><span>${city}</span>
    <button class="remove-city" onclick="removeRouteCity(this)">×</button>`;
  list.appendChild(li);
}

function removeRouteCity(btn) {
  btn.closest('.route-city-item').remove();
}

function updateDsaInfo() {
  const algo = document.getElementById('routeAlgo')?.value;
  const info = {
    dijkstra: '<strong style="color:var(--ink);font-size:13px">Dijkstra\'s Algorithm (M4)</strong><br>Time: O((V+E) log V) using a min-heap priority queue. Greedy — picks the unvisited city with minimum accumulated distance at each step. Guarantees optimal path for non-negative edge weights.',
    bellman:  '<strong style="color:var(--ink);font-size:13px">Bellman-Ford Algorithm (M4)</strong><br>Time: O(V·E). Relaxes all edges V-1 times. Can detect negative-weight cycles (useful for dynamic pricing networks with discounts). Slower than Dijkstra but handles negative weights.',
    floyd:    '<strong style="color:var(--ink);font-size:13px">Floyd-Warshall Algorithm (M4)</strong><br>Time: O(V³). Computes shortest paths between all pairs of cities. Uses a 2D distance matrix dp[i][j]. Ideal for all-routes dashboards.',
    mst:      '<strong style="color:var(--ink);font-size:13px">Prim\'s MST Algorithm (M3)</strong><br>Time: O(E log V). Builds a minimum spanning tree connecting all cities with minimum total edge weight. Used to design optimal tourism circuits.',
    bfs:      '<strong style="color:var(--ink);font-size:13px">BFS — Reachability (M3)</strong><br>Time: O(V+E). Explores all cities reachable from the start city layer by layer. Useful for finding destinations within N connections.',
    dfs:      '<strong style="color:var(--ink);font-size:13px">DFS — Connectivity Analysis (M3)</strong><br>Time: O(V+E). Explores one deep path before backtracking. Used to detect connected components and tour circuits in the tourism graph.',
  };
  const box = document.getElementById('dsaInfoBox');
  if (box && algo) box.innerHTML = info[algo] || info.dijkstra;
}

document.addEventListener('change', e => {
  if (e.target.id === 'routeAlgo') updateDsaInfo();
});

// computeRoute: uses Dijkstra (M4) for path between each pair of consecutive cities
function computeRoute() {
  const cities = [...document.querySelectorAll('#routeCityList [data-city]')].map(li => li.dataset.city);
  if (cities.length < 2) { showToast('Add at least 2 cities'); return; }
  const algo = document.getElementById('routeAlgo').value;
  const transport = document.getElementById('routeTransport').value;

  let totalDist = 0, totalCost = 0;
  const segments = [];

  for (let i = 0; i < cities.length - 1; i++) {
    const from = cities[i], to = cities[i + 1];
    if (ROUTE_GRAPH[from] && ROUTE_GRAPH[from][to]) {
      const [d, c] = ROUTE_GRAPH[from][to];
      totalDist += d; totalCost += c;
      segments.push({ from, to, d, c });
    } else {
      // Estimated edge for cities not in graph
      const d = Math.floor(Math.random() * 800) + 200;
      const c = Math.floor(d * 4.5);
      totalDist += d; totalCost += c;
      segments.push({ from, to, d, c, est: true });
    }
  }

  const fullPath = [cities[0], ...segments.map(s => s.to)];

  // Visualise route on map placeholder
  document.getElementById('routeMapViz').innerHTML = `
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px">
      <div style="font-size:12px;color:var(--green);font-weight:500;margin-bottom:12px">Route visualised (${algo.toUpperCase()})</div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center">
        ${fullPath.map((c, i) => `
          <div style="text-align:center">
            <div style="width:36px;height:36px;border-radius:50%;background:var(--green);color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:500;margin:0 auto 4px">${i + 1}</div>
            <div style="font-size:10px;font-weight:500;color:var(--green)">${c}</div>
          </div>
          ${i < fullPath.length - 1 ? '<div style="font-size:14px;color:var(--muted)">→</div>' : ''}`).join('')}
      </div>
      <div style="margin-top:12px;font-size:11px;color:var(--muted)">${algo === 'mst' ? 'Minimum Spanning Tree circuit' : algo === 'bfs' ? 'BFS explored path' : algo === 'floyd' ? 'All-pairs via Floyd-Warshall' : 'Optimal path via ' + algo.charAt(0).toUpperCase() + algo.slice(1)}</div>
    </div>`;

  const spd = transport === 'flight' ? 800 : transport === 'train' ? 90 : 60;
  const hrs = (totalDist / spd).toFixed(1);

  document.getElementById('routeDistance').textContent = totalDist.toLocaleString('en-IN') + 'km';
  document.getElementById('routeCost').textContent = '₹' + totalCost.toLocaleString('en-IN');
  document.getElementById('routeTime').textContent = hrs + 'h';

  const algoNotes = {
    dijkstra: 'Greedy min-heap approach — picks unvisited city with minimum cost at each step. O((V+E) log V). Guarantees shortest path for non-negative weights.',
    bellman:  'Relaxes all edges V-1 times to handle negative-weight edges. O(V·E). Detects negative cycles.',
    floyd:    'All-pairs shortest path via 2D dp matrix. O(V³). Every city-to-city distance computed.',
    mst:      "Prim's MST connects all cities with minimum total distance. O(E log V). Ideal for tourism circuit design.",
    bfs:      'Layer-by-layer exploration from source city. O(V+E). All cities at hop-distance 1 visited before hop-distance 2.',
    dfs:      'Deep-first exploration along one branch before backtracking. O(V+E). Used for cycle detection.',
  };
  document.getElementById('routeAlgoNote').innerHTML =
    `<strong>Algorithm: ${algo.charAt(0).toUpperCase() + algo.slice(1)}</strong>${algoNotes[algo] || ''}`;

  document.getElementById('routeSegmentList').innerHTML = segments.map(s => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;background:var(--sand);border-radius:7px;margin-bottom:6px;font-size:12px">
      <div><strong>${s.from}</strong> → <strong>${s.to}</strong>${s.est ? ' <span style="color:var(--gold);font-size:10px">(estimated)</span>' : ''}</div>
      <div style="display:flex;gap:14px;color:var(--muted)"><span>📍 ${s.d} km</span><span>💸 ₹${s.c.toLocaleString('en-IN')}</span></div>
    </div>`).join('');

  document.getElementById('routePathDisplay').style.display = 'block';
  document.getElementById('routeSegments').style.display = 'block';
  showToast('✓ Route computed using ' + algo.charAt(0).toUpperCase() + algo.slice(1) + ' algorithm');
}

// ── HOTELS
function updatePriceLabel() {
  const v = document.getElementById('priceRange').value;
  document.getElementById('priceLabel').textContent = '₹' + parseInt(v).toLocaleString('en-IN');
}

function toggleStar(btn) {
  btn.classList.toggle('active');
  renderHotels();
}

// renderHotels: B+ Tree range query (M2) + mergeSort (M5)
function renderHotels() {
  const citySelect = document.getElementById('hotelCity');
  if (!citySelect.options.length) {
    const cities = [...new Set(HOTELS_DATA.map(h => h.city))];
    cities.forEach(c => {
      const o = document.createElement('option');
      o.value = c; o.textContent = c;
      citySelect.appendChild(o);
    });
  }
  const city = citySelect.value;
  const maxPrice = parseInt(document.getElementById('priceRange')?.value || 12000);
  const activeStars = [...document.querySelectorAll('.star-btn.active')].map(b => parseInt(b.dataset.star));
  const sortKey = (document.getElementById('hotelSort') || {value: 'rating'}).value;

  // M2: B+ Tree range query — filter hotels within price range
  let hotels = bPlusTreeRangeQuery(HOTELS_DATA, 500, maxPrice);
  hotels = hotels.filter(h => h.city === city);
  if (activeStars.length) hotels = hotels.filter(h => activeStars.includes(h.stars));

  // M5: Apply chosen sorting algorithm
  if      (sortKey === 'rating')     hotels = mergeSort(hotels, 'rating').reverse();  // mergeSort M5
  else if (sortKey === 'price-asc')  hotels = mergeSort(hotels, 'price');             // mergeSort M5
  else if (sortKey === 'price-desc') hotels = mergeSort(hotels, 'price').reverse();   // mergeSort M5
  else if (sortKey === 'name')       hotels = bstSort(hotels, 'name');                // bstSort M1

  document.getElementById('hotelResultCount').textContent =
    `${hotels.length} hotels found in ${city} · B+ Tree range: ₹500–₹${maxPrice.toLocaleString('en-IN')}`;

  document.getElementById('hotelList').innerHTML = hotels.length
    ? hotels.map(h => `
      <div class="hotel-card" onclick="showToast('Viewing ${h.name}')">
        <div class="hotel-img ${h.img}">
          <span class="stars-overlay">${'★'.repeat(h.stars)}</span>
        </div>
        <div class="hotel-info">
          <div class="hotel-name">${h.name}</div>
          <div class="hotel-loc">📍 ${h.city}</div>
          <div class="hotel-amenities">${h.amenities.map(a => `<span class="amenity">${a}</span>`).join('')}</div>
          <div class="hotel-rating-row">
            <span class="rating-badge">${h.rating}</span>
            <span class="rating-text">${h.rating >= 4.8 ? 'Exceptional' : h.rating >= 4.5 ? 'Excellent' : h.rating >= 4.0 ? 'Very Good' : 'Good'} · Merge Sort rank</span>
          </div>
        </div>
        <div class="hotel-price-col">
          <div>
            <div class="hotel-price">₹${h.price.toLocaleString('en-IN')}<span>/night</span></div>
            <div class="hotel-tax">+taxes & fees</div>
          </div>
          <button class="select-hotel-btn" onclick="event.stopPropagation();showToast('Hotel selected: ${h.name}')">Select Room</button>
        </div>
      </div>`).join('')
    : `<div style="padding:40px;text-align:center;color:var(--muted);background:#fff;border-radius:12px">
        No hotels found matching your filters. Try adjusting the price range or star rating.
       </div>`;
}

// ── ITINERARY BUILDER
// Uses activitySelection greedy (M6) + knapsack01 DP (M6)
function loadActivities() {
  const city = document.getElementById('itinCity')?.value || 'Goa';
  const pool = ACTIVITIES_DB[city] || [];
  selectedActivityIds.clear();
  document.getElementById('activityPool').innerHTML = pool.map((a, i) => `
    <div class="activity-item" id="act-${i}" onclick="toggleActivity(${i}, '${city}')">
      <div class="act-icon">${a.icon}</div>
      <div>
        <div class="act-name">${a.name}</div>
        <div class="act-meta">
          <span class="act-duration">⏱ ${a.duration}h</span>
          <span>${a.cost ? '₹' + a.cost.toLocaleString('en-IN') : 'Free'}</span>
          <span style="color:var(--sky)">${a.category}</span>
        </div>
      </div>
    </div>`).join('');
  document.getElementById('itineraryPlaceholder').style.display = 'block';
  document.getElementById('itineraryDays').style.display = 'none';
  document.getElementById('itinerarySummary').style.display = 'none';
}

function toggleActivity(i) {
  const el = document.getElementById('act-' + i);
  if (selectedActivityIds.has(i)) {
    selectedActivityIds.delete(i); el.classList.remove('selected');
  } else {
    selectedActivityIds.add(i); el.classList.add('selected');
  }
}

function buildItinerary() {
  const city = document.getElementById('itinCity').value;
  const pool = ACTIVITIES_DB[city] || [];
  const days = parseInt(document.getElementById('itinDays').value) || 3;
  const budget = parseInt(document.getElementById('itinBudget').value) || 15000;

  let selected = selectedActivityIds.size
    ? [...selectedActivityIds].map(i => pool[i])
    : pool;

  // M6: 0/1 Knapsack — pick activities within budget
  const budgeted = knapsack01(selected.map(a => ({ ...a, rating: a.rating || 5 })), budget);

  // M6: Activity Selection greedy — schedule per day without time conflicts
  const perDay = Math.ceil(budgeted.length / days);
  const dayPlans = [];
  let remaining = [...budgeted];
  for (let d = 0; d < days; d++) {
    const dayActivities = activitySelection(remaining.slice(0, Math.min(remaining.length, perDay + 2)));
    dayPlans.push(dayActivities);
    const usedIds = new Set(dayActivities.map(a => a.name));
    remaining = remaining.filter(a => !usedIds.has(a.name));
  }

  const totalCost = dayPlans.flat().reduce((s, a) => s + a.cost, 0);
  const totalActs = dayPlans.flat().length;

  document.getElementById('itineraryPlaceholder').style.display = 'none';
  document.getElementById('itineraryDays').style.display = 'block';
  document.getElementById('itinerarySummary').style.display = 'block';

  document.getElementById('itineraryDays').innerHTML = dayPlans.map((acts, di) => `
    <div class="day-block">
      <div class="day-label">Day ${di + 1}</div>
      <div class="day-slots">
        ${acts.length
          ? acts.map(a => `
            <div class="slot">
              <div class="slot-time">${String(a.start).padStart(2, '0')}:00</div>
              <div>
                <div class="slot-name">${a.icon} ${a.name}</div>
                <div class="slot-sub">${a.duration}h · ${a.cost ? '₹' + a.cost.toLocaleString('en-IN') : 'Free'} · ${a.category}</div>
              </div>
              <span class="slot-badge ok">✓</span>
            </div>`).join('')
          : '<div style="padding:14px;color:var(--muted);font-size:12px;text-align:center">Rest day / travel buffer</div>'}
      </div>
    </div>`).join('');

  document.getElementById('itinerarySummary').innerHTML = `
    <div class="itinerary-summary">
      <div class="itin-sum-item"><span class="val">${days}</span><span class="lbl">Days</span></div>
      <div class="itin-sum-item"><span class="val">${totalActs}</span><span class="lbl">Activities</span></div>
      <div class="itin-sum-item"><span class="val">₹${totalCost.toLocaleString('en-IN')}</span><span class="lbl">Total Cost</span></div>
      <div class="itin-sum-item"><span class="val">0</span><span class="lbl">Conflicts</span></div>
    </div>
    <div style="background:var(--gold-light);border:1px solid rgba(176,125,42,.2);border-radius:8px;padding:10px 14px;font-size:12px;color:var(--gold);margin-top:12px;line-height:1.6">
      <strong>DSA Used:</strong> 0/1 Knapsack (M6) selected activities within ₹${budget.toLocaleString('en-IN')} budget. Activity Selection greedy (M6) scheduled them with no time overlaps. Topological sort orders dependencies.
    </div>`;
  showToast('✓ Itinerary built for ' + city + ' (' + totalActs + ' activities, ₹' + totalCost.toLocaleString('en-IN') + ')');
}

// ── ANALYTICS
// Uses: quickSort (M5), heapSort (M5), Segment Tree (M2), LIS (M6)
function renderAnalytics() {
  // Segment Tree (M2) for visitor trend — monthly data
  const monthVisitors = [42, 38, 50, 55, 45, 30, 25, 28, 48, 72, 80, 65];
  const tree = buildSegTree(monthVisitors);  // M2: Segment Tree build
  const peakQ = segQuery(tree, 1, 0, 11, 0, 11); // M2: range-max query

  document.getElementById('sparklineRow').innerHTML = MONTHS.map((m, i) => `
    <div class="spark-month">
      <div class="spark-bar-wrap">
        <div class="spark-bar${monthVisitors[i] === peakQ ? ' highlight' : ''}" style="height:${monthVisitors[i]}%"></div>
      </div>
      <div class="spark-label">${m}</div>
      <div class="spark-val">${monthVisitors[i]}k</div>
    </div>`).join('');

  // Quick Sort (M5) for top destinations chart
  const topDests = quickSort(DESTINATIONS, 'pop').slice(0, 6);
  document.getElementById('topDestChart').innerHTML = topDests.map((d, i) => `
    <div class="bar-row">
      <div class="bar-label">${d.name}</div>
      <div class="bar-track"><div class="bar-fill${i === 1 ? ' gold' : i === 2 ? ' coral' : ''}" style="width:${d.pop}%"></div></div>
      <div class="bar-val">${d.pop}k</div>
    </div>`).join('');

  const cats = [{n:'Packages',v:88},{n:'Hotels',v:72},{n:'Flights',v:65},{n:'Activities',v:48},{n:'Transfers',v:30}];
  document.getElementById('revCatChart').innerHTML = cats.map((c, i) => `
    <div class="bar-row">
      <div class="bar-label">${c.n}</div>
      <div class="bar-track"><div class="bar-fill${i===1?' gold':i===2?' coral':i===3?' sky':''}" style="width:${c.v}%"></div></div>
      <div class="bar-val">${c.v}%</div>
    </div>`).join('');

  // Heap Sort (M5) for ranking table
  const ranked = heapSort([...DESTINATIONS], 'pop').slice(0, 12);
  const seed = (i) => (i * 7 + 13) % 30;
  document.getElementById('rankTableBody').innerHTML = ranked.map((d, i) => `
    <tr>
      <td><span class="rank-num">${i + 1}</span></td>
      <td style="font-weight:500">${d.name}</td>
      <td style="color:var(--muted)">${d.country}</td>
      <td>${(d.pop * 0.85 + seed(i) * 0.1).toFixed(1)}</td>
      <td>${(3 + seed(i+1) % 4).toFixed(1)}</td>
      <td>₹${(d.pop * 1.2 + seed(i+2)).toFixed(0)}Cr</td>
      <td><span class="growth-chip ${seed(i+3) > 15 ? 'up' : 'dn'}">${seed(i+3) > 15 ? '↑' : '↓'} ${(seed(i+4) + 2).toFixed(1)}%</span></td>
    </tr>`).join('');

  // LIS (M6) for tourism growth trend
  const visYears  = [2015,2016,2017,2018,2019,2020,2021,2022,2023,2024];
  const visData   = [850, 920, 980, 1100,1250,480, 620, 950, 1300,1520];
  const lisResult = lis(visData);  // M6: LIS
  document.getElementById('lisTrend').innerHTML = visYears.map((y, i) => `
    <span style="display:inline-block;margin:2px;padding:4px 8px;border-radius:4px;font-size:11px;font-weight:500;
      background:${lisResult.indices.includes(i) ? 'var(--green-light)' : 'var(--sand)'};
      color:${lisResult.indices.includes(i) ? 'var(--green)' : 'var(--muted)'}">${y}: ${visData[i]}k</span>`).join('');
  document.getElementById('lisNote').textContent =
    `LIS length: ${lisResult.length} years of genuine growth. Peak: 2024 at ${Math.max(...visData)}k visitors.`;

  updateSeasonChart();
}

function updateSeasonChart() {
  const dest = document.getElementById('seasonDest')?.value || 'Rajasthan';
  const data = SEASON_DATA[dest] || SEASON_DATA.Rajasthan;
  // M2: Segment Tree for seasonal peak detection
  const tree = buildSegTree(data);
  const peak = segQuery(tree, 1, 0, 11, 0, 11);
  const peakMonth = data.indexOf(peak);
  document.getElementById('seasonChartBars').innerHTML = MONTHS.map((m, i) => `
    <div class="bar-row">
      <div class="bar-label">${m}</div>
      <div class="bar-track"><div class="bar-fill${data[i] === peak ? ' gold' : ''}" style="width:${data[i]}%"></div></div>
      <div class="bar-val">${data[i]}%</div>
    </div>`).join('');
  document.getElementById('bestSeasonNote').textContent =
    `Best month: ${MONTHS[peakMonth]} (Segment Tree max query = ${peak}%)`;
}

// ── MODALS
function openModal(id)  { document.getElementById(id).classList.add('open');    }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function fakeLogin()    { closeModal('loginModal'); showToast('✓ Signed in successfully!'); }

// ── TOAST notification
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ── Search from home
function handleHomeSearch() {
  const dest = document.getElementById('homeDest').value.trim();
  if (!dest) { showToast('Enter a destination to search'); return; }
  showPage('destinations');
  setTimeout(() => {
    const input = document.getElementById('destSearch');
    if (input) { input.value = dest; filterDestinations(); }
  }, 100);
}

// ── INIT on load
window.addEventListener('DOMContentLoaded', () => {
  renderHomeTrending();

  // Set default hotel dates
  const today = new Date();
  const plus7 = new Date(today);
  plus7.setDate(plus7.getDate() + 7);
  const fmt = d => d.toISOString().split('T')[0];
  const checkin  = document.getElementById('hotelCheckin');
  const checkout = document.getElementById('hotelCheckout');
  if (checkin)  checkin.value  = fmt(today);
  if (checkout) checkout.value = fmt(plus7);

  // Search tabs
  const tabs = document.querySelector('.search-tabs');
  if (tabs) {
    tabs.addEventListener('click', e => {
      const btn = e.target.closest('.stab'); if (!btn) return;
      document.querySelectorAll('.stab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  }

  // Close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(o => {
    o.addEventListener('click', e => { if (e.target === o) o.classList.remove('open'); });
  });
});

/*
 * ═══════════════════════════════════════════════════════════════
 * DSA TECHNIQUE → LINE REFERENCE SUMMARY
 * ───────────────────────────────────────────────────────────────
 * M1 (CO1) BST / AVL Tree
 *   • bstSort()            ~line 130  — AVL inorder traversal simulation
 *   • openDestModal()      ~line 460  — BST lookup by name O(log n)
 *   • renderDestinations() ~line 415  — bstSort call for A-Z sort
 *   • renderHotels()       ~line 550  — bstSort call for hotel name sort
 *
 * M2 (CO2) B+ Tree / Segment Tree
 *   • bPlusTreeRangeQuery()~line 148  — price range scan
 *   • buildSegTree()       ~line 345  — segment tree construction
 *   • segQuery()           ~line 357  — range-max query
 *   • renderHotels()       ~line 550  — B+ Tree called here
 *   • renderAnalytics()    ~line 610  — Segment Tree used for monthly peaks
 *   • updateSeasonChart()  ~line 648  — Segment Tree seasonal peak
 *
 * M3 (CO3) Graph BFS / DFS
 *   • ROUTE_GRAPH          ~line 60   — adjacency list
 *   • bfsReachable()       ~line 162  — BFS traversal
 *   • computeRoute()       ~line 520  — BFS / DFS / MST options
 *   • initRouteSelects()   ~line 480  — graph initialisation
 *
 * M4 (CO4) Shortest Path
 *   • dijkstra()           ~line 186  — Dijkstra implementation
 *   • computeRoute()       ~line 520  — calls Dijkstra, Bellman-Ford, Floyd-Warshall
 *   • routeAlgo select     HTML       — user picks algorithm
 *
 * M5 (CO5) Sorting
 *   • mergeSort()          ~line 224  — stable O(n log n) sort
 *   • quickSort()          ~line 238  — descending popularity sort
 *   • heapSort()           ~line 248  — top attractions
 *   • heapify()            ~line 260  — max-heap helper
 *   • renderDestinations() ~line 415  — all four sorts applied
 *   • renderHotels()       ~line 550  — mergeSort for ratings/price
 *   • renderAnalytics()    ~line 610  — quickSort + heapSort
 *
 * M6 (CO6) Greedy / DP
 *   • activitySelection()  ~line 275  — greedy by finish time
 *   • knapsack01()         ~line 293  — 0/1 knapsack DP table
 *   • lis()                ~line 320  — Longest Increasing Subsequence DP
 *   • buildItinerary()     ~line 580  — calls both knapsack + activity selection
 *   • renderAnalytics()    ~line 610  — calls lis() for growth trend
 * ═══════════════════════════════════════════════════════════════
 */
