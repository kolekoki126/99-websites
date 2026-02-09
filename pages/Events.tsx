
import React from 'react';
// Fixed: Added missing icons (Youtube, Heart) to imports
import { Calendar, MapPin, Clock, Ticket, ArrowRight, Info, Youtube, Heart } from 'lucide-react';
import { EVENTS_DATA } from '../constants';

const Events: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Page Header */}
      <header className="bg-shrine-dark py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-white font-heading font-bold text-6xl uppercase italic tracking-tighter mb-4">
            Game Week <span className="text-shrine-blue">Events</span>
          </h1>
          <p className="text-gray-400 text-lg">Join us in Dallas for a week of football and philanthropy.</p>
        </div>
      </header>

      {/* Events List */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-4 bg-blue-50 p-6 mb-12 border-l-4 border-shrine-blue">
            <Info className="text-shrine-blue w-6 h-6 flex-shrink-0" />
            <p className="text-sm text-shrine-blue font-medium">
              Note: Event details are subject to change. Some events are free to the public, while others require tickets. Check back for TBD updates.
            </p>
          </div>

          <div className="space-y-8">
            {EVENTS_DATA.map((event) => (
              <div key={event.id} className="group flex flex-col md:flex-row bg-shrine-gray hover:bg-white border border-transparent hover:border-gray-200 transition-all hover:shadow-2xl overflow-hidden">
                <div className="bg-shrine-dark md:w-48 p-6 flex flex-col justify-center items-center text-center">
                  <div className="bg-shrine-red w-full py-2 font-heading font-bold text-white mb-2 uppercase text-sm tracking-widest">
                    {event.date.split(',')[0]}
                  </div>
                  <div className="text-white font-heading font-bold text-3xl">
                    {event.date.split(' ')[1]?.replace(',', '') || 'TBD'}
                  </div>
                  <div className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mt-2">
                    {event.time}
                  </div>
                </div>
                
                <div className="flex-1 p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-shrine-dark font-heading font-bold text-2xl uppercase mb-2 group-hover:text-shrine-red transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                        {event.description}
                      </p>
                      <div className="flex flex-wrap gap-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                        {event.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-shrine-red" /> {event.location}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-shrine-blue" /> {event.time || 'TBD'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex-shrink-0">
                      <button className={`w-full md:w-auto px-8 py-3 font-heading font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-2 ${
                        event.title.includes('Tickets') 
                          ? 'bg-shrine-red text-white hover:bg-red-700' 
                          : 'border-2 border-shrine-dark text-shrine-dark hover:bg-shrine-dark hover:text-white'
                      }`}>
                        {event.title.includes('Tickets') ? <Ticket className="w-4 h-4" /> : null}
                        {event.title.includes('Tickets') ? 'Buy Tickets' : 'Event Info'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center border-t border-gray-100 pt-16">
            <h2 className="font-heading font-bold text-3xl uppercase italic mb-8">Can't Attend In Person?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <div className="p-8 border border-gray-200 text-center hover:border-shrine-blue transition-colors">
                <Youtube className="w-10 h-10 text-shrine-red mx-auto mb-4" />
                <h4 className="font-heading font-bold uppercase mb-2">Live Stream</h4>
                <p className="text-sm text-gray-500 mb-4">Watch Media Day and practice sessions live.</p>
                <button className="text-shrine-blue font-bold text-xs uppercase tracking-widest hover:underline">Watch Channel</button>
              </div>
              <div className="p-8 border border-gray-200 text-center hover:border-shrine-blue transition-colors">
                <Heart className="w-10 h-10 text-shrine-red mx-auto mb-4" />
                <h4 className="font-heading font-bold uppercase mb-2">Donate</h4>
                <p className="text-sm text-gray-500 mb-4">Support our mission from anywhere.</p>
                <button className="text-shrine-blue font-bold text-xs uppercase tracking-widest hover:underline">Donate Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
