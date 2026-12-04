export type VehicleCategory = 'Economy' | 'Sedan' | 'SUV' | 'Luxury' | 'Tempo Traveller';

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  category: VehicleCategory;
  pricePerDay: number;
  image: string;
  imageCredit?: string;
  imageSource?: string;
  description: string;
  seats: number;
  fuel: string;
  transmission: string;
  rating: number;
  reviews: number;
  features: string[];
  rentalLocation: RentalLocation;
}

export interface RentalLocation {
  city: string;
  latitude: number;
  longitude: number;
}

export interface Hotel {
  name: string;
  image: string;
  rating: number;
  facilities: string[];
  roomType: string;
  nights: number;
}

export interface TripItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

export interface Trip {
  id: string;
  title: string;
  destination: string;
  state: string;
  description: string;
  overview: string;
  days: number;
  nights: number;
  price: number;
  image: string;
  imageCredit?: string;
  imageSource?: string;
  rating: number;
  reviews: number;
  bestTime: string;
  highlights: string[];
  attractions: string[];
  hotels: Hotel[];
  transport: {
    mode: string;
    pickup: string;
    drop: string;
    details: string;
  };
  mealsIncluded: string[];
  inclusions: string[];
  exclusions: string[];
  cancellationPolicy: string[];
  itinerary: TripItineraryDay[];
}

export interface TripBooking {
  id: string;
  tripId: string;
  tripTitle: string;
  customerName: string;
  phone: string;
  email: string;
  travelDate: string;
  adults: number;
  children: number;
  rooms: number;
  hotelCategory: '3-star' | '4-star' | '5-star';
  totalAmount: number;
  status: 'upcoming' | 'completed';
  bookedOn: string;
}

export interface RentalBooking {
  id: string;
  vehicleId: string;
  vehicleName: string;
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  pickupTime: string;
  dropDate: string;
  dropTime: string;
  passengers: number;
  serviceMode: 'self-drive' | 'chauffeur';
  days: number;
  dailyPrice: number;
  deposit: number;
  taxes: number;
  totalAmount: number;
  customerName: string;
  status: 'upcoming' | 'completed';
  bookedOn: string;
}

export interface Booking {
  id: string;
  from: string;
  to: string;
  distance: number;
  vehicleType: string;
  price: number;
  date: string;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  bookings: Booking[];
  totalSpent: number;
}
