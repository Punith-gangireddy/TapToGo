import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, MapPin, ArrowRight, Car, Bike, Bus } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { searchLocations, getDistance, calculatePrice, formatCurrency } from '../utils/helpers';
import { vehicles } from '../data/vehicles';

const Bookings = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialLocation = queryParams.get('location') || '';
  
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState(initialLocation);
  const [fromSuggestions, setFromSuggestions] = useState<string[]>([]);
  const [toSuggestions, setToSuggestions] = useState<string[]>([]);
  const [distance, setDistance] = useState<number | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedVehicleType, setSelectedVehicleType] = useState<string | null>(null);
  
  // Simplified pricing (in a real app, this would be more complex)
  const pricePerMile = {
    'car': 0.8,
    'xl-car': 1.2,
    'bike': 0.5,
    'bus': 1.8
  };
  
  useEffect(() => {
    const searchFrom = async () => {
      if (fromLocation.trim() === '') {
        setFromSuggestions([]);
        return;
      }
      
      const results = await searchLocations(fromLocation);
      setFromSuggestions(results);
    };
    
    const debounceTimeout = setTimeout(searchFrom, 300);
    return () => clearTimeout(debounceTimeout);
  }, [fromLocation]);
  
  useEffect(() => {
    const searchTo = async () => {
      if (toLocation.trim() === '') {
        setToSuggestions([]);
        return;
      }
      
      const results = await searchLocations(toLocation);
      setToSuggestions(results);
    };
    
    const debounceTimeout = setTimeout(searchTo, 300);
    return () => clearTimeout(debounceTimeout);
  }, [toLocation]);
  
  const handleSelectFrom = (location: string) => {
    setFromLocation(location);
    setFromSuggestions([]);
    calculateRouteDistance();
  };
  
  const handleSelectTo = (location: string) => {
    setToLocation(location);
    setToSuggestions([]);
    calculateRouteDistance();
  };
  
  const calculateRouteDistance = async () => {
    if (fromLocation.trim() === '' || toLocation.trim() === '') {
      setDistance(null);
      return;
    }
    
    setIsSearching(true);
    try {
      const calculatedDistance = await getDistance(fromLocation, toLocation);
      setDistance(calculatedDistance);
    } catch (error) {
      console.error('Error calculating distance:', error);
    } finally {
      setIsSearching(false);
    }
  };
  
  const handleSearchRoute = () => {
    calculateRouteDistance();
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4 pt-20 pb-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link 
            to="/" 
            className="flex items-center text-white hover:text-indigo-300 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            <span>Back to Home</span>
          </Link>
          
          <h1 className="text-2xl font-bold">Bookings</h1>
          
          <div className="w-24"></div> {/* Placeholder for balance */}
        </div>
        
        {/* Booking Form */}
        <div className="max-w-3xl mx-auto">
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* From Location */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-300 mb-1">From</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MapPin className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={fromLocation}
                      onChange={(e) => setFromLocation(e.target.value)}
                      placeholder="Enter starting location"
                      className="pl-10 pr-4 py-2 w-full rounded-md bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  
                  {fromSuggestions.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-gray-800 border border-gray-700 rounded-md shadow-lg max-h-60 overflow-auto">
                      {fromSuggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          className="w-full text-left px-4 py-2 hover:bg-gray-700 transition-colors flex items-center"
                          onClick={() => handleSelectFrom(suggestion)}
                        >
                          <MapPin className="h-4 w-4 mr-2 text-indigo-400" />
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                
                {/* To Location */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-300 mb-1">To</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MapPin className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={toLocation}
                      onChange={(e) => setToLocation(e.target.value)}
                      placeholder="Enter destination"
                      className="pl-10 pr-4 py-2 w-full rounded-md bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  
                  {toSuggestions.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-gray-800 border border-gray-700 rounded-md shadow-lg max-h-60 overflow-auto">
                      {toSuggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          className="w-full text-left px-4 py-2 hover:bg-gray-700 transition-colors flex items-center"
                          onClick={() => handleSelectTo(suggestion)}
                        >
                          <MapPin className="h-4 w-4 mr-2 text-indigo-400" />
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex justify-center">
                <Button 
                  onClick={handleSearchRoute}
                  disabled={!fromLocation || !toLocation || isSearching}
                  className="px-8"
                >
                  {isSearching ? 'Calculating...' : 'Find Routes'}
                </Button>
              </div>
            </CardContent>
          </Card>
          
          {/* Results */}
          {distance !== null && (
            <div>
              <div className="mb-6 text-center">
                <h2 className="text-xl font-semibold mb-2">Route Information</h2>
                <div className="flex items-center justify-center text-gray-300">
                  <span>{fromLocation}</span>
                  <ArrowRight className="h-4 w-4 mx-2" />
                  <span>{toLocation}</span>
                </div>
                <p className="text-indigo-400 font-medium mt-1">Distance: {distance} miles</p>
              </div>
              
              <h3 className="text-lg font-semibold mb-4">Available Travel Options</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Car option */}
                <VehicleOption
                  icon={<Car className="h-8 w-8" />}
                  type="car"
                  label="Economy & Premium Cars"
                  distance={distance}
                  pricePerMile={pricePerMile['car']}
                  isSelected={selectedVehicleType === 'car'}
                  onSelect={() => setSelectedVehicleType('car')}
                />
                
                {/* XL Car option */}
                <VehicleOption
                  icon={<Car className="h-8 w-8" />}
                  type="xl-car"
                  label="SUVs & XL-Cars"
                  distance={distance}
                  pricePerMile={pricePerMile['xl-car']}
                  isSelected={selectedVehicleType === 'xl-car'}
                  onSelect={() => setSelectedVehicleType('xl-car')}
                />
                
                {/* Bike option */}
                <VehicleOption
                  icon={<Bike className="h-8 w-8" />}
                  type="bike"
                  label="Bikes & Scooters"
                  distance={distance}
                  pricePerMile={pricePerMile['bike']}
                  isSelected={selectedVehicleType === 'bike'}
                  onSelect={() => setSelectedVehicleType('bike')}
                  disabled={distance > 30}
                  disabledReason="Distance too far for bikes"
                />
                
                {/* Bus option */}
                <VehicleOption
                  icon={<Bus className="h-8 w-8" />}
                  type="bus"
                  label="Minibuses & Vans"
                  distance={distance}
                  pricePerMile={pricePerMile['bus']}
                  isSelected={selectedVehicleType === 'bus'}
                  onSelect={() => setSelectedVehicleType('bus')}
                />
              </div>
              
              {selectedVehicleType && (
                <div className="mt-8 text-center">
                  <Button size="lg">
                    Book Now
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface VehicleOptionProps {
  icon: React.ReactNode;
  type: string;
  label: string;
  distance: number;
  pricePerMile: number;
  isSelected: boolean;
  onSelect: () => void;
  disabled?: boolean;
  disabledReason?: string;
}

const VehicleOption = ({
  icon,
  type,
  label,
  distance,
  pricePerMile,
  isSelected,
  onSelect,
  disabled = false,
  disabledReason
}: VehicleOptionProps) => {
  const price = calculatePrice(distance, pricePerMile);
  const vehicleExample = vehicles.find(v => v.category.toLowerCase().includes(type.toLowerCase()));
  
  return (
    <Card 
      className={`transition-transform cursor-pointer ${
        isSelected ? 'ring-2 ring-indigo-500' : ''
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-102'}`}
      onClick={() => !disabled && onSelect()}
    >
      <CardContent className="p-4">
        <div className="flex items-center mb-3">
          <div className="bg-gray-700 p-2 rounded-full mr-3">
            {icon}
          </div>
          <div>
            <h4 className="font-medium">{label}</h4>
            {vehicleExample && (
              <p className="text-sm text-gray-400">eg. {vehicleExample.name}</p>
            )}
          </div>
        </div>
        
        {disabled ? (
          <p className="text-yellow-500 text-sm">{disabledReason}</p>
        ) : (
          <div className="flex justify-between items-center">
            <div>
              <span className="block text-sm text-gray-400">Estimated price</span>
              <span className="text-lg font-bold text-indigo-400">
                {formatCurrency(price)}
              </span>
            </div>
            <div className="w-5 h-5 rounded-full border-2 border-gray-500 flex items-center justify-center">
              {isSelected && (
                <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Bookings;