import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Search, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Input from '../components/ui/Input';
import { searchLocations } from '../utils/helpers';

const Maps = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleSearch = async () => {
      if (searchQuery.trim() === '') {
        setSearchResults([]);
        return;
      }
      
      setIsSearching(true);
      try {
        const results = await searchLocations(searchQuery);
        setSearchResults(results);
      } catch (error) {
        console.error('Error searching locations:', error);
      } finally {
        setIsSearching(false);
      }
    };

    const debounceTimeout = setTimeout(handleSearch, 300);
    return () => clearTimeout(debounceTimeout);
  }, [searchQuery]);

  const handleSelectLocation = (location: string) => {
    setSelectedLocation(location);
    setSearchQuery(location);
    setSearchResults([]);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white relative">
      {/* Map Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-40" 
        style={{ 
          backgroundImage: 'url(https://images.pexels.com/photos/4449791/pexels-photo-4449791.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)'
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900/70 to-gray-900 z-10" />
      
      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 pt-20 pb-10">
        <div className="flex items-center mb-8">
          <Link 
            to="/" 
            className="flex items-center text-white hover:text-indigo-300 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            <span>Back to Home</span>
          </Link>
        </div>
        
        {/* Search Area */}
        <div className="max-w-md mx-auto">
          <div className="mb-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search locations..."
                className="pl-10 pr-4 py-3 w-full rounded-lg bg-gray-800/90 backdrop-blur-sm border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
              />
              {isSearching && (
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <div className="animate-spin h-5 w-5 border-2 border-indigo-500 rounded-full border-t-transparent"></div>
                </div>
              )}
            </div>
            
            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="mt-2 bg-gray-800/90 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden shadow-lg">
                <ul>
                  {searchResults.map((location, index) => (
                    <li key={index}>
                      <button
                        onClick={() => handleSelectLocation(location)}
                        className="w-full px-4 py-3 text-left hover:bg-gray-700/50 flex items-center transition-colors"
                      >
                        <MapPin className="h-5 w-5 mr-2 text-indigo-400" />
                        {location}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
        
        {/* Selected Location Information */}
        {selectedLocation && (
          <div className="max-w-md mx-auto mt-8 p-4 bg-gray-800/90 backdrop-blur-sm rounded-lg border border-gray-700 shadow-lg">
            <h3 className="text-xl font-semibold mb-3 flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-indigo-400" />
              {selectedLocation}
            </h3>
            <div className="space-y-2">
              <p className="text-gray-300">
                <span className="font-medium">Address:</span> 123 Example Street, {selectedLocation}
              </p>
              <div className="flex justify-between">
                <Link 
                  to={`/bookings?location=${encodeURIComponent(selectedLocation)}`}
                  className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                >
                  Book a ride to this location
                </Link>
                <Link 
                  to={`/rentals?location=${encodeURIComponent(selectedLocation)}`}
                  className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                >
                  Find nearby rentals
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Map Controls */}
      <div className="absolute bottom-10 right-10 z-20 flex flex-col space-y-3">
        <button className="h-10 w-10 bg-gray-800/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-gray-700 hover:bg-gray-700/90 transition-colors">
          <span className="text-xl font-bold">+</span>
        </button>
        <button className="h-10 w-10 bg-gray-800/90 backdrop-blur-sm rounded-full flex items-center justify-center border border-gray-700 hover:bg-gray-700/90 transition-colors">
          <span className="text-xl font-bold">-</span>
        </button>
      </div>
    </div>
  );
};

export default Maps;