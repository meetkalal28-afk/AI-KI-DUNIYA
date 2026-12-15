import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Filter, X, ArrowLeft, Loader2 } from 'lucide-react';
import AICard from '../components/AICard';
import CategoryCard from '../components/CategoryCard';
import ErrorBoundary from '../components/ErrorBoundary';
import { useAI } from '../context/AIContext';
import { Link } from 'react-router-dom';

const PRICING_FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Free', value: 'free' },
  { label: 'Freemium', value: 'freemium' },
  { label: 'Paid', value: 'paid' },
];

const SORT_OPTIONS = [
  { label: 'Popularity', value: 'popularity' },
  { label: 'Recently Added', value: 'created_at' },
  { label: 'Name (A-Z)', value: 'name' },
];

export default function Explore() {
  const { tools: toolsFromCtx, categories: catsFromCtx, fetchTools, fetchCategories, loading: ctxLoading } = useAI();
  const [searchParams] = useSearchParams();
  const [openFilters, setOpenFilters] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || '');
  const [pricingFilter, setPricingFilter] = useState(searchParams.get('pricing') || 'all');
  const [sort, setSort] = useState(searchParams.get('sort') || 'popularity');
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const tools = toolsFromCtx || [];
  const categories = catsFromCtx || [];

  useEffect(() => {
    setLoading(true);
    setError(null);
    const fetchParams = { sort };
    if (categoryFilter) fetchParams.category = categoryFilter;
    Promise.all([
      fetchTools(fetchParams).catch(() => setError('Failed to load tools')),
      fetchCategories().catch(() => setError('Failed to load categories')),
    ]).finally(() => setLoading(false));
  }, [fetchTools, fetchCategories, categoryFilter, sort]);

  const filtered = tools.filter((t) => {
    if (!t) return false;
    if (pricingFilter && pricingFilter !== 'all' && t.pricing_type !== pricingFilter) return false;
    if (q && !t.name.toLowerCase().includes(q.toLowerCase()) && !t.description.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-obsidian-950 pt-20">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10">
            <div>
              <h1 className="text-4xl font-display font-bold text-white mb-2">Explore AI</h1>
              <p className="text-white/50">Discover AI tools by category, pricing, and popularity</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setOpenFilters(!openFilters)} className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
                <Filter className="w-4 h-4" /> Filters
              </button>
              <Link to="/" className="btn-ghost px-5 py-3">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
              </Link>
            </div>
          </div>

          {/* Filters panel */}
          {openFilters && (
            <div className="glass-panel p-8 rounded-3xl mb-10 animate-slide-up">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-bold text-lg">Filters</h3>
                <button onClick={() => setOpenFilters(false)} className="text-white/60 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs text-white/50 uppercase font-bold mb-3">Category</label>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="radio"
                          name="category"
                          checked={categoryFilter === cat.name}
                          onChange={() => setCategoryFilter(cat.name)}
                          className="w-4 h-4 rounded text-purple-600 bg-white/5 border-white/10 focus:ring-purple-500"
                        />
                        <span className="text-white/70 group-hover:text-white transition-colors">{cat.name}</span>
                      </label>
                    ))}
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="category"
                        checked={!categoryFilter}
                        onChange={() => setCategoryFilter('')}
                        className="w-4 h-4 rounded text-purple-600 bg-white/5 border-white/10 focus:ring-purple-500"
                      />
                      <span className="text-white/70 group-hover:text-white transition-colors">All Categories</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-white/50 uppercase font-bold mb-3">Pricing</label>
                  <div className="space-y-2">
                    {PRICING_FILTERS.map((p) => (
                      <label key={p.value} className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="radio"
                          name="pricing"
                          checked={pricingFilter === p.value}
                          onChange={() => setPricingFilter(p.value)}
                          className="w-4 h-4 rounded text-purple-600 bg-white/5 border-white/10 focus:ring-purple-500"
                        />
                        <span className="text-white/70 group-hover:text-white transition-colors">{p.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-white/50 uppercase font-bold mb-3">Sort By</label>
                  <div className="space-y-2">
                    {SORT_OPTIONS.map((s) => (
                      <label key={s.value} className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="radio"
                          name="sort"
                          checked={sort === s.value}
                          onChange={() => setSort(s.value)}
                          className="w-4 h-4 rounded text-purple-600 bg-white/5 border-white/10 focus:ring-purple-500"
                        />
                        <span className="text-white/70 group-hover:text-white transition-colors">{s.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Search within explore */}
          <div className="relative mb-10">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Search within results..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full px-6 py-5 pl-14 bg-white/5 border border-white/10 rounded-3xl text-white placeholder-white/30 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
            />
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <Loader2 className="w-8 h-8 text-purple-500 animate-spin mb-3" />
              <p className="text-white/50">Loading AI tools...</p>
            </div>
          )}

          {/* Error state */}
          {error && !loading && (
            <div className="glass-panel flex flex-col items-center justify-center py-20 text-center border border-red-500/20 bg-red-500/5">
              <X className="w-16 h-16 text-red-400/20 mb-4" />
              <h3 className="text-white font-semibold mb-2">Error loading tools</h3>
              <p className="text-red-300 text-sm max-w-xs">{error}</p>
              <button onClick={() => window.location.reload()} className="btn-primary mt-4">Retry</button>
            </div>
          )}

          {/* Results count */}
          {!loading && !error && (
            <div className="mb-6 flex items-center justify-between">
              <span className="text-white/60 text-sm">
                {filtered.length} {filtered.length === 1 ? 'tool' : 'tools'} found
              </span>
              <span className="text-white/40 text-xs uppercase tracking-wider font-semibold">
                Sorted by {sort.replace('_', ' ')}
              </span>
            </div>
          )}

          {/* Results grid */}
          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.length > 0 ? (
                filtered.map((tool) => <AICard key={tool.id} tool={tool} />)
              ) : (
                <div className="col-span-3 glass-panel flex flex-col items-center justify-center py-20 text-center">
                  <X className="w-16 h-16 text-white/20 mb-4" />
                  <h3 className="text-white font-semibold mb-2">No tools found</h3>
                  <p className="text-white/50 text-sm max-w-xs">Try adjusting your filters or search terms.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </ErrorBoundary>
  );
}