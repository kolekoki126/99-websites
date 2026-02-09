
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Ticket, 
  Video, 
  ArrowRight, 
  MapPin, 
  Calendar, 
  ExternalLink, 
  Youtube, 
  Twitter, 
  Instagram, 
  Facebook, 
  Mail,
  Smartphone,
  Trophy
} from 'lucide-react';
import Countdown from '../components/Countdown';
import { NEWS_DATA, EVENTS_DATA } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* 1. Hero Banner (When & Where + Tickets) */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1920&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale contrast-125"
            alt="Hero Football"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-shrine-dark via-shrine-dark/80 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-3xl">
            <h2 className="text-shrine-red font-heading font-bold italic text-2xl mb-4 tracking-widest uppercase flex items-center gap-3">
              <span className="w-12 h-1 bg-shrine-red"></span>
              Celebrating 100 Years
            </h2>
            <h1 className="text-white font-heading font-bold text-6xl md:text-9xl leading-[0.9] mb-8 italic tracking-tighter uppercase">
              More Than<br/><span className="text-shrine-blue">Just A Game.</span>
            </h1>
            
            <div className="flex flex-wrap gap-6 items-center mb-10">
              <div className="flex items-center gap-3 text-white font-heading font-bold uppercase tracking-widest text-lg">
                <Calendar className="text-shrine-red w-6 h-6" />
                <span>February 1, 2025</span>
              </div>
              <div className="flex items-center gap-3 text-white font-heading font-bold uppercase tracking-widest text-lg">
                <MapPin className="text-shrine-blue w-6 h-6" />
                <span>AT&T Stadium • Dallas, TX</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/events" 
                className="bg-shrine-red hover:bg-red-700 text-white px-12 py-5 font-heading font-bold text-2xl uppercase tracking-widest flex items-center justify-center gap-3 skew-element transition-all hover:scale-105 active:scale-95 shadow-xl shadow-shrine-red/20"
              >
                <Ticket className="unskew-element w-7 h-7" />
                <span className="unskew-element">Buy Tickets</span>
              </Link>
              <Link 
                to="/about"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-5 font-heading font-bold text-xl uppercase tracking-widest flex items-center justify-center gap-3 skew-element transition-all"
              >
                <span className="unskew-element">Learn Our Mission</span>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative Watermark */}
        <div className="absolute right-[-5%] bottom-[-5%] hidden lg:block opacity-10 rotate-[-15deg]">
          <div className="text-white font-heading font-black text-[25rem] leading-none select-none italic">
            SHRINE
          </div>
        </div>
      </section>

      {/* 2. Count down banner to the next game */}
      <div className="bg-shrine-gray relative z-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between py-2">
            <h3 className="font-heading font-bold text-2xl uppercase italic tracking-widest text-shrine-dark py-4 flex items-center gap-3">
              <Trophy className="text-shrine-red w-6 h-6" />
              Days Until Kickoff
            </h3>
            <div className="flex-1 w-full md:w-auto">
              <Countdown />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Purchase Tickets CTA Band (Noticeable) */}
      <section className="bg-shrine-blue py-10 relative overflow-hidden group">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-white font-heading font-bold text-3xl md:text-4xl uppercase italic leading-tight mb-2">
                Join Us For The <span className="text-shrine-dark">100th Annual</span> Showcase
              </h2>
              <p className="text-white/80 uppercase tracking-[0.2em] font-bold text-sm">Tickets starting as low as $25. Family-friendly event!</p>
            </div>
            <Link 
              to="/events"
              className="bg-white text-shrine-blue hover:bg-shrine-dark hover:text-white px-12 py-4 font-heading font-bold text-xl uppercase tracking-widest transition-all skew-element whitespace-nowrap group-hover:scale-105"
            >
              <span className="unskew-element flex items-center gap-3">
                Grab Your Seats <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
          </div>
        </div>
        <div className="absolute inset-0 halftone-pattern opacity-10"></div>
      </section>

      {/* 4. About the Game (Short) & Mission */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-shrine-blue opacity-10 rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=800&auto=format&fit=crop" 
                alt="Player and Patient"
                className="rounded-none border-l-8 border-shrine-red shadow-2xl relative z-10 w-full"
              />
              <div className="absolute -bottom-8 -right-8 bg-shrine-dark p-8 z-20 max-w-xs skew-element">
                <p className="text-shrine-blue font-heading font-bold text-4xl mb-2 unskew-element">$1B+</p>
                <p className="text-white text-xs uppercase tracking-widest unskew-element leading-tight">Total funds raised for Shriners Children's</p>
              </div>
            </div>
            <div>
              <h2 className="text-shrine-dark font-heading font-bold text-5xl mb-8 italic uppercase tracking-tighter">
                The <span className="text-shrine-red">Heart</span> Of The Game
              </h2>
              <div className="space-y-6 text-gray-600 text-lg">
                <p className="italic font-medium text-shrine-dark border-l-4 border-shrine-blue pl-6 leading-relaxed">
                  "It’s the premier college football all-star game where the nation's best seniors prepare for the NFL, all while supporting life-changing pediatric care."
                </p>
                <p>
                  Since 1925, we've provided a stage for future NFL legends while championing the mission of Shriners Children's. Every ticket purchase supports orthopedic care, burn treatment, and more for children across the country.
                </p>
                <div className="flex flex-wrap gap-8 pt-4">
                  <div>
                    <div className="text-shrine-red font-heading font-bold text-4xl">100</div>
                    <div className="text-xs uppercase font-bold tracking-widest text-gray-400">Years of Tradition</div>
                  </div>
                  <div>
                    <div className="text-shrine-blue font-heading font-bold text-4xl">78</div>
                    <div className="text-xs uppercase font-bold tracking-widest text-gray-400">Hall of Famers</div>
                  </div>
                  <div>
                    <div className="text-shrine-dark font-heading font-bold text-4xl">22</div>
                    <div className="text-xs uppercase font-bold tracking-widest text-gray-400">Centers of Excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Latest News */}
      <section className="py-24 bg-shrine-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-shrine-dark font-heading font-bold text-5xl uppercase italic tracking-tighter">Latest <span className="text-shrine-blue">News</span></h2>
              <div className="w-20 h-2 bg-shrine-red mt-2"></div>
            </div>
            <button className="text-gray-500 font-bold uppercase tracking-widest hover:text-shrine-blue transition-colors flex items-center gap-2">
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NEWS_DATA.map((news) => (
              <div key={news.id} className="bg-white group overflow-hidden shadow-lg border-b-4 border-transparent hover:border-shrine-blue transition-all">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={news.imageUrl} 
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-shrine-red text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
                    {news.category}
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3">{news.date}</p>
                  <h3 className="text-shrine-dark font-heading font-bold text-xl mb-4 leading-tight group-hover:text-shrine-blue transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                    {news.excerpt}
                  </p>
                  <button className="flex items-center gap-2 text-shrine-dark font-bold text-xs uppercase tracking-widest hover:text-shrine-red">
                    Read Story <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Event Schedule (List) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <h2 className="text-shrine-dark font-heading font-bold text-5xl uppercase italic tracking-tighter mb-10">Game Week <span className="text-shrine-red">Schedule</span></h2>
              <div className="space-y-4">
                {EVENTS_DATA.map((event) => (
                  <div key={event.id} className="flex border border-gray-100 hover:border-shrine-blue transition-all group">
                    <div className="bg-shrine-dark text-white p-6 w-32 flex flex-col justify-center items-center text-center">
                      <span className="text-xs uppercase font-bold tracking-tighter opacity-60">{event.date.split(',')[0]}</span>
                      <span className="text-2xl font-heading font-bold leading-none my-1">{event.date.split(' ')[1]?.replace(',', '') || 'TBD'}</span>
                      <span className="text-[10px] uppercase font-bold text-shrine-red">JAN/FEB</span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h4 className="font-heading font-bold text-xl uppercase italic group-hover:text-shrine-blue transition-colors">{event.title}</h4>
                        <div className="flex gap-4 mt-1 text-xs text-gray-400 font-bold uppercase">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-shrine-red" /> {event.location || 'TBD'}</span>
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-shrine-blue" /> {event.time}</span>
                        </div>
                      </div>
                      <Link to="/events" className="text-shrine-dark font-bold uppercase tracking-widest text-xs border-b-2 border-shrine-red hover:text-shrine-red pb-1 self-start sm:self-center">
                        Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* 10. Travel & Hotel Info (Embedded in grid) */}
            <div className="bg-shrine-dark text-white p-10 skew-element flex flex-col justify-center">
              <div className="unskew-element">
                <MapPin className="w-12 h-12 text-shrine-blue mb-6" />
                <h3 className="font-heading font-bold text-3xl uppercase italic mb-4 leading-tight">Travel &<br/>Stay Info</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">Coming for the game? We've partnered with local Dallas hotels to offer exclusive fan rates.</p>
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest"><div className="w-2 h-2 bg-shrine-red"></div> Official Host Hotel</li>
                  <li className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest"><div className="w-2 h-2 bg-shrine-red"></div> Fan Shuttle Bus</li>
                  <li className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest"><div className="w-2 h-2 bg-shrine-red"></div> AT&T Stadium Guide</li>
                </ul>
                <button className="bg-shrine-blue hover:bg-white hover:text-shrine-blue text-white w-full py-4 font-heading font-bold uppercase tracking-widest transition-colors">
                  View Travel Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Featured Videos (YouTube) */}
      <section className="py-24 bg-shrine-dark text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-6xl uppercase italic mb-4 tracking-tighter">Watch The <span className="text-shrine-red">Vault</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Exclusive interviews, game highlights, and patient impact stories.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="relative aspect-video bg-gray-900 group cursor-pointer overflow-hidden border-4 border-white/5">
              <img src="https://images.unsplash.com/photo-1566577739112-5180d4bf9390?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-all duration-500 scale-100 group-hover:scale-105" alt="Video Thumbnail" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-shrine-red rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                  <Video className="w-10 h-10 fill-white text-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
                <h3 className="font-heading font-bold text-3xl uppercase italic leading-none">The Centennial Trailer</h3>
                <p className="text-shrine-blue text-xs uppercase font-bold tracking-widest mt-2">100 Years of Excellence</p>
              </div>
            </div>
            <div className="relative aspect-video bg-gray-900 group cursor-pointer overflow-hidden border-4 border-white/5">
              <img src="https://images.unsplash.com/photo-1540747737273-477032774974?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-all duration-500 scale-100 group-hover:scale-105" alt="Video Thumbnail" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-shrine-blue rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                  <Video className="w-10 h-10 fill-white text-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black to-transparent">
                <h3 className="font-heading font-bold text-3xl uppercase italic leading-none">NFL Draft Projections</h3>
                <p className="text-shrine-red text-xs uppercase font-bold tracking-widest mt-2">Presented by Shrine Bowl Analysts</p>
              </div>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <a 
              href="https://youtube.com/shrinebowl" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-white text-shrine-dark hover:bg-shrine-red hover:text-white px-12 py-5 font-heading font-bold text-xl uppercase tracking-widest transition-all skew-element"
            >
              <Youtube className="unskew-element text-shrine-red" />
              <span className="unskew-element">YouTube.com/ShrineBowl</span>
            </a>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full halftone-pattern opacity-5 pointer-events-none"></div>
      </section>

      {/* 9. All-Century Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-shrine-blue text-white p-16 md:p-24 relative overflow-hidden flex flex-col lg:flex-row items-center gap-16 skew-element shadow-2xl">
            <div className="unskew-element relative z-10 lg:w-3/5 text-center lg:text-left">
              <h2 className="font-heading font-bold text-5xl md:text-7xl uppercase italic mb-8 leading-tight">Legends Of<br/><span className="text-shrine-dark">The Century</span></h2>
              <p className="text-white/80 text-xl mb-10 leading-relaxed font-light">
                From Tom Brady and Walter Payton to the icons of today. Explore the elite list of players who transitioned from the Shrine Bowl to the NFL Hall of Fame.
              </p>
              <a 
                href="https://shrinebowl.com/all-century-team/" 
                target="_blank" 
                className="inline-block bg-white text-shrine-blue px-10 py-4 font-heading font-bold text-lg uppercase tracking-widest hover:bg-shrine-dark hover:text-white transition-all shadow-lg"
              >
                Meet the Team
              </a>
            </div>
            <div className="unskew-element lg:w-2/5 grid grid-cols-2 gap-6 w-full">
              <div className="bg-white/10 p-8 backdrop-blur-sm border border-white/20 text-center flex flex-col justify-center">
                <div className="text-5xl font-heading font-bold mb-2">78</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-white/60">Pro Football<br/>Hall of Famers</div>
              </div>
              <div className="bg-white/10 p-8 backdrop-blur-sm border border-white/20 text-center flex flex-col justify-center">
                <div className="text-5xl font-heading font-bold mb-2">1K+</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-white/60">All-Pro<br/>Selections</div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-full h-full halftone-pattern pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* 8. Connect with us (More Visible Social Media Feed/Section) */}
      <section className="py-24 bg-shrine-gray border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-shrine-dark font-heading font-bold text-5xl uppercase italic tracking-tighter">Connect <span className="text-shrine-blue">With Us</span></h2>
            <p className="text-gray-500 uppercase tracking-widest font-bold text-sm mt-2">Follow @ShrineBowl on all platforms</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {[
              { icon: Twitter, name: 'Twitter', handle: '@ShrineBowl', color: 'hover:bg-sky-500', link: 'https://twitter.com/ShrineBowl' },
              { icon: Instagram, name: 'Instagram', handle: '@ShrineBowl', color: 'hover:bg-pink-600', link: 'https://instagram.com/ShrineBowl' },
              { icon: Facebook, name: 'Facebook', handle: 'ShrineBowl', color: 'hover:bg-blue-700', link: 'https://www.facebook.com/shrinebowl' },
              { icon: Youtube, name: 'YouTube', handle: 'ShrineBowl', color: 'hover:bg-red-600', link: 'https://www.youtube.com/user/Shrinebowl' },
              { icon: Smartphone, name: 'TikTok', handle: '@ShrineBowl', color: 'hover:bg-black', link: 'https://tiktok.com/@ShrineBowl' },
            ].map((social, i) => (
              <a 
                key={i}
                href={social.link} 
                target="_blank" 
                className={`bg-white p-8 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center group transition-all duration-300 ${social.color} hover:text-white hover:-translate-y-2`}
              >
                <social.icon className="w-10 h-10 mb-4 transition-transform group-hover:scale-110" />
                <h4 className="font-heading font-bold uppercase text-lg leading-none mb-1">{social.name}</h4>
                <p className="text-[10px] font-bold tracking-widest opacity-60 group-hover:opacity-100">{social.handle}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Sponsors Logo Carousel */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-gray-400 font-heading font-bold uppercase tracking-[0.4em] text-xs mb-12">Premier Partners & Official Sponsors</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            <div className="font-heading font-bold text-4xl italic">ADIDAS</div>
            <div className="font-heading font-bold text-4xl italic">NIKE</div>
            <div className="font-heading font-bold text-4xl italic">NFL</div>
            <div className="font-heading font-bold text-4xl italic">FORD</div>
            <div className="font-heading font-bold text-4xl italic">VISA</div>
            <div className="font-heading font-bold text-4xl italic">GATORADE</div>
          </div>
        </div>
      </section>

      {/* 12. Newsletter Sign-Up (Visible on Home) */}
      <section className="py-24 bg-shrine-dark relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-shrine-red rounded-full mb-8">
            <Mail className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-white font-heading font-bold text-5xl uppercase italic tracking-tighter mb-4">Stay In The <span className="text-shrine-blue">Zone</span></h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Get exclusive player updates, draft predictions, and game week news delivered straight to your inbox.</p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto skew-element">
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="flex-1 px-8 py-5 bg-white/10 border border-white/20 text-white font-heading font-bold uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-shrine-red unskew-element"
            />
            <button className="bg-shrine-red hover:bg-red-700 text-white px-10 py-5 font-heading font-bold uppercase tracking-widest transition-all unskew-element">
              Subscribe Now
            </button>
          </form>
          <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mt-6">By subscribing, you agree to our privacy policy and terms of service.</p>
        </div>
        {/* Background Decorative Pattern */}
        <div className="absolute top-0 right-0 w-full h-full halftone-pattern opacity-5 pointer-events-none"></div>
      </section>
    </div>
  );
};

export default Home;
