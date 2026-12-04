import React, { createContext, useContext, useState, ReactNode } from 'react';
import { userData } from '../data/user';
import { User } from '../types';
import { DetectedLocation, reverseGeocode } from '../utils/location';

interface AppContextProps {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  currentLocation: DetectedLocation | null;
  isLocating: boolean;
  locationError: string | null;
  locateUser: () => Promise<void>;
  isChatOpen: boolean;
  setIsChatOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(userData);
  const [currentLocation, setCurrentLocation] = useState<DetectedLocation | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const locateUser = async () => {
    setLocationError(null);
    if (!navigator.geolocation) {
      setLocationError('Location services are not supported by this browser.');
      return;
    }

    setIsLocating(true);
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: false,
          timeout: 10000,
          maximumAge: 300000
        });
      });
      const location = await reverseGeocode(position.coords.latitude, position.coords.longitude);
      setCurrentLocation(location);
    } catch (error) {
      const locationErrorCode = typeof error === 'object' && error !== null
        && 'code' in error && typeof error.code === 'number'
        ? error.code
        : null;
      if (locationErrorCode !== null) {
        const message = locationErrorCode === 1
          ? 'Location permission was denied. Allow location access in your browser and try again.'
          : locationErrorCode === 3
            ? 'Finding your location timed out. Please try again.'
            : 'Your location could not be determined. Please try again.';
        setLocationError(message);
      } else {
        setLocationError(error instanceof Error ? error.message : 'Your location could not be determined.');
      }
    } finally {
      setIsLocating(false);
    }
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <AppContext.Provider value={{ 
      user, 
      setUser, 
      currentLocation,
      isLocating,
      locationError,
      locateUser,
      isChatOpen, 
      setIsChatOpen,
      isDarkMode,
      toggleDarkMode
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextProps => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};