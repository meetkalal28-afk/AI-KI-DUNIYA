import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Shield, User, Plus, Edit, Delete, TrendingUp, LayoutDashboard, FileText, Rocket, Briefcase, HandCoins, Crown, Settings } from 'lucide-react';

export default function Admin() {
  const { user, loading } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [tab, setTab] = useState('dashboard');

  if (loading || !user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian-950">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
            <Shield className="w-6 h-6 text-red-400" />
          </div>
          <h2 className="text-white font-bold text-xl mb-2">Access Denied</h2>
          <p className="text-white/50">Admin privileges required.</p>
          <Link to="/" className="mt-4 inline-block btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/stats').then((r) => r.json()),
      fetch('/api/admin/users').then((r) => r.json()),
    ]).then(([statsRes, usersRes]) => {
      if (statsRes.success) setStats(statsRes.data);
      if (usersRes.success) setUsers(usersRes.data);
    }).catch(() => {});
  }, []);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tools', label: 'AI Tools', icon: Rocket },
    { id: 'articles', label: 'Articles', icon: Article },
    { id: 'affiliate', label: 'Affiliate', icon: HandCoins },
    { id: 'freelancing', label: 'Freelancing', icon: Briefcase },
    { id: 'business', label: 'Business Ideas', icon: Crown },
    { id: 'submissions', label: 'Tool Submissions', icon: Plus },
    { id: 'reviews', label: 'Reviews', icon: Shield },
    { id: 'sponsored', label: 'Sponsored', icon: Crown },
    { id: 'users', label: 'Users', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-4xl font-display font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-white/50">Manage AI tools, users, and platform settings</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats ? [
            { label: 'Total AI Tools', value: stats.total, icon: Rocket, color: 'text-purple-400' },
            { label: 'Featured', value: stats.featured, icon: TrendingUp, color: 'text-blue-400' },
            { label: 'Trending', value: stats.trending, icon: TrendingUp, color: 'text-gold-400' },
            { label: 'Registered Users', value: users.length, icon: User, color: 'text-green-400' },
          ] : [
            { label: 'Total AI Tools', value: '--', icon: Rocket, color: 'text-purple-400' },
            { label: 'Featured', value: '--', icon: TrendingUp, color: 'text-blue-400' },
            { label: 'Trending', value: '--', icon: TrendingUp, color: 'text-gold-400' },
            { label: 'Registered Users', value: '--', icon: User, color: 'text-green-400' },
          ].map((card, i) => (
            <div key={i} className="glass-panel p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg">
                  <card.icon className={`w-5 h-5 ${card.color}`} />
                </div>
              </div>
              <p className="text-3xl font-bold text-white mb-1">{card.value}</p>
              <p className="text-white/50 text-sm">{card.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-white/5 pb-4 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                tab === t.id
                  ? 'bg-white/10 text-white shadow-lg shadow-purple-500/20'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {tab === 'dashboard' && (
          <div className="glass-panel p-8 rounded-3xl">
            <h3 className="text-white font-bold text-lg mb-6">Platform Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <h4 className="text-white font-semibold mb-4">Quick Actions</h4>
                <div className="space-y-3">
                  <Link to="/admin/tools" className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <span className="text-white/80">Add New AI Tool</span>
                    <Plus className="w-4 h-4 text-purple-400" />
                  </Link>
                  <Link to="/admin/articles" className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <span className="text-white/80">Publish Article</span>
                    <FileText className="w-4 h-4 text-purple-400" />
                  </Link>
                  <Link to="/admin/users" className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                    <span className="text-white/80">Manage User Accounts</span>
                    <User className="w-4 h-4 text-purple-400" />
                  </Link>
                </div>
              </div>
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                <h4 className="text-white font-semibold mb-4">Security Notes</h4>
                <ul className="space-y-3 text-sm text-white/60">
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 w-5 h-5 flex-shrink-0 mt-0.5">✓</span>
                    Admin routes are JWT-protected.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 w-5 h-5 flex-shrink-0 mt-0.5">✓</span>
                    API keys are never exposed in frontend.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400 w-5 h-5 flex-shrink-0 mt-0.5">!</span>
                    Use strong JWT_SECRET in production.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div className="glass-panel p-8 rounded-3xl">
            <h3 className="text-white font-bold text-lg mb-6">User Management</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-3 text-white/50 text-sm">Name</th>
                    <th className="py-3 text-white/50 text-sm">Email</th>
                    <th className="py-3 text-white/50 text-sm">Role</th>
                    <th className="py-3 text-white/50 text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-3 text-white">{u.name}</td>
                      <td className="py-3 text-white/70">{u.email}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          u.role === 'admin' ? 'bg-purple-500/20 text-purple-400' : 'bg-white/10 text-white'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3">
                        {u.role !== 'admin' && (
                          <button
                            onClick={() => {
                              const newRole = u.role === 'admin' ? 'user' : 'admin';
                              fetch(`/api/admin/users/${u.id}/role`, {
                                method: 'PUT',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ role: newRole }),
                              }).then(() => {
                                const updated = users.map((x) => (x.id === u.id ? { ...x, role: newRole } : x));
                                setUsers(updated);
                              });
                            }}
                            className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                          >
                            Make {u.role === 'admin' ? 'User' : 'Admin'}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan="4" className="py-8 text-center text-white/50">No users found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === 'settings' && (
          <div className="glass-panel p-8 rounded-3xl">
            <h3 className="text-white font-bold text-lg mb-6">Platform Settings</h3>
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-white font-semibold mb-4">Security Configuration</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">JWT Secret</p>
                      <p className="text-xs text-white/50">Used for signing authentication tokens</p>
                    </div>
                    <button className="text-xs text-purple-400 hover:text-purple-300">Rotate</button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">CORS Origins</p>
                      <p className="text-xs text-white/50">http://localhost:5173</p>
                    </div>
                    <button className="text-xs text-purple-400 hover:text-purple-300">Edit</button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Rate Limiting</p>
                      <p className="text-xs text-white/50">100 requests per 15 minutes</p>
                    </div>
                    <button className="text-xs text-purple-400 hover:text-purple-300">Edit</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Placeholder for other tabs */}
        {['tools', 'articles', 'affiliate', 'freelancing', 'business', 'submissions', 'reviews', 'sponsored'].includes(tab) && (
          <div className="glass-panel p-8 rounded-3xl text-center py-20">
            <Settings className="w-16 h-16 text-white/20 mb-4" />
            <h3 className="text-white font-bold text-xl mb-2">{tabs.find(t => t.id === tab)?.label} Management</h3>
            <p className="text-white/50">Coming soon - Full CRUD management for this section</p>
          </div>
        )}
      </div>
    </div>
  );
}