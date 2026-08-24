import React, { useState } from 'react';
import { Sparkles, Send, X, Bot } from 'lucide-react';

export const WorkBridgeAssistantWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: '1', sender: 'ai', text: 'Hi! I am WorkBridge AI Assistant. Ask me anything about finding local work, improving your profile, or preparing for interviews!' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'user', text: userMsg }]);
    setInput('');

    // AI Response simulation
    setTimeout(() => {
      let aiText = 'I am analyzing your query against live job listings and skill standards.';
      const lower = userMsg.toLowerCase();
      if (lower.includes('carpenter') || lower.includes('driver')) {
        aiText = `Found 3 active daily roles for ${userMsg}. Would you like me to highlight jobs with pay >= ₹800/day?`;
      } else if (lower.includes('resume') || lower.includes('cv')) {
        aiText = 'You can click "AI Resume Builder" on your Seeker Dashboard to generate and download a professional PDF CV in 10 seconds!';
      } else {
        aiText = `WorkBridge AI understands your preferences! You can use natural language search anytime on the Discovery page to find exact match roles.`;
      }

      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), sender: 'ai', text: aiText }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110"
        >
          <Sparkles className="w-6 h-6" />
        </button>
      ) : (
        <div className="bg-slate-900 border border-slate-800 w-80 sm:w-96 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[480px]">
          {/* Header */}
          <div className="p-4 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-indigo-500/20 rounded-lg text-indigo-400">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-xs">WorkBridge AI Assistant</h4>
                <p className="text-[10px] text-slate-400">Online • Global Career & Job Engine</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Feed */}
          <div className="p-4 space-y-3 flex-1 overflow-y-auto text-xs">
            {messages.map(m => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-xl ${
                  m.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-none'
                    : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSend} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask AI anything..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-indigo-500"
            />
            <button type="submit" className="bg-indigo-600 text-white p-2 rounded-xl">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
