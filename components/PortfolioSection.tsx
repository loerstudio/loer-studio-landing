
import React from 'react';
import { UGC_VIDEOS, LANDING_PAGES } from '../constants';
import CTAButton from './CTAButton';

interface PortfolioItemProps {
    title: string;
    link: string;
    thumbnail: string;
}

const PortfolioItem: React.FC<PortfolioItemProps> = ({ title, link, thumbnail }) => (
    <a href={link} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-lg">
        <div className="relative">
            <img src={thumbnail} alt={title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-lg font-semibold">{title}</p>
            </div>
        </div>
    </a>
);


const PortfolioSection: React.FC = () => {
  return (
    <section id="portfolio" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">I Nostri Lavori</h2>
          <p className="text-gray-400 mt-2">Scopri come abbiamo aiutato altri professionisti.</p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-white mb-6 text-center">Esempi di Video UGC</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {UGC_VIDEOS.map(item => <PortfolioItem key={item.id} {...item} />)}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-white mb-6 text-center">Landing Page Realizzate</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {LANDING_PAGES.map(item => <PortfolioItem key={item.id} {...item} />)}
          </div>
        </div>

        <div className="text-center mt-16">
            <CTAButton text="Parla con un esperto" />
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
