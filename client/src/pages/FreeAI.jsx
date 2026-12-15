import { useAI } from '../context/AIContext';
import { useEffect } from 'react';
import { Flame, Grid3x3, Clock } from 'lucide-react';
import AICard from '../components/AICard';
import CategoryCard from '../components/CategoryCard';
import { Link } from 'react-router-dom';

export default function FreeAI() {
  const { tools, categories, fetchTools, fetchCategories } = useAI();

  useEffect(() => {
    fetchTools({ limit: 500 });
    fetchCategories();
  }, [fetchTools, fetchCategories]);

  const freeTools = tools.filter((t) => t.pricing_type === 'free').sort((a, b) => b.popularity - a.popularity);

  return (
    <div className="min-h-screen bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-10">
          <h1 className="text-4xl font-display font-bold text-white mb-2">Free AI Tools</h1>
          <p className="text-white/50">Powerful AI tools at zero cost</p>
        </div>

        <div className="mb-8">
          <span className="px-3 py-1 rounded-md bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-bold tracking-tight uppercase">
            FREE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {freeTools.length > 0 ? (
            freeTools.map((tool) => <AICard key={tool.id} tool={tool} />)
          ) : (
            <div className="col-span-3 glass-panel flex flex-col items-center justify-center py-20 text-center">
              <Grid3x3 className="w-16 h-16 text-white/20 mb-4" />
              <h3 className="text-white font-semibold mb-2">No free AI tools found</h3>
              <p className="text-white/50 text-sm">Check back soon for new additions.</p>
            </div>
          )}
        </div>

        <div className="mt-12 border-t border-white/5 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-6 gap-4">
            <div>
              <h2 className="text-3xl font-display font-bold text-white mb-2">Explore Categories</h2>
              <p className="text-white/50">Find AI by what it does</p>
            </div>
            <Link to="/categories" className="text-purple-400 text-sm font-semibold flex items-center gap-1 hover:text-white transition-colors">
              Browse All <span className="text-white">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.slice(0, 8).map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}