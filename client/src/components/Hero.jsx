import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Sparkles, Zap, Bot, Code, Play, Shield, Star } from 'lucide-react';
import { useState } from 'react';

const popularSearches = [
  'Photo Editing',
  'Remove Background',
  'Create Website',
  'Make AI Video',
  'Create Logo',
  'Make Resume',
  'Coding Assistant',
  'PDF Analysis',
  'Voice Generation',
  'Image Enhancement',
];

export default function Hero() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const handlePopularSearch = (term) => {
    setQuery(term);
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <section className="relative pt-[100px] pb-20 lg:pt-[140px] lg:pb-24 overflow-hidden">
      {/* Ambient glow - kept subtle */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-purple-600/8 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/6 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gold-400 text-xs font-bold uppercase tracking-wider mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
            Now Discovering 10,000+ AI Tools
          </div>
          <h1 className="section-title mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            ONE UNIVERSE. INFINITE AI POSSIBILITIES.
          </h1>
          <p className="section-subtitle animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Discover the world's most powerful AI tools. Learn new skills. Create without limits. Build your future with AI.
          </p>
        </div>

        {/* Search Bar - properly positioned below hero text */}
        <div className="max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <form onSubmit={handleSearch} className="relative">
            <div className="relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 group-focus-within:text-purple-400 transition-colors" />
              <input
                type="text"
                placeholder="Search what you want to do... e.g. Edit Photo, Create Video, Build Website"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2">
                <ArrowRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </form>

          {/* Popular searches */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {popularSearches.map((term) => (
              <button
                key={term}
                onClick={() => handlePopularSearch(term)}
                className="px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm hover:bg-white/10 hover:text-white hover:border-purple-500/50 transition-all capitalize group"
              >
                <Sparkles className="w-3 h-3 mr-1.5 text-purple-400/50 group-hover:text-purple-400" />
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Feature chips row */}
        <div className="mt-16 flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {[
            { label: 'Specialist AI', icon: Sparkles },
            { label: 'Verified Tools', icon: Shield },
            { label: 'Free Options', icon: Star },
            { label: 'Learn AI', icon: Play },
            { label: 'Earn with AI', icon: Zap },
          ].map((feature, i) => (
            <div key={feature.label} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm group-hover:bg-white/10 transition-colors">
              <feature.icon className="w-3 h-3 text-purple-400" />
              {feature.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}