import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Flame, TrendingUp, Clock } from 'lucide-react';

const sampleArticles = [
  {
    id: 'art-1',
    title: 'Getting Started with AI Tools: A Beginner\'s Guide',
    slug: 'getting-started-ai-tools-beginners-guide',
    description: 'Learn how to discover and use AI tools for your daily tasks',
    cover_image: '',
    category: 'Beginner Guides',
    language: 'en',
    author: 'AI KI DUNIYA Team',
    read_time: 8,
    status: 'published',
    created_at: new Date().toISOString(),
  },
  {
    id: 'art-2',
    title: 'AI Kar Shuru Kaise Karein: Hindi Guide',
    slug: 'ai-kar-shuru-kaise-karein-hindi-guide',
    description: 'AI tools ka upyog kaise karein - naye users ke liye Hindi mein guide',
    cover_image: '',
    category: 'Beginner Guides',
    language: 'hi',
    author: 'AI KI DUNIYA Team',
    read_time: 10,
    status: 'published',
    created_at: new Date().toISOString(),
  },
];

export default function Learn() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('');

  useEffect(() => {
    fetch('/api/articles')
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setArticles(data.data);
        setLoading(false);
      })
      .catch(() => {
        setArticles(sampleArticles);
        setLoading(false);
      });
  }, []);

  const categories = [...new Set(articles.map((a) => a.category))];

  const filtered = articles.filter((a) => !categoryFilter || a.category === categoryFilter);

  return (
    <div className="min-h-screen bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="w-6 h-6 text-purple-400" />
            <h1 className="text-4xl font-display font-bold text-white">Learn AI</h1>
          </div>
          <p className="text-white/50">Master AI with guides, tutorials, and reviews</p>
        </div>

        {/* Category filters */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setCategoryFilter('')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              !categoryFilter
                ? 'bg-white/10 border border-white/10 text-white'
                : 'bg-white/5 border border-white/10 text-white/60'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                categoryFilter === cat
                  ? 'bg-white/10 border border-white/10 text-white'
                  : 'bg-white/5 border border-white/10 text-white/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Language toggle */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setArticles(articles.filter((a) => !categoryFilter || a.category === categoryFilter))}
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
          >
            English
          </button>
          <button
            onClick={() => setArticles(articles.filter((a) => (!categoryFilter || a.category === categoryFilter) && a.language === 'hi'))}
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            हिंदी
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-3 flex flex-col items-center justify-center py-20">
              <div className="w-8 h-8 border-3 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mb-4" />
              <p className="text-white/50">Loading articles...</p>
            </div>
          ) : filtered.length > 0 ? (
            filtered.map((article) => (
              <article key={article.id} className="glass-panel p-6 rounded-2xl hover:border-purple-500/50 transition-all group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex-shrink-0 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <span className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-purple-400 font-medium">
                      {article.category}
                    </span>
                    <span className="ml-2 px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/50">
                      {article.language === 'hi' ? 'हिंदी' : 'English'}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {article.title}
                </h3>
                <p className="text-white/60 text-sm line-clamp-3 mb-4">{article.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-white/50">
                    <Clock className="w-3 h-3" />
                    <span>{article.read_time} min read</span>
                    <span>•</span>
                    <span>{article.author}</span>
                  </div>
                  <Link to={`/article/${article.slug}`} className="text-xs font-semibold text-purple-400 hover:text-purple-300">
                    Read →
                  </Link>
                </div>
              </article>
            ))
          ) : (
            <div className="col-span-3 glass-panel flex flex-col items-center justify-center py-20 text-center">
              <GraduationCap className="w-16 h-16 text-white/20 mb-4" />
              <h3 className="text-white font-semibold mb-2">No articles found</h3>
              <p className="text-white/50 text-sm">Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}