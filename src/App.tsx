import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import { BookingsProvider } from './contexts/BookingsContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Maps from './pages/Maps';
import Rentals from './pages/Rentals';
import TripPlanning from './pages/TripPlanning';
import Bookings from './pages/Bookings';
import Account from './pages/Account';

function App() {
  return (
    <AppProvider>
      <BookingsProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/maps" element={<Layout><Maps /></Layout>} />
          <Route path="/rentals" element={<Layout><Rentals /></Layout>} />
          <Route path="/trip-planning" element={<Layout><TripPlanning /></Layout>} />
          <Route path="/bookings" element={<Layout><Bookings /></Layout>} />
          <Route path="/account" element={<Layout><Account /></Layout>} />
        </Routes>
      </Router>
      </BookingsProvider>
    </AppProvider>
  );
}

export default App;