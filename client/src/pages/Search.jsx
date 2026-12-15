import { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useAI } from '../context/AIContext';
import { Search as SearchIcon, X, Bot, Loader2, Sparkles, Crown } from 'lucide-react';
import AICard from '../components/AICard';
import {
  normalizeQuery,
  matchIntent,
  matchTask,
  extractSearchWords,
  rankTools,
  categorizeResults,
  HINGLISH_KEYWORD_MAP,
  CATEGORY_KEYWORD_MAP,
  INTENT_CATEGORY_MAP,
} from '../utils/search';

export default function Search() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { tools, fetchTools, categories } = useAI();
  const abortRef = useRef(null);

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState(null);
  const [categorized, setCategorized] = useState(null);

  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setError(null);
      setSearching(false);
      setCategorized(null);
      return;
    }

    const q = normalizeQuery(query.trim());
    const intentCategory = matchIntent(q);
    const hasNonAscii = /[\u0900-\u097F]/.test(query.trim());

    setSearching(true);
    setError(null);

    const controller = new AbortController();
    abortRef.current = controller;

    const timeoutId = setTimeout(() => {
      controller.abort();
      setError('Search timed out. Please try again.');
      setSearching(false);
    }, 10000);

    // Use tools already loaded from context (no duplicate API call)
    const fetched = Array.isArray(tools) ? tools : [];

    Promise.resolve(fetched)
      .then((fetched) => {
        if (controller.signal.aborted) return;

        // Use specialist-first ranking
        const scored = rankTools(fetched, q, intentCategory);
        const { bestMatch, otherSpecialists, freeOptions, professionalOptions, relatedTools } = categorizeResults(scored);

        setResults(scored.map((s) => s.tool));
        setCategorized({ bestMatch, otherSpecialists, freeOptions, professionalOptions, relatedTools });
        setSearching(false);
        clearTimeout(timeoutId);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err.message || 'Search failed. Please try again.');
        setSearching(false);
        clearTimeout(timeoutId);
      });
  }, [query, tools]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
    setError(null);
    setSearching(false);
    setCategorized(null);
    if (abortRef.current) abortRef.current.abort();
    navigate('/search');
  };

  return (
    <div className="min-h-screen bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-10">
          <Link to="/" className="text-white/50 hover:text-white inline-flex items-center gap-1 mb-4">
            <X className="w-4 h-4" /> Back to Home
          </Link>
          <form onSubmit={handleSubmit} className="relative max-w-2xl">
            <div className="relative">
              <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search what you want to do... e.g. Edit Photo, Create Video, Build Website, फोटो एडिटिंग, वीडियो बनाओ"
                className="search-input"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2">
                <SearchIcon className="w-5 h-5 text-white" />
              </button>
              {query.trim() && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-10 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-2.5 rounded-xl transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-display font-bold text-white">
            Search results for "{query}"
          </h1>
          <span className="text-white/50 text-sm">{results.length} {results.length === 1 ? 'result' : 'results'}</span>
        </div>

        {/* Best Match Section */}
        {categorized?.bestMatch && !searching && (
          <div className="mb-10 glass-panel p-6 rounded-3xl border border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <Crown className="w-5 h-5 text-gold-400" />
              <h2 className="text-xl font-display font-bold text-white">Best Match</h2>
            </div>
            <AICard tool={categorized.bestMatch} />
            <p className="mt-4 text-sm text-white/50">
              Best match because this tool specializes in {categorized.bestMatch.category.toLowerCase()}.
            </p>
          </div>
        )}

        {/* Other Specialist Tools */}
        {categorized?.otherSpecialists?.length > 0 && !searching && (
          <div className="mb-10">
            <h2 className="text-xl font-bold text-white mb-4">Other Specialist Tools</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categorized.otherSpecialists.map((tool) => (
                <AICard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        )}

        {/* Free Options */}
        {categorized?.freeOptions?.length > 0 && !searching && (
          <div className="mb-10">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-5 text-emerald-400 flex items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/30">
                <Sparkles className="w-3 h-3" />
              </span>
              Free AI Tools
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categorized.freeOptions.map((tool) => (
                <AICard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        )}

        {/* Professional Options */}
        {categorized?.professionalOptions?.length > 0 && !searching && (
          <div className="mb-10">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-5 h-5 text-gold-400 flex items-center justify-center rounded-full bg-gold-500/20 border border-gold-500/30">
                <Crown className="w-3 h-3" />
              </span>
              Professional Options
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categorized.professionalOptions.map((tool) => (
                <AICard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        )}

        {/* Related Tools */}
        {categorized?.relatedTools?.length > 0 && !searching && (
          <div className="mb-10">
            <h2 className="text-xl font-bold text-white mb-4">Related AI Tools</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categorized.relatedTools.map((tool) => (
                <AICard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
        )}

        {searching ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Loader2 className="w-8 h-8 text-purple-500 animate-spin mb-3" />
            <p className="text-white/50">Searching AI directory...</p>
          </div>
        ) : results.length > 0 ? null : (
          <div className="glass-panel flex flex-col items-center justify-center py-24 text-center">
            <Bot className="w-16 h-16 text-white/20 mb-4" />
            <h2 className="text-white font-bold text-xl mb-2">No AI tools found</h2>
            <p className="text-white/50 max-w-xs mb-6">
              We couldn't find any AI tools matching "{query}". Try a different search term or browse categories.
            </p>
            <Link to="/explore" className="btn-primary">Browse All AI Tools</Link>
          </div>
        )}
      </div>
    </div>
  );
}