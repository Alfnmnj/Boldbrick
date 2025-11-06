
import React from 'react';
import { MapPinIcon, PhoneIcon, GlobeIcon, GridIcon } from './Icons';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen bg-cover bg-center text-white" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')" }}>
      <div className="absolute inset-0 bg-black/60"></div>
      
      {/* Mobile Header */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center md:hidden z-10">
        <h1 className="font-oswald font-bold text-xl tracking-widest">BOLD BRICK</h1>
        <GridIcon className="w-6 h-6" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h2 className="font-oswald font-bold text-5xl md:text-7xl tracking-wider">BOLD INNOVATION. SOLID TRUST.</h2>
        <h3 className="font-oswald font-light text-3xl md:text-5xl tracking-wider mt-2">The Global Future of Real Estate.</h3>
        <p className="mt-6 max-w-3xl text-lg text-zinc-300">
            We are the integrated platform building the bridge between traditional property development and digital asset ownership, making real estate investment smarter, faster, and more inclusive.
        </p>
        <button className="mt-8 px-10 py-3 bg-[#B9A470] text-zinc-800 font-oswald tracking-widest hover:bg-opacity-90 transition-colors">
          EXPLORE INVESTMENTS
        </button>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-sm p-4 text-white">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-xs space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <MapPinIcon className="w-4 h-4 text-[#B9A470]" />
            <span>Mumbai, India</span>
          </div>
          <div className="flex items-center space-x-2">
            <PhoneIcon className="w-4 h-4 text-[#B9A470]" />
            <span>+91 22 1234 5678</span>
          </div>
          <div className="flex items-center space-x-2">
            <GlobeIcon className="w-4 h-4 text-[#B9A470]" />
            <span>contact@boldbrick.io</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
