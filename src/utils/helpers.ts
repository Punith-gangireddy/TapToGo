export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
};

export const calculatePrice = (distance: number, pricePerKm: number): number => {
  return Number((distance * pricePerKm).toFixed(2));
};

const INDIAN_LOCATIONS = [
  'Hyderabad, Telangana',
  'Secunderabad, Telangana',
  'Goa (North), Panaji',
  'Goa (South), Margao',
  'Manali, Himachal Pradesh',
  'Shimla, Himachal Pradesh',
  'Jaipur, Rajasthan',
  'Udaipur, Rajasthan',
  'Jodhpur, Rajasthan',
  'Kochi, Kerala',
  'Alappuzha, Kerala',
  'Munnar, Kerala',
  'Srinagar, Kashmir',
  'Gulmarg, Kashmir',
  'Bengaluru, Karnataka',
  'Mysuru, Karnataka',
  'Coorg, Karnataka',
  'Varanasi, Uttar Pradesh',
  'Ayodhya, Uttar Pradesh',
  'Lucknow, Uttar Pradesh',
  'Ooty, Tamil Nadu',
  'Coonoor, Tamil Nadu',
  'Chennai, Tamil Nadu',
  'Rishikesh, Uttarakhand',
  'Dehradun, Uttarakhand',
  'Haridwar, Uttarakhand',
  'Mumbai, Maharashtra',
  'Pune, Maharashtra',
  'Delhi',
  'Gurugram, Haryana',
  'Noida, Uttar Pradesh',
  'Ahmedabad, Gujarat',
  'Kolkata, West Bengal',
  'Bhubaneswar, Odisha',
  'Visakhapatnam, Andhra Pradesh',
  'Vijayawada, Andhra Pradesh',
  'Nagpur, Maharashtra',
  'Indore, Madhya Pradesh',
  'Bhopal, Madhya Pradesh',
  'Surat, Gujarat',
  'Tirupati, Andhra Pradesh',
  'Warangal, Telangana',
  'Amaravati, Andhra Pradesh'
];

export const searchLocations = (query: string): Promise<string[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const results = INDIAN_LOCATIONS.filter((location) =>
        location.toLowerCase().includes(query.toLowerCase())
      );
      resolve(results);
    }, 300);
  });
};

const INDIAN_DISTANCES: Record<string, Record<string, number>> = {
  'Hyderabad, Telangana': {
    'Bengaluru, Karnataka': 575,
    'Vijayawada, Andhra Pradesh': 275,
    'Warangal, Telangana': 145,
    'Visakhapatnam, Andhra Pradesh': 540,
    'Tirupati, Andhra Pradesh': 555,
    'Nagpur, Maharashtra': 500
  },
  'Bengaluru, Karnataka': {
    'Mysuru, Karnataka': 145,
    'Coorg, Karnataka': 250,
    'Chennai, Tamil Nadu': 350,
    'Ooty, Tamil Nadu': 280,
    'Kochi, Kerala': 550,
    'Mumbai, Maharashtra': 980
  },
  'Mumbai, Maharashtra': {
    'Pune, Maharashtra': 150,
    'Goa (North), Panaji': 590,
    'Goa (South), Margao': 640,
    'Ahmedabad, Gujarat': 530,
    'Surat, Gujarat': 290,
    'Delhi': 1420
  },
  'Delhi': {
    'Jaipur, Rajasthan': 280,
    'Gurugram, Haryana': 30,
    'Noida, Uttar Pradesh': 25,
    'Manali, Himachal Pradesh': 540,
    'Shimla, Himachal Pradesh': 350,
    'Rishikesh, Uttarakhand': 240,
    'Dehradun, Uttarakhand': 250,
    'Haridwar, Uttarakhand': 210,
    'Agra': 230
  },
  'Chandigarh': {
    'Manali, Himachal Pradesh': 310,
    'Shimla, Himachal Pradesh': 115,
    'Delhi': 250
  },
  'Kochi, Kerala': {
    'Alappuzha, Kerala': 55,
    'Munnar, Kerala': 130,
    'Ooty, Tamil Nadu': 300
  },
  'Srinagar, Kashmir': {
    'Gulmarg, Kashmir': 50,
    'Delhi': 880
  },
  'Varanasi, Uttar Pradesh': {
    'Ayodhya, Uttar Pradesh': 200,
    'Lucknow, Uttar Pradesh': 320,
    'Delhi': 820
  }
};

// Mock function to get distance between two locations (in km)
export const getDistance = (from: string, to: string): Promise<number> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const key = (city: string) => city.split(',')[0].trim().toLowerCase();
      const fromKey = key(from);
      const toKey = key(to);

      if (INDIAN_DISTANCES[from] && INDIAN_DISTANCES[from][to]) {
        resolve(INDIAN_DISTANCES[from][to]);
        return;
      }

      for (const city1 of Object.keys(INDIAN_DISTANCES)) {
        if (key(city1) !== fromKey) continue;
        for (const [city2, dist] of Object.entries(INDIAN_DISTANCES[city1])) {
          if (key(city2) === toKey) {
            resolve(dist);
            return;
          }
        }
      }

      // fallback: deterministic pseudo-distance 90-900 km
      const hash = (fromKey + toKey).split('').reduce((a, c) => a + c.charCodeAt(0), 0);
      resolve(90 + (hash % 810));
    }, 500);
  });
};
