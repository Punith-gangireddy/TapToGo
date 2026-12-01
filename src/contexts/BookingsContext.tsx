import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { TripBooking, RentalBooking } from '../types';

interface BookingsContextProps {
  tripBookings: TripBooking[];
  rentalBookings: RentalBooking[];
  addTripBooking: (booking: TripBooking) => void;
  addRentalBooking: (booking: RentalBooking) => void;
}

const BookingsContext = createContext<BookingsContextProps | undefined>(undefined);

export const BookingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tripBookings, setTripBookings] = useState<TripBooking[]>([]);
  const [rentalBookings, setRentalBookings] = useState<RentalBooking[]>([]);

  const addTripBooking = useCallback((booking: TripBooking) => {
    setTripBookings(prev => [booking, ...prev]);
  }, []);

  const addRentalBooking = useCallback((booking: RentalBooking) => {
    setRentalBookings(prev => [booking, ...prev]);
  }, []);

  return (
    <BookingsContext.Provider value={{ tripBookings, rentalBookings, addTripBooking, addRentalBooking }}>
      {children}
    </BookingsContext.Provider>
  );
};

export const useBookings = (): BookingsContextProps => {
  const context = useContext(BookingsContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingsProvider');
  }
  return context;
};
