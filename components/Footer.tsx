
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white font-sans">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
             <h3 className="font-serif text-2xl font-bold text-white mb-4">BNW FUND</h3>
             <p className="text-gray-400">Empowering Real Estate Investment.</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-brand-gold">Quick Links</h4>
            <ul>
              <li className="mb-2"><Link to="/" className="hover:text-brand-gold">Home</Link></li>
              <li className="mb-2"><Link to="/strategy" className="hover:text-brand-gold">Strategy</Link></li>
              <li className="mb-2"><Link to="/team" className="hover:text-brand-gold">Team</Link></li>
              <li className="mb-2"><Link to="/reports" className="hover:text-brand-gold">Reports</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-brand-gold">Legal</h4>
            <ul>
              <li className="mb-2"><a href="#" className="hover:text-brand-gold">Disclaimers</a></li>
              <li className="mb-2"><a href="#" className="hover:text-brand-gold">Privacy Policy</a></li>
              <li className="mb-2"><a href="#" className="hover:text-brand-gold">Terms of Use</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-brand-gold">Subscribe to our Newsletter</h4>
            <div className="flex">
              <input type="email" placeholder="Email Address" className="bg-gray-800 text-white px-4 py-2 rounded-l-md focus:outline-none w-full" />
              <button className="bg-brand-gold text-white px-4 py-2 rounded-r-md hover:bg-opacity-90">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} BNW Real Estate Development Fund. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
