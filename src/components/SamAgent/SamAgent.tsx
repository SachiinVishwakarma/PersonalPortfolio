import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  ArrowUpRight,
  Download,
  RotateCcw,
  Volume2,
  VolumeX,
  ChevronDown,
  Info,
  ExternalLink,
  Layers,
  Zap,
} from 'lucide-react';
import Sam3DAvatar from './Sam3DAvatar';
import { querySamRAG } from './ragEngine';
import { quickPrompts } from './samRagKnowledge';
import { Message, SamStatus } from './samTypes';

export default function SamAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [status, setStatus] = useState<SamStatus>('idle');
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showGreetingBubble, setShowGreetingBubble] = useState(true);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'sam',
      text: `**Hello, I am Sam** — Sachin's interactive portfolio assistant.\n\nI have indexed Sachin's **verified resume, technical stack, work history at Eimple Labs, project builds, and direct contact details**.\n\nSelect a topic below or type your question:`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sources: ['Sachin Resume & Portfolio Knowledge Base'],
      actions: [
        { label: 'Top Projects', actionType: 'query', target: 'What are Sachin’s best projects and what did he build?' },
        { label: 'Technical Stack', actionType: 'query', target: 'What technologies does Sachin use?' },
        { label: 'Work History', actionType: 'query', target: 'Tell me about Sachin’s work experience and internships.' },
        { label: 'Hire Sachin', actionType: 'query', target: 'Is Sachin available for hire and how do I contact him?' },
      ],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setShowGreetingBubble(false);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, messages]);

  // Initial greeting speech bubble timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGreetingBubble(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleActionClick = (action: {
    label: string;
    actionType: 'scroll' | 'link' | 'download' | 'query';
    target: string;
  }) => {
    if (action.actionType === 'scroll') {
      const element = document.getElementById(action.target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (action.actionType === 'link') {
      window.open(action.target, '_blank', 'noopener,noreferrer');
    } else if (action.actionType === 'download') {
      const link = document.createElement('a');
      link.href = action.target;
      link.download = action.target.split('/').pop() || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (action.actionType === 'query') {
      handleSendMessage(action.target);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const queryText = (textToSend || input).trim();
    if (!queryText) return;

    // Add user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setStatus('thinking');

    try {
      // Dynamic chunking retrieval + LLM synthesis
      const ragResult = await querySamRAG(queryText);

      const samMsg: Message = {
        id: `sam-${Date.now()}`,
        sender: 'sam',
        text: ragResult.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: ragResult.sources,
        actions: ragResult.actions,
      };

      setMessages((prev) => [...prev, samMsg]);
      setIsTyping(false);
      setStatus('speaking');

      // Reset to idle after speaking
      setTimeout(() => {
        setStatus('idle');
      }, 3500);
    } catch (err) {
      console.error('Error querying Sam RAG:', err);
      setIsTyping(false);
      setStatus('idle');
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'sam',
        text: `**Conversation reset.**\n\nI am ready for new inquiries regarding Sachin's experience, projects, or background. What would you like to explore?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: ['Sachin Portfolio Knowledge Base'],
        actions: [
          { label: 'Top Projects', actionType: 'query', target: 'What are Sachin’s best projects and what did he build?' },
          { label: 'Technical Stack', actionType: 'query', target: 'What technologies does Sachin use?' },
        ],
      },
    ]);
  };

  // Helper to format basic markdown (bold, links, bullet lines)
  const formatMarkdown = (text: string) => {
    return text.split('\n').map((line, i) => {
      // Bullets
      let processed = line;
      const isBullet = processed.trim().startsWith('- ') || processed.trim().startsWith('• ');
      if (isBullet) {
        processed = processed.replace(/^[\s-•]+/, '');
      }

      // Convert **bold**
      const parts = processed.split(/(\*\*.*?\*\*)/g);

      return (
        <div key={i} className={`${isBullet ? 'flex items-start gap-2 ml-1 my-0.5' : 'my-1'}`}>
          {isBullet && <span className="text-cyan-500 font-bold shrink-0">•</span>}
          <span>
            {parts.map((part, pIdx) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={pIdx} className="font-bold text-neutral-900">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              // Convert inline links [text](url)
              const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
              if (linkMatch) {
                return (
                  <a
                    key={pIdx}
                    href={linkMatch[2]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-600 hover:underline font-semibold"
                  >
                    {linkMatch[1]}
                  </a>
                );
              }
              return part;
            })}
          </span>
        </div>
      );
    });
  };

  return (
    <>
      {/* --- FLOATING BOTTOM-RIGHT WIDGET --- */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
        
        {/* Floating Greeting Speech Bubble (when collapsed) */}
        <AnimatePresence>
          {!isOpen && showGreetingBubble && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ duration: 0.35 }}
              className="mb-3 max-w-[280px] p-3.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-cyan-200/90 shadow-xl shadow-neutral-900/10 text-xs font-sans text-neutral-800 relative cursor-pointer group"
              onClick={() => setIsOpen(true)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowGreetingBubble(false);
                }}
                className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-700 p-0.5 rounded-md"
                aria-label="Dismiss message"
              >
                <X size={12} />
              </button>

              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-mono text-[10px] font-bold text-cyan-800 uppercase tracking-wider">
                  Sam &bull; Assistant
                </span>
              </div>
              <p className="font-medium text-neutral-900 leading-snug">
                Hi, I have indexed Sachin's resume, work history, and projects. Feel free to ask anything.
              </p>
              <span className="text-[10px] font-mono text-cyan-700 font-bold block mt-2 group-hover:underline">
                Open Assistant [Ask Sam]
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapsed 3D Avatar Trigger Button */}
        {!isOpen && (
          <motion.button
            onClick={() => setIsOpen(true)}
            onMouseEnter={() => {
              setIsHovered(true);
              setStatus('waving');
            }}
            onMouseLeave={() => {
              setIsHovered(false);
              setStatus('idle');
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 p-1.5 pr-4 rounded-full bg-white/95 hover:bg-white backdrop-blur-2xl border-2 border-cyan-300/80 shadow-2xl shadow-cyan-500/15 text-neutral-900 transition-all cursor-pointer group relative overflow-hidden"
            aria-label="Open AI Assistant Sam"
          >
            {/* Ambient pulse glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-blue-400/10 to-indigo-400/10 group-hover:opacity-100 transition-opacity" />

            {/* 3D Mini Canvas Preview */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-900 to-cyan-950 border border-cyan-400/40 overflow-hidden relative shrink-0 shadow-inner">
              <Sam3DAvatar status={status} isHovered={isHovered} />
            </div>

            <div className="flex flex-col text-left">
              <div className="flex items-center gap-1.5">
                <span className="font-condensed font-black text-sm uppercase tracking-wider text-neutral-900">
                  Ask Sam
                </span>
                <span className="px-1.5 py-0.2 rounded bg-cyan-100 text-[9px] font-mono font-bold text-cyan-800">
                  RAG
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-600 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Online &bull; Interactive
              </span>
            </div>
          </motion.button>
        )}

        {/* --- EXPANDED AI CHAT WINDOW --- */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.92 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              className="w-[94vw] max-w-[420px] h-[600px] max-h-[85vh] rounded-3xl bg-white/95 backdrop-blur-3xl border border-neutral-200/90 shadow-2xl shadow-neutral-900/20 flex flex-col overflow-hidden relative z-50 font-sans"
            >
              {/* Header */}
              <div className="p-4 bg-gradient-to-r from-slate-900 via-neutral-900 to-cyan-950 text-white flex items-center justify-between border-b border-cyan-500/20 shrink-0">
                <div className="flex items-center gap-3">
                  {/* 3D Interactive Avatar inside header */}
                  <div className="w-10 h-10 rounded-2xl bg-cyan-950/80 border border-cyan-400/50 overflow-hidden relative shrink-0 shadow-sm">
                    <Sam3DAvatar status={status} isHovered={true} />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-condensed font-black text-lg uppercase tracking-wider text-white">
                        Sam
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-mono text-[10px] font-semibold">
                        RAG Agent
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-cyan-300/80 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>Sachin's Portfolio Guide</span>
                    </p>
                  </div>
                </div>

                {/* Header Action Buttons */}
                <div className="flex items-center gap-1.5 text-neutral-300">
                  <button
                    onClick={handleClearChat}
                    title="Clear Conversation"
                    className="p-1.5 rounded-xl hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw size={15} />
                  </button>

                  <button
                    onClick={() => setIsOpen(false)}
                    title="Minimize Chat"
                    className="p-1.5 rounded-xl hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronDown size={18} />
                  </button>
                </div>
              </div>

              {/* Chat Message Stream */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAF8F5]/60">
                {messages.map((msg) => {
                  const isSam = msg.sender === 'sam';
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex flex-col ${isSam ? 'items-start' : 'items-end'}`}
                    >
                      <div className="flex items-start gap-2.5 max-w-[88%]">
                        {isSam && (
                          <div className="w-7 h-7 rounded-xl bg-cyan-100 border border-cyan-300 text-cyan-800 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                            <Bot size={15} />
                          </div>
                        )}

                        <div
                          className={`p-3.5 sm:p-4 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                            isSam
                              ? 'bg-white border border-neutral-200/90 text-neutral-800 rounded-tl-sm'
                              : 'bg-neutral-900 text-white rounded-tr-sm'
                          }`}
                        >
                          {formatMarkdown(msg.text)}

                          {/* Sources Attribution Tag */}
                          {msg.sources && msg.sources.length > 0 && (
                            <div className="mt-2.5 pt-2 border-t border-neutral-100 flex items-center gap-1 text-[10px] font-mono text-neutral-400">
                              <Info size={10} className="text-cyan-600" />
                              <span>Verified in {msg.sources[0]}</span>
                            </div>
                          )}

                          {/* Interactive Action Badges inside response */}
                          {msg.actions && msg.actions.length > 0 && (
                            <div className="mt-3 pt-2.5 border-t border-neutral-100 flex flex-wrap gap-1.5">
                              {msg.actions.map((act, aIdx) => (
                                <button
                                  key={aIdx}
                                  onClick={() => handleActionClick(act)}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-cyan-800 font-mono text-[11px] font-bold transition-all shadow-xs cursor-pointer hover:scale-102"
                                >
                                  <span>{act.label}</span>
                                  {act.actionType === 'link' && <ExternalLink size={10} />}
                                  {act.actionType === 'download' && <Download size={10} />}
                                  {act.actionType === 'scroll' && <ArrowUpRight size={10} />}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <span className="text-[9px] font-mono text-neutral-400 mt-1 px-1">
                        {msg.timestamp}
                      </span>
                    </motion.div>
                  );
                })}

                {/* Live Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-xs text-neutral-500 p-2 font-mono"
                  >
                    <div className="w-6 h-6 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-600">
                      <Sparkles size={12} className="animate-spin" />
                    </div>
                    <span>Analyzing resume document chunks...</span>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Prompt Carousel Chips */}
              <div className="p-2 bg-neutral-50/80 border-t border-neutral-200/80 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                {quickPrompts.map((qp, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(qp.query)}
                    className="shrink-0 px-3 py-1 rounded-full bg-white hover:bg-neutral-100 border border-neutral-200 text-[11px] font-mono text-neutral-700 font-semibold transition-all shadow-xs cursor-pointer hover:border-cyan-300"
                  >
                    {qp.label}
                  </button>
                ))}
              </div>

              {/* Input Area */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="p-3 bg-white border-t border-neutral-200 flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Sam about Sachin's skills, projects, resume..."
                  className="flex-1 px-3.5 py-2.5 bg-neutral-100 border border-neutral-200 rounded-2xl text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:border-cyan-500 transition-all font-sans"
                />

                <motion.button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-2xl bg-neutral-900 hover:bg-neutral-800 disabled:opacity-40 text-white flex items-center justify-center transition-all cursor-pointer shrink-0 shadow-md"
                  aria-label="Send message"
                >
                  <Send size={15} />
                </motion.button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
