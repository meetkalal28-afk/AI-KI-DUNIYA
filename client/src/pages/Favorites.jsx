import { useAuth } from '../context/AuthContext';
import { useAI } from '../context/AIContext';
import { Link } from 'react-router-dom';
import { Star, ArrowLeft } from 'lucide-react';
import AICard from '../components/AICard';

export default function Favorites() {
  const { user, loading } = useAuth();
  const { favorites, toggleFavorite, isFavorite, tools } = useAI();

  const favTools = tools.filter((t) => favorites.includes(t.id));

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian-950">
        <p className="text-white/50">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Link to="/" className="text-white/50 hover:text-white inline-flex items-center gap-1 mb-4">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">My Favorites</h1>
            <p className="text-white/50">{favTools.length} saved AI tools</p>
          </div>
        </div>

        {favTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favTools.map((tool) => <AICard key={tool.id} tool={tool} />)}
          </div>
        ) : (
          <div className="glass-panel flex flex-col items-center justify-center py-24 text-center">
            <Star className="w-16 h-16 text-white/20 mb-4" />
            <h2 className="text-white font-bold text-xl mb-2">No favorites yet</h2>
            <p className="text-white/50 max-w-xs mb-6">
              Save AI tools you love by clicking the star button on any tool card.
            </p>
            <Link to="/explore" className="btn-primary">Browse AI Tools</Link>
          </div>
        )}
      </div>
    </div>
  );
}