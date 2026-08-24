import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Send, MessageSquare, ShieldCheck } from 'lucide-react';

export const MessagingView: React.FC = () => {
  const { user } = useAuth();

  const [activeConversation, setActiveConversation] = useState('conv_1');
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([
    { id: 'm1', senderId: 'emp_1', senderName: 'Apex BuildTech', text: 'Hi Rahul, we saw your 94% match profile for the carpenter role.', timestamp: '10:15 AM' },
    { id: 'm2', senderId: user?.id || 'seeker_1', senderName: user?.fullName || 'Rahul Sharma', text: 'Hello! Yes, I have my own tools and I am available to start tomorrow morning.', timestamp: '10:18 AM' }
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setMessages(prev => [
      ...prev,
      {
        id: `m_${Date.now()}`,
        senderId: user?.id || 'current_user',
        senderName: user?.fullName || 'Me',
        text: inputText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setInputText('');
  };

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-3 h-[600px]">
        {/* Conversations Sidebar */}
        <div className="border-b md:border-b-0 md:border-r border-slate-800 p-4 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <MessageSquare className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-white text-base">Conversations</h3>
          </div>

          <div className="space-y-2">
            <div
              onClick={() => setActiveConversation('conv_1')}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 ${
                activeConversation === 'conv_1'
                  ? 'bg-indigo-600/10 border-indigo-500/40'
                  : 'bg-slate-950 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center font-bold text-indigo-400 shrink-0">
                AB
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-white text-xs truncate">Apex BuildTech</h4>
                  <span className="text-[10px] text-slate-500">10:18 AM</span>
                </div>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">Hello! Yes, I have my own tools...</p>
              </div>
            </div>
          </div>
        </div>

        {/* Active Chat Column */}
        <div className="md:col-span-2 flex flex-col justify-between bg-slate-950">
          {/* Header */}
          <div className="p-4 border-b border-slate-800 bg-slate-900 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-600/20 text-indigo-400 font-bold flex items-center justify-center text-xs">
                AB
              </div>
              <div>
                <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                  Apex BuildTech <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </h4>
                <p className="text-[10px] text-slate-400">Context: Experienced Furniture Carpenter (Job #1)</p>
              </div>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="p-4 space-y-4 overflow-y-auto flex-1">
            {messages.map(m => {
              const isMe = m.senderId === user?.id || m.senderId === 'seeker_1' || m.senderId === 'current_user';
              return (
                <div key={m.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                    isMe
                      ? 'bg-indigo-600 text-white rounded-br-none shadow-lg'
                      : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
                  }`}>
                    {m.text}
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 px-1">{m.timestamp}</span>
                </div>
              );
            })}
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              placeholder="Write a message or reply..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-xs focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white p-2.5 rounded-xl transition-all shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
