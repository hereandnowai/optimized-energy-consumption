
import React from 'react';
import { BRAND_INFO } from '../constants';
import Icon from './Icon';

const Footer: React.FC = () => {
  const socialLinks = Object.entries(BRAND_INFO.socialMedia);

  return (
    <footer className="bg-brand-secondary text-gray-300 py-8">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center mb-4 space-x-6">
          {socialLinks.map(([platform, url]) => (
            <a 
              key={platform} 
              href={url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-brand-primary transition-colors duration-300"
              aria-label={platform}
            >
              <Icon type={platform as keyof typeof BRAND_INFO.socialMedia} className="h-6 w-6" />
            </a>
          ))}
        </div>
        <p className="font-semibold text-brand-primary mb-2 italic">"{BRAND_INFO.slogan}"</p>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} {BRAND_INFO.organizationShortName}. All Rights Reserved.
        </p>
        <p className="text-xs text-gray-400 mt-1">
          Developed by Sivakumar Pandian [AI Products Engineering Team]
        </p>
      </div>
    </footer>
  );
};

export default Footer;
