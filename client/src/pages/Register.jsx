import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian-950 flex items-center justify-center px-4">
      <div className="glass-panel w-full max-w-md p-8 md:p-12">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-black text-xl">AI</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-white">Create Account</h2>
          <p className="text-white/50 mt-2">Join AI KI DUNIYA and start saving your favorite AI tools</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <label className="block text-sm text-white/70 mb-2">Full Name</label>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40">
              <UserIcon className="w-4 h-4" />
            </div>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full pl-10 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              placeholder="John Doe"
            />
          </div>
          <div className="relative">
            <label className="block text-sm text-white/70 mb-2">Email Address</label>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              placeholder="you@example.com"
            />
          </div>
          <div className="relative">
            <label className="block text-sm text-white/70 mb-2">Password</label>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              placeholder="••••••••"
              minLength={6}
            />
          </div>
          {error && (
            <div className="text-sm text-red-400 bg-red-400/10 px-3 py-2 rounded-lg">{error}</div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <ArrowRight className="w-4 h-4 animate-spin" /> Creating...
              </>
            ) : (
              <>
                <ArrowRight className="w-4 h-4" /> Create Account
              </>
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-white/50 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}