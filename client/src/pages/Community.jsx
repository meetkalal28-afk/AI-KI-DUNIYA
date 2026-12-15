import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Star, MessageCircle, Plus, Edit2 } from 'lucide-react';

export default function Community() {
  const [activeTab, setActiveTab] = useState('reviews');
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userReview, setUserReview] = useState(null);

  useEffect(() => {
    fetch('/api/reviews?status=approved&limit=50')
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setReviews(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const tabs = [
    { id: 'reviews', label: 'Reviews', icon: MessageCircle },
    { id: 'submit-tool', label: 'Submit AI Tool', icon: Plus },
    { id: 'my-reviews', label: 'My Reviews', icon: Edit2 },
  ];

  const getContent = () => {
    switch (activeTab) {
      case 'reviews':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.length > 0 ? (
              reviews.map((r) => (
                <article key={r.id} className="glass-panel p-6 rounded-2xl">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-xs">{r.user_id?.slice(0, 2)?.toUpperCase() || 'U'}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold text-white">{r.user_id?.slice(0, 8) || 'User'}</span>
                        <div className="flex text-yellow-400 text-xs">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className={`w-3 h-3 ${star <= r.rating ? 'fill-current' : 'text-white/20'}`} />
                          ))}
                        </div>
                      </div>
                      <div className="text-xs text-white/50">{new Date(r.created_at).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <h4 className="text-white font-semibold text-sm mb-2">{r.title}</h4>
                  <p className="text-white/70 text-sm line-clamp-3">{r.comment}</p>
                </article>
              ))
            ) : (
              <div className="col-span-3 glass-panel flex flex-col items-center justify-center py-20 text-center">
                <MessageCircle className="w-16 h-16 text-white/20 mb-4" />
                <h3 className="text-white font-semibold mb-2">No reviews yet</h3>
                <p className="text-white/50 text-sm">Be the first to review an AI tool.</p>
              </div>
            )}
          </div>
        );
      case 'submit-tool':
        return (
          <div className="max-w-2xl mx-auto">
            <div className="glass-panel p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-white mb-6">Submit Your AI Tool</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                alert('Tool submission feature requires backend integration. This is a demo.');
              }} className="space-y-4">
                <div>
                  <label className="block text-xs text-white/50 mb-1">AI Tool Name</label>
                  <input type="text" required className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1">Official Website URL</label>
                  <input type="url" required className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1">Category</label>
                  <select required className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none">
                    <option>AI Chatbots</option>
                    <option>AI Image Generation</option>
                    <option>AI Video Generation</option>
                    <option>AI Coding</option>
                    <option>AI Writing</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1">Pricing Type</label>
                  <select required className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none">
                    <option value="free">Free</option>
                    <option value="freemium">Freemium</option>
                    <option value="paid">Paid</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1">Description</label>
                  <textarea required rows="4" className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1">Your Email</label>
                  <input type="email" required className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-purple-500 outline-none" />
                </div>
                <button type="submit" className="w-full btn-primary py-3">Submit for Review</button>
              </form>
              <p className="mt-4 text-xs text-white/50">Submissions are reviewed by admins before publishing. All official URLs and logos are verified.</p>
            </div>
          </div>
        );
      case 'my-reviews':
        return (
          <div className="max-w-2xl mx-auto">
            <div className="glass-panel p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-white mb-6">My Reviews</h2>
              <div className="text-center py-10">
                <MessageCircle className="w-16 h-16 text-white/20 mb-4" />
                <h3 className="text-white font-semibold mb-2">No reviews yet</h3>
                <p className="text-white/50 text-sm">Review AI tools you've used to help others discover them.</p>
                <Link to="/explore" className="mt-4 inline-block btn-primary">Browse AI Tools</Link>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-6 h-6 text-purple-400" />
            <h1 className="text-4xl font-display font-bold text-white">Community</h1>
          </div>
          <p className="text-white/50">Share your experience with AI tools and help others discover them</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-white/5 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white/10 border border-white/10 text-white shadow-lg shadow-purple-500/20'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-8 h-8 border-3 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mb-4" />
            <p className="text-white/50">Loading reviews...</p>
          </div>
        ) : (
          getContent()
        )}
      </div>
    </div>
  );
}