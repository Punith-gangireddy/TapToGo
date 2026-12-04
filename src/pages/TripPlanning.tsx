import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Clock, Users, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { trips } from '../data/trips';
import { formatCurrency } from '../utils/helpers';

const TripPlanning = () => {
  const [selectedTrip, setSelectedTrip] = useState<string | null>(null);
  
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
          
          <h1 className="text-2xl font-bold">Trip Planning</h1>
          
          <div className="w-24"></div> {/* Placeholder for balance */}
        </div>
        
        {/* Introduction */}
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">Discover Your Perfect Journey</h2>
          <p className="text-gray-300">
            Explore our carefully curated trip packages designed to provide unforgettable experiences.
            From coastal adventures to urban explorations, find the perfect getaway for your next vacation.
          </p>
        </div>
        
        {/* Trip Packages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {trips.map(trip => (
            <Card 
              key={trip.id}
              className="transition-transform hover:scale-102 cursor-pointer"
              onClick={() => setSelectedTrip(trip.id)}
            >
              <div className="relative h-48 overflow-hidden rounded-t-lg">
                <img 
                  src={trip.image} 
                  alt={`${trip.destination} tourist destination`}
                  onError={event => { event.currentTarget.style.display = 'none'; }}
                  className="w-full h-full object-cover"
                />
                {trip.imageCredit && trip.imageSource && (
                  <a
                    href={trip.imageSource}
                    target="_blank"
                    rel="noreferrer"
                    onClick={event => event.stopPropagation()}
                    className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-1 text-[10px] text-white/90 hover:text-white"
                  >
                    Photo: {trip.imageCredit}
                  </a>
                )}
                <div className="absolute top-4 right-4">
                  <Badge variant="primary">{trip.days} Days</Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold mb-2">{trip.title}</h3>
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">{trip.description}</p>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="block text-sm text-gray-400">Price per person</span>
                    <span className="text-lg font-bold text-indigo-400">
                      {formatCurrency(trip.price)}
                    </span>
                  </div>
                  <Button variant="ghost">
                    Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* Custom Trip Planning */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Create Your Custom Trip</h2>
            <p className="text-gray-300">
              Don't see what you're looking for? Let us help you design a personalized journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Destination</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Where to?"
                  className="pl-10 pr-4 py-2 w-full rounded-md bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Start Date</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="date"
                  className="pl-10 pr-4 py-2 w-full rounded-md bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Duration</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Clock className="h-5 w-5 text-gray-400" />
                </div>
                <select className="pl-10 pr-4 py-2 w-full rounded-md bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                  <option value="">Select duration</option>
                  <option value="3">3 days</option>
                  <option value="5">5 days</option>
                  <option value="7">7 days</option>
                  <option value="10">10 days</option>
                  <option value="14">14 days</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Travelers</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Users className="h-5 w-5 text-gray-400" />
                </div>
                <select className="pl-10 pr-4 py-2 w-full rounded-md bg-gray-700 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                  <option value="1">1 person</option>
                  <option value="2">2 people</option>
                  <option value="3">3 people</option>
                  <option value="4">4 people</option>
                  <option value="5">5+ people</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center">
            <Button size="lg">
              Create Custom Trip
            </Button>
          </div>
        </div>
        
        {/* Trip Details Modal */}
        {selectedTrip && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50" onClick={() => setSelectedTrip(null)}>
            <div className="bg-gray-800 rounded-lg max-w-3xl w-full overflow-hidden" onClick={e => e.stopPropagation()}>
              {trips.filter(t => t.id === selectedTrip).map(trip => (
                <div key={trip.id}>
                  <div className="relative h-64">
                    <img 
                      src={trip.image} 
                      alt={`${trip.destination} tourist destination`}
                      onError={event => { event.currentTarget.style.display = 'none'; }}
                      className="w-full h-full object-cover"
                    />
                    {trip.imageCredit && trip.imageSource && (
                      <a
                        href={trip.imageSource}
                        target="_blank"
                        rel="noreferrer"
                        onClick={event => event.stopPropagation()}
                        className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-1 text-[10px] text-white/90 hover:text-white"
                      >
                        Photo: {trip.imageCredit}
                      </a>
                    )}
                    <div className="absolute top-4 right-4">
                      <Badge variant="primary">{trip.days} Days</Badge>
                    </div>
                    <button 
                      className="absolute top-4 left-4 bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-70 transition-colors"
                      onClick={() => setSelectedTrip(null)}
                    >
                      <span className="text-xl font-bold">×</span>
                    </button>
                  </div>
                  
                  <div className="p-6">
                    <h2 className="text-2xl font-bold mb-2">{trip.title}</h2>
                    <p className="text-gray-300 mb-6">{trip.description}</p>
                    
                    {/* Highlights */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-3">Trip Highlights</h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {trip.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-center">
                            <span className="mr-2 text-indigo-400">✓</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Itinerary */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-3">Itinerary</h3>
                      <div className="space-y-4">
                        {trip.itinerary.map((day) => (
                          <div key={day.day} className="flex">
                            <div className="mr-4 relative">
                              <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center">
                                {day.day}
                              </div>
                              {day.day < trip.itinerary.length && (
                                <div className="absolute top-8 bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-gray-600"></div>
                              )}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium mb-2">Day {day.day}</h4>
                              <ul className="space-y-1 text-gray-300">
                                {day.activities.map((activity, i) => (
                                  <li key={i} className="flex items-start">
                                    <ArrowRight className="h-4 w-4 mr-2 mt-1 text-indigo-400" />
                                    {activity}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-700 pt-6">
                      <div>
                        <span className="block text-sm text-gray-400">Price per person</span>
                        <span className="text-2xl font-bold text-indigo-400">
                          {formatCurrency(trip.price)}
                        </span>
                      </div>
                      <Button size="lg" className="sm:w-auto w-full">
                        Book This Trip
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TripPlanning;