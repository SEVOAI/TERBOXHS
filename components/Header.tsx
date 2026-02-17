
import React from 'react';
import { Search, ShieldAlert, Clapperboard } from 'lucide-react';

interface HeaderProps {
  onSearch: (query: string) => void;
  onAdminClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearch, onAdminClick }) => {
  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.location.reload()}>
          <div className="bg-red-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
            <Clapperboard className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-white">
            TER<span className="text-red-600">BOX</span>
          </h1>
        </div>

        {/* Search */}
        <div className="flex-grow max-w-xl relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-zinc-500">
            <Search className="w-5 h-5" />
          </div>
          <input 
            type="text"
            placeholder="Search movies, genres, or years..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-full py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-600/50 transition-all placeholder:text-zinc-600"
          />
        </div>

        {/* Admin Access */}
        <button 
          onClick={onAdminClick}
          className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-4 py-2 rounded-lg text-sm font-semibold transition-colors text-zinc-300"
        >
          <ShieldAlert className="w-4 h-4 text-red-600" />
          <span className="hidden md:block">Admin</span>
        </button>
      </div>
    </header>
  );
};
