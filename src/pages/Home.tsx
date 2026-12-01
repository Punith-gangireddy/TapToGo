import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Car, Calendar, Compass, ChevronRight } from 'lucide-react';
import Button from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';

const Home = () => {
  return (
    <div className="bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{ 
            backgroundImage: 'url(https://images.pexels.com/photos/1252500/pexels-photo-1252500.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)' 
          }}
        ></div>
        
        <div className="container mx-auto px-4 h-full flex items-center relative z-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Your Premium Travel Experience Starts Here
            </h1>
            <p className="text-xl mb-8">
              Book rentals, plan trips, and navigate to your next adventure with our all-in-one travel platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/rentals">
                <Button size="lg">
                  Find a Rental
                </Button>
              </Link>
              <Link to="/trip-planning">
                <Button variant="outline" size="lg">
                  Plan a Trip
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Premium Travel Services</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<MapPin className="h-10 w-10" />}
              title="Interactive Maps"
              description="Find your way with detailed maps and location services. Search and navigate with ease."
              linkTo="/maps"
            />
            <FeatureCard 
              icon={<Car className="h-10 w-10" />}
              title="Premium Rentals"
              description="Choose from a variety of vehicles to suit your travel needs and style."
              linkTo="/rentals"
            />
            <FeatureCard 
              icon={<Compass className="h-10 w-10" />}
              title="Trip Planning"
              description="Discover carefully curated travel packages and create your perfect itinerary."
              linkTo="/trip-planning"
            />
            <FeatureCard 
              icon={<Calendar className="h-10 w-10" />}
              title="Easy Bookings"
              description="Book your travel arrangements quickly and securely with our streamlined process."
              linkTo="/bookings"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Travelers Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard 
              quote="The vehicle rental process was seamless and the car was in pristine condition. Highly recommend!"
              author="Michael S."
              location="New York, NY"
            />
            <TestimonialCard 
              quote="Their trip planning service saved me hours of research. The itinerary was perfect for our family vacation."
              author="Jennifer L."
              location="Chicago, IL"
            />
            <TestimonialCard 
              quote="The booking system is so intuitive, and their customer service is exceptional. Will definitely use again!"
              author="David T."
              location="San Francisco, CA"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-indigo-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Begin Your Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Create an account today and unlock premium travel experiences with exclusive benefits.
          </p>
          <Link to="/account">
            <Button size="lg">
              Get Started
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  linkTo: string;
}

const FeatureCard = ({ icon, title, description, linkTo }: FeatureCardProps) => {
  return (
    <Card className="h-full transition-transform hover:scale-105">
      <CardContent className="p-6 flex flex-col items-center text-center h-full">
        <div className="p-3 rounded-full bg-indigo-900 mb-4">
          {icon}
        </div>
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-gray-300 mb-4 flex-grow">{description}</p>
        <Link 
          to={linkTo} 
          className="text-indigo-400 hover:text-indigo-300 font-medium flex items-center"
        >
          Learn more <ChevronRight className="h-4 w-4 ml-1" />
        </Link>
      </CardContent>
    </Card>
  );
};

interface TestimonialCardProps {
  quote: string;
  author: string;
  location: string;
}

const TestimonialCard = ({ quote, author, location }: TestimonialCardProps) => {
  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="text-indigo-400 mb-4 text-4xl">"</div>
        <p className="text-gray-300 mb-6 italic">{quote}</p>
        <div>
          <p className="font-semibold">{author}</p>
          <p className="text-gray-400 text-sm">{location}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default Home;