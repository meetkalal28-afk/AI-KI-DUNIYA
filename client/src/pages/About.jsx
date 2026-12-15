import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen bg-obsidian-950">
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-8 shadow-xl shadow-purple-500/30">
            <span className="text-white font-black text-2xl">AI</span>
          </div>
          <h1 className="text-5xl font-display font-bold text-white mb-6 tracking-tight">About AI KI DUNIYA</h1>
          <p className="text-xl text-white/60 leading-relaxed mb-10">
            AI KI DUNIYA is the world's ultimate AI discovery platform — one place to find every popular AI tool from around the globe.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="glass-panel p-8">
              <h3 className="text-xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-white/70 leading-relaxed">
                We believe everyone should have access to the right AI for every task. Whether you're editing a photo,
                building a website, writing content, or generating a video — AI KI DUNIYA helps you discover it in seconds.
              </p>
            </div>
            <div className="glass-panel p-8">
              <h3 className="text-xl font-bold text-white mb-4">What We Offer</h3>
              <ul className="text-white/70 leading-relaxed space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-purple-400 w-5 h-5 flex-shrink-0 mt-0.5">✦</span>
                  AI directory with verified official URLs
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-purple-400 w-5 h-5 flex-shrink-0 mt-0.5">✦</span>
                  Task-based smart search (English, Hindi, Hinglish)
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-purple-400 w-5 h-5 flex-shrink-0 mt-0.5">✦</span>
                  Side-by-side AI comparison
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-purple-400 w-5 h-5 flex-shrink-0 mt-0.5">✦</span>
                  Built-in AI discovery assistant
                </li>
              </ul>
            </div>
          </div>

          <div className="glass-panel p-8">
            <h3 className="text-xl font-bold text-white mb-4">Our Promise</h3>
            <p className="text-white/70 leading-relaxed">
              We do not invent official websites, features, or pricing. Every AI tool listed has a verified official URL.
              This is an AI directory and discovery platform — not a clone of ChatGPT or Gemini.
            </p>
          </div>

          <div className="mt-12">
            <Link to="/" className="btn-primary">Explore AI Tools</Link>
          </div>
        </div>
      </section>
    </div>
  );
}