
import React, { useState } from 'react';
import { X, Plus, Trash2, Edit3, Lock, Eye, EyeOff, LayoutDashboard, PlusCircle, Trash, Save, ChevronDown, Send, Server, Database, Loader2, CheckCircle2 } from 'lucide-react';
import { Movie, AdminTab } from '../types';
import { storage } from '../firebase';
import { ref as sRef, uploadBytes, getDownloadURL } from "firebase/storage";

interface AdminPanelProps {
  movies: Movie[];
  onClose: () => void;
  onAdd: (movie: Movie) => void;
  onDelete: (id: string) => void;
  onUpdate: (movie: Movie) => void;
}

const ADMIN_PASSWORD = '0552860302';

const CATEGORIES_LIST = [
  'Action', 'Thriller', 'Horror', 'Comedy', 'Romance', 
  'Sci-Fi', 'Fantasy', 'Crime', 'Drama', 'Family', 
  'Adventure', 'War', 'Western', 'Animation'
];

export const AdminPanel: React.FC<AdminPanelProps> = ({ movies, onClose, onAdd, onDelete, onUpdate }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('list');
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');

  const [formData, setFormData] = useState<Partial<Movie>>({
    title: '',
    description: '',
    posterUrl: '',
    videoUrl: '',
    serverUrls: ['', '', '', '', ''],
    rating: 8.0,
    category: 'Action',
    releaseYear: new Date().getFullYear(),
    telegramUrl: '',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect access code.');
    }
  };

  const handleServerUrlChange = (index: number, value: string) => {
    const newServers = [...(formData.serverUrls || ['', '', '', '', ''])];
    newServers[index] = value;
    setFormData(prev => ({ ...prev, serverUrls: newServers, videoUrl: newServers[0] || prev.videoUrl || '' }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'video' | 'poster', serverIndex?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(`Uploading ${type}...`);
    
    try {
      const storageRef = sRef(storage, `movies/${Date.now()}_${file.name}`);
      const snapshot = await uploadBytes(storageRef, file);
      const url = await getDownloadURL(snapshot.ref);
      
      if (type === 'poster') {
        setFormData(prev => ({ ...prev, posterUrl: url }));
      } else if (serverIndex !== undefined) {
        handleServerUrlChange(serverIndex, url);
      }
      setUploadProgress(`${type.toUpperCase()} SYNCED`);
    } catch (err) {
      console.error(err);
      setError('Upload failed. Check connection.');
    } finally {
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress('');
      }, 1000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalServerUrls = formData.serverUrls || ['', '', '', '', ''];
    const finalData = {
      ...formData,
      videoUrl: finalServerUrls[0] || formData.videoUrl || '',
      serverUrls: finalServerUrls,
    } as Movie;

    if (activeTab === 'add') {
      onAdd({ ...finalData, createdAt: Date.now() });
      setActiveTab('list');
      resetForm();
    } else if (activeTab === 'edit' && editingMovie) {
      onUpdate({ ...editingMovie, ...finalData });
      setActiveTab('list');
      resetForm();
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      posterUrl: '',
      videoUrl: '',
      serverUrls: ['', '', '', '', ''],
      rating: 8.0,
      category: 'Action',
      releaseYear: new Date().getFullYear(),
      telegramUrl: '',
    });
    setEditingMovie(null);
  };

  const startEdit = (movie: Movie) => {
    setEditingMovie(movie);
    setFormData({ ...movie });
    setActiveTab('edit');
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-3xl flex items-center justify-center p-4">
        <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md p-12 rounded-[3rem] shadow-[0_0_80px_rgba(225,29,72,0.2)] relative animate-in zoom-in duration-500">
          <button onClick={onClose} className="absolute top-8 right-8 text-zinc-700 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
          
          <div className="flex flex-col items-center text-center mb-12">
            <div className="bg-red-600/10 p-6 rounded-full mb-6 ring-1 ring-red-600/30">
              <Lock className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-4xl font-black tracking-tighter uppercase italic">Control Node</h2>
            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em] mt-3">Identity verification required</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="ENTER SECURE PIN"
                className="w-full bg-black border-2 border-zinc-800 rounded-3xl py-5 px-6 focus:outline-none focus:border-red-600 transition-all text-center tracking-[0.5em] font-mono placeholder:tracking-normal placeholder:text-zinc-800"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-700 hover:text-zinc-500"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {error && <p className="text-red-500 text-[10px] text-center font-black uppercase tracking-widest animate-pulse">{error}</p>}
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-5 rounded-3xl transition-all shadow-2xl shadow-red-900/50 transform active:scale-95 uppercase tracking-[0.2em] text-sm">
              Verify Access
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col overflow-hidden">
      <div className="flex h-full">
        <aside className="w-20 md:w-80 bg-zinc-950 border-r border-zinc-900 flex flex-col">
          <div className="p-10 border-b border-zinc-900 hidden md:block">
            <h1 className="text-2xl font-black italic">TER<span className="text-red-600">BOX</span> <span className="text-[9px] uppercase text-zinc-600 tracking-[0.4em] ml-2 font-bold block mt-1">PRO ADMIN</span></h1>
          </div>
          <nav className="flex-grow p-8 space-y-6">
            <button 
              onClick={() => setActiveTab('list')}
              className={`w-full flex items-center gap-5 px-6 py-5 rounded-[2rem] transition-all ${activeTab === 'list' ? 'bg-red-600 text-white shadow-2xl shadow-red-900/40 scale-105' : 'hover:bg-zinc-900 text-zinc-600 hover:text-zinc-300'}`}
            >
              <LayoutDashboard className="w-6 h-6" />
              <span className="hidden md:inline font-black uppercase text-[10px] tracking-widest">Global Grid</span>
            </button>
            <button 
              onClick={() => { setActiveTab('add'); resetForm(); }}
              className={`w-full flex items-center gap-5 px-6 py-5 rounded-[2rem] transition-all ${activeTab === 'add' ? 'bg-red-600 text-white shadow-2xl shadow-red-900/40 scale-105' : 'hover:bg-zinc-900 text-zinc-600 hover:text-zinc-300'}`}
            >
              <PlusCircle className="w-6 h-6" />
              <span className="hidden md:inline font-black uppercase text-[10px] tracking-widest">New Node</span>
            </button>
          </nav>
          <div className="p-8 border-t border-zinc-900">
            <button onClick={onClose} className="w-full bg-zinc-900 hover:bg-zinc-800 text-zinc-500 hover:text-white py-5 rounded-2xl font-black uppercase text-[9px] tracking-[0.3em] flex items-center justify-center gap-3 transition-all">
              <X className="w-4 h-4" />
              <span className="hidden md:inline">Disconnect</span>
            </button>
          </div>
        </aside>

        <main className="flex-grow overflow-y-auto bg-black p-10 md:p-20">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'list' && (
              <div className="animate-in slide-in-from-bottom-12 duration-700">
                <div className="flex justify-between items-end mb-16">
                  <div>
                    <h2 className="text-6xl font-black mb-4 tracking-tighter uppercase italic">Asset Manager</h2>
                    <p className="text-zinc-600 font-bold uppercase text-[10px] tracking-[0.4em]">Real-time synchronization with Firebase</p>
                  </div>
                  <div className="bg-zinc-900/50 px-10 py-6 rounded-[2.5rem] border border-zinc-800 shadow-2xl flex items-center gap-8">
                    <div className="flex flex-col">
                      <span className="text-zinc-700 font-black text-[8px] uppercase tracking-[0.4em]">Total Archive</span>
                      <span className="text-3xl font-black text-white italic">{movies.length}</span>
                    </div>
                    <Database className="w-8 h-8 text-red-600/40" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                  {movies.map((movie) => (
                    <div key={movie.id} className="bg-zinc-950/50 rounded-[3rem] border border-zinc-900 overflow-hidden flex flex-col group hover:border-red-600/40 transition-all duration-700 hover:-translate-y-3 shadow-2xl">
                      <div className="h-64 relative">
                        <img src={movie.posterUrl} className="w-full h-full object-cover opacity-20 group-hover:opacity-60 transition-opacity duration-1000" />
                        <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-zinc-950 via-transparent to-transparent">
                          <h3 className="font-black text-2xl leading-none italic uppercase tracking-tighter">{movie.title}</h3>
                          <div className="flex items-center gap-4 mt-4">
                             <span className="text-[8px] bg-red-600/10 text-red-500 px-4 py-1.5 rounded-full font-black uppercase tracking-widest border border-red-600/20">{movie.category}</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-6 grid grid-cols-2 gap-4 bg-zinc-900/20">
                        <button 
                          onClick={() => startEdit(movie)}
                          className="bg-zinc-900/50 hover:bg-zinc-800 text-white py-4 rounded-2xl font-black text-[9px] uppercase tracking-widest transition-all flex items-center justify-center gap-3 border border-zinc-800"
                        >
                          <Edit3 className="w-4 h-4 text-zinc-500" /> Edit
                        </button>
                        <button 
                          onClick={() => onDelete(movie.id)}
                          className="bg-red-600/5 hover:bg-red-600 text-red-600 hover:text-white py-4 rounded-2xl font-black text-[9px] uppercase tracking-widest transition-all flex items-center justify-center gap-3 border border-red-600/20"
                        >
                          <Trash2 className="w-4 h-4" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(activeTab === 'add' || activeTab === 'edit') && (
              <div className="animate-in slide-in-from-bottom-12 duration-700 bg-zinc-950/40 backdrop-blur-3xl border border-zinc-900 rounded-[4rem] p-12 md:p-20 shadow-[0_50px_120px_rgba(0,0,0,0.9)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-red-600/5 blur-[180px] rounded-full -z-10" />
                
                {isUploading && (
                  <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center">
                     <Loader2 className="w-16 h-16 text-red-600 animate-spin mb-6" />
                     <p className="text-white font-black uppercase tracking-[0.5em] text-xs italic">{uploadProgress}</p>
                  </div>
                )}

                <div className="mb-20">
                  <h2 className="text-6xl font-black mb-5 tracking-tighter uppercase italic">
                    {activeTab === 'add' ? 'Deploy Content' : 'Modify Record'}
                  </h2>
                  <p className="text-zinc-600 font-black text-[10px] uppercase tracking-[0.4em]">Metadata will be broadcasted to global Firebase instances</p>
                </div>
                
                <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                  {/* Left Column */}
                  <div className="lg:col-span-7 space-y-12">
                    <div className="group">
                      <label className="block text-zinc-700 text-[9px] mb-4 font-black uppercase tracking-[0.5em] group-focus-within:text-red-600 transition-colors">Strategic Title</label>
                      <input 
                        type="text" required
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({...prev, title: e.target.value}))}
                        className="w-full bg-black/50 border-2 border-zinc-900 rounded-3xl py-6 px-10 focus:border-red-600 outline-none transition-all placeholder:text-zinc-800 text-xl font-bold"
                        placeholder="e.g. DARK KNIGHT PRO"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-700 text-[9px] mb-4 font-black uppercase tracking-[0.5em]">Cinematic Narrative</label>
                      <textarea 
                        required rows={7}
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({...prev, description: e.target.value}))}
                        className="w-full bg-black/50 border-2 border-zinc-900 rounded-3xl py-6 px-10 focus:border-red-600 outline-none resize-none transition-all font-medium text-zinc-300"
                        placeholder="Define the impact..."
                      />
                    </div>
                    
                    {/* Servers */}
                    <div className="space-y-8 bg-zinc-950/80 p-12 rounded-[3.5rem] border border-zinc-900 shadow-inner">
                      <div className="flex items-center gap-5 mb-6">
                        <div className="p-3 bg-red-600/10 rounded-xl">
                          <Server className="w-6 h-6 text-red-600" />
                        </div>
                        <h4 className="text-[11px] font-black uppercase tracking-[0.5em] text-zinc-500">Cloud Storage Nodes (01-05)</h4>
                      </div>
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <div key={idx} className="space-y-4">
                          <label className="block text-zinc-700 text-[9px] font-black uppercase tracking-[0.3em] italic">Infrastructure Node 0{idx + 1}</label>
                          <div className="flex gap-4">
                            <input 
                              type="text" 
                              placeholder={`PASTE EXTERNAL SOURCE URL...`}
                              value={formData.serverUrls?.[idx] || ''}
                              onChange={(e) => handleServerUrlChange(idx, e.target.value)}
                              className="flex-grow bg-black border-2 border-zinc-900 rounded-2xl py-4 px-8 focus:border-red-600 outline-none transition-all text-[11px] font-mono text-zinc-400"
                            />
                            <label className="bg-zinc-900 hover:bg-zinc-800 px-6 py-4 rounded-2xl cursor-pointer transition-all border border-zinc-800 group shadow-xl">
                              <Plus className="w-5 h-5 text-zinc-600 group-hover:text-red-600 transition-colors" />
                              <input type="file" className="hidden" accept="video/*" onChange={(e) => handleFileUpload(e, 'video', idx)} />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="lg:col-span-5 space-y-12">
                    <div>
                      <label className="block text-zinc-700 text-[9px] mb-4 font-black uppercase tracking-[0.5em]">Telegram Broadcast Feed</label>
                      <div className="relative">
                        <input 
                          type="url"
                          value={formData.telegramUrl}
                          onChange={(e) => setFormData(prev => ({...prev, telegramUrl: e.target.value}))}
                          className="w-full bg-black/50 border-2 border-zinc-900 rounded-3xl py-6 pl-16 pr-10 focus:border-red-600 outline-none transition-all font-bold text-sm"
                          placeholder="https://t.me/news"
                        />
                        <Send className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-red-600/30" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-zinc-700 text-[9px] mb-4 font-black uppercase tracking-[0.5em]">Primary Image Source (Poster)</label>
                      <div className="flex flex-col items-center justify-center border-4 border-dashed border-zinc-900 rounded-[4rem] p-12 bg-black/30 hover:border-red-600/30 transition-all min-h-[500px] relative group/poster">
                        {formData.posterUrl ? (
                          <div className="relative group/view w-full h-full flex items-center justify-center">
                            <img src={formData.posterUrl} className="max-h-[450px] rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,1)] ring-2 ring-red-600/20 transition-transform duration-1000 group-hover/view:scale-105" />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/view:opacity-100 transition-opacity flex items-center justify-center rounded-[3rem]">
                              <button 
                                type="button"
                                onClick={() => setFormData(prev => ({...prev, posterUrl: ''}))}
                                className="bg-red-600 p-6 rounded-full text-white shadow-3xl transform hover:scale-110 active:scale-90 transition-all"
                              >
                                <X className="w-8 h-8" />
                              </button>
                            </div>
                            <div className="absolute top-6 right-6 bg-green-500/10 border border-green-500/50 p-3 rounded-full">
                               <CheckCircle2 className="w-4 h-4 text-green-500" />
                            </div>
                          </div>
                        ) : (
                          <label className="cursor-pointer flex flex-col items-center text-center px-12 py-20 group/label">
                            <div className="w-24 h-24 bg-zinc-900 rounded-[2.5rem] flex items-center justify-center mb-10 group-hover/label:bg-red-600/10 transition-all group-hover/label:rotate-12 border border-zinc-800">
                              <Plus className="w-12 h-12 text-zinc-700 group-hover/label:text-red-600 transition-all" />
                            </div>
                            <span className="text-xs font-black text-zinc-500 uppercase tracking-[0.4em] group-hover/label:text-white transition-colors">Upload High-Res Art</span>
                            <span className="text-[9px] text-zinc-800 mt-6 font-black uppercase tracking-[0.3em]">JPEG / PNG Sync Ready</span>
                            <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'poster')} />
                          </label>
                        )}
                      </div>
                    </div>

                    <div className="pt-10">
                      <button type="submit" disabled={isUploading} className="w-full bg-red-600 hover:bg-red-700 disabled:bg-zinc-900 disabled:text-zinc-700 text-white font-black py-8 rounded-[3rem] shadow-[0_30px_70px_rgba(225,29,72,0.5)] flex items-center justify-center gap-6 text-3xl tracking-tighter italic uppercase transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                        <Save className="w-10 h-10" />
                        {activeTab === 'add' ? 'Commit to Cloud' : 'Sync Updates'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
