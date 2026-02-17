
import React from 'react';
import { Star, Play, Calendar } from 'lucide-react';
import { Movie } from '../types';

interface MovieGridProps {
  movies: Movie[];
  onMovieSelect: (movie: Movie) => void;
}

export const MovieGrid: React.FC<MovieGridProps> = ({ movies, onMovieSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
      {movies.map((movie) => (
        <div 
          key={movie.id}
          onClick={() => onMovieSelect(movie)}
          className="group relative cursor-pointer"
        >
          {/* Poster Wrapper */}
          <div className="aspect-[2/3] rounded-xl overflow-hidden relative bg-zinc-900 shadow-xl ring-1 ring-zinc-800 group-hover:ring-red-600/50 transition-all duration-300">
            <img 
              src={movie.posterUrl} 
              alt={movie.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-4">
              <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <Play className="w-8 h-8 text-white fill-current" />
              </div>
              <span className="text-white font-bold text-sm bg-black/50 px-3 py-1 rounded-full border border-white/20">
                PLAY NOW
              </span>
            </div>

            {/* Rating Badge */}
            <div className="absolute top-2 right-2 bg-red-600 px-2 py-1 rounded-md flex items-center gap-1 shadow-lg">
              <Star className="w-3 h-3 fill-current text-white" />
              <span className="text-[10px] font-bold text-white">{movie.rating}</span>
            </div>

            {/* Year Badge */}
            <div className="absolute bottom-2 left-2 bg-black/80 px-2 py-1 rounded-md flex items-center gap-1 backdrop-blur-sm border border-white/10">
              <Calendar className="w-3 h-3 text-zinc-400" />
              <span className="text-[10px] font-medium text-zinc-300">{movie.releaseYear}</span>
            </div>
          </div>

          {/* Info */}
          <div className="mt-3">
            <h4 className="font-bold text-zinc-100 group-hover:text-red-500 transition-colors line-clamp-1">
              {movie.title}
            </h4>
            <p className="text-zinc-500 text-xs mt-1">{movie.category}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
