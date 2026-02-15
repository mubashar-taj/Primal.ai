import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, UserProfile, AnalysisResult } from '../types';
import { chatWithCoach } from '../services/geminiService';
import { Send, User, Bot, Loader2, Terminal, ChevronRight } from 'lucide-react';

interface PrimalCoachProps {
    profile?: UserProfile | null;
    analysis?: AnalysisResult | null;
}

const PrimalCoach: React.FC<PrimalCoachProps> = ({ profile, analysis }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'model',
      text: "## SYSTEM ONLINE\nI am **PRIMAL**. I have access to your biological profile.\n\nState your objective or ask about your T-levels.",
      timestamp: Date.now()
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [history]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setHistory(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const responseText = await chatWithCoach(history, userMsg.text, profile, analysis);

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: Date.now()
    };

    setHistory(prev => [...prev, botMsg]);
    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // --- MARKDOWN PARSER ---
  const parseInline = (text: string) => {
    // Bold: **text**
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="text-white font-bold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const formatMessage = (text: string) => {
    return text.split('\n').map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={i} className="h-2"></div>;

      // Headers
      if (trimmed.startsWith('## ')) {
        return (
          <h3 key={i} className="text-primal-red font-bold font-mono uppercase text-xs tracking-widest mt-3 mb-1 border-b border-primal-red/20 pb-1">
            {parseInline(trimmed.replace(/^##\s+/, ''))}
          </h3>
        );
      }
      if (trimmed.startsWith('### ')) {
        return (
            <h4 key={i} className="text-white font-bold text-xs uppercase mt-2 mb-1">
              {parseInline(trimmed.replace(/^###\s+/, ''))}
            </h4>
          );
      }

      // Bullet Lists
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        return (
          <div key={i} className="flex items-start gap-2 ml-1 mb-1">
            <span className="text-primal-red text-[10px] mt-1.5">■</span>
            <p className="text-gray-300 text-sm leading-relaxed">{parseInline(trimmed.replace(/^[\-\*]\s+/, ''))}</p>
          </div>
        );
      }

      // Numbered Lists
      if (/^\d+\.\s/.test(trimmed)) {
        const number = trimmed.match(/^\d+/)?.[0];
        const content = trimmed.replace(/^\d+\.\s+/, '');
        return (
            <div key={i} className="flex items-start gap-2 ml-1 mb-1">
              <span className="text-primal-red font-mono font-bold text-xs mt-0.5">{number}.</span>
              <p className="text-gray-300 text-sm leading-relaxed">{parseInline(content)}</p>
            </div>
        );
      }

      // Standard Paragraph
      return (
        <p key={i} className="text-gray-300 text-sm leading-relaxed mb-1">
          {parseInline(trimmed)}
        </p>
      );
    });
  };
  // -----------------------

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] bg-black rounded-sm border border-primal-light/30 overflow-hidden relative shadow-2xl">
      {/* Terminal Header */}
      <div className="p-3 bg-[#111] border-b border-primal-light/20 flex justify-between items-center">
        <h2 className="font-bold uppercase text-white tracking-widest flex items-center gap-2 font-mono text-sm">
          <Terminal size={14} className="text-primal-red" />
          COMM_LINK_V2
        </h2>
        <div className="flex gap-1">
            <div className="w-2 h-2 rounded-full bg-red-500/20"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500/20"></div>
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
        </div>
      </div>

      {/* CRT Scanline Overlay */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 font-mono relative z-0">
        {history.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[90%] md:max-w-[85%] ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
              <div className="flex items-center gap-2 mb-1 opacity-50 text-[9px] uppercase font-bold tracking-widest">
                {msg.role === 'user' ? (
                    <>
                        <span>OPERATOR</span> <User size={10} />
                    </>
                ) : (
                    <>
                        <Bot size={10} className="text-primal-red" /> <span>PRIMAL CORE</span>
                    </>
                )}
              </div>
              
              <div className={`inline-block p-4 rounded-sm border ${
                msg.role === 'user' 
                  ? 'bg-primal-light/20 border-primal-light/30 text-white' 
                  : 'bg-[#111] border-primal-red/30 w-full'
              }`}>
                {msg.role === 'model' ? (
                   <div className="space-y-1">
                      {formatMessage(msg.text)}
                   </div>
                ) : (
                   <span className="text-sm">{msg.text}</span>
                )}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
             <div className="bg-primal-red/5 border border-primal-red/20 p-3 rounded-sm flex items-center gap-2">
                <Loader2 size={14} className="animate-spin text-primal-red" />
                <span className="text-xs text-primal-red font-mono blink">DECRYPTING RESPONSE...</span>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-[#0a0a0a] border-t border-primal-light/30 relative z-20">
        <div className="flex items-center gap-3 bg-[#111] border border-primal-light/20 p-2 rounded-sm focus-within:border-primal-red/50 transition-colors">
          <ChevronRight size={18} className="text-primal-red animate-pulse" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="ENTER COMMAND..."
            className="flex-1 bg-transparent text-white text-sm font-mono focus:outline-none placeholder:text-gray-700"
          />
          <button 
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="text-primal-red hover:text-white disabled:opacity-30 transition-colors p-2"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrimalCoach;