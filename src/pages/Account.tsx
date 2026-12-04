import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, User, LogOut, CreditCard, Settings, Clock, MapPin, LocateFixed } from 'lucide-react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { useAppContext } from '../contexts/AppContext';
import { formatCurrency, formatDate } from '../utils/helpers';

const Account = () => {
  const { user, currentLocation, isLocating, locationError, locateUser } = useAppContext();
  
  if (!user) {
    return <LoginPage />;
  }
  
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
          
          <h1 className="text-2xl font-bold">My Account</h1>
          
          <Button variant="ghost" size="sm">
            <LogOut className="h-5 w-5 mr-2" />
            Sign Out
          </Button>
        </div>
        
        {/* Profile Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-1">
            <CardHeader>
              <h2 className="text-xl font-semibold">Profile</h2>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4">
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-1">{user.name}</h3>
                <p className="text-gray-400 mb-4">{user.email}</p>
                <div className="mb-5 w-full rounded-lg border border-gray-700 bg-gray-800/70 p-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium">Current location</p>
                      <p className="text-sm text-gray-400">
                        {currentLocation
                          ? [currentLocation.city, currentLocation.region].filter(Boolean).join(', ')
                          : 'Share your location to see your city'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void locateUser()}
                    disabled={isLocating}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-indigo-300 hover:text-indigo-200 disabled:opacity-60"
                  >
                    <LocateFixed className="h-4 w-4" />
                    {isLocating ? 'Finding location...' : 'Detect my location'}
                  </button>
                  {locationError && <p role="alert" className="mt-2 text-xs text-red-300">{locationError}</p>}
                </div>
                <div className="w-full mt-2 space-y-2">
                  <Button variant="outline" fullWidth className="justify-start">
                    <User className="h-5 w-5 mr-2" />
                    Edit Profile
                  </Button>
                  <Button variant="outline" fullWidth className="justify-start">
                    <CreditCard className="h-5 w-5 mr-2" />
                    Payment Methods
                  </Button>
                  <Button variant="outline" fullWidth className="justify-start">
                    <Settings className="h-5 w-5 mr-2" />
                    Account Settings
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="lg:col-span-2">
            <CardHeader>
              <h2 className="text-xl font-semibold">Account Summary</h2>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-700 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Total Spent</p>
                  <p className="text-2xl font-bold text-indigo-400">{formatCurrency(user.totalSpent)}</p>
                </div>
                <div className="bg-gray-700 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Total Bookings</p>
                  <p className="text-2xl font-bold">{user.bookings.length}</p>
                </div>
                <div className="bg-gray-700 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Loyalty Points</p>
                  <p className="text-2xl font-bold text-yellow-500">750</p>
                </div>
              </div>
              
              <h3 className="text-lg font-semibold mb-3">Upcoming Trips</h3>
              <p className="text-gray-400 mb-4">No upcoming trips. Start planning your next adventure!</p>
              
              <Link to="/trip-planning">
                <Button>
                  Plan a Trip
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
        
        {/* Recent Bookings */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-xl font-semibold">Recent Bookings</h2>
          </CardHeader>
          <CardContent>
            {user.bookings.length > 0 ? (
              <div className="space-y-4">
                {user.bookings.map(booking => (
                  <div key={booking.id} className="border border-gray-700 rounded-lg p-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center mb-2">
                          <MapPin className="h-5 w-5 mr-2 text-indigo-400" />
                          <div className="flex items-center">
                            <span>{booking.from}</span>
                            <ArrowRight className="h-4 w-4 mx-2" />
                            <span>{booking.to}</span>
                          </div>
                        </div>
                        <div className="flex items-center text-gray-400 text-sm">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{formatDate(booking.date)}</span>
                          <span className="mx-2">•</span>
                          <span>{booking.vehicleType}</span>
                          <span className="mx-2">•</span>
                          <span>{booking.distance} miles</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge variant="success">Completed</Badge>
                        <span className="text-lg font-bold text-indigo-400">
                          {formatCurrency(booking.price)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400">No booking history yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white flex items-center justify-center">
      <div className="max-w-md w-full p-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
              <p className="text-gray-400">Sign in to access your account</p>
            </div>
            
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input
                  type="email"
                  className="px-4 py-2 w-full rounded-md bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
                <input
                  type="password"
                  className="px-4 py-2 w-full rounded-md bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-gray-800"
                  />
                  <label htmlFor="remember" className="ml-2 text-sm text-gray-300">
                    Remember me
                  </label>
                </div>
                <a href="#" className="text-sm text-indigo-400 hover:text-indigo-300">
                  Forgot password?
                </a>
              </div>
              
              <Button fullWidth size="lg">
                Sign In
              </Button>
              
              <div className="text-center mt-4">
                <p className="text-sm text-gray-400">
                  Don't have an account? 
                  <a href="#" className="text-indigo-400 hover:text-indigo-300 ml-1">
                    Sign up
                  </a>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Account;