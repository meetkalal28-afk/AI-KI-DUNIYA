import { useAuth } from '../context/AuthContext';
import { useAI } from '../context/AIContext';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { User, Star, Clock, LogOut, Shield, Mail } from 'lucide-react';
import AICard from '../components/AICard';

export default function Profile() {
  const { user, logout, loading } = useAuth();
  const { favorites, toggleFavorite, isFavorite, tools } = useAI();

  const favTools = tools.filter((t) => favorites.includes(t.id));

  useEffect(() => {
    if (!loading && !user) {
      // redirect handled by route guard
    }
  }, [loading, user]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian-950">
        <p className="text-white/50">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-display font-bold text-white mb-2">My Profile</h1>
          <p className="text-white/50">Manage your account and favorite AI tools</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile card */}
          <div className="lg:col-span-1">
            <div className="glass-panel p-8 text-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-8 shadow-xl shadow-purple-500/30">
                <User className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{user.name}</h3>
              <p className="text-white/50 text-sm mb-6">{user.email}</p>
              <div className="flex items-center justify-center gap-2 text-xs text-white/50 mb-8">
                <Shield className="w-4 h-4 mr-1" />
                {user.role === 'admin' ? 'Administrator' : 'Member'}
              </div>
              <button
                onClick={logout}
                className="w-full btn-outline py-3 text-sm flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </div>

          {/* Favorites */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Favorite AI Tools</h2>
                <p className="text-white/50">{favTools.length} saved tools</p>
              </div>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-lg text-white/70 hover:bg-white/10 hover:text-white transition-colors">
                  Admin Dashboard
                </Link>
              )}
            </div>

            {favTools.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {favTools.map((tool) => <AICard key={tool.id} tool={tool} />)}
              </div>
            ) : (
              <div className="glass-panel flex flex-col items-center justify-center py-20 text-center">
                <Star className="w-16 h-16 text-white/20 mb-4" />
                <h3 className="text-white font-bold text-xl mb-2">No favorites yet</h3>
                <p className="text-white/50 max-w-xs mb-6">
                  Save AI tools you love by clicking the star button on any tool card.
                </p>
                <Link to="/explore" className="btn-primary">Browse AI Tools</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}