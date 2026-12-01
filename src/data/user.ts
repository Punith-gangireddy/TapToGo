import { User } from '../types';

export const userData: User = {
  name: 'Arjun Sharma',
  email: 'arjun.sharma@example.in',
  avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  bookings: [
    {
      id: 'b1',
      from: 'Hyderabad',
      to: 'Bengaluru',
      distance: 575,
      vehicleType: 'Hyundai Creta',
      price: 8997,
      date: '2026-01-15'
    },
    {
      id: 'b2',
      from: 'Mumbai',
      to: 'Goa (North), Panaji',
      distance: 590,
      vehicleType: 'Toyota Innova Crysta',
      price: 13497,
      date: '2025-12-22'
    },
    {
      id: 'b3',
      from: 'Delhi',
      to: 'Jaipur, Rajasthan',
      distance: 280,
      vehicleType: 'Maruti Swift',
      price: 4497,
      date: '2025-11-10'
    }
  ],
  totalSpent: 26991
};
