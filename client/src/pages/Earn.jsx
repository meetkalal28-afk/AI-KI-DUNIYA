import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Rocket, HandCoins, Star } from 'lucide-react';

const sampleAffiliate = [
  {
    id: 'aff-1',
    company_name: 'Notion AI',
    company_slug: 'notion-ai',
    description: 'Notion AI affiliate program for promoting AI-powered productivity tools',
    commission_details: 'Recurring commission on referrals (rates vary by plan)',
    eligibility_requirements: 'Active Notion user, content creator or affiliate partner',
    cookie_duration: '30 days',
    official_application_url: 'https://www.notion.so/affiliates',
    logo_url: '/assets/logos/notion-ai.svg',
    status: 'active',
    last_verified_at: new Date().toISOString(),
  },
  {
    id: 'aff-2',
    company_name: 'Canva',
    company_slug: 'canva',
    description: 'Canva affiliate program for promoting AI design tools',
    commission_details: 'Commission on Canva Pro referrals',
    eligibility_requirements: 'Website, blog, or social media presence required',
    cookie_duration: '30 days',
    official_application_url: 'https://about.canva.com/affiliates/',
    logo_url: '/assets/logos/canva-ai.svg',
    status: 'active',
    last_verified_at: new Date().toISOString(),
  },
  {
    id: 'aff-3',
    company_name: 'Grammarly',
    company_slug: 'grammarly',
    description: 'Grammarly affiliate program for AI writing assistant',
    commission_details: 'Commission per qualified referral',
    eligibility_requirements: 'Content publisher or educator',
    cookie_duration: '90 days',
    official_application_url: 'https://www.grammarly.com/affiliate',
    logo_url: '/assets/logos/grammarly.svg',
    status: 'active',
    last_verified_at: new Date().toISOString(),
  },
];

const sampleFreelancing = [
  {
    id: 'fre-1',
    title: 'AI Content Writer',
    description: 'Create AI-assisted blog posts, articles, and copy for clients',
    category: 'AI Content Writing',
    required_skills: JSON.stringify(['AI writing tools', 'Content editing', 'SEO basics']),
    application_url: 'https://example.com/jobs/ai-content-writer',
    budget_min: '25',
    budget_max: '100',
    experience_level: 'Beginner',
    location: 'Remote',
    job_type: 'freelance',
    status: 'active',
  },
  {
    id: 'fre-2',
    title: 'AI Video Editor',
    description: 'Edit and enhance videos using AI tools for content creators',
    category: 'AI Video Editing',
    required_skills: JSON.stringify(['AI video tools', 'Video editing', 'Motion graphics']),
    application_url: 'https://example.com/jobs/ai-video-editor',
    budget_min: '50',
    budget_max: '200',
    experience_level: 'Intermediate',
    location: 'Remote',
    job_type: 'freelance',
    status: 'active',
  },
  {
    id: 'fre-3',
    title: 'AI Automation Specialist',
    description: 'Build AI automation workflows for businesses using no-code tools',
    category: 'AI Automation',
    required_skills: JSON.stringify(['AI automation', 'Zapier/Make', 'API integration']),
    application_url: 'https://example.com/jobs/ai-automation',
    budget_min: '75',
    budget_max: '300',
    experience_level: 'Intermediate',
    location: 'Remote',
    job_type: 'freelance',
    status: 'active',
  },
];

const sampleBusiness = [
  {
    id: 'biz-1',
    title: 'AI Content Agency',
    description: 'Start an agency that creates AI-assisted content for businesses',
    what_it_does: 'Produce blog posts, social media content, and marketing copy using AI tools',
    skills_required: JSON.stringify(['AI writing tools', 'Content strategy', 'Client management']),
    recommended_tools: JSON.stringify([]),
    how_to_get_started: 'Choose a niche, build a portfolio, create service packages, outreach to clients',
    potential_costs: 'AI tool subscriptions ($50-200/month), website hosting, marketing',
    practical_steps: JSON.stringify(['Select niche', 'Build portfolio site', 'Create service packages', 'Outreach to potential clients', 'Deliver work using AI tools']),
    category: 'AI Content',
    status: 'active',
  },
  {
    id: 'biz-2',
    title: 'AI Website Development Service',
    description: 'Build websites for small businesses using AI website builders',
    what_it_does: 'Create professional websites quickly using AI-powered website builders',
    skills_required: JSON.stringify(['AI website builders', 'Basic design', 'Client communication']),
    recommended_tools: JSON.stringify([]),
    how_to_get_started: 'Learn AI website tools, build sample sites, offer services to local businesses',
    potential_costs: 'Website builder subscriptions, domain names, hosting',
    practical_steps: JSON.stringify(['Learn AI website tools', 'Build 3 sample sites', 'Create pricing packages', 'Market to local businesses', 'Deliver and maintain sites']),
    category: 'AI Website Development',
    status: 'active',
  },
];

export default function Earn() {
  const [activeTab, setActiveTab] = useState('affiliate');
  const [affiliate, setAffiliate] = useState([]);
  const [freelancing, setFreelancing] = useState([]);
  const [business, setBusiness] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch affiliate programs
    fetch('/api/affiliate')
      .then((r) => r.json())
      .then((data) => setAffiliate(data.success ? data.data : sampleAffiliate))
      .catch(() => setAffiliate(sampleAffiliate));

    // Fetch freelancing opportunities
    fetch('/api/freelancing')
      .then((r) => r.json())
      .then((data) => setFreelancing(data.success ? data.data : sampleFreelancing))
      .catch(() => setFreelancing(sampleFreelancing));

    // Fetch business ideas
    fetch('/api/business')
      .then((r) => r.json())
      .then((data) => setBusiness(data.success ? data.data : sampleBusiness))
      .catch(() => setBusiness(sampleBusiness))
      .finally(() => setLoading(false));
  }, []);

  const tabs = [
    { id: 'affiliate', label: 'Affiliate Programs', icon: HandCoins },
    { id: 'freelancing', label: 'Freelancing', icon: Briefcase },
    { id: 'business', label: 'Business Ideas', icon: Rocket },
  ];

  const getContent = () => {
    switch (activeTab) {
      case 'affiliate':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {affiliate.map((prog) => (
              <article key={prog.id} className="glass-panel p-6 rounded-2xl hover:border-purple-500/50 transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex-shrink-0 flex items-center justify-center">
                    <img
                      src={prog.logo_url}
                      alt={prog.company_name}
                      className="w-full h-full rounded-lg bg-white/10 p-0.5 object-contain"
                      onError={(e) => { e.target.onerror = null; e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"%3E%3Crect width="64" height="64" rx="16" fill="%230a0a0b"/%3E%3Ctext x="32" y="38" font-family="system-ui, sans-serif" font-size="20" font-weight="900" fill="%23a855f7" text-anchor="middle"%3EAI%3C/text%3E%3C/svg%3E'; }}
                    />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{prog.company_name}</h3>
                <p className="text-white/60 text-sm line-clamp-3 mb-4">{prog.description}</p>
                <div className="space-y-3 text-sm text-white/70 mb-4">
                  <p><strong>Commission:</strong> {prog.commission_details}</p>
                  <p><strong>Eligibility:</strong> {prog.eligibility_requirements}</p>
                  <p><strong>Cookie:</strong> {prog.cookie_duration}</p>
                  <p><strong>Verified:</strong> {new Date(prog.last_verified_at).toLocaleDateString()}</p>
                </div>
                <div className="flex gap-2">
                  <Link to={prog.official_application_url} target="_blank" rel="noopener noreferrer" className="flex-1 btn-primary py-2.5 text-sm text-center">
                    Apply Now
                  </Link>
                  <Link to="/affiliate" className="flex-1 btn-ghost py-2.5 text-sm text-center">
                    Details
                  </Link>
                </div>
              </article>
            ))}
            {affiliate.length === 0 && (
              <div className="col-span-3 glass-panel flex flex-col items-center justify-center py-20 text-center">
                <HandCoins className="w-16 h-16 text-white/20 mb-4" />
                <h3 className="text-white font-semibold mb-2">No affiliate programs</h3>
                <p className="text-white/50 text-sm">Check back soon.</p>
              </div>
            )}
          </div>
        );
      case 'freelancing':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {freelancing.map((opp) => (
              <article key={opp.id} className="glass-panel p-6 rounded-2xl hover:border-purple-500/50 transition-all">
                <h3 className="text-xl font-bold text-white mb-2">{opp.title}</h3>
                <p className="text-white/60 text-sm line-clamp-3 mb-4">{opp.description}</p>
                <div className="space-y-2 text-sm text-white/70 mb-4">
                  <p><strong>Category:</strong> {opp.category}</p>
                  <p><strong>Skills:</strong> {JSON.parse(opp.required_skills || '[]').join(', ')}</p>
                  <p><strong>Budget:</strong> ${opp.budget_min} - ${opp.budget_max}</p>
                  <p><strong>Level:</strong> {opp.experience_level}</p>
                  <p><strong>Location:</strong> {opp.location}</p>
                </div>
                <div className="flex gap-2">
                  {opp.application_url ? (
                    <Link to={opp.application_url} target="_blank" rel="noopener noreferrer" className="flex-1 btn-primary py-2.5 text-sm text-center">
                      Apply Now
                    </Link>
                  ) : (
                    <button className="flex-1 btn-ghost py-2.5 text-sm text-center text-white/50">Coming Soon</button>
                  )}
                  <Link to="/earn" className="flex-1 btn-ghost py-2.5 text-sm text-center">
                    Details
                  </Link>
                </div>
              </article>
            ))}
            {freelancing.length === 0 && (
              <div className="col-span-3 glass-panel flex flex-col items-center justify-center py-20 text-center">
                <Briefcase className="w-16 h-16 text-white/20 mb-4" />
                <h3 className="text-white font-semibold mb-2">No freelancing opportunities</h3>
                <p className="text-white/50 text-sm">Check back soon.</p>
              </div>
            )}
          </div>
        );
      case 'business':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {business.map((biz) => (
              <article key={biz.id} className="glass-panel p-6 rounded-2xl hover:border-purple-500/50 transition-all">
                <h3 className="text-xl font-bold text-white mb-2">{biz.title}</h3>
                <p className="text-white/60 text-sm line-clamp-3 mb-4">{biz.description}</p>
                <div className="space-y-2 text-sm text-white/70 mb-4">
                  <p><strong>What it does:</strong> {biz.what_it_does}</p>
                  <p><strong>Skills:</strong> {JSON.parse(biz.skills_required || '[]').join(', ')}</p>
                  <p><strong>Costs:</strong> {biz.potential_costs}</p>
                  <p><strong>Category:</strong> {biz.category}</p>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 btn-ghost py-2.5 text-sm text-center text-white/50">Coming Soon</button>
                  <Link to="/earn" className="flex-1 btn-ghost py-2.5 text-sm text-center">
                    Details
                  </Link>
                </div>
              </article>
            ))}
            {business.length === 0 && (
              <div className="col-span-3 glass-panel flex flex-col items-center justify-center py-20 text-center">
                <Rocket className="w-16 h-16 text-white/20 mb-4" />
                <h3 className="text-white font-semibold mb-2">No business ideas</h3>
                <p className="text-white/50 text-sm">Check back soon.</p>
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <HandCoins className="w-6 h-6 text-gold-400" />
            <h1 className="text-4xl font-display font-bold text-white">Earn with AI</h1>
          </div>
          <p className="text-white/50">Find affiliate programs, freelancing work, and business ideas</p>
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
            <p className="text-white/50">Loading opportunities...</p>
          </div>
        ) : (
          getContent()
        )}

        {/* Disclaimer */}
        <div className="mt-12 p-6 rounded-xl bg-red-500/5 border border-red-500/10 text-red-400/70 text-sm">
          <p><strong>⚠️ Important Disclaimer:</strong> AI KI DUNIYA does not guarantee income or employment from any listing. All affiliate commissions, freelancing rates, and business earnings are estimates. Always verify programs independently before applying.</p>
        </div>
      </div>
    </div>
  );
}