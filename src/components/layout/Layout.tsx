import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Chatbot from '../ui/Chatbot';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <Header />
      <main className="flex-grow pt-16">{children}</main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Layout;