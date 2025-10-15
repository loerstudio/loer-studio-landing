
import React from 'react';
import { WHATSAPP_LINK } from '../constants';
import WhatsAppIcon from './icons/WhatsAppIcon';

interface CTAButtonProps {
  text: string;
}

const CTAButton: React.FC<CTAButtonProps> = ({ text }) => {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-3 bg-white text-black font-bold text-lg py-4 px-10 rounded-full shadow-lg shadow-gray-200/20 transform hover:scale-105 transition-transform duration-300"
    >
      <WhatsAppIcon />
      {text}
    </a>
  );
};

export default CTAButton;
