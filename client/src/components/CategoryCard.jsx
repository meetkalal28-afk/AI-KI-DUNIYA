import { Link } from 'react-router-dom';

export default function CategoryCard({ category, toolCount }) {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative luxury-card"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="relative z-10 flex flex-col items-center text-center p-6">
        <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          <span className="text-2xl">{category.icon || '🤖'}</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-1">{category.name}</h3>
        <p className="text-white/50 text-sm">{toolCount} tools</p>
      </div>
    </Link>
  );
}