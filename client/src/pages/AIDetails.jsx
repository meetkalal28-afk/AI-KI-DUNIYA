import { useParams, Link } from 'react-router-dom';
import { useAI } from '../context/AIContext';
import { useEffect, useState } from 'react';
import { ExternalLink, Star, Play, Eye, Link as LinkIcon, CheckCircle, ChevronRight } from 'lucide-react';
import { getLogoUrl, FALLBACK_LOGO } from '../utils/logos';

export default function AIDetails() {
  const { slug } = useParams();
  const { tools, getToolBySlug, toggleFavorite, isFavorite, fetchTools } = useAI();
  const [tool, setTool] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const found = getToolBySlug(slug);
    if (found) {
      setTool(found);
      setLoading(false);
    } else {
      fetchTools().then(() => {
        const f = getToolBySlug(slug);
        setTool(f);
        setLoading(false);
      });
    }
  }, [slug, getToolBySlug, fetchTools]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian-950">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/50">Loading details...</p>
        </div>
      </div>
    );
  }

  if (!tool) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian-950">
        <div className="text-center">
          <h2 className="text-white font-bold text-2xl mb-4">AI Tool Not Found</h2>
          <p className="text-white/50">The AI tool you're looking for doesn't exist.</p>
          <Link to="/" className="mt-4 inline-block btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  const features = Array.isArray(tool.features) ? tool.features : [];
  const useCases = Array.isArray(tool.use_cases) ? tool.use_cases : [];
  const tags = Array.isArray(tool.tags) ? tool.tags : [];
  const isFav = isFavorite(tool.id);

  const handleVisit = (e) => {
    e.preventDefault();
    window.open(tool.official_url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-obsidian-950">
      {/* Header */}
      <div className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-transparent to-transparent -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
            <div className="flex-shrink-0">
              <img
                src={getLogoUrl(tool)}
                alt={tool.name}
                className="w-24 h-24 rounded-2xl bg-white/10 p-2 object-contain shadow-lg shadow-black/40"
                onError={(e) => { e.target.src = FALLBACK_LOGO; }}
              />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-white">
                  <span className="w-2 h-2 rounded-full {tool.pricing_type === 'free' ? 'bg-green-400' : tool.pricing_type === 'freemium' ? 'bg-gold-400' : 'bg-purple-400'}"></span>
                  {tool.pricing_type.charAt(0).toUpperCase() + tool.pricing_type.slice(1)}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-purple-400">{tool.category}</span>
                <button
                  onClick={() => toggleFavorite(tool.id)}
                  className={`p-2 rounded-lg transition-all ${isFav ? 'bg-yellow-400/20 text-yellow-400 border border-yellow-400/30' : 'bg-white/5 border border-white/10 text-white/40 hover:bg-white/10 hover:text-white'}`}
                >
                  <Star className="w-5 h-5 fill-current" fill={isFav ? 'currentColor' : 'none'} />
                </button>
              </div>
              <h1 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4 tracking-tight">{tool.name}</h1>
              <p className="text-lg text-white/70 mb-6 leading-relaxed">{tool.short_description || tool.description}</p>
              <div className="flex flex-wrap gap-4">
                <button onClick={handleVisit} className="btn-primary px-8 py-3 flex items-center gap-2">
                  <ExternalLink className="w-5 h-5" /> Visit Official Website
                </button>
                <Link to="/" className="btn-outline px-8 py-3 flex items-center gap-2">
                  <ChevronRight className="w-4 h-4" /> Browse More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="glass-panel p-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Play className="w-5 h-5 text-purple-400" /> What {tool.name} Does
              </h2>
              <div className="prose prose-invert text-white/80 max-w-none">
                <p>{tool.description}</p>
              </div>
            </div>

            {features.length > 0 && (
              <div className="glass-panel p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" /> Main Features
                </h2>
                <ul className="space-y-3">
                  {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/80">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {useCases.length > 0 && (
              <div className="glass-panel p-8">
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-purple-400" /> Best Use Cases
                </h2>
                <div className="flex flex-wrap gap-3">
                  {useCases.map((uc, i) => (
                    <span key={i} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm hover:bg-white/10 transition-colors">
                      {uc}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-panel p-6 sticky top-24">
              <h3 className="text-lg font-bold text-white mb-4">Tool Info</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-white/50 text-sm">Category</span>
                  <span className="text-white font-medium">{tool.category}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2 pt-2">
                  <span className="text-white/50 text-sm">Pricing</span>
                  <span className="text-white font-medium">
                    {tool.pricing_type.charAt(0).toUpperCase() + tool.pricing_type.slice(1)} · {tool.free_plan}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2 pt-2">
                  <span className="text-white/50 text-sm">Official URL</span>
                  <span className="text-white/70 text-sm truncate max-w-[120px]">{tool.official_url.replace('https://', '')}</span>
                </div>
              </div>
              <button onClick={handleVisit} className="mt-6 w-full btn-primary py-3">
                Visit Official Website →
              </button>
            </div>

            <div className="glass-panel p-6">
              <h3 className="text-lg font-bold text-white mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-panel p-6">
              <h3 className="text-lg font-bold text-white mb-4">Similar Tools</h3>
              <p className="text-white/50 text-xs mb-4">Browse more in {tool.category}</p>
              {tools
                .filter((t) => t.category === tool.category && t.id !== tool.id)
                .slice(0, 3)
                .map((t) => (
                  <div key={t.id} className="flex items-center gap-3 mb-3 pb-3 border-b border-white/5 last:border-0 last:mb-0 last:pb-0">
                    <img
                      src={getLogoUrl(t)}
                      alt={t.name}
                      className="w-8 h-8 rounded-md bg-white/10 object-contain"
                      onError={(e) => { e.target.src = FALLBACK_LOGO; }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{t.name}</div>
                      <div className="text-[10px] text-white/50 truncate">{t.pricing_type}</div>
                    </div>
                    <Link to={`/ai/${t.slug}`} className="text-xs text-purple-400 hover:text-purple-300">View →</Link>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}