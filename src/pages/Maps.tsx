import { useEffect, useState } from 'react';
import { ArrowLeft, LocateFixed, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { MapPlace, searchMapPlaces } from '../utils/location';

const Maps = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<MapPlace[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<MapPlace | null>(null);
  const { currentLocation, isLocating, locationError, locateUser } = useAppContext();

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setSearchError(null);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setIsSearching(true);
      setSearchError(null);
      try {
        const results = await searchMapPlaces(searchQuery.trim(), controller.signal);
        setSearchResults(results);
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') return;
        setSearchError(error instanceof Error ? error.message : 'Place search failed.');
      } finally {
        if (!controller.signal.aborted) setIsSearching(false);
      }
    }, 700);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [searchQuery]);

  useEffect(() => {
    if (!currentLocation) return;
    setSelectedPlace({
      id: 'current-location',
      name: currentLocation.city,
      address: currentLocation.address,
      latitude: currentLocation.latitude,
      longitude: currentLocation.longitude,
      city: currentLocation.city
    });
  }, [currentLocation]);

  const mapUrl = selectedPlace
    ? `https://maps.google.com/maps?q=${selectedPlace.latitude},${selectedPlace.longitude}&z=14&output=embed`
    : 'https://maps.google.com/maps?q=India&z=5&output=embed';
  const rentalsUrl = selectedPlace
    ? `/rentals?location=${encodeURIComponent(selectedPlace.city)}&lat=${selectedPlace.latitude}&lon=${selectedPlace.longitude}`
    : '/rentals';
  const bookingsUrl = selectedPlace
    ? `/bookings?location=${encodeURIComponent(selectedPlace.address)}`
    : '/bookings';

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 pt-24 pb-10">
        <div className="flex items-center justify-between gap-4 mb-8">
          <Link to="/" className="flex items-center text-white hover:text-indigo-300 transition-colors">
            <ArrowLeft className="h-5 w-5 mr-2" />
            <span>Back to Home</span>
          </Link>
          <button
            type="button"
            onClick={() => void locateUser()}
            disabled={isLocating}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white hover:bg-gray-700 disabled:opacity-60"
          >
            <LocateFixed className="h-4 w-4" />
            {isLocating ? 'Finding location...' : 'Use my location'}
          </button>
        </div>

        <div className="max-w-2xl mx-auto mb-6">
          <h1 className="text-3xl font-bold mb-2">Explore places</h1>
          <p className="text-gray-400 mb-5">Search Indian cities and landmarks to see them on the map.</p>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={event => setSearchQuery(event.target.value)}
              placeholder="Search a city, landmark or address..."
              aria-label="Search a city, landmark or address"
              className="w-full rounded-xl border border-gray-700 bg-gray-800 py-3 pl-11 pr-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {isSearching && (
              <span className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
            )}
            {searchResults.length > 0 && (
              <ul className="absolute z-20 mt-2 max-h-80 w-full overflow-y-auto rounded-xl border border-gray-700 bg-gray-800 shadow-xl">
                {searchResults.map(place => (
                  <li key={place.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPlace(place);
                        setSearchQuery(place.address);
                        setSearchResults([]);
                      }}
                      className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-gray-700"
                    >
                      <MapPin className="mt-1 h-5 w-5 shrink-0 text-indigo-400" />
                      <span>
                        <span className="block font-medium">{place.name}</span>
                        <span className="block text-sm text-gray-400">{place.address}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {searchError && <p role="alert" className="mt-3 text-sm text-red-300">{searchError}</p>}
          {locationError && <p role="alert" className="mt-3 text-sm text-red-300">{locationError}</p>}
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-700 bg-gray-800 shadow-xl">
          <div className="flex flex-col justify-between gap-3 border-b border-gray-700 p-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <h2 className="font-semibold">{selectedPlace?.name || 'India'}</h2>
              <p className="truncate text-sm text-gray-400">{selectedPlace?.address || 'Search for a place to center the map.'}</p>
            </div>
            {selectedPlace && (
              <div className="flex shrink-0 gap-4 text-sm">
                <Link to={bookingsUrl} className="text-indigo-300 hover:text-indigo-200">Plan a ride</Link>
                <Link to={rentalsUrl} className="text-indigo-300 hover:text-indigo-200">Nearby rentals</Link>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${selectedPlace.latitude},${selectedPlace.longitude}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-300 hover:text-indigo-200"
                >
                  Open map
                </a>
              </div>
            )}
          </div>
          <iframe
            key={mapUrl}
            title={selectedPlace ? `Map of ${selectedPlace.name}` : 'Map of India'}
            src={mapUrl}
            className="h-[55vh] min-h-96 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
};

export default Maps;
