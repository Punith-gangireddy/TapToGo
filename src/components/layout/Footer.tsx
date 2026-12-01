import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">TravelPro</h3>
            <p className="mb-4">Experience premium travel solutions with our all-in-one platform for planning, booking, and enjoying your perfect trip.</p>
            <div className="flex space-x-4">
              <SocialIcon icon={<Facebook className="h-5 w-5" />} />
              <SocialIcon icon={<Twitter className="h-5 w-5" />} />
              <SocialIcon icon={<Instagram className="h-5 w-5" />} />
              <SocialIcon icon={<Youtube className="h-5 w-5" />} />
            </div>
          </div>
          
          <div>
            <h4 className="text-white text-md font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <FooterLink to="/maps">Maps & Navigation</FooterLink>
              <FooterLink to="/rentals">Vehicle Rentals</FooterLink>
              <FooterLink to="/trip-planning">Trip Planning</FooterLink>
              <FooterLink to="/bookings">Bookings</FooterLink>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white text-md font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <FooterLink to="/about">About Us</FooterLink>
              <FooterLink to="/careers">Careers</FooterLink>
              <FooterLink to="/blog">Blog</FooterLink>
              <FooterLink to="/press">Press</FooterLink>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white text-md font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <FooterLink to="/help">Help Center</FooterLink>
              <FooterLink to="/contact">Contact Us</FooterLink>
              <FooterLink to="/privacy">Privacy Policy</FooterLink>
              <FooterLink to="/terms">Terms of Service</FooterLink>
            </ul>
            <div className="mt-4">
              <div className="flex items-center text-indigo-400">
                <Mail className="h-5 w-5 mr-2" />
                <span>support@travelpro.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} TravelPro. All rights reserved.</p>
          <div className="mt-4 md:mt-0">
            <select className="bg-gray-800 text-gray-300 rounded px-3 py-1 border border-gray-700">
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }: { icon: React.ReactNode }) => (
  <a
    href="#"
    className="bg-gray-800 hover:bg-indigo-600 transition-colors p-2 rounded-full"
  >
    {icon}
  </a>
);

const FooterLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <li>
    <Link to={to} className="hover:text-white transition-colors">
      {children}
    </Link>
  </li>
);

export default Footer;