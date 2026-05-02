import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Home as HomeIcon, Info, Users as UsersIcon } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const activeLinkClass = ({ isActive }) => 
    isActive 
      ? "text-blue-600 font-bold border-b-2 border-blue-600 pb-1 flex items-center transition-all" 
      : "text-gray-600 hover:text-blue-500 pb-1 flex items-center transition-all";

  const mobileActiveLinkClass = ({ isActive }) =>
    isActive
      ? "block px-3 py-2 rounded-md text-base font-bold text-blue-600 bg-blue-50"
      : "block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50";

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">E</div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">EntriApp</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={activeLinkClass} end><HomeIcon className="w-4 h-4 mr-1" /> Home</NavLink>
            <NavLink to="/about" className={activeLinkClass}><Info className="w-4 h-4 mr-1" /> About</NavLink>
            <NavLink to="/users" className={activeLinkClass}><UsersIcon className="w-4 h-4 mr-1" /> Users</NavLink>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-gray-900 focus:outline-none p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" className={mobileActiveLinkClass} onClick={() => setIsOpen(false)} end>Home</NavLink>
            <NavLink to="/about" className={mobileActiveLinkClass} onClick={() => setIsOpen(false)}>About</NavLink>
            <NavLink to="/users" className={mobileActiveLinkClass} onClick={() => setIsOpen(false)}>Users</NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
