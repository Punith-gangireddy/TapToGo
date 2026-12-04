import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, Star, Fuel, Users, Cog, CheckCircle2, X, Car, LocateFixed, MapPin } from 'lucide-react';
import { vehicles, vehicleCategories } from '../data/vehicles';
import { Vehicle } from '../types';
import Button from '../components/ui/Button';
import RentalBookingForm from '../components/ui/RentalBookingForm';
import { useBookings } from '../contexts/BookingsContext';
import { useAppContext } from '../contexts/AppContext';
import { formatCurrency } from '../utils/helpers';

const distanceBetween = (latitudeA: number, longitudeA: number, latitudeB: number, longitudeB: number) => {
  const radians = (degrees: number) => degrees * Math.PI / 180;
  const latitudeDifference = radians(latitudeB - latitudeA);
  const longitudeDifference = radians(longitudeB - longitudeA);
  const distance = Math.sin(latitudeDifference / 2) ** 2
    + Math.cos(radians(latitudeA)) * Math.cos(radians(latitudeB)) * Math.sin(longitudeDifference / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(distance), Math.sqrt(1 - distance));
};

const Rentals = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchLocation = queryParams.get('location');
  const { addRentalBooking } = useBookings();
  const { currentLocation, isLocating, locationError, locateUser } = useAppContext();

  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingVehicle, setBookingVehicle] = useState<Vehicle | null>(null);
  const [confirmedVehicle, setConfirmedVehicle] = useState<string | null>(null);

  const queryLatitudeValue = queryParams.get('lat');
  const queryLongitudeValue = queryParams.get('lon');
  const queryLatitude = Number(queryLatitudeValue);
  const queryLongitude = Number(queryLongitudeValue);
  const hasQueryCoordinates = queryLatitudeValue !== null && queryLatitudeValue.trim() !== ''
    && queryLongitudeValue !== null && queryLongitudeValue.trim() !== ''
    && Number.isFinite(queryLatitude) && Math.abs(queryLatitude) <= 90
    && Number.isFinite(queryLongitude) && Math.abs(queryLongitude) <= 180;
  const originLatitude = hasQueryCoordinates ? queryLatitude : currentLocation?.latitude;
  const originLongitude = hasQueryCoordinates ? queryLongitude : currentLocation?.longitude;

  const nearestBranch = useMemo(() => {
    if (originLatitude === undefined || originLongitude === undefined) return null;
    const branches = new Map(vehicles.map(vehicle => [vehicle.rentalLocation.city, vehicle.rentalLocation]));
    return [...branches.values()]
      .map(branch => ({
        ...branch,
        distance: distanceBetween(originLatitude, originLongitude, branch.latitude, branch.longitude)
      }))
      .sort((a, b) => a.distance - b.distance)[0] || null;
  }, [originLatitude, originLongitude]);

  const filteredVehicles = useMemo(() => {
    let result = nearestBranch
      ? vehicles.filter(vehicle => vehicle.rentalLocation.city === nearestBranch.city)
      : vehicles;
    if (activeFilter !== 'All') {
      result = result.filter(v => v.category === activeFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(v =>
        v.name.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeFilter, searchQuery, nearestBranch]);

  const handleBookingConfirm = (vehicle: Vehicle, booking: {
    pickupLocation: string;
    dropLocation: string;
    pickupDate: string;
    pickupTime: string;
    dropDate: string;
    dropTime: string;
    passengers: number;
    serviceMode: 'self-drive' | 'chauffeur';
    totalAmount: number;
    customerName: string;
  }) => {
    const days = Math.max(1, Math.ceil((new Date(booking.dropDate).getTime() - new Date(booking.pickupDate).getTime()) / 86400000));
    addRentalBooking({
      id: `RB-${Date.now()}`,
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      pickupLocation: booking.pickupLocation,
      dropLocation: booking.dropLocation,
      pickupDate: booking.pickupDate,
      pickupTime: booking.pickupTime,
      dropDate: booking.dropDate,
      dropTime: booking.dropTime,
      passengers: booking.passengers,
      serviceMode: booking.serviceMode,
      days,
      dailyPrice: vehicle.pricePerDay,
      deposit: Math.round(vehicle.pricePerDay * 2),
      taxes: Math.round((vehicle.pricePerDay * days + (booking.serviceMode === 'chauffeur' ? 1200 * days : 0)) * 0.12),
      totalAmount: booking.totalAmount,
      customerName: booking.customerName,
      status: 'upcoming',
      bookedOn: new Date().toISOString().split('T')[0]
    });
    setConfirmedVehicle(vehicle.id);
    setBookingVehicle(null);
  };

  return (
    <div className="min-h-screen bg-navy-950">
      {/* Hero */}
      <section className="relative pt-28 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-navy-950 to-navy-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="relative container mx-auto px-4">
          <p className="text-purple-400 font-semibold tracking-wide uppercase text-sm mb-2">Premium Car Rentals</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            {(searchLocation || currentLocation) ? <>Cars near <span className="bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">{(searchLocation || currentLocation?.city)?.split(',')[0]}</span></> : <>Drive India, <span className="bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">Your Way</span></>}
          </h1>
          <p className="text-gray-400 max-w-2xl">From the nimble Swift to the mighty Fortuner — self-drive or with chauffeur, across 40+ Indian cities.</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void locateUser()}
              disabled={isLocating}
              className="inline-flex items-center gap-2 rounded-lg border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-200 hover:bg-purple-500/20 disabled:opacity-60"
            >
              <LocateFixed className="h-4 w-4" />
              {isLocating ? 'Finding location...' : currentLocation ? 'Refresh my location' : 'Find cars near me'}
            </button>
            {nearestBranch && (
              <p className="inline-flex items-center gap-1.5 text-sm text-gray-400">
                <MapPin className="h-4 w-4 text-purple-400" />
                Nearest pickup: {nearestBranch.city} · {Math.round(nearestBranch.distance)} km away
              </p>
            )}
          </div>
          {locationError && <p role="alert" className="mt-3 text-sm text-red-300">{locationError}</p>}
          {nearestBranch && (
            <p className="mt-2 text-xs text-gray-500">Showing demo fleet vehicles available at the closest pickup location.</p>
          )}
        </div>
      </section>

      {/* Search + Filters */}
      <section className="container mx-auto px-4 mb-8 sticky top-16 z-30">
        <div className="backdrop-blur-xl bg-navy-900/70 border border-white/10 rounded-2xl p-4 shadow-2xl">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by car name or brand..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-800/60 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {['All', ...vehicleCategories].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    activeFilter === cat
                      ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg shadow-purple-600/30'
                      : 'bg-navy-800/60 border border-white/10 text-gray-400 hover:text-white hover:border-purple-500/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cars Grid */}
      <section className="container mx-auto px-4 pb-20">
        {filteredVehicles.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-lg">No cars found for "{searchQuery}". Try a different search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map(vehicle => (
              <article
                key={vehicle.id}
                className="group relative rounded-2xl overflow-hidden bg-navy-900 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-600/20"
              >
                <div className="relative h-52 overflow-hidden">
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy-800 to-navy-950 text-gray-500">
                    <Car className="h-10 w-10 text-purple-400/70" />
                    <span className="text-xs">Photo unavailable</span>
                  </div>
                  {vehicle.image && (
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      loading="lazy"
                      onError={event => { event.currentTarget.style.display = 'none'; }}
                      className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-purple-600/90 text-white backdrop-blur-sm">
                    {vehicle.category}
                  </span>
                  {vehicle.imageCredit && vehicle.imageSource && (
                    <a
                      href={vehicle.imageSource}
                      target="_blank"
                      rel="noreferrer"
                      className="absolute bottom-2 right-2 text-[10px] text-white/80 hover:text-white"
                    >
                      Photo: {vehicle.imageCredit}
                    </a>
                  )}
                  <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-navy-950/80 text-amber-400 backdrop-blur-sm">
                    <Star className="h-3 w-3 fill-amber-400" /> {vehicle.rating}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">{vehicle.name}</h3>
                      <p className="text-sm text-gray-500">{vehicle.reviews.toLocaleString('en-IN')} reviews</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-400 mb-4">
                    <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-purple-400" />{vehicle.seats} seats</span>
                    <span className="flex items-center gap-1.5"><Fuel className="h-4 w-4 text-purple-400" />{vehicle.fuel}</span>
                    <span className="flex items-center gap-1.5"><Cog className="h-4 w-4 text-purple-400" />{vehicle.transmission}</span>
                  </div>
                  {nearestBranch && (
                    <p className="mb-4 flex items-center gap-1.5 text-xs text-gray-500">
                      <MapPin className="h-3.5 w-3.5 text-purple-400" />
                      Pickup in {vehicle.rentalLocation.city}
                    </p>
                  )}

                  <div className="flex items-end justify-between">
                    <div>
                      <span className="block text-xs text-gray-500">Starting from</span>
                      <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                        {formatCurrency(vehicle.pricePerDay)}
                        <span className="text-sm font-normal text-gray-500">/day</span>
                      </span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => { setConfirmedVehicle(null); setBookingVehicle(vehicle); }}
                      className="rounded-xl"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Booking Modal */}
      {bookingVehicle && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setBookingVehicle(null)}
        >
          <div
            className="bg-navy-900 border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-navy-900/95 backdrop-blur-sm border-b border-white/10 px-6 py-4 flex items-center justify-between z-10">
              <div>
                <h2 className="text-xl font-bold text-white">Book {bookingVehicle.name}</h2>
                <p className="text-sm text-gray-500">{formatCurrency(bookingVehicle.pricePerDay)}/day · {bookingVehicle.seats} seats · {bookingVehicle.fuel}</p>
              </div>
              <button onClick={() => setBookingVehicle(null)} className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <RentalBookingForm
                vehicle={bookingVehicle}
                onCancel={() => setBookingVehicle(null)}
                onConfirm={booking => handleBookingConfirm(bookingVehicle, booking)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Toast */}
      {confirmedVehicle && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md">
          <div className="flex items-start gap-3 rounded-2xl bg-emerald-950/95 border border-emerald-500/40 p-4 shadow-2xl backdrop-blur">
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-emerald-300">Rental confirmed (demo)</p>
              <p className="text-sm text-emerald-200/70 mt-0.5">
                Your {vehicles.find(v => v.id === confirmedVehicle)?.name} booking is saved. This is a demo confirmation — no real payment was charged. View it under Bookings.
              </p>
            </div>
            <button onClick={() => setConfirmedVehicle(null)} className="text-emerald-400/60 hover:text-emerald-300 transition">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Rentals;
