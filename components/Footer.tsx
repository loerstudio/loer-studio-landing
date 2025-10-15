
import React from 'react';
import { INSTAGRAM_LINK } from '../constants';
import InstagramIcon from './icons/InstagramIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
        <p className="text-gray-400 text-sm mb-4 sm:mb-0">
          © {new Date().getFullYear()} LearnStudio. Tutti i diritti riservati.
        </p>
        <div className="flex items-center space-x-4">
          <a
            href={INSTAGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors duration-300"
            aria-label="Instagram"
          >
            <InstagramIcon />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
