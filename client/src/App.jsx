import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AIProvider } from './context/AIContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Category from './pages/Category';
import Search from './pages/Search';
import AIDetails from './pages/AIDetails';
import Compare from './pages/Compare';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Favorites from './pages/Favorites';
import Admin from './pages/Admin';
import About from './pages/About';
import FreeAI from './pages/FreeAI';
import PaidAI from './pages/PaidAI';
import Learn from './pages/Learn';
import Earn from './pages/Earn';
import Community from './pages/Community';
import Article from './pages/Article';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (user && user.role === 'admin') return children;
  return <Navigate to="/" replace />;
};

export default function App() {
  return (
    <AuthProvider>
      <AIProvider>
        <div className="min-h-screen bg-obsidian-950 text-white selection:bg-purple-500/30">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/free-ai" element={<FreeAI />} />
            <Route path="/paid-ai" element={<PaidAI />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/earn" element={<Earn />} />
            <Route path="/community" element={<Community />} />
            <Route path="/article/:slug" element={<Article />} />
            <Route path="/category/:slug" element={<Category />} />
            <Route path="/search" element={<Search />} />
            <Route path="/ai/:slug" element={<AIDetails />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/favorites" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />
            <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
          </Routes>
          <Footer />
          <AIAssistant />
        </div>
      </AIProvider>
    </AuthProvider>
  );
}