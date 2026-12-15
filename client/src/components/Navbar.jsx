import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Search, User, LogOut, GraduationCap, Briefcase, Users, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const links = [
  { name: 'Home', path: '/' },
  { name: 'Explore AI', path: '/explore' },
  { name: 'Free AI', path: '/free-ai' },
  { name: 'Paid AI', path: '/paid-ai' },
  { name: 'Learn AI', path: '/learn' },
  { name: 'Earn with AI', path: '/earn' },
  { name: 'Compare', path: '/compare' },
  { name: 'Community', path: '/community' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleScroll = () => setScrolled(window.scrollY > 10);
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <>
      {/* Fixed navbar with stable height - no overlap */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-obsidian-950/95 backdrop-blur-xl border-b border-white/5' : 'bg-obsidian-950/80 backdrop-blur-md border-b border-white/5'}`} style={{ height: '80px' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/40 group-hover:scale-105 transition-transform duration-300">
                <span className="text-white font-black text-xl">AI</span>
              </div>
              <div className="flex flex-col">
                <div className="font-display font-bold text-xl tracking-tight text-white">AI KI DUNIYA</div>
                <div className="text-[9px] text-gold-400 uppercase tracking-widest font-bold leading-none">One Universe. Infinite AI Possibilities.</div>
              </div>
            </Link>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-2">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`nav-link ${isActive(link.path) ? 'active' : ''} text-sm font-medium`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Right actions */}
            <div className="hidden md:flex items-center gap-3">
              <button className="btn-ghost px-4 py-2" onClick={() => setMobileOpen(true)}>
                <Search className="w-5 h-5" />
              </button>
              {user ? (
                <div className="flex items-center gap-3">
                  <Link to="/profile" className="nav-link flex items-center gap-2 text-sm font-medium">
                    <User className="w-4 h-4" /> {user.name}
                  </Link>
                  <button onClick={logout} className="btn-outline px-4 py-2 text-sm">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link to="/login" className="btn-ghost px-4 py-2 text-sm">Login</Link>
                  <Link to="/register" className="btn-primary px-5 py-2.5 text-sm">Sign Up</Link>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden btn-ghost px-4 py-2" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu overlay - positioned below navbar */}
        {mobileOpen && (
          <div className="fixed top-[80px] left-0 right-0 bg-obsidian-950/95 backdrop-blur-2xl border-b border-white/5 z-[60] flex flex-col animate-slide-up">
            <div className="p-6 border-b border-white/5">
              <Link to="/" className="flex items-center gap-3 font-display font-bold text-xl text-white">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                  <span className="text-white font-black text-lg">AI</span>
                </div>
                AI KI DUNIYA
              </Link>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-2">
              {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-2xl text-white/80 hover:bg-white/5 hover:text-white transition-colors ${isActive(link.path) ? 'bg-white/10 text-white' : ''}`}
                >
                  {link.name}
                </Link>
              ))}
              <hr className="my-4 border-white/5" />
              <div className="flex items-center gap-3 px-4 py-3 rounded-2xl border border-white/10 bg-white/5 text-center hover:bg-white/10 transition-colors">
                <ArrowRight className="w-4 h-4" />
                Compare AI
              </div>
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-2xl text-white/80 hover:bg-white/5 hover:text-white transition-colors flex items-center gap-2">
                    <User className="w-4 h-4" /> Profile
                  </Link>
                  <button onClick={() => { logout(); setMobileOpen(false); }} className="block w-full px-4 py-3 rounded-2xl border border-white/10 text-white/80 text-center hover:bg-white/10 hover:text-white transition-colors">
                    <LogOut className="w-4 h-4 mr-2" /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-2xl text-white/80 hover:bg-white/5 hover:text-white transition-colors text-center">
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="block w-full px-4 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white text-center font-semibold hover:opacity-90 transition-opacity">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}