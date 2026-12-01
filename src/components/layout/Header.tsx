import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, User, Sun, Moon } from 'lucide-react';
import Button from '../ui/Button';
import { useAppContext } from '../../contexts/AppContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { isDarkMode, toggleDarkMode } = useAppContext();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-gray-900/95 backdrop-blur-sm shadow-lg py-2'
          : 'bg-gradient-to-b from-gray-900 to-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-white text-xl font-bold">Tap to Go</Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <NavLinks />
          </nav>
          
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={toggleDarkMode}
              className="text-gray-300 hover:text-white p-2 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <Link to="/account">
              <Button variant="ghost" className="text-white hover:bg-gray-800/50">
                <User className="h-5 w-5 mr-2" />
                Account
              </Button>
            </Link>
          </div>
          
          <button
            className="md:hidden text-white"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden bg-gray-800/95 backdrop-blur-sm mt-2">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <div className="flex flex-col space-y-3">
              <NavLinks mobile />
            </div>
            <hr className="border-gray-700" />
            <div className="flex justify-between items-center">
              <button
                onClick={toggleDarkMode}
                className="text-gray-300 hover:text-white p-2 flex items-center"
              >
                {isDarkMode ? (
                  <><Sun className="h-5 w-5 mr-2" /> Light Mode</>
                ) : (
                  <><Moon className="h-5 w-5 mr-2" /> Dark Mode</>
                )}
              </button>
              <Link to="/account" className="block">
                <Button variant="ghost" className="text-white">
                  <User className="h-5 w-5 mr-2" />
                  Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

interface NavLinksProps {
  mobile?: boolean;
}

const NavLinks = ({ mobile = false }: NavLinksProps) => {
  const location = useLocation();
  const links = [
    { 
      to: '/maps', 
      label: 'Maps',
      bg: 'https://images.pexels.com/photos/4449791/pexels-photo-4449791.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    { 
      to: '/rentals', 
      label: 'Rentals',
      bg: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    { 
      to: '/trip-planning', 
      label: 'Trip Planning',
      bg: 'https://images.pexels.com/photos/7412069/pexels-photo-7412069.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
    { 
      to: '/bookings', 
      label: 'Bookings',
      bg: 'https://images.pexels.com/photos/3760529/pexels-photo-3760529.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
    },
  ];

  if (mobile) {
    return (
      <>
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`block py-2 text-base font-medium relative overflow-hidden rounded-lg ${
              location.pathname === link.to
                ? 'text-white bg-indigo-600'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'
            }`}
          >
            <div 
              className="absolute inset-0 opacity-20 bg-cover bg-center"
              style={{ backgroundImage: `url(${link.bg})` }}
            />
            <span className="relative z-10 px-4 py-2 block">{link.label}</span>
          </Link>
        ))}
      </>
    );
  }

  return (
    <>
      {links.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className={`relative group overflow-hidden rounded-lg px-4 py-2 ${
            location.pathname === link.to
              ? 'text-white bg-indigo-600'
              : 'text-gray-300 hover:text-white'
          }`}
        >
          <div 
            className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-cover bg-center"
            style={{ backgroundImage: `url(${link.bg})` }}
          />
          <span className="relative z-10">{link.label}</span>
        </Link>
      ))}
    </>
  );
};

export default Header;