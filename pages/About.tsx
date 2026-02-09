
import React, { useState } from 'react';
import { Video, Award, Heart, Shield, ChevronRight, ChevronLeft, Play, ExternalLink } from 'lucide-react';
import { TIMELINE_DATA } from '../constants';

const About: React.FC = () => {
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(0);

  const nextTimeline = () => {
    setActiveTimelineIndex((prev) => (prev + 1) % TIMELINE_DATA.length);
  };

  const prevTimeline = () => {
    setActiveTimelineIndex((prev) => (prev - 1 + TIMELINE_DATA.length) % TIMELINE_DATA.length);
  };

  return (
    <div className="animate-in slide-in-from-bottom duration-700">
      {/* Header */}
      <header className="bg-shrine-dark py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-shrine-red font-heading font-bold text-xl uppercase tracking-widest mb-4 italic">More Than Just A Game</h2>
          <h1 className="text-white font-heading font-bold text-6xl md:text-8xl uppercase italic tracking-tighter mb-8 leading-none">
            CENTURY OF <span className="text-shrine-blue">IMPACT</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto font-light leading-relaxed">
            Since 1925, the East-West Shrine Bowl has combined the intensity of elite football with an unwavering commitment to pediatric healthcare.
          </p>
        </div>
        <div className="absolute inset-0 halftone-pattern opacity-10"></div>
        <div className="absolute -bottom-1 left-0 w-full h-24 bg-gradient-to-t from-white to-transparent"></div>
      </header>

      {/* Hero Content Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div className="space-y-8">
              <div className="inline-block px-4 py-1 bg-shrine-blue/10 border-l-4 border-shrine-blue">
                <span className="text-shrine-blue font-bold text-xs uppercase tracking-widest">Our Legacy</span>
              </div>
              <h2 className="text-shrine-dark font-heading font-bold text-5xl uppercase italic tracking-tighter leading-tight">
                The Longest-Running <br/> <span className="text-shrine-red">College All-Star</span> Game
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                The East-West Shrine Bowl is a premier scouting event leading up to the NFL Draft. We draw significant attention from NFL teams, media, and football fans worldwide. Every year, 100+ of the nation's best seniors gather to compete and be evaluated by the league's top brass.
              </p>
              <div className="p-8 bg-shrine-gray border-l-8 border-shrine-blue skew-element">
                <div className="unskew-element">
                   <p className="text-shrine-dark font-bold text-xl italic mb-2">"Strong Players, Stronger Mission."</p>
                   <p className="text-gray-500 text-sm">Every yard gained on the field translates to life-changing support for Shriners Children’s patients.</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
                <div className="flex flex-col gap-3">
                  <div className="w-12 h-12 bg-shrine-red/10 rounded-full flex items-center justify-center text-shrine-red">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold uppercase text-shrine-dark text-lg">Mission Driven</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">100% of proceeds support children's health, covering orthopedic conditions, burns, and spinal cord injuries.</p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="w-12 h-12 bg-shrine-blue/10 rounded-full flex items-center justify-center text-shrine-blue">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-bold uppercase text-shrine-dark text-lg">NFL Scouting</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">The premier destination for NFL evaluators, featuring coaching staffs from active NFL teams.</p>
                </div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-4 bg-shrine-red/5 rounded-none -z-10 group-hover:bg-shrine-red/10 transition-colors"></div>
              <div className="relative aspect-video bg-shrine-dark rounded-none overflow-hidden border-8 border-white shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1566577739112-5180d4bf9390?q=80&w=1200&auto=format&fit=crop" 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
                  alt="Game Highlights Video" 
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors">
                  <div className="w-24 h-24 bg-shrine-red rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer shadow-lg mb-4">
                    <Play className="w-10 h-10 fill-white text-white ml-1" />
                  </div>
                  <span className="text-white font-heading font-bold uppercase tracking-widest text-sm">Watch the 100th Anniversary Trailer</span>
                </div>
              </div>
              <div className="mt-8 flex items-center justify-between text-gray-400 text-xs font-bold uppercase tracking-widest px-2">
                <span className="flex items-center gap-2"><Video className="w-4 h-4" /> Official Media Hub</span>
                <span className="flex items-center gap-2 cursor-pointer hover:text-shrine-blue transition-colors">More Videos <ExternalLink className="w-3 h-3" /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Timeline Section */}
      <section className="py-24 bg-shrine-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full halftone-pattern opacity-5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-shrine-blue font-heading font-bold text-xl uppercase tracking-widest mb-4 italic">A Century of Excellence</h2>
              <h2 className="text-white font-heading font-bold text-5xl uppercase italic tracking-tighter">Interactive <span className="text-shrine-red">Timeline</span></h2>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={prevTimeline}
                className="p-4 bg-white/5 border border-white/10 text-white hover:bg-shrine-blue transition-colors group"
              >
                <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={nextTimeline}
                className="p-4 bg-white/5 border border-white/10 text-white hover:bg-shrine-red transition-colors group"
              >
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="relative">
            {/* Timeline Progress Bar */}
            <div className="h-1 bg-white/10 w-full mb-12 relative">
              <div 
                className="absolute top-0 left-0 h-full bg-shrine-red transition-all duration-500 ease-in-out"
                style={{ width: `${((activeTimelineIndex + 1) / TIMELINE_DATA.length) * 100}%` }}
              ></div>
              <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-2">
                {TIMELINE_DATA.map((_, i) => (
                  <div 
                    key={i} 
                    onClick={() => setActiveTimelineIndex(i)}
                    className={`w-4 h-4 rounded-full border-2 transition-all cursor-pointer ${
                      i <= activeTimelineIndex ? 'bg-shrine-red border-shrine-red scale-125' : 'bg-shrine-dark border-white/20'
                    }`}
                  ></div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[500px]">
              {/* Image Side */}
              <div className="lg:col-span-7 relative">
                <div className="aspect-[16/10] overflow-hidden border-t-8 border-l-8 border-shrine-blue">
                  <img 
                    src={TIMELINE_DATA[activeTimelineIndex].imageUrl} 
                    alt={TIMELINE_DATA[activeTimelineIndex].title}
                    className="w-full h-full object-cover transition-opacity duration-500"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-shrine-red p-6 text-white font-heading font-bold text-4xl skew-element">
                  <span className="unskew-element block">{TIMELINE_DATA[activeTimelineIndex].year}</span>
                </div>
              </div>

              {/* Text Side */}
              <div className="lg:col-span-5 text-white">
                <div className="animate-in slide-in-from-right duration-500">
                  <h3 className="font-heading font-bold text-4xl uppercase italic mb-6 text-shrine-blue leading-tight">
                    {TIMELINE_DATA[activeTimelineIndex].title}
                  </h3>
                  <p className="text-gray-400 text-xl leading-relaxed font-light">
                    {TIMELINE_DATA[activeTimelineIndex].description}
                  </p>
                  <div className="mt-12 flex gap-4">
                    <button className="px-6 py-3 border border-shrine-red text-shrine-red hover:bg-shrine-red hover:text-white transition-colors font-bold uppercase tracking-widest text-xs">
                      Learn More
                    </button>
                    <button className="px-6 py-3 border border-white/10 text-white hover:bg-white/10 transition-colors font-bold uppercase tracking-widest text-xs">
                      View Photos
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Download Section */}
      <section className="py-24 bg-shrine-gray relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Award className="w-16 h-16 text-shrine-red mx-auto mb-8" />
          <h2 className="text-shrine-dark font-heading font-bold text-4xl uppercase italic mb-6">Explore the <span className="text-shrine-blue">Archive</span></h2>
          <p className="text-gray-600 mb-10 text-lg">
            Our historical programs offer a deep dive into the rosters, stories, and patient impacts of years past. Download the official commemorative centennial program below.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <button className="bg-shrine-dark text-white px-10 py-5 font-heading font-bold uppercase tracking-widest hover:bg-shrine-blue transition-all skew-element group">
               <span className="unskew-element flex items-center gap-3">
                 Download 2024 Program (PDF)
                 <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
               </span>
             </button>
             <button className="bg-white border-2 border-shrine-dark text-shrine-dark px-10 py-5 font-heading font-bold uppercase tracking-widest hover:bg-shrine-dark hover:text-white transition-all skew-element">
               <span className="unskew-element">View All Century Team</span>
             </button>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 p-12 opacity-5">
           <Heart className="w-64 h-64 text-shrine-red" />
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-shrine-red py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-white">
          <div className="flex items-center gap-6">
            <div className="p-4 bg-white/20 rounded-full">
              <Heart className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-2xl uppercase tracking-widest">Support the Mission</h3>
              <p className="opacity-80">Help us provide world-class care for children everywhere.</p>
            </div>
          </div>
          <button className="bg-white text-shrine-red px-12 py-4 font-heading font-bold uppercase tracking-widest hover:bg-shrine-dark hover:text-white transition-colors skew-element">
            <span className="unskew-element">Donate Now</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
