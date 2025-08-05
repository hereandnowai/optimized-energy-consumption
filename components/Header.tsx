
import React from 'react';
import { BRAND_INFO } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-secondary shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <a href={BRAND_INFO.website} target="_blank" rel="noopener noreferrer">
            <img 
              src={BRAND_INFO.logo.title} 
              alt={`${BRAND_INFO.organizationShortName} Logo`} 
              className="h-12 md:h-16 w-auto" 
            />
          </a>
        </div>
        <nav className="hidden md:flex items-center space-x-6 text-white">
          <a href="#" className="hover:text-brand-primary transition-colors duration-300">Dashboard</a>
          <a href="#" className="hover:text-brand-primary transition-colors duration-300">Reports</a>
          <a href="#" className="hover:text-brand-primary transition-colors duration-300">Settings</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
