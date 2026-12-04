export interface MapPlace {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  city: string;
}

export interface DetectedLocation {
  city: string;
  region: string;
  address: string;
  latitude: number;
  longitude: number;
}

interface NominatimResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
  address?: {
    city?: string;
    town?: string;
    village?: string;
    municipality?: string;
    county?: string;
    state?: string;
  };
}

const NOMINATIM_URL = 'https://nominatim.openstreetmap.org';

const getCity = (address?: NominatimResult['address']): string =>
  address?.city || address?.town || address?.village || address?.municipality || address?.county || '';

export const searchMapPlaces = async (query: string, signal?: AbortSignal): Promise<MapPlace[]> => {
  const params = new URLSearchParams({
    q: query,
    format: 'jsonv2',
    addressdetails: '1',
    limit: '6',
    countrycodes: 'in'
  });
  const response = await fetch(`${NOMINATIM_URL}/search?${params}`, { signal });
  if (!response.ok) {
    throw new Error('Place search is unavailable right now. Please try again.');
  }

  const results: NominatimResult[] = await response.json();
  return results.map(result => ({
    id: String(result.place_id),
    name: getCity(result.address) || result.display_name.split(',')[0],
    address: result.display_name,
    latitude: Number(result.lat),
    longitude: Number(result.lon),
    city: getCity(result.address) || result.display_name.split(',')[0]
  }));
};

export const reverseGeocode = async (latitude: number, longitude: number): Promise<DetectedLocation> => {
  const params = new URLSearchParams({
    lat: String(latitude),
    lon: String(longitude),
    format: 'jsonv2',
    addressdetails: '1'
  });
  const response = await fetch(`${NOMINATIM_URL}/reverse?${params}`);
  if (!response.ok) {
    throw new Error('Your location was found, but the city name could not be loaded.');
  }

  const result: NominatimResult = await response.json();
  const city = getCity(result.address);
  if (!city) {
    throw new Error('We could not identify a city for your current location.');
  }

  return {
    city,
    region: result.address?.state || '',
    address: result.display_name,
    latitude,
    longitude
  };
};
