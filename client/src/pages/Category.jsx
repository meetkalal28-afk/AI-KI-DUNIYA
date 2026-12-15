import { useParams, Link } from 'react-router-dom';
import { useAI } from '../context/AIContext';
import { useEffect, useState } from 'react';
import { ArrowLeft, Grid3x3 } from 'lucide-react';
import AICard from '../components/AICard';

export default function Category() {
  const { slug } = useParams();
  const { tools, getToolBySlug, fetchTools, categories } = useAI();
  const [categoryTools, setCategoryTools] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const cat = categories.find((c) => c.slug === slug);
    setCategoryName(cat ? cat.name : slug);
    fetchTools({ category: cat ? cat.name : slug, limit: 100 }).then((fetched) => {
      const filtered = fetched.filter((t) => t.category === (cat ? cat.name : slug));
      setCategoryTools(filtered);
      setLoading(false);
    });
  }, [slug, categories, fetchTools]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian-950">
        <div className="text-center">
          <div className="w-8 h-8 border-3 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/50">Loading category...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <nav className="flex items-center gap-2 mb-8">
          <Link to="/" className="text-white/50 hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-1" /> Home
          </Link>
          <span className="text-white/30 text-xs">/</span>
          <span className="text-white font-semibold">{categoryName}</span>
        </nav>

        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold text-white mb-2">{categoryName}</h1>
          <p className="text-white/50">Discover the best {categoryName.toLowerCase()} tools</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryTools.length > 0 ? (
            categoryTools.map((tool) => <AICard key={tool.id} tool={tool} />)
          ) : (
            <div className="col-span-3 glass-panel flex flex-col items-center justify-center py-20 text-center">
              <Grid3x3 className="w-16 h-16 text-white/20 mb-4" />
              <h3 className="text-white font-semibold mb-2">No tools in this category</h3>
              <p className="text-white/50 text-sm">Check back soon for new additions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}