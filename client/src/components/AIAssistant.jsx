import { useState, useEffect, useRef } from 'react';
import { Send, Bot, X, Copy, Trash2, Maximize2, Minimize2, Loader2 } from 'lucide-react';
import { getLogoUrl, getSVGLogoUrl, FALLBACK_LOGO } from '../utils/logos';

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: '1',
      type: 'assistant',
      content: 'Namaste! Main AI KI DUNIYA Assistant hoon. Main aapko sahi AI tool dhundne mein madad kar sakta hoon. Aap kya banana ya edit karna chahte hain?',
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addMessage = (content, type) => {
    const id = Date.now().toString();
    setMessages((prev) => [...prev, { id, type, content }]);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || sending) return;
    const userMsg = input;
    setInput('');
    addMessage(userMsg, 'user');
    setSending(true);

    try {
      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();

      if (data.success) {
        let reply = data.response || 'Main samajh nahi paya. Kripya phir se koshish karein.';
        if (data.demoMode) {
          reply += '\n\n🔍 *AI KI DUNIYA Assistant (Directory-Powered Demo Mode)*';
        }
        addMessage(reply, 'assistant');
        // Suggested tools are handled in the response display below
      } else {
        addMessage('Kuch galat hua. Kripya phir se koshish karein.', 'assistant');
      }
    } catch (err) {
      addMessage('Connection error. Using demo suggestions.', 'assistant');
    } finally {
      setSending(false);
    }
  };

  const renderToolCards = (tools) => {
    if (!tools || tools.length === 0) return null;
    return (
      <div className="mt-3 bg-white/5 border border-white/10 rounded-xl p-3 max-w-[320px]">
        <div className="flex items-center gap-2 text-xs text-purple-400 mb-2 font-semibold uppercase tracking-wider">
          <Bot className="w-3 h-3" /> Suggested AI Tools
        </div>
        <div className="space-y-2">
          {tools.slice(0, 4).map((tool) => (
            <div key={tool.id} className="flex items-center gap-2 p-2 bg-white/3 rounded-lg cursor-pointer hover:bg-white/5 transition-colors group">
              <img
                src={getLogoUrl(tool)}
                alt={tool.name}
                className="w-6 h-6 rounded-md bg-white/10 object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = getSVGLogoUrl(tool.slug);
                }}
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-white truncate">{tool.name}</div>
                <div className="text-[10px] text-white/50 truncate">{tool.short_description || tool.description}</div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(tool.official_url, '_blank', 'noopener,noreferrer');
                }}
                className="text-xs text-purple-400 hover:text-purple-300 underline"
              >
                Visit
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {/* Floating button */}
      <button
        onClick={() => setOpen(true)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-2xl shadow-purple-500/40 hover:scale-105 transition-transform duration-300 ring-2 ring-white/10"
        aria-label="Open AI Assistant"
      >
        <Bot className="w-7 h-7 text-white" />
      </button>

      {/* Chat window */}
      {open && (
        <div
          className={`fixed inset-0 z-[101] flex flex-col bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl overflow-hidden transition-all duration-500 ${maximized ? 'inset-0' : 'bottom-0 right-0 w-[420px] h-[560px] rounded-[24px] ml-6 mb-6'}`}
        >
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-bold text-white text-sm">AI KI DUNIYA Assistant</span>
            </div>
            <div className="flex items-center gap-2">
              {!maximized && (
                <button onClick={setMaximized} className="w-6 h-6 rounded bg-white/20 flex items-center justify-center hover:bg-white/30">
                  <Maximize2 className="w-3 h-3 text-white" />
                </button>
              )}
              {maximized && (
                <button onClick={setMaximized} className="w-6 h-6 rounded bg-white/20 flex items-center justify-center hover:bg-white/30">
                  <Minimize2 className="w-3 h-3 text-white" />
                </button>
              )}
              <button onClick={() => setOpen(false)} className="w-6 h-6 rounded bg-white/20 flex items-center justify-center hover:bg-white/30">
                <X className="w-3 h-3 text-white" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={messagesEndRef}>
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl ${
                  msg.type === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                    : 'bg-white/10 border border-white/10 text-white/90'
                }`}>
                  {msg.content}
                  {msg.type === 'assistant' && (
                    <div className="flex gap-2 mt-2">
                      <button
                        className="w-7 h-7 rounded bg-white/20 flex items-center justify-center text-xs text-white hover:bg-white/30"
                        onClick={() => {
                          navigator.clipboard.writeText(msg.content);
                        }}
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex justify-start">
                <div className="bg-white/10 border border-white/10 p-3 rounded-2xl text-white/80 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-xs">Typing...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-3 border-t border-white/10 bg-white/5">
            <form onSubmit={handleSend} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me about AI tools..."
                className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white placeholder-white/40 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-sm"
                disabled={sending}
              />
              <button
                type="submit"
                disabled={sending}
                className="bg-white/10 hover:bg-white/20 text-white rounded-xl px-4 py-2.5 flex items-center justify-center transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <p className="text-[10px] text-white/40 mt-2 text-center">Hindi & English supported</p>
          </div>
        </div>
      )}
    </div>
  );
}