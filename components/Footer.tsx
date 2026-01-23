
import React from 'react';
import { Instagram, Twitter, Mail, ArrowUpRight } from 'lucide-react';
// bg-[#050505]
const Footer: React.FC = () => {
  return (
    <footer id="contact" className=" border-t border-white/5">
      {/* Final CTA Section */}
      <section className="section-padding text-center border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <span className="text-blue-500 font-bold uppercase tracking-[0.4em] text-[10px] block mb-8 italic">The Invitation</span>
          <h2 className="text-4xl md:text-7xl font-bold font-syne mb-10 tracking-tighter leading-tight">
            LET’S BUILD <br /> SOMETHING <span className="text-outline italic">THAT LASTS</span>.
          </h2>
          <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-xl mx-auto">
            If you believe your brand deserves more than attention, we should talk.
          </p>
          <button className="group relative px-12 py-6 bg-white text-black font-bold uppercase text-[11px] tracking-widest transition-all duration-500 overflow-hidden shadow-2xl shadow-blue-500/20">
            <span className="relative z-10">Start a conversation</span>
            <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            <span className="absolute inset-0 flex items-center justify-center translate-y-full group-hover:translate-y-0 transition-transform duration-500 text-white z-20">Enter the room</span>
          </button>
        </div>
      </section>

      <div className="px-8 md:px-16 py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-2">
            <div className="font-syne text-2xl font-extrabold tracking-tighter flex items-center space-x-2 mb-8">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>BEYOND<span className="text-blue-500">_</span>FILTER</span>
            </div>
            <p className="text-slate-500 max-w-xs mb-10 text-sm leading-relaxed">
              A storytelling studio building brands for the long run. Based in NYC, operating globally.
            </p>
            <div className="flex space-x-6">
              {[Instagram, Twitter, Mail].map((Icon, idx) => (
                <a key={idx} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white/40 uppercase text-[10px] tracking-[0.2em] mb-8 font-bold">Connect</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:hello@beyondfilter.media" className="text-xl font-syne flex items-center group">
                  Email <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform w-4 h-4" />
                </a>
              </li>
              <li>
                <a href="#" className="text-xl font-syne flex items-center group">
                  Journal <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white/40 uppercase text-[10px] tracking-[0.2em] mb-8 font-bold">Studio</h4>
            <p className="text-white/60 text-base leading-relaxed">
              Manhattan, New York<br />
              Creative District<br />
              Archive 2024
            </p>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-white/30 text-[9px] tracking-[0.4em]">
          <div className="font-syne font-bold text-white/20 mb-4 md:mb-0">
            © 2024 BEYOND FILTER MEDIA. ALL RIGHTS RESERVED.
          </div>
          <div className="flex space-x-10">
            <a href="#" className="hover:text-white transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
