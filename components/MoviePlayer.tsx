
import React, { useState, useEffect } from 'react';
import { X, Server, Star, Calendar, Tag, ChevronLeft, Loader2, Play, Radio, ShieldCheck, Send, Download, ExternalLink, Zap } from 'lucide-react';
import { Movie } from '../types';

interface MoviePlayerProps {
  movie: Movie;
  onClose: () => void;
}

export const MoviePlayer: React.FC<MoviePlayerProps> = ({ movie, onClose }) => {
  const [activeServer, setActiveServer] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const servers = [1, 2, 3, 4, 5];

  // Helper to get active server URL
  const getActiveUrl = () => {
    return movie.serverUrls?.[activeServer - 1] || movie.videoUrl;
  };

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(timer);
  }, [activeServer]);

  const handleDownload = () => {
    const url = getActiveUrl();
    if (!url) return;
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${movie.title}_Server_${activeServer}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000">
      <button 
        onClick={onClose}
        className="mb-10 flex items-center gap-4 text-zinc-600 hover:text-red-500 transition-all group font-black uppercase tracking-[0.5em] text-[10px]"
      >
        <ChevronLeft className="w-6 h-6 group-hover:-translate-x-3 transition-transform" />
        Return to Gallery
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left: Player Section */}
        <div className="lg:col-span-8 space-y-12">
          {/* Cinematic Player Frame with Premium Backlight */}
          <div className="relative group">
            {/* Ambient Red Backlight Glow - Theater Style */}
            <div className="absolute -inset-10 bg-red-600/10 blur-[120px] rounded-[5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
            
            <div className="relative aspect-video bg-black rounded-[3rem] overflow-hidden shadow-[0_50px_120px_rgba(0,0,0,1)] ring-1 ring-zinc-800/60 transition-transform duration-700">
              {isLoading ? (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-zinc-950/98 backdrop-blur-2xl">
                  <div className="relative scale-150">
                    <div className="w-20 h-20 border-t-4 border-r-4 border-red-600 rounded-full animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <Zap className="w-6 h-6 text-red-600 animate-pulse fill-current" />
                    </div>
                  </div>
                  <div className="mt-16 space-y-4 text-center">
                    <p className="text-white font-black tracking-[0.8em] text-[11px] uppercase italic">Handshaking Node 0{activeServer}</p>
                    <div className="flex justify-center gap-1">
                       {[1,2,3].map(i => <div key={i} className="w-1.5 h-1.5 bg-red-600/30 rounded-full animate-bounce" style={{animationDelay: `${i*0.2}s`}} />)}
                    </div>
                  </div>
                </div>
              ) : null}
              
              <video 
                key={`${movie.id}-server-${activeServer}`}
                src={getActiveUrl()} 
                controls 
                className="w-full h-full object-contain"
                autoPlay
              />
              
              {/* Premium Status HUD Overlay */}
              <div className="absolute top-10 left-10 flex gap-5 pointer-events-none z-10">
                <div className="bg-black/90 backdrop-blur-3xl px-8 py-4 rounded-3xl text-[10px] font-black border border-white/10 shadow-3xl flex items-center gap-5 ring-1 ring-white/10">
                  <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
                  </div>
                  <span className="text-zinc-100 tracking-[0.4em] uppercase">Private Feed • Node 0{activeServer} • 4K ULTRA</span>
                </div>
              </div>
            </div>
          </div>

          {/* Premium Streaming Server Infrastructure */}
          <div className="bg-zinc-950/60 backdrop-blur-3xl p-14 rounded-[4rem] border border-zinc-900 shadow-[0_30px_80px_rgba(0,0,0,0.6)] relative overflow-hidden ring-1 ring-white/5">
            {/* Geometric Background Accents */}
            <div className="absolute -top-32 -right-32 w-[30rem] h-[30rem] bg-red-600/5 blur-[150px] rounded-full" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-12 mb-16">
              <div className="space-y-4">
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-red-600/10 rounded-2xl ring-1 ring-red-600/40 shadow-[0_0_30px_rgba(225,29,72,0.2)]">
                    <Server className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="text-4xl font-black tracking-tighter uppercase italic bg-gradient-to-r from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent">Node Architecture</h3>
                </div>
                <p className="text-zinc-500 text-base font-bold max-w-lg leading-relaxed italic">Fast. Strong. Stunning. Select a luxury node for an elite cinematic experience.</p>
              </div>
              <div className="flex items-center gap-5 bg-zinc-900/60 px-8 py-4 rounded-3xl border border-zinc-800 shadow-2xl ring-1 ring-white/5">
                <ShieldCheck className="w-6 h-6 text-green-500" />
                <span className="text-[11px] font-black text-zinc-300 uppercase tracking-[0.3em]">Quantum Encrypted</span>
              </div>
            </div>

            {/* Premium 3D Embossed Server Nodes Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 mb-16">
              {servers.map((s) => (
                <button
                  key={s}
                  onClick={() => setActiveServer(s)}
                  className={`relative group h-28 rounded-[2rem] font-black text-xs transition-all duration-700 overflow-hidden border-2 transform active:scale-90 ${
                    activeServer === s 
                    ? 'bg-gradient-to-br from-red-500 via-red-600 to-red-700 border-red-400 text-white shadow-[0_30px_60px_rgba(225,29,72,0.7),inset_0_3px_10px_rgba(255,255,255,0.4)] scale-110 z-10' 
                    : 'bg-zinc-900/60 border-zinc-800 text-zinc-600 hover:border-red-600/50 hover:text-zinc-200 hover:shadow-[0_0_50px_rgba(225,29,72,0.35)]'
                  }`}
                >
                  {/* Neon Glow Burst */}
                  <div className={`absolute -inset-12 bg-red-600/40 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none duration-1000`} />
                  
                  {/* Glassy Sheen Reflection */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                  <div className="relative flex flex-col items-center justify-center gap-3">
                    <span className={`uppercase tracking-[0.5em] text-[8px] ${activeServer === s ? 'text-red-100' : 'text-zinc-700 group-hover:text-zinc-500'}`}>Node</span>
                    <span className="text-4xl font-black tracking-tighter italic">0{s}</span>
                  </div>

                  {/* Top Edge Polish */}
                  <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-black/50" />
                </button>
              ))}
            </div>

            {/* Integrated Node Actions: Watch Ad & Direct Download */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-top-6 duration-1000 delay-300">
               <a 
                 href={movie.telegramUrl || '#'}
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center justify-center gap-6 bg-zinc-900/80 hover:bg-zinc-900 border-2 border-zinc-800 hover:border-red-600/60 rounded-[2.5rem] py-8 px-10 transition-all group shadow-3xl transform hover:-translate-y-2"
               >
                 <div className="p-4 bg-red-600/10 rounded-3xl group-hover:bg-red-600 transition-all shadow-[0_0_30px_rgba(225,29,72,0.3)]">
                    <Send className="w-8 h-8 text-red-600 group-hover:text-white fill-current" />
                 </div>
                 <div className="text-left">
                    <p className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.4em] group-hover:text-red-500 transition-colors mb-1">Preview Narrative</p>
                    <h4 className="text-2xl font-black tracking-tight text-white uppercase italic">Watch Ad (Telegram)</h4>
                 </div>
                 <ExternalLink className="w-6 h-6 text-zinc-700 ml-auto opacity-0 group-hover:opacity-100 transition-all translate-x-6 group-hover:translate-x-0" />
               </a>

               <button 
                 onClick={handleDownload}
                 className="flex items-center justify-center gap-6 bg-white hover:bg-red-600 text-black hover:text-white rounded-[2.5rem] py-8 px-10 transition-all group shadow-[0_30px_60px_rgba(255,255,255,0.05)] transform hover:-translate-y-2 active:scale-95"
               >
                 <div className="p-4 bg-black/5 rounded-3xl group-hover:bg-white/20 transition-all">
                    <Download className="w-8 h-8" />
                 </div>
                 <div className="text-left">
                    <p className="text-[10px] font-black opacity-40 uppercase tracking-[0.4em] mb-1">Direct Offline Access</p>
                    <h4 className="text-2xl font-black tracking-tight uppercase italic">Direct Download</h4>
                 </div>
                 <Zap className="w-6 h-6 ml-auto opacity-0 group-hover:opacity-100 transition-all translate-x-6 group-hover:translate-x-0 fill-current" />
               </button>
            </div>
            
            <div className="mt-16 pt-10 border-t border-zinc-900/80 flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
              <div className="flex items-center gap-5 text-[11px] font-black text-zinc-600 uppercase tracking-[0.3em]">
                <Radio className="w-5 h-5 text-zinc-800" />
                Raw Data Pipeline
              </div>
              <div className="flex items-center gap-5 text-[11px] font-black text-zinc-600 uppercase tracking-[0.3em]">
                <div className="w-3 h-3 rounded-full bg-red-900 ring-4 ring-zinc-950 shadow-[0_0_20px_rgba(153,27,27,0.5)]" />
                No Proxy Buffering
              </div>
              <div className="flex items-center gap-5 text-[11px] font-black text-zinc-600 uppercase tracking-[0.3em]">
                <div className="w-3 h-3 rounded-full bg-zinc-800 ring-2 ring-zinc-900" />
                Multi-Node Sync
              </div>
            </div>
          </div>
        </div>

        {/* Right: Premium Narrative Narrative Section */}
        <div className="lg:col-span-4 space-y-12">
          <div className="bg-zinc-950/95 backdrop-blur-3xl p-14 rounded-[4.5rem] border border-zinc-900 shadow-[0_50px_100px_rgba(0,0,0,0.8)] sticky top-28 ring-1 ring-white/10 overflow-hidden">
            {/* Elegant Gloss Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />

            <div className="relative mb-16 group cursor-none">
              {/* Dynamic Aura Glow */}
              <div className="absolute -inset-20 bg-red-600/20 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
              
              <div className="aspect-[2/3] w-full rounded-[3.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] ring-1 ring-white/20 relative transform group-hover:scale-105 transition-transform duration-1000 group-hover:rotate-1">
                <img src={movie.posterUrl} className="w-full h-full object-cover" alt={movie.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-95" />
                
                {/* Immersive Category Floating Badge */}
                <div className="absolute bottom-10 left-10 right-10">
                   <div className="bg-red-600/95 backdrop-blur-2xl px-6 py-3 rounded-2xl text-[11px] font-black text-white w-fit border border-white/30 tracking-[0.2em] uppercase shadow-[0_20px_40px_rgba(225,29,72,0.4)]">
                     {movie.category}
                   </div>
                </div>
              </div>

              <div className="absolute -bottom-10 -right-10 bg-gradient-to-br from-red-500 to-red-900 p-8 rounded-[2.5rem] shadow-4xl shadow-red-900/60 transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-1000 ring-4 ring-white/20">
                <Play className="w-12 h-12 text-white fill-current" />
              </div>
            </div>

            <div className="space-y-10">
              <h2 className="text-7xl font-black mb-6 tracking-tighter leading-[0.85] italic text-transparent bg-clip-text bg-gradient-to-br from-white via-zinc-100 to-zinc-700">{movie.title}</h2>
              
              <div className="flex flex-wrap gap-5">
                <div className="flex items-center gap-4 bg-zinc-900/80 px-8 py-4 rounded-3xl text-sm font-black text-white border border-zinc-800 shadow-3xl ring-1 ring-white/10">
                  <Star className="w-6 h-6 text-yellow-500 fill-current" />
                  {movie.rating}
                </div>
                <div className="flex items-center gap-4 bg-zinc-900/80 px-8 py-4 rounded-3xl text-sm font-black text-white border border-zinc-800 shadow-3xl ring-1 ring-white/10">
                  <Calendar className="w-6 h-6 text-red-600" />
                  {movie.releaseYear}
                </div>
              </div>

              <div className="space-y-8 pt-10 border-t border-zinc-900/60">
                 <div className="flex items-center gap-4">
                    <div className="h-[2px] w-8 bg-red-600" />
                    <h4 className="text-[11px] font-black text-zinc-700 uppercase tracking-[0.6em]">Official Record</h4>
                 </div>
                 <p className="text-zinc-400 leading-relaxed text-lg font-medium tracking-tight bg-zinc-950/50 p-8 rounded-[3rem] border border-zinc-900 shadow-inner italic">
                  "{movie.description}"
                 </p>
              </div>
            </div>

            {/* Bottom Branding Accent */}
            <div className="mt-16 flex items-center justify-between text-[11px] font-black text-zinc-900 uppercase tracking-[0.6em]">
               <span className="hover:text-red-600 transition-colors cursor-default">TERBOX PRO</span>
               <div className="flex-grow mx-8 h-[1px] bg-zinc-900/50" />
               <span>EST. 2024</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
