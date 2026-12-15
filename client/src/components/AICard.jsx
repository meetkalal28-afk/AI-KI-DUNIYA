import { Link, useNavigate } from 'react-router-dom';
import { ExternalLink, Star, Play, Eye } from 'lucide-react';
import { useAI } from '../context/AIContext';
import { getLogoUrl, getSVGLogoUrl } from '../utils/logos';

export default function AICard({ tool, variant = 'default' }) {
  const { toggleFavorite, isFavorite } = useAI();
  const navigate = useNavigate();

  // Guard against null/undefined tool data
  if (!tool || !tool.id || !tool.name) {
    return null;
  }

  const isFav = isFavorite(tool.id);

  const features = Array.isArray(tool.features) ? tool.features : [];
  const pricing = tool.pricing_type || 'freemium';
  const freePlan = tool.free_plan || 'Unknown';
  const logoUrl = getLogoUrl(tool);
  const svgLogoUrl = getSVGLogoUrl(tool.slug);

  const pricingBadge = {
    free: { label: 'FREE', color: 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400', dot: 'bg-emerald-400' },
    freemium: { label: 'FREEMIUM', color: 'bg-purple-600/20 border border-purple-500/30 text-purple-400', dot: 'bg-purple-400' },
    paid: { label: 'PAID', color: 'bg-gold-500/20 border border-gold-500/30 text-gold-400', dot: 'bg-gold-400' },
  }[pricing] || { label: 'FREEMIUM', color: 'bg-purple-600/20 border border-purple-500/30 text-purple-400', dot: 'bg-purple-400' };

  const handleVisit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (tool.official_url) {
      window.open(tool.official_url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <article
      className="luxury-card group flex flex-col h-full"
      onClick={() => navigate(`/ai/${tool.slug}`)}
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      
      <div className="flex items-center justify-between mb-5">
        <div className="relative w-14 h-14 rounded-2xl flex-shrink-0">
          <img
            src={logoUrl}
            alt={`${tool.name} logo`}
            className="w-full h-full rounded-xl bg-white/10 p-1 object-contain shadow-lg shadow-black/40"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = svgLogoUrl;
              e.target.alt = `${tool.name} logo`;
            }}
            loading="eager"
          />
          <div className={`absolute -right-1 -bottom-1 w-3 h-3 rounded-full ${pricingBadge.dot} border-2 border-white`} />
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(tool.id);
          }}
          className={`p-2.5 rounded-2xl transition-all ${
            isFav
              ? 'bg-yellow-400/20 text-yellow-400 border border-yellow-400/30'
              : 'bg-white/5 border border-white/10 text-white/40 hover:bg-white/10 hover:text-white'
          }`}
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Star className="w-5 h-5 fill-current" fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <span className={`px-2.5 py-0.5 rounded-md ${pricingBadge.color} text-[10px]`}>
          {pricingBadge.label}
        </span>
        <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-white/50 text-[10px]">
          {freePlan}
        </span>
      </div>

      <Link to={`/ai/${tool.slug}`} className="group" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
          {tool.name}
        </h3>
        <p className="text-white/60 text-sm line-clamp-2 mb-3">{tool.short_description || tool.description}</p>
        <p className="text-xs text-white/40 mb-4">{tool.category}</p>
      </Link>

      <div className="mt-auto pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-3">
        <Link
          to={`/ai/${tool.slug}`}
          onClick={(e) => e.stopPropagation()}
          className="flex-1 btn-ghost py-3 text-sm text-center"
        >
          <Eye className="w-4 h-4 mr-2" /> View Details
        </Link>
        <button onClick={handleVisit} className="flex-1 btn-primary py-3 text-sm text-center">
          <ExternalLink className="w-4 h-4 mr-2" /> Visit AI
        </button>
      </div>
    </article>
  );
}