
import React from 'react';
import SectionTitle from './SectionTitle';
import { PhoneIcon, FacebookIcon, TwitterIcon, SendIcon, InstagramIcon, BehanceIcon, MapPinIcon } from './Icons';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 px-4 container mx-auto">
      <SectionTitle backgroundText="PARTNER WITH US" foregroundText="CONTACT" />
      <p className="text-center text-zinc-600 max-w-2xl mx-auto -mt-4 mb-12">
        "Request a Development Proposal" - Targeting strategic partners interested in co-development or asset tokenization.
      </p>
      <div className="grid md:grid-cols-2 gap-16 mt-12">
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Your Name" className="w-full p-3 bg-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#B9A470]" />
            <input type="email" placeholder="Your Email" className="w-full p-3 bg-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#B9A470]" />
          </div>
          <input type="text" placeholder="Company Name" className="w-full p-3 bg-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#B9A470]" />
          <textarea placeholder="Tell us about your proposal..." rows={4} className="w-full p-3 bg-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#B9A470]"></textarea>
          <button type="submit" className="px-10 py-3 bg-[#B9A470] text-zinc-800 font-oswald tracking-widest hover:bg-opacity-90 transition-colors">
            SUBMIT
          </button>
        </form>
        <div className="space-y-8">
          <div className="flex items-center space-x-4">
            <PhoneIcon className="w-6 h-6 text-[#B9A470]" />
            <span className="font-oswald text-lg">+91 22 1234 5678</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-zinc-600 hover:text-zinc-900"><FacebookIcon className="w-6 h-6" /></a>
            <a href="#" className="text-zinc-600 hover:text-zinc-900"><TwitterIcon className="w-6 h-6" /></a>
            <a href="#" className="text-zinc-600 hover:text-zinc-900"><SendIcon className="w-6 h-6" /></a>
            <a href="#" className="text-zinc-600 hover:text-zinc-900"><InstagramIcon className="w-6 h-6" /></a>
            <a href="#" className="text-zinc-600 hover:text-zinc-900"><BehanceIcon className="w-6 h-6" /></a>
          </div>
          <div className="flex items-start space-x-4">
            <MapPinIcon className="w-6 h-6 text-[#B9A470] mt-1 shrink-0" />
            <p className="text-zinc-600">
              Bold Brick Towers, Financial District, Mumbai, Maharashtra 400051, India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
