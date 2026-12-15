import { Link } from 'react-router-dom';
import { Mail, Github, Twitter, Instagram, Linkedin } from 'lucide-react';

const footerLinks = {
  Platform: [
    { name: 'Home', path: '/' },
    { name: 'Explore AI', path: '/explore' },
    { name: 'Categories', path: '/categories' },
    { name: 'Compare AI', path: '/compare' },
    { name: 'About Us', path: '/about' },
  ],
  Company: [
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' },
    { name: 'Advertise', path: '/advertise' },
  ],
  AI: [
    { name: 'AI Chatbots', path: '/category/ai-chatbots' },
    { name: 'AI Image Generation', path: '/category/ai-image-generation' },
    { name: 'AI Video Generation', path: '/category/ai-video-generation' },
    { name: 'AI Coding', path: '/category/ai-coding' },
    { name: 'AI Writing', path: '/category/ai-writing' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-obsidian-1000/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl text-white mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <span className="text-white font-black text-sm">AI</span>
              </div>
              AI KI DUNIYA
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              One World. All AI. Infinite Possibilities. Discover the right AI for every task.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title}>
              <h3 className="text-white font-semibold mb-6">{title}</h3>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className="text-white/60 text-sm hover:text-white hover:pl-1 transition-all duration-200"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} AI KI DUNIYA. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-all">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-all">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-white/10 hover:text-white transition-all">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}