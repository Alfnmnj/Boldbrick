
import React from 'react';
import { GridIcon, ChevronsUpDownIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 h-full z-30 flex-col items-center justify-between p-4 bg-white shadow-lg hidden md:flex">
      <div className="flex flex-col items-center">
        <a href="#hero" className="p-2">
          <GridIcon className="w-6 h-6 text-zinc-800" />
        </a>
        <h1 className="font-oswald font-bold text-xl tracking-widest my-8 [writing-mode:vertical-rl] rotate-180">BOLD BRICK</h1>
      </div>

      <nav className="flex flex-col items-center space-y-10">
        <a href="#" className="font-oswald text-sm tracking-widest [writing-mode:vertical-rl] rotate-180 text-zinc-500 hover:text-zinc-900 transition-colors">FACEBOOK</a>
        <a href="#" className="font-oswald text-sm tracking-widest [writing-mode:vertical-rl] rotate-180 text-zinc-500 hover:text-zinc-900 transition-colors">TWITTER</a>
        <a href="#" className="font-oswald text-sm tracking-widest [writing-mode:vertical-rl] rotate-180 text-zinc-500 hover:text-zinc-900 transition-colors">INSTAGRAM</a>
      </nav>

      <div className="p-2">
        <ChevronsUpDownIcon className="w-6 h-6 text-zinc-800" />
      </div>
    </header>
  );
};

export default Header;
