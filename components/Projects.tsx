
import React from 'react';
import { PlusCircleIcon } from './Icons';

interface Project {
  title: string;
  location: string;
  type: string;
  minInvestment: string;
  yield: string;
  imageUrl: string;
}

const ProjectCard: React.FC<Project> = ({ title, location, type, minInvestment, yield: projectedYield, imageUrl }) => {
  return (
    <div className="relative group aspect-[3/4] bg-cover bg-center" style={{ backgroundImage: `url(${imageUrl})` }}>
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/70 transition-all duration-300 flex flex-col justify-between p-6 text-white">
        {/* Top Content */}
        <div>
          <h4 className="font-oswald text-2xl">{title}</h4>
          <p className="text-sm text-zinc-300">{location}</p>
        </div>
        
        {/* Hover Content */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="mb-4">
            <p className="font-oswald text-lg">{minInvestment}</p>
            <p className="text-xs text-zinc-400">Minimum Investment</p>
          </div>
          <div>
            <p className="font-oswald text-lg">{projectedYield}</p>
            <p className="text-xs text-zinc-400">Projected Annual Yield</p>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
             <PlusCircleIcon className="w-16 h-16 text-white group-hover:scale-110 transition-transform duration-300 transform" />
          </div>
        </div>

      </div>
      <span className="absolute bottom-6 -left-8 font-oswald text-sm [writing-mode:vertical-rl] rotate-180 text-zinc-400 tracking-widest uppercase">{type}</span>
    </div>
  );
};


const Projects: React.FC = () => {
  const projectsData: Project[] = [
    { title: 'Luxury Urban Residences', location: 'Mumbai, India', type: 'Residential', minInvestment: '$5,000', yield: 'Est. 12% p.a.', imageUrl: 'https://picsum.photos/600/800?random=1' },
    { title: 'Tech Park One', location: 'Bangalore, India', type: 'Commercial', minInvestment: '$10,000', yield: 'Est. 14% p.a.', imageUrl: 'https://picsum.photos/600/800?random=2' },
    { title: 'Coastal Villa Collective', location: 'Goa, India', type: 'Hospitality', minInvestment: '$7,500', yield: 'Est. 15% p.a.', imageUrl: 'https://picsum.photos/600/800?random=3' },
    { title: 'Green Industrial Hub', location: 'Pune, India', type: 'Industrial', minInvestment: '$12,000', yield: 'Est. 13% p.a.', imageUrl: 'https://picsum.photos/600/800?random=4' },
  ];

  return (
    <section id="listings" className="bg-[#0D1A26] py-20 text-white">
        <div className="relative h-24 flex items-center justify-center my-8">
            <h2 className="text-6xl md:text-8xl font-bold text-zinc-800 tracking-widest uppercase">
                INVESTMENTS
            </h2>
            <h3 className="absolute text-3xl md:text-4xl font-bold text-gray-200 tracking-wider uppercase">
                FEATURED LISTINGS
            </h3>
        </div>
        <p className="container mx-auto text-center text-zinc-400 max-w-3xl -mt-8 mb-12 px-4">
            A dynamic showcase of active and pipeline tokenization projects. Each opportunity is presented with core financial metrics: Asset Type, Strategic Location, Minimum Investment Threshold, and Projected Annual Yield.
        </p>
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 mt-12">
        {projectsData.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
