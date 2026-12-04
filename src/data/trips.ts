import { Trip } from '../types';

export const trips: Trip[] = [
  {
    id: 'hyderabad',
    title: 'Hyderabad Heritage Escape',
    destination: 'Hyderabad',
    state: 'Telangana',
    description: 'Charminar, Golconda Fort, Biryani and the sparkle of the City of Pearls in 3 days.',
    overview: 'Hyderabad, the City of Pearls, blends 400 years of Nizam grandeur with modern tech-city energy. Wander the labyrinthine Old City, taste the world-famous Hyderabadi Dum Biryani, and marvel at the marble halls of Chowmahalla Palace.',
    days: 3,
    nights: 2,
    price: 8999,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Charminar_Hyderabad_1.jpg/960px-Charminar_Hyderabad_1.jpg',
    imageCredit: 'DidierTais · CC BY-SA 3.0',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Charminar_Hyderabad_1.jpg',
    rating: 4.6,
    reviews: 1240,
    bestTime: 'October to February',
    highlights: ['Charminar & Old City walk', 'Golconda Fort light & sound show', 'Ramoji Film City day', ' authentic Dum Biryani food trail'],
    attractions: ['Charminar', 'Golconda Fort', 'Chowmahalla Palace', 'Ramoji Film City', 'Hussain Sagar Lake', 'Laad Bazaar', 'Salar Jung Museum', 'Necklace Road'],
    hotels: [
      {
        name: 'Taj Deccan',
        image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.7,
        facilities: ['Pool', 'Spa', 'Multi-cuisine Restaurant', 'Free WiFi', 'Airport Shuttle'],
        roomType: 'Deluxe Room (twin sharing)',
        nights: 2
      },
      {
        name: 'ITC Kakatiya',
        image: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.6,
        facilities: ['Pool', 'Fitness Centre', 'Business Lounge', '24x7 Room Service'],
        roomType: 'Executive Club Room',
        nights: 2
      }
    ],
    transport: {
      mode: 'AC Sedan / Innova with chauffeur',
      pickup: 'Hyderabad Railway Station or Rajiv Gandhi International Airport',
      drop: 'Hotel doorstep / departure point',
      details: 'Chauffeur-driven vehicle for all 3 days including toll, parking and fuel.'
    },
    mealsIncluded: ['Day 1: Welcome Dinner', 'Day 2: Breakfast & Lunch', 'Day 3: Breakfast'],
    inclusions: ['2 nights hotel stay', 'Daily breakfast', 'AC vehicle with chauffeur', 'All monument entry tickets', 'Pickup & drop', 'All toll, parking & driver allowance'],
    exclusions: ['Airfare / train fare', 'Personal expenses & shopping', 'Adventure activities at Ramoji', 'GST on add-on services', 'Tips & gratuities'],
    cancellationPolicy: ['Free cancellation up to 7 days before departure', '50% refund 3–7 days before departure', 'No refund within 48 hours of departure'],
    itinerary: [
      { day: 1, title: 'Arrival & Old City', activities: ['Airport / railway station pickup', 'Hotel check-in', 'Charminar & Laad Bazaar walk', 'Biryani dinner at a heritage eatery'] },
      { day: 2, title: 'Fort & Film City', activities: ['Breakfast at hotel', 'Golconda Fort with light & sound show', 'Chowmahalla Palace', 'Salar Jung Museum', 'Evening at Hussain Sagar & Necklace Road'] },
      { day: 3, title: 'Departure', activities: ['Breakfast at hotel', 'Ramoji Film City (half day, optional)', 'Checkout & drop at airport / station'] }
    ]
  },
  {
    id: 'goa',
    title: 'Goa Beach Bliss',
    destination: 'Goa',
    state: 'Goa',
    description: 'Beaches, forts, casinos and sunset shacks across North & South Goa in 4 days.',
    overview: 'From the buzzing shacks of Baga and the forts of Aguada to the silent, palm-fringed sands of Palolem, Goa is India\'s favourite coastal escape. Cruise the Mandovi, try water sports, and eat your way through legendary beach shacks.',
    days: 4,
    nights: 3,
    price: 14999,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/BeachFun.jpg/960px-BeachFun.jpg',
    imageCredit: 'Sam 8393 · CC BY-SA 4.0',
    imageSource: 'https://commons.wikimedia.org/wiki/File:BeachFun.jpg',
    rating: 4.8,
    reviews: 3480,
    bestTime: 'November to February',
    highlights: ['Baga, Calangute & Anjuna beaches', 'Dudhsagar Waterfalls jeep safari', 'Mandovi sunset cruise', 'Old Goa churches & Latin quarters'],
    attractions: ['Baga Beach', 'Calangute Beach', 'Anjuna & Vagator', 'Aguada Fort', 'Dudhsagar Waterfalls', 'Basilica of Bom Jesus', 'Palolem Beach', 'Chapora Fort'],
    hotels: [
      {
        name: 'Novotel Goa Candolim',
        image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.6,
        facilities: ['Beach Access', 'Pool Bar', 'Spa', 'Free WiFi', 'Water Sports Desk'],
        roomType: 'Superior Balcony Room',
        nights: 3
      },
      {
        name: 'Taj Fort Aguada Resort',
        image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.8,
        facilities: ['Private Beach', 'Infinity Pool', 'Spa & Salon', 'Multi-cuisine Dining'],
        roomType: 'Sea-view Premier Room',
        nights: 3
      }
    ],
    transport: {
      mode: 'AC SUV (Creta/Seltos) with chauffeur',
      pickup: 'Goa Airport (Dabolim) or Madgaon Railway Station',
      drop: 'Hotel / airport as per departure',
      details: 'Private vehicle for North & South Goa sightseeing, including the Dudhsagar jeep safari.'
    },
    mealsIncluded: ['Daily Breakfast', 'Day 2: Beachside Seafood Dinner', 'Day 3: Sunset Cruise Snacks'],
    inclusions: ['3 nights beach resort stay', 'Daily breakfast', 'Dudhsagar jeep safari', 'Mandovi sunset cruise', 'All transfers & sightseeing by AC vehicle'],
    exclusions: ['Flights to/from Goa', 'Water sports charges', 'Casino entry fees', 'Personal expenses', 'Anything not in inclusions'],
    cancellationPolicy: ['Free cancellation up to 10 days before departure', '50% refund 5–10 days before departure', 'No refund within 72 hours of departure'],
    itinerary: [
      { day: 1, title: 'Arrival & North Goa', activities: ['Airport pickup & resort check-in', 'Calangute & Baga beach time', 'Evening at Titos Lane / beach shack dinner'] },
      { day: 2, title: 'Old Goa & Panaji', activities: ['Basilica of Bom Jesus & Se Cathedral', 'Panaji Latin quarters (Fontainhas) walk', 'Miramar Beach', 'Mandovi sunset cruise'] },
      { day: 3, title: 'Dudhsagar & South Goa', activities: ['Dudhsagar Waterfalls jeep safari', 'Return lunch', 'Palolem / Colva beach sunset', 'Farewell seafood dinner'] },
      { day: 4, title: 'Departure', activities: ['Breakfast at resort', 'Aguada Fort & lighthouse', 'Checkout & airport drop'] }
    ]
  },
  {
    id: 'manali',
    title: 'Manali Mountain Retreat',
    destination: 'Manali',
    state: 'Himachal Pradesh',
    description: 'Snow peaks, Solang adventures and Old Manali cafes in 5 Himalayan days.',
    overview: 'Cradled in the Beas valley, Manali is where snow-capped peaks meet pine forests and bohemian cafes. Drive through the Atal Tunnel to Sissu, paraglide at Solang, and soak in hot springs at Vashisht.',
    days: 5,
    nights: 4,
    price: 18999,
    image: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Manali_City.jpg',
    imageCredit: 'Neerajsinghazm · CC BY-SA 4.0',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Manali_City.jpg',
    rating: 4.7,
    reviews: 2965,
    bestTime: 'October to June',
    highlights: ['Solang Valley paragliding & snow', 'Atal Tunnel & Sissu drive', 'Old Manali cafe hopping', 'Hadimba Temple & cedar forests'],
    attractions: ['Solang Valley', 'Atal Tunnel', 'Sissu Village', 'Hadimba Temple', 'Old Manali', 'Vashisht Hot Springs', 'Naggar Castle', 'Mall Road'],
    hotels: [
      {
        name: 'Manuallaya Resort & Spa',
        image: 'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.5,
        facilities: ['Mountain View', 'Spa', 'Bonfire Nights', 'Indoor Games', 'Multi-cuisine Restaurant'],
        roomType: 'Deluxe Valley View Room',
        nights: 4
      },
      {
        name: 'Span Resort & Spa',
        image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.6,
        facilities: ['Riverside Location', 'Heated Pool', 'Spa', 'Bonfire', 'Cottage Style Rooms'],
        roomType: 'Premium Cottage Room',
        nights: 4
      }
    ],
    transport: {
      mode: 'AC Innova / Xylo (2WD-Ch) with hill-experienced chauffeur',
      pickup: 'Delhi / Chandigarh pickup or Manali Volvo Bus Stand',
      drop: 'Manali Bus Stand / return transfer',
      details: 'Vehicle available throughout for local sightseeing and Solang / Atal Tunnel excursion.'
    },
    mealsIncluded: ['Daily Breakfast & Dinner (MAP plan)'],
    inclusions: ['4 nights mountain resort stay', 'Breakfast & dinner daily', 'Solang Valley excursion', 'Atal Tunnel & Sissu day trip', 'Private cab for all sightseeing'],
    exclusions: ['Snow activities & paragliding charges', 'Rohtang permit (as applicable)', 'Delhi–Manali transport (optional add-on)', 'Personal expenses'],
    cancellationPolicy: ['Free cancellation up to 10 days before departure', '30% refund 5–10 days before departure', 'No refund within 96 hours of departure'],
    itinerary: [
      { day: 1, title: 'Arrival in Manali', activities: ['Pickup from Volvo stand / drive from Delhi-Chandigarh', 'Check-in & welcome drink', 'Evening on Mall Road', 'Dinner at resort'] },
      { day: 2, title: 'Old Manali & Hadimba', activities: ['Hadimba Temple & cedar forest walk', 'Vashisht hot springs', 'Old Manali cafe hopping', 'Bonfire at resort'] },
      { day: 3, title: 'Solang Valley', activities: ['Full-day Solang Valley excursion', 'Paragliding, zorbing & snow fun (optional)', 'Evening return & rest'] },
      { day: 4, title: 'Atal Tunnel & Sissu', activities: ['Drive through Atal Tunnel', 'Sissu village & lake', 'Photo stops along the Chandra river', 'Farewell dinner'] },
      { day: 5, title: 'Departure', activities: ['Breakfast at resort', 'Naggar Castle (time permitting)', 'Checkout & departure transfer'] }
    ]
  },
  {
    id: 'jaipur',
    title: 'Jaipur Royal Heritage',
    destination: 'Jaipur',
    state: 'Rajasthan',
    description: 'Amber Fort, City Palace and bazaars of the Pink City in 3 royal days.',
    overview: 'The Pink City is a living museum of Rajput valour — hilltop forts, mirror palaces, and bazaars of gems and block prints. Ride an elephant ramp at Amber, and watch Hawa Mahal glow at sunrise.',
    days: 3,
    nights: 2,
    price: 10999,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/960px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg',
    imageCredit: 'Chainwit.',
    imageSource: 'https://commons.wikimedia.org/wiki/File:East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg',
    rating: 4.7,
    reviews: 2130,
    bestTime: 'October to March',
    highlights: ['Amber Fort sheesh mahal', 'Hawa Mahal sunrise', 'City Palace & Jantar Mantar', 'Chokhi Dhani village dinner'],
    attractions: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar', 'Nahargarh Fort', 'Jal Mahal', 'Bapu Bazaar', 'Albert Hall Museum'],
    hotels: [
      {
        name: 'Trident Jaipur',
        image: 'https://images.pexels.com/photos/271643/pexels-photo-271643.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.7,
        facilities: ['Gardens', 'Pool', 'Rajasthani Fine Dining', 'Spa', 'Free WiFi'],
        roomType: 'Superior Garden View Room',
        nights: 2
      },
      {
        name: 'Hotel Mansingh',
        image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.3,
        facilities: ['Pool', 'Rooftop Restaurant', 'Banquet', 'Central Location'],
        roomType: 'Executive Room',
        nights: 2
      }
    ],
    transport: {
      mode: 'AC Sedan with chauffeur',
      pickup: 'Jaipur Junction Railway Station / Jaipur Airport',
      drop: 'Hotel / departure point',
      details: 'Vehicle for full sightseeing circuit including Amber, Nahargarh and bazaar visits.'
    },
    mealsIncluded: ['Daily Breakfast', 'Day 2: Chokhi Dhani village dinner'],
    inclusions: ['2 nights hotel stay', 'Daily breakfast', 'All fort & palace entry tickets', 'Chokhi Dhani village experience', 'AC vehicle with chauffeur'],
    exclusions: ['Elephant / jeep ride at Amber', 'Shopping & personal expenses', 'Camera fees at monuments', 'Tips'],
    cancellationPolicy: ['Free cancellation up to 7 days before departure', '50% refund 3–7 days before departure', 'No refund within 48 hours of departure'],
    itinerary: [
      { day: 1, title: 'Arrival & Pink City', activities: ['Station / airport pickup', 'Hotel check-in', 'Hawa Mahal & Johari Bazaar walk', 'Dinner at Chokhi Dhani village'] },
      { day: 2, title: 'Forts & Palaces', activities: ['Amber Fort (sheesh mahal)', 'Jal Mahal photo stop', 'City Palace & Jantar Mantar', 'Nahargarh Fort sunset'] },
      { day: 3, title: 'Departure', activities: ['Breakfast at hotel', 'Bapu Bazaar block-print shopping', 'Albert Hall Museum', 'Checkout & departure drop'] }
    ]
  },
  {
    id: 'kerala',
    title: 'Kerala God\'s Own Country',
    destination: 'Kerala (Munnar–Alleppey)',
    state: 'Kerala',
    description: 'Misty tea gardens, houseboat backwaters and Kochi heritage in 5 lush days.',
    overview: 'Kerala unfurls like a green dream — Munnar\'s rolling tea estates, the backwaters of Alleppey drifting past paddy fields, and Fort Kochi\'s colonial lanes. This 5-day circuit covers the state\'s greatest hits.',
    days: 5,
    nights: 4,
    price: 21999,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Boathouse_%287063399547%29.jpg/960px-Boathouse_%287063399547%29.jpg',
    imageCredit: 'Saad Faruque · CC BY-SA 2.0',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Boathouse_(7063399547).jpg',
    rating: 4.9,
    reviews: 4120,
    bestTime: 'September to March',
    highlights: ['Munnar tea estate walk', 'Alleppey houseboat night', 'Fort Kochi Chinese fishing nets', 'Kathakali performance'],
    attractions: ['Munnar Tea Gardens', 'Eravikulam National Park', 'Mattupetty Dam', 'Alleppey Backwaters', 'Fort Kochi', 'Chinese Fishing Nets', 'Kathakali Centre', 'Marine Drive'],
    hotels: [
      {
        name: 'Tea County Munnar (KTDC)',
        image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.5,
        facilities: ['Valley View', 'Ayurvedic Spa', 'Bonfire', 'Tea Museum Visit Desk'],
        roomType: 'Hill View Cottage Room',
        nights: 2
      },
      {
        name: 'Premium Houseboat (Alleppey)',
        image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.7,
        facilities: ['Private Deck', 'Onboard Chef', 'AC Bedrooms', 'Sunset Cruise on Lake'],
        roomType: 'Whole houseboat (2 bedrooms)',
        nights: 1
      },
      {
        name: 'Grande Residencia Kochi',
        image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.4,
        facilities: ['Pool', 'Heritage-style Rooms', 'Free WiFi', 'Restaurant'],
        roomType: 'Deluxe Room',
        nights: 1
      }
    ],
    transport: {
      mode: 'AC Innova with chauffeur (Kochi–Munnar–Alleppey–Kochi circuit)',
      pickup: 'Kochi Airport / Ernakulam Railway Station',
      drop: 'Kochi Airport / station',
      details: 'Dedicated cab for the full circuit; houseboat arrives at Alleppey finshing point.'
    },
    mealsIncluded: ['Daily Breakfast', 'Houseboat: Lunch, Evening Snacks & Dinner', 'Day 2: Spice-garden lunch'],
    inclusions: ['4 nights stay (2 Munnar + 1 houseboat + 1 Kochi)', 'Houseboat full-board meals', 'Kathakali show tickets', 'Private AC cab for entire circuit', 'Eravikulam park entry'],
    exclusions: ['Flights to/from Kochi', 'Ayurveda spa treatments', 'Personal expenses', 'Boating at Mattupetty'],
    cancellationPolicy: ['Free cancellation up to 10 days before departure', '40% refund 5–10 days before departure', 'No refund within 96 hours of departure (houseboat policy)'],
    itinerary: [
      { day: 1, title: 'Kochi Arrival', activities: ['Airport pickup', 'Fort Kochi walk — Chinese fishing nets & St. Francis Church', 'Kathakali performance evening'] },
      { day: 2, title: 'Kochi to Munnar', activities: ['Scenic drive via Cheeyappara waterfalls', 'Check-in at tea county resort', 'Evening tea museum visit'] },
      { day: 3, title: 'Munnar', activities: ['Eravikulam National Park (Nilgiri Tahr)', 'Mattupetty Dam & Echo Point', 'Tea estate walk & photo stops'] },
      { day: 4, title: 'Munnar to Alleppey Houseboat', activities: ['Drive to Alleppey', 'Board houseboat by noon', 'Backwater cruise through paddy villages', 'Onboard dinner'] },
      { day: 5, title: 'Departure', activities: ['Disembark after breakfast', 'Drive to Kochi', 'Marine Drive & spice shopping', 'Airport drop'] }
    ]
  },
  {
    id: 'kashmir',
    title: 'Kashmir Valley Splendour',
    destination: 'Srinagar–Gulmarg–Pahalgam',
    state: 'Jammu & Kashmir',
    description: 'Dal Lake shikaras, Gulmarg gondola and Pahalgam meadows in 6 days.',
    overview: 'Paradise on Earth lives up to its name — houseboats on Dal Lake, the gondola lifting you to Afarwat\'s snowfields, and the pine-scented meadows of Pahalgam along the Lidder river.',
    days: 6,
    nights: 5,
    price: 29999,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Dal_Lake_Hazratbal_Srinagar.jpg/960px-Dal_Lake_Hazratbal_Srinagar.jpg',
    imageCredit: 'Suhail Skindar Sofi · CC BY-SA 4.0',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Dal_Lake_Hazratbal_Srinagar.jpg',
    rating: 4.8,
    reviews: 2760,
    bestTime: 'March to October (snow: Dec–Feb)',
    highlights: ['Dal Lake houseboat & shikara ride', 'Gulmarg Gondola (2nd phase)', 'Pahalgam Betaab Valley', 'Mughal Gardens'],
    attractions: ['Dal Lake', 'Mughal Gardens (Nishat & Shalimar)', 'Gulmarg Gondola', 'Pahalgam', 'Betaab Valley', 'Shankaracharya Temple', 'Sonamarg (optional)', 'Local handicraft markets'],
    hotels: [
      {
        name: 'Dal Lake Deluxe Houseboat',
        image: 'https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.6,
        facilities: ['Carved Walnut Interiors', 'Shikara Pickup', 'Onboard Dining', 'Lake-facing Deck'],
        roomType: 'Super Deluxe Lake Room',
        nights: 2
      },
      {
        name: 'The Khyber Himalayan Resort (Gulmarg)',
        image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.8,
        facilities: ['Ski-in Access', 'Heated Pool', 'Spa', 'Mountain View Suites'],
        roomType: 'Premium Valley Room',
        nights: 1
      },
      {
        name: 'Hotel Heevan (Pahalgam / Srinagar)',
        image: 'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.5,
        facilities: ['Riverside Lawn', 'Multi-cuisine Restaurant', 'Bonfire', 'Room Service'],
        roomType: 'Deluxe Room',
        nights: 2
      }
    ],
    transport: {
      mode: 'AC Innova / Tempo (as per group) with local hill chauffeur',
      pickup: 'Srinagar Airport',
      drop: 'Srinagar Airport',
      details: 'Cab for full valley circuit (Srinagar–Gulmarg–Pahalgam–Srinagar); shikara transfers at Dal Lake.'
    },
    mealsIncluded: ['Daily Breakfast & Dinner'],
    inclusions: ['5 nights stay (2 houseboat + 1 Gulmarg + 2 Srinagar/Pahalgam)', 'Gulmarg Gondola 2nd phase tickets', 'Shikara ride on Dal Lake', 'Private cab for full circuit', 'All breakfasts & dinners'],
    exclusions: ['Airfare to/from Srinagar', 'Pony rides & snow activity gear', 'Sonamarg excursion (optional add-on)', 'Personal expenses'],
    cancellationPolicy: ['Free cancellation up to 14 days before departure', '40% refund 7–14 days before departure', 'No refund within 5 days of departure (peak season)'],
    itinerary: [
      { day: 1, title: 'Arrival in Srinagar', activities: ['Airport pickup', 'Houseboat check-in on Dal Lake', 'Evening shikara ride', 'Kashmiri Wazwan dinner'] },
      { day: 2, title: 'Srinagar Gardens', activities: ['Mughal Gardens — Nishat & Shalimar', 'Shankaracharya Temple', 'Handicraft market (pashmina & carpets)'] },
      { day: 3, title: 'Gulmarg', activities: ['Drive to Gulmarg (meadow of flowers)', 'Gondola ride to Apharwat Phase 2', 'Snow activities', 'Overnight at Gulmarg resort'] },
      { day: 4, title: 'Pahalgam', activities: ['Drive via saffron fields of Pampore', 'Betaab Valley & Apple orchards', 'Lidder riverside walk'] },
      { day: 5, title: 'Pahalgam to Srinagar', activities: ['Morning in Pahalgam meadows', 'Return drive to Srinagar', 'Hotel check-in & leisure evening'] },
      { day: 6, title: 'Departure', activities: ['Breakfast at hotel', 'Souvenir shopping', 'Airport drop'] }
    ]
  },
  {
    id: 'bengaluru-mysuru',
    title: 'Bengaluru–Mysuru Heritage Drive',
    destination: 'Bengaluru & Mysuru',
    state: 'Karnataka',
    description: 'Garden city, royal Mysore Palace and Coorg coffee in 3 scenic days.',
    overview: 'Drive the expressway from India\'s garden tech capital to the royal seat of the Wodeyars. Palace illumination, Chamundi Hills, and a detour through coffee-scented Coorg lanes.',
    days: 3,
    nights: 2,
    price: 11999,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/960px-Mysore_Palace_Morning.jpg',
    imageCredit: 'Muhammad Mahdi Karim',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Mysore_Palace_Morning.jpg',
    rating: 4.5,
    reviews: 1580,
    bestTime: 'October to February',
    highlights: ['Mysore Palace illumination', 'Chamundi Hills sunrise', 'Lalbagh & Cubbon Park', 'Devaraja spice market'],
    attractions: ['Mysore Palace', 'Chamundi Hills', 'Brindavan Gardens', 'Lalbagh Botanical Garden', 'Cubbon Park', 'Devaraja Market', 'Bangalore Palace'],
    hotels: [
      {
        name: 'Royal Orchid Brindavan (Mysuru)',
        image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.4,
        facilities: ['Gardens', 'Pool', 'Multi-cuisine Restaurant', 'Free WiFi'],
        roomType: 'Executive Room',
        nights: 2
      }
    ],
    transport: {
      mode: 'AC Sedan with chauffeur',
      pickup: 'Bengaluru Airport / Railway Station',
      drop: 'Bengaluru city / airport',
      details: 'Round-trip drive Bengaluru–Mysuru–Bengaluru with stops at Srirangapatna.'
    },
    mealsIncluded: ['Daily Breakfast', 'Day 2: Mysuru thali lunch'],
    inclusions: ['2 nights Mysuru hotel stay', 'Daily breakfast', 'Mysore Palace entry', 'Private AC cab Bengaluru–Mysuru circuit'],
    exclusions: ['Flights / trains to Bengaluru', 'Personal expenses', 'Sound & light show tickets', 'Tips'],
    cancellationPolicy: ['Free cancellation up to 7 days before departure', '50% refund 3–7 days before departure', 'No refund within 48 hours of departure'],
    itinerary: [
      { day: 1, title: 'Bengaluru', activities: ['Arrival & hotel check-in', 'Lalbagh & Cubbon Park', 'Bangalore Palace', 'Evening at MG Road / street food'] },
      { day: 2, title: 'Mysuru via Srirangapatna', activities: ['Expressway drive to Mysuru', 'Srirangapatna (Tipu Sultan fort)', 'Mysore Palace (evening illumination)', 'Mysuru thali lunch'] },
      { day: 3, title: 'Return & Departure', activities: ['Chamundi Hills sunrise', 'Devaraja spice market', 'Brindavan Gardens', 'Return drive & drop at Bengaluru airport'] }
    ]
  },
  {
    id: 'varanasi',
    title: 'Varanasi Spiritual Sojourn',
    destination: 'Varanasi',
    state: 'Uttar Pradesh',
    description: 'Ganga aarti, boat rides and the eternal ghats of the world\'s oldest living city.',
    overview: 'Varanasi is where time dissolves by the Ganga. Dawn boat rides past 84 ghats, the thunderous Ganga Aarti at Dashashwamedh, and Sarnath\'s Buddhist calm — a 3-day immersion into India\'s spiritual soul.',
    days: 3,
    nights: 2,
    price: 9999,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Dasaswamedh_ghat-varanasi_india-andres_larin.jpg/960px-Dasaswamedh_ghat-varanasi_india-andres_larin.jpg',
    imageCredit: 'Saaremees · CC BY-SA 4.0',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Dasaswamedh_ghat-varanasi_india-andres_larin.jpg',
    rating: 4.7,
    reviews: 2410,
    bestTime: 'October to March',
    highlights: ['Sunrise boat ride on the Ganga', 'Ganga Aarti at Dashashwamedh Ghat', 'Sarnath Buddhist site', 'Kashi Vishwanath temple'],
    attractions: ['Kashi Vishwanath Temple', 'Dashashwamedh Ghat', 'Assi Ghat', 'Sarnath', 'Manikarnika Ghat', 'Banaras Hindu University', 'Silk weaving workshops'],
    hotels: [
      {
        name: 'Ganga View Heritage Hotel (Assi Ghat)',
        image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.4,
        facilities: ['Ganga View Rooms', 'Rooftop Restaurant', 'Yoga Sessions', 'Free WiFi'],
        roomType: 'Ganga View Deluxe Room',
        nights: 2
      },
      {
        name: 'Hotel Ganges Grand',
        image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.2,
        facilities: ['Central Location', 'Restaurant', 'Travel Desk', 'Room Service'],
        roomType: 'Executive Room',
        nights: 2
      }
    ],
    transport: {
      mode: 'AC Sedan with local expert chauffeur',
      pickup: 'Varanasi Junction / Lal Bahadur Shastri Airport',
      drop: 'Station / airport',
      details: 'Vehicle for Sarnath excursion and city ghats circuit; boat ride is at sunrise (walking distance).'
    },
    mealsIncluded: ['Daily Breakfast', 'Day 1: Banarasi street food trail'],
    inclusions: ['2 nights hotel stay', 'Daily breakfast', 'Sunrise boat ride', 'Sarnath excursion with entry', 'Banarasi food trail evening'],
    exclusions: ['Flights / trains to Varanasi', 'Personal puja / ritual offerings', 'Shopping (silk, toys)', 'Tips'],
    cancellationPolicy: ['Free cancellation up to 7 days before departure', '50% refund 3–7 days before departure', 'No refund within 48 hours of departure'],
    itinerary: [
      { day: 1, title: 'Arrival & First Aarti', activities: ['Station / airport pickup', 'Hotel check-in', 'Evening Ganga Aarti at Dashashwamedh', 'Banarasi chaat & street food trail'] },
      { day: 2, title: 'Ghats & Sarnath', activities: ['Sunrise boat ride past 84 ghats', 'Kashi Vishwanath darshan', 'Sarnath — Dhamek Stupa & museum', 'Banarasi silk workshop visit'] },
      { day: 3, title: 'Departure', activities: ['Sunrise yoga at Assi Ghat', 'Breakfast at rooftop', 'Checkout & departure drop'] }
    ]
  },
  {
    id: 'ooty',
    title: 'Ooty Nilgiri Escape',
    destination: 'Ooty & Coonoor',
    state: 'Tamil Nadu',
    description: 'Toy train, botanical gardens and chocolate-scented hills in 4 days.',
    overview: 'Ride the UNESCO Nilgiri Mountain Toy Train through eucalyptus slopes, walk the Botanical Gardens, and taste fresh homemade chocolate in the queen of hill stations.',
    days: 4,
    nights: 3,
    price: 15999,
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/db/Ooty_lake.jpg',
    imageCredit: 'Vinayaraj',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Ooty_lake.jpg',
    rating: 4.6,
    reviews: 1890,
    bestTime: 'September to June',
    highlights: ['Nilgiri Mountain Toy Train ride', 'Doddabetta Peak', 'Botanical Gardens & Ooty Lake', 'Coonoor Sim\'s Park & tea estates'],
    attractions: ['Nilgiri Mountain Railway', 'Botanical Gardens', 'Doddabetta Peak', 'Ooty Lake', 'Sim\'s Park (Coonoor)', 'Dolphin\'s Nose', 'Tea Factory & Museum', 'Rose Garden'],
    hotels: [
      {
        name: 'Club Mahindra Derby Green (Ooty)',
        image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.5,
        facilities: ['Cottage Rooms', 'Indoor Games', 'Bonfire', 'Multi-cuisine Restaurant'],
        roomType: 'Cottage Deluxe Room',
        nights: 3
      },
      {
        name: 'Sterling Ooty Fern Hill',
        image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.6,
        facilities: ['Valley View', 'Activity Zone', 'Spa', 'Restaurant'],
        roomType: 'Premium 1BHK',
        nights: 3
      }
    ],
    transport: {
      mode: 'AC SUV with hill chauffeur',
      pickup: 'Coimbatore Airport / Railway Station',
      drop: 'Coimbatore / Mettupalayam',
      details: 'Vehicle for full circuit; includes toy train tickets (Mettupalayam–Ooty or Coonoor–Ooty segment).'
    },
    mealsIncluded: ['Daily Breakfast & Dinner'],
    inclusions: ['3 nights hill resort stay', 'Toy train ride (segment)', 'Breakfast & dinner daily', 'Coonoor & Doddabetta sightseeing', 'Private AC cab from Coimbatore'],
    exclusions: ['Flights to/from Coimbatore', 'Boating at Ooty Lake', 'Personal expenses', 'Chocolate & tea shopping'],
    cancellationPolicy: ['Free cancellation up to 10 days before departure', '50% refund 5–10 days before departure', 'No refund within 72 hours of departure'],
    itinerary: [
      { day: 1, title: 'Coimbatore to Ooty', activities: ['Airport pickup & scenic climb via Mettupalayam', 'Toy train segment ride', 'Resort check-in & bonfire evening'] },
      { day: 2, title: 'Ooty', activities: ['Botanical Gardens', 'Doddabetta Peak', 'Ooty Lake boating', 'Rose Garden & chocolate shopping'] },
      { day: 3, title: 'Coonoor', activities: ['Drive to Coonoor', 'Sim\'s Park & Lambs Rock', 'Dolphin\'s Nose viewpoint', 'Tea factory tour & tasting'] },
      { day: 4, title: 'Departure', activities: ['Breakfast at resort', 'Return drive to Coimbatore', 'Airport drop'] }
    ]
  },
  {
    id: 'rishikesh',
    title: 'Rishikesh Adventure & Yoga',
    destination: 'Rishikesh',
    state: 'Uttarakhand',
    description: 'White-water rafting, Ganga aarti and yoga on the banks of the holy river.',
    overview: 'Rishikesh hums with energy — raft the Grade-III rapids of the Ganga, cross Lakshman Jhula at dawn, and end days with the soulful aarti at Triveni Ghat. Yoga capital meets adventure hub.',
    days: 3,
    nights: 2,
    price: 12999,
    image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Trayambakeshwar_Temple_VK.jpg/960px-Trayambakeshwar_Temple_VK.jpg',
    imageCredit: 'VK1983',
    imageSource: 'https://commons.wikimedia.org/wiki/File:Trayambakeshwar_Temple_VK.jpg',
    rating: 4.7,
    reviews: 2670,
    bestTime: 'September to June',
    highlights: ['16 km white-water rafting', 'Triveni Ghat Ganga Aarti', 'Lakshman Jhula & Beatles Ashram', 'Riverside yoga session'],
    attractions: ['Lakshman Jhula', 'Triveni Ghat', 'Beatles Ashram', 'Neelkanth Mahadev Temple', 'Rajaji National Park', 'Ganga Beach', 'Ram Jhula'],
    hotels: [
      {
        name: 'Ganga Kinare Riverside Hotel',
        image: 'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.5,
        facilities: ['Riverside Ghat', 'Yoga Deck', 'Multi-cuisine Restaurant', 'Free WiFi'],
        roomType: 'Ganga View Deluxe Room',
        nights: 2
      },
      {
        name: 'Aloha on the Ganges',
        image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800&h=500&dpr=2',
        rating: 4.6,
        facilities: ['River View Balconies', 'Infinity Pool', 'Spa', 'Yoga Pavilion'],
        roomType: 'Ganga View Room',
        nights: 2
      }
    ],
    transport: {
      mode: 'AC SUV with chauffeur',
      pickup: 'Dehradun Airport / Haridwar Railway Station',
      drop: 'Dehradun / Haridwar',
      details: 'Vehicle for local sightseeing, Neelkanth excursion and rafting start-point transfers.'
    },
    mealsIncluded: ['Daily Breakfast & Dinner', 'Day 2: Rafting-day packed lunch'],
    inclusions: ['2 nights riverside hotel stay', '16 km rafting with certified guides & gear', 'Daily breakfast & dinner', 'Sunset yoga session', 'Private AC cab for all excursions'],
    exclusions: ['Travel to/from Dehradun or Haridwar', 'Bungee jumping & zipline (optional)', 'Personal expenses', 'Travel insurance'],
    cancellationPolicy: ['Free cancellation up to 7 days before departure', '50% refund 3–7 days before departure', 'No refund within 48 hours of departure'],
    itinerary: [
      { day: 1, title: 'Arrival & Ghats', activities: ['Dehradun / Haridwar pickup', 'Hotel check-in', 'Lakshman Jhula & Beatles Ashram', 'Evening Ganga Aarti at Triveni Ghat'] },
      { day: 2, title: 'Rafting Day', activities: ['Early transfer to rafting start point (Shivpuri)', '16 km white-water rafting with lunch on the beach', 'Evening yoga session', 'Bonfire dinner at hotel'] },
      { day: 3, title: 'Departure', activities: ['Sunrise yoga & Ganga dip', 'Neelkanth Mahadev Temple (optional)', 'Breakfast & checkout', 'Drop at Dehradun / Haridwar'] }
    ]
  }
];
