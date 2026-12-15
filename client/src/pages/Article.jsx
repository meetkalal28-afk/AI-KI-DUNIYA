import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, Clock, User, Tag, ArrowLeft, ExternalLink } from 'lucide-react';

export default function Article() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/articles/slug/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setArticle(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian-950">
        <div className="text-center">
          <div className="w-8 h-8 border-3 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mb-4" />
          <p className="text-white/50">Loading article...</p>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian-950">
        <div className="text-center">
          <h2 className="text-white font-bold text-xl mb-2">Article Not Found</h2>
          <p className="text-white/50">The article you're looking for doesn't exist.</p>
          <Link to="/learn" className="mt-4 inline-block btn-primary">Back to Learn AI</Link>
        </div>
      </div>
    );
  }

  const relatedTools = article.related_tools ? JSON.parse(article.related_tools) : [];

  return (
    <div className="min-h-screen bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <nav className="mb-6">
          <Link to="/learn" className="text-white/50 hover:text-white inline-flex items-center gap-1">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Learn AI
          </Link>
        </nav>

        <article className="glass-panel p-8 lg:p-12 rounded-2xl">
          <div className="flex items-start gap-4 mb-6">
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
              <span className="ml-2 px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/50">
                {article.read_time} min read
              </span>
            </div>
          </div>

          <h1 className="text-4xl font-display font-bold text-white mb-6">{article.title}</h1>

          <div className="prose prose-invert text-white/80 max-w-none mb-8">
            <p>{article.description}</p>
            <p>{article.content || article.description}</p>
          </div>

          <div className="border-t border-white/10 pt-8 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">Related AI Tools</h3>
              <Link to="/explore" className="text-xs font-semibold text-purple-400 hover:text-purple-300">
                Browse All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTools.length > 0 ? (
                relatedTools.map((toolId) => (
                  <div key={toolId} className="glass-panel p-4 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                        <span className="text-white font-bold text-xs">AI</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-white font-semibold text-sm truncate">Related Tool</div>
                        <div className="text-xs text-white/50 truncate">Related to this article</div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-white/50 text-sm">No related tools found.</p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/10">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-white/50" />
              <span className="text-white/70 text-sm">{article.author}</span>
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <Tag className="w-3 h-3" />
              <span>{new Date(article.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}