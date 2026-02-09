
import React from 'react';
import { Facebook, Instagram, Youtube, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-shrine-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-shrine-red rounded-full flex items-center justify-center font-heading font-bold text-xl italic">EWSB</div>
              <span className="font-heading font-bold text-2xl tracking-tighter">
                EAST-WEST <span className="text-shrine-blue">SHRINE BOWL</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-md mb-8">
              The longest-running college all-star football game in the nation, supporting the life-changing mission of Shriners Children's.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-800 hover:bg-shrine-blue transition-colors rounded-full"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-shrine-blue transition-colors rounded-full"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-shrine-blue transition-colors rounded-full"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-shrine-blue transition-colors rounded-full"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-heading font-bold text-lg uppercase tracking-widest mb-6 text-shrine-blue">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Tickets</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Roster</a></li>
              <li><a href="#" className="hover:text-white transition-colors">All-Century Team</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Travel & Hotels</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sponsorships</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg uppercase tracking-widest mb-6 text-shrine-red">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Get the latest draft updates and news.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-gray-800 text-white px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-shrine-red"
              />
              <button className="bg-shrine-red px-4 py-2 hover:bg-red-700 transition-colors">
                <Mail className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} East-West Shrine Bowl. All rights reserved. Supporting Shriners Children's.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
