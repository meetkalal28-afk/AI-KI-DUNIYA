import { useState, useEffect } from 'react';
import { useAI } from '../context/AIContext';
import { Link } from 'react-router-dom';
import { X, CheckCircle, ExternalLink, Crown, AlertTriangle } from 'lucide-react';

export default function Compare() {
  const { tools } = useAI();
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    if (selected.length > 4) setSelected(selected.slice(0, 4));
  }, [selected]);

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedTools = tools.filter((t) => selected.includes(t.id));
  const availableTools = tools.filter((t) => !selected.includes(t.id));

  if (selectedTools.length === 0) {
    return (
      <div className="min-h-screen bg-obsidian-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-10">
            <h1 className="text-4xl font-display font-bold text-white mb-2">Compare AI Tools</h1>
            <p className="text-white/50">Select up to 4 AI tools to compare side by side</p>
          </div>
          <div className="glass-panel p-8 rounded-3xl flex flex-col items-center justify-center text-center max-w-2xl mx-auto">
            <AlertTriangle className="w-16 h-16 text-white/20 mb-4" />
            <h2 className="text-white font-bold text-xl mb-2">Select tools to compare</h2>
            <p className="text-white/50 max-w-xs mb-6">
              Choose up to 4 AI tools from the directory to compare their features, pricing, and use cases side by side.
            </p>
            <Link to="/explore" className="btn-primary">Browse AI Tools</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-4xl font-display font-bold text-white mb-2">AI Comparison</h1>
            <p className="text-white/50">{selectedTools.length}/4 tools selected</p>
          </div>
          <button
            onClick={() => setSelected([])}
            className="text-xs text-white/50 hover:text-white underline"
          >
            Clear All
          </button>
        </div>

        {/* Selection bar */}
        <div className="glass-panel p-4 mb-8 flex flex-wrap gap-4 items-center">
          <span className="text-white/50 text-sm mr-2">Available tools:</span>
          {availableTools.slice(0, 12).map((tool) => (
            <button
              key={tool.id}
              onClick={() => toggle(tool.id)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm hover:bg-white/10 hover:text-white transition-colors group"
            >
              <img
                src={tool.logo_url || ''}
                alt={tool.name}
                className="w-6 h-6 rounded-md bg-white/10 object-contain"
                onError={(e) => { e.target.src = ''; }}
              />
              {tool.name}
              {selected.includes(tool.id) && (
                <span className="ml-2 w-2 h-2 rounded-full bg-purple-500" />
              )}
            </button>
          ))}
        </div>

        {/* Comparison table */}
        <div className="overflow-x-auto">
          <table className="w-full glass-panel border-separate border-spacing-0">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left pb-6 text-white font-bold w-1/5">Feature</th>
                {selectedTools.map((tool) => (
                  <th key={tool.id} className="text-left pb-6 text-white font-bold w-1/5 pr-4">
                    <div className="flex items-center gap-2">
                      <img
                        src={tool.logo_url || ''}
                        alt={tool.name}
                        className="w-8 h-8 rounded-lg bg-white/10 object-contain"
                        onError={(e) => { e.target.src = ''; }}
                      />
                      <span>{tool.name}</span>
                      <button onClick={() => toggle(tool.id)} className="ml-2 text-white/40 hover:text-white">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: 'Category', key: 'category', render: (t) => t.category },
                { label: 'Pricing', key: 'pricing', render: (t) => `${t.pricing_type.charAt(0).toUpperCase() + t.pricing_type.slice(1)} · ${t.free_plan}` },
                { label: 'Best For', key: 'best_for', render: (t) => t.best_for || 'N/A' },
                { label: 'Official Website', key: 'url', render: (t) => t.official_url },
              ].map((row) => (
                <tr key={row.key} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 text-white/60 font-medium">{row.label}</td>
                  {selectedTools.map((tool) => (
                    <td key={tool.id} className="py-4 text-white pr-4">
                      {row.key === 'url' ? (
                        <a href={tool.official_url} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 underline text-sm truncate max-w-[150px]">
                          Visit Website <ExternalLink className="w-3 h-3 inline ml-1" />
                        </a>
                      ) : (
                        <span className="text-sm">{row.render(tool)}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-b border-white/5">
                <td className="py-4 text-white/60 font-semibold">Features</td>
                {selectedTools.map((tool) => (
                  <td key={tool.id} className="py-4 pr-4">
                    <ul className="space-y-1 text-sm text-white/80">
                      {(Array.isArray(tool.features) ? tool.features : []).slice(0, 5).map((f, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle className="w-3 h-3 text-green-400/50 mt-0.5 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-4 text-white/60 font-semibold">Best Use Cases</td>
                {selectedTools.map((tool) => (
                  <td key={tool.id} className="py-4 pr-4">
                    <ul className="space-y-1 text-sm text-white/80">
                      {(Array.isArray(tool.use_cases) ? tool.use_cases : []).slice(0, 4).map((uc, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="w-3 h-3 text-blue-400/50 shrink-0">▸</span>
                          <span>{uc}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex justify-center">
          <Link to="/" className="btn-outline px-8 py-3">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}