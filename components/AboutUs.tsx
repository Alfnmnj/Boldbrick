
import React from 'react';
import SectionTitle from './SectionTitle';

const AboutUs: React.FC = () => {
  return (
    <section id="introduction" className="py-20 px-4 container mx-auto">
      <SectionTitle backgroundText="INTRODUCTION" foregroundText="INTEGRATED ADVANTAGE" />
      <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
        <div className="space-y-6 text-zinc-600">
          <p>
            Established in 2025, Bold Brick is a pioneering, next-generation real estate development and tokenization platform based in India. As both a developer and technology innovator, we identify, design, and deliver high-value real estate projects while leveraging blockchain-based tokenization to democratize access.
          </p>
          <p>
            We are not simply constructing buildings; we are building a future where anyone, anywhere, can own a piece of real estate and share in its growth.
          </p>
          <a href="#" className="inline-block font-oswald tracking-widest text-zinc-900 border-b-2 border-[#B9A470] pb-1 hover:text-[#B9A470] transition-colors">
            DISCOVER TOKENIZATION &gt;
          </a>
        </div>
        <div>
          <img src="https://picsum.photos/800/600?grayscale" alt="Modern Architecture" className="w-full h-auto object-cover shadow-xl" />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
