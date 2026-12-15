import { useAI } from '../context/AIContext';
import { useEffect, useState } from 'react';
import { Flame, TrendingUp, Sparkles, Clock, Grid3x3, Loader2, Crown, Rocket, Users, HandCoins } from 'lucide-react';
import Hero from '../components/Hero';
import AICard from '../components/AICard';
import CategoryCard from '../components/CategoryCard';
import { getLogoUrl, getSVGLogoUrl } from '../utils/logos';
import { Link } from 'react-router-dom';

export default function Home() {
  const { tools, categories, fetchTools, fetchCategories, loading } = useAI();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    fetchTools({ limit: 500 });
    fetchCategories();
    setInitialized(true);
  }, [fetchTools, fetchCategories]);

  if (loading || !initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian-950">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white/50">Loading AI KI DUNIYA...</p>
        </div>
      </div>
    );
  }

  // Separate tools by pricing
  const freeTools = tools.filter((t) => t.pricing_type === 'free').sort((a, b) => b.popularity - a.popularity);
  const paidTools = tools.filter((t) => t.pricing_type === 'paid').sort((a, b) => b.popularity - a.popularity);
  const freemiumTools = tools.filter((t) => t.pricing_type === 'freemium').sort((a, b) => b.popularity - a.popularity);
  const trendingTools = tools.filter((t) => t.trending).sort((a, b) => b.popularity - a.popularity);
  const featuredTools = tools.filter((t) => t.featured).sort((a, b) => b.popularity - a.popularity);
  const recentTools = [...tools].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 6);

  const categoryChips = [
    { label: 'AI Chatbots', value: 'AI Chatbots', icon: '💬' },
    { label: 'Image AI', value: 'AI Image Generation', icon: '🎨' },
    { label: 'Video AI', value: 'AI Video Generation', icon: '🎬' },
    { label: 'Coding AI', value: 'AI Coding', icon: '💻' },
    { label: 'Writing AI', value: 'AI Writing', icon: '✍️' },
    { label: 'Productivity', value: 'AI Productivity', icon: '⚡' },
    { label: 'Photo Editing', value: 'AI Photo Editing', icon: '📷' },
    { label: 'Voice AI', value: 'AI Voice & Audio', icon: '🎙️' },
  ];

  const pricingSections = [
    {
      id: 'free',
      title: 'Free AI Tools',
      subtitle: 'Powerful AI tools at zero cost',
      badge: 'FREE',
      badgeColor: 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400',
      dotColor: 'bg-emerald-400',
      tools: freeTools.slice(0, 6),
      allCount: freeTools.length,
    },
    {
      id: 'paid',
      title: 'Paid AI Tools',
      subtitle: 'Premium AI tools for professionals',
      badge: 'PAID',
      badgeColor: 'bg-gold-500/20 border border-gold-500/30 text-gold-400',
      dotColor: 'bg-gold-400',
      tools: paidTools.slice(0, 6),
      allCount: paidTools.length,
    },
    {
      id: 'freemium',
      title: 'Freemium AI Tools',
      subtitle: 'Start free, upgrade when you need more',
      badge: 'FREEMIUM',
      badgeColor: 'bg-purple-600/20 border border-purple-500/30 text-purple-400',
      dotColor: 'bg-purple-400',
      tools: freemiumTools.slice(0, 6),
      allCount: freemiumTools.length,
    },
  ];

  return (
    <div className="min-h-screen bg-obsidian-950">
      {/* Hero Section */}
      <Hero />

      {/* Pricing Sections */}
      <section className="py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="section-title mb-4">AI Tools by Pricing</h2>
              <p className="section-subtitle">
                Choose the right pricing model for your needs. Every tool verified for quality and value.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingSections.map((section) => (
              <div key={section.id} className="glass-panel p-8 rounded-3xl">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white mb-1">
                      {section.title}
                    </h3>
                    <p className="text-white/50 text-sm">{section.subtitle}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-md ${section.badgeColor} text-[10px]`}>
                    {section.badge}
                  </span>
                </div>

                <div className="space-y-5 mb-8">
                  {section.tools.map((tool) => (
                    <div key={tool.id} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-purple-500/50 transition-all group cursor-pointer" onClick={() => navigate(`/ai/${tool.slug}`)}>
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex-shrink-0 flex items-center justify-center">
                        <img
                          src={getLogoUrl(tool)}
                          alt={tool.name}
                          className="w-full h-full rounded-lg bg-white/10 p-0.5 object-contain"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = getSVGLogoUrl(tool.slug);
                          }}
                        />
                        <div className={`absolute -right-1 -bottom-1 w-2.5 h-2.5 rounded-full ${section.dotColor} border-2 border-white`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-white font-bold text-sm truncate">{tool.name}</h4>
                        <p className="text-white/50 text-xs truncate">{tool.short_description || tool.description}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-md ${pricingBadgeColor(section.id)} text-[10px]`}>
                        {section.badge}
                      </span>
                    </div>
                  ))}
                  {section.tools.length === 0 && (
                    <div className="text-center py-8 text-white/50 text-sm">
                      No {section.title.toLowerCase()} available
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <Link
                    to={`/explore?pricing=${section.id}`}
                    className="text-xs font-semibold text-white/80 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    View All ({section.allCount}) <span className="text-white">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="section-title mb-2">Featured AI Discoveries</h2>
              <p className="section-subtitle">Handpicked premium AI tools for every task</p>
            </div>
            <Link to="/explore" className="text-purple-400 text-sm font-semibold flex items-center gap-1 hover:text-white transition-colors">
              View All <span className="text-white">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTools.slice(0, 6).map((tool) => (
              <AICard key={tool.id} tool={tool} />
            ))}
            {featuredTools.length === 0 && (
              <div className="col-span-3 glass-panel flex flex-col items-center justify-center py-20 text-center">
                <Grid3x3 className="w-12 h-12 text-white/30 mb-3" />
                <h3 className="text-white font-semibold mb-2">No featured tools yet</h3>
                <p className="text-white/50 text-sm">Explore all AI tools in the directory.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="section-title mb-2">Trending This Week</h2>
              <p className="section-subtitle">Most popular AI tools right now</p>
            </div>
            <Link to="/explore?sort=trending" className="text-purple-400 text-sm font-semibold flex items-center gap-1 hover:text-white transition-colors">
              View All <span className="text-white">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingTools.slice(0, 8).map((tool) => (
              <AICard key={tool.id} tool={tool} />
            ))}
            {trendingTools.length === 0 && (
              <div className="col-span-4 glass-panel flex flex-col items-center justify-center py-20 text-center">
                <TrendingUp className="w-12 h-12 text-white/30 mb-3" />
                <h3 className="text-white font-semibold mb-2">No trending tools</h3>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Recently Added */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="section-title mb-2">Recently Added</h2>
              <p className="section-subtitle">New AI tools joining the platform</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentTools.map((tool) => (
              <AICard key={tool.id} tool={tool} />
            ))}
            {recentTools.length === 0 && (
              <div className="col-span-3 glass-panel flex flex-col items-center justify-center py-20 text-center">
                <Clock className="w-12 h-12 text-white/30 mb-3" />
                <h3 className="text-white font-semibold mb-2">No recent additions</h3>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Popular Tasks / Categories */}
      <section className="py-20 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title mb-4 text-center">Popular Tasks</h2>
          <p className="section-subtitle text-center">What do you want to do today?</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categoryChips.map((chip) => (
              <Link
                key={chip.label}
                to={`/search?q=${encodeURIComponent(chip.label)}`}
                className="group glass-panel p-6 flex flex-col items-center text-center hover:bg-white/10 hover:border-purple-500/50 transition-all cursor-pointer"
              >
                <span className="text-3xl mb-3">{chip.icon}</span>
                <h3 className="text-white font-semibold">{chip.label}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Membership Section */}
      <section className="py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-10 lg:p-16 text-center bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-white/10">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Crown className="w-8 h-8 text-gold-400" />
              <h2 className="text-3xl font-display font-bold text-white">Upgrade to Pro</h2>
            </div>
            <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">
              Unlock advanced comparisons, saved collections, special AI guides, and priority discovery filters.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/memberships" className="btn-primary px-8 py-4 text-lg">
                View Plans
              </Link>
              <Link to="/learn" className="btn-outline px-8 py-4 text-lg">
                Start Learning
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="section-title mb-2">Community Highlights</h2>
              <p className="section-subtitle">Join thousands of AI enthusiasts and professionals</p>
            </div>
            <Link to="/community" className="text-purple-400 text-sm font-semibold flex items-center gap-1 hover:text-white transition-colors">
              Join Community <span className="text-white">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="glass-panel p-8 rounded-3xl text-center border border-white/5">
              <Users className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">50K+ Members</h3>
              <p className="text-white/50">AI enthusiasts sharing knowledge</p>
            </div>
            <div className="glass-panel p-8 rounded-3xl text-center border border-white/5">
              <Rocket className="w-8 h-8 text-blue-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">100+ Reviews</h3>
              <p className="text-white/50">Honest feedback on AI tools</p>
            </div>
            <div className="glass-panel p-8 rounded-3xl text-center border border-white/5">
              <HandCoins className="w-8 h-8 text-gold-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Verified Earnings</h3>
              <p className="text-white/50">Legitimate AI opportunities</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function pricingBadgeColor(id) {
  const map = {
    free: 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400',
    paid: 'bg-gold-500/20 border border-gold-500/30 text-gold-400',
    freemium: 'bg-purple-600/20 border border-purple-500/30 text-purple-400',
  };
  return map[id] || map.freemium;
}