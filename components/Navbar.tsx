
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Ticket } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Events & Tickets', path: '/events' },
    { name: 'Roster', path: '/roster' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-shrine-dark text-white sticky top-0 z-50 border-b-4 border-shrine-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3">
              <div className="w-12 h-12 bg-shrine-red rounded-full flex items-center justify-center font-heading font-bold text-xl italic">EWSB</div>
              <span className="font-heading font-bold text-lg hidden sm:block tracking-tighter leading-none">
                EAST-WEST<br/><span className="text-shrine-blue">SHRINE BOWL</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 text-sm font-heading font-semibold uppercase tracking-widest transition-colors ${
                    isActive(link.path) ? 'text-shrine-red' : 'hover:text-shrine-blue'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/events"
                className="bg-shrine-red hover:bg-red-700 text-white px-6 py-2 rounded-none font-heading font-bold uppercase tracking-widest skew-element flex items-center gap-2"
              >
                <Ticket className="unskew-element w-4 h-4" />
                <span className="unskew-element">Buy Tickets</span>
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-shrine-dark border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-heading font-medium uppercase tracking-widest ${
                  isActive(link.path) ? 'bg-shrine-red text-white' : 'hover:bg-gray-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/events"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-shrine-blue text-white px-3 py-3 rounded-md font-heading font-bold uppercase tracking-widest"
            >
              Buy Tickets
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
