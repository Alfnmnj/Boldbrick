
import React from 'react';
import { DiamondIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div>
            <h4 className="font-oswald text-2xl font-bold tracking-wider">BOLD BRICK</h4>
            <h5 className="font-oswald text-2xl tracking-wider -mt-2">Group</h5>
            <p className="text-xs text-zinc-500 mt-1">© 2025 BOLD BRICK. All rights reserved.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8 my-8 md:my-0">
            <a href="#" className="text-xs text-zinc-500 hover:text-zinc-900">Site Map</a>
            <a href="#" className="text-xs text-zinc-500 hover:text-zinc-900">Terms of Service</a>
            <a href="#" className="text-xs text-zinc-500 hover:text-zinc-900">Privacy Policy</a>
          </div>
          <div className="flex items-center space-x-2 text-xs text-zinc-500">
            <DiamondIcon className="w-5 h-5" />
            <span>Innovating Real Estate Investment</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
