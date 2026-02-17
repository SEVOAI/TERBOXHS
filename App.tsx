
import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MovieGrid } from './components/MovieGrid';
import { AdminPanel } from './components/AdminPanel';
import { MoviePlayer } from './components/MoviePlayer';
import { Movie } from './types';
import { db } from './firebase';
import { ref, onValue, set, remove, push } from "firebase/database";
import { Loader2 } from 'lucide-react';

export const CATEGORIES = [
  'All', 'Action', 'Thriller', 'Horror', 'Comedy', 'Romance', 
  'Sci-Fi', 'Fantasy', 'Crime', 'Drama', 'Family', 
  'Adventure', 'War', 'Western', 'Animation'
];

const App: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  useEffect(() => {
    const moviesRef = ref(db, 'movies');
    setLoading(true);
    
    // Subscribe to Firebase updates
    const unsubscribe = onValue(moviesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const moviesList: Movie[] = Object.keys(data).map(key => ({
          ...data[key],
          id: key, // Ensure ID matches the Firebase key
          serverUrls: data[key].serverUrls || [data[key].videoUrl, '', '', '', '']
        }));
        // Sort by creation date descending
        moviesList.sort((a, b) => b.createdAt - a.createdAt);
        setMovies(moviesList);
      } else {
        setMovies([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          movie.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || movie.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [movies, searchQuery, selectedCategory]);

  const handleAddMovie = async (newMovie: Movie) => {
    const moviesRef = ref(db, 'movies');
    const newDocRef = push(moviesRef);
    await set(newDocRef, { ...newMovie, id: newDocRef.key });
  };

  const handleDeleteMovie = async (id: string) => {
    const movieRef = ref(db, `movies/${id}`);
    await remove(movieRef);
  };

  const handleUpdateMovie = async (updatedMovie: Movie) => {
    const movieRef = ref(db, `movies/${updatedMovie.id}`);
    await set(movieRef, updatedMovie);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-red-600 animate-spin mb-4" />
        <p className="text-zinc-500 font-black tracking-[0.5em] uppercase text-xs">Syncing TERBOX Database...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Header 
        onSearch={setSearchQuery} 
        onAdminClick={() => setIsAdminOpen(true)} 
      />

      <main className="flex-grow container mx-auto px-4 py-8">
        {selectedMovie ? (
          <MoviePlayer 
            movie={selectedMovie} 
            onClose={() => setSelectedMovie(null)} 
          />
        ) : (
          <>
            <div className="mb-10 relative h-[50vh] rounded-[3rem] overflow-hidden group border border-zinc-900 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover opacity-50 transition-transform duration-1000 group-hover:scale-105"
                alt="Featured Hero"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-12 md:p-16">
                <div className="flex items-center gap-4 mb-6">
                   <div className="h-0.5 w-12 bg-red-600" />
                   <span className="text-red-500 font-black uppercase tracking-[0.4em] text-[10px]">Cloud Infrastructure Active</span>
                </div>
                <h2 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter uppercase italic leading-none">Global Network</h2>
                <p className="text-zinc-400 max-w-2xl text-lg mb-8 font-medium italic">
                  Stream across 5 high-speed nodes. Every title synced in real-time across the global TERBOX network.
                </p>
                <div className="flex gap-4">
                  <button className="bg-red-600 hover:bg-red-700 text-white font-black py-4 px-10 rounded-2xl transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-red-900/40 uppercase tracking-widest text-sm">
                    Access Library
                  </button>
                </div>
              </div>
            </div>

            {/* Category Navigation */}
            <div className="flex items-center gap-6 mb-12 overflow-x-auto pb-6 no-scrollbar">
              <span className="text-zinc-700 font-black uppercase text-[10px] tracking-[0.3em] whitespace-nowrap">Filter Grid:</span>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                    selectedCategory === cat 
                    ? 'bg-red-600 border-red-600 text-white shadow-2xl shadow-red-900/40 scale-105' 
                    : 'bg-zinc-950/50 border-zinc-900 text-zinc-600 hover:border-zinc-800 hover:text-zinc-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <section>
              <div className="flex justify-between items-end mb-10">
                <div className="space-y-1">
                  <h3 className="text-3xl font-black flex items-center gap-4 tracking-tighter italic uppercase">
                    <span className="w-1.5 h-10 bg-red-600 rounded-full"></span>
                    {selectedCategory === 'All' ? 'Synced Archives' : `${selectedCategory} Sector`}
                  </h3>
                  <p className="text-zinc-600 font-bold text-[10px] uppercase tracking-widest ml-6">Verified Realtime Feed</p>
                </div>
                <span className="text-zinc-800 font-black text-xs tracking-widest uppercase">{filteredMovies.length} OBJECTS</span>
              </div>
              
              {filteredMovies.length > 0 ? (
                <MovieGrid 
                  movies={filteredMovies} 
                  onMovieSelect={setSelectedMovie} 
                />
              ) : (
                <div className="text-center py-32 bg-zinc-950/30 rounded-[3rem] border-2 border-dashed border-zinc-900 flex flex-col items-center">
                  <div className="w-20 h-20 bg-zinc-900 rounded-3xl flex items-center justify-center mb-6 shadow-2xl border border-zinc-800">
                    <Loader2 className="w-8 h-8 text-zinc-700" />
                  </div>
                  <p className="text-zinc-500 text-xl font-black uppercase tracking-tighter italic mb-3">No Records Detected</p>
                  <p className="text-zinc-700 text-xs font-bold uppercase tracking-widest">Database sweep complete. Empty results.</p>
                  {selectedCategory !== 'All' && (
                    <button 
                      onClick={() => setSelectedCategory('All')}
                      className="mt-10 bg-zinc-900 px-8 py-3 rounded-xl text-red-600 font-black text-[10px] uppercase tracking-[0.3em] hover:bg-red-600 hover:text-white transition-all"
                    >
                      Reset Filter
                    </button>
                  )}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <Footer />

      {isAdminOpen && (
        <AdminPanel 
          movies={movies}
          onClose={() => setIsAdminOpen(false)}
          onAdd={handleAddMovie}
          onDelete={handleDeleteMovie}
          onUpdate={handleUpdateMovie}
        />
      )}
    </div>
  );
};

export default App;
