
import React from 'react';
import { Link } from 'react-router-dom';
import { PUBLIC_NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <svg className="w-8 h-8 text-brand-dark" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4h16v16H4V4z" fill="currentColor" opacity="0.3"></path><path d="M4 4h7v7H4V4z" fill="currentColor"></path></svg>
          <span className="font-serif text-xl font-bold text-brand-dark">BNW FUND</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-8">
          {PUBLIC_NAV_LINKS.map((link) => (
            <a href={link.path} key={link.name} className="text-gray-600 hover:text-brand-gold transition-colors duration-300">
              {link.name}
            </a>
          ))}
        </nav>
        <Link 
          to="/login"
          className="bg-brand-gold text-white px-6 py-2 rounded-full hover:bg-opacity-90 transition-all duration-300 font-sans"
        >
          Investor Login
        </Link>
      </div>
    </header>
  );
};

export default Header;
