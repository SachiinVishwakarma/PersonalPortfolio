import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  X,
  Send,
  ChevronDown,
  ChevronUp,
  FileText,
  Loader2,
  RotateCcw,
} from 'lucide-react';

import { contactInfo } from './ContactInfo';

export interface SourceChunk {
  page: number;
  text: string;
  source?: string;
  label?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: SourceChunk[];
}

interface ChatApiResponse {
  answer: string;
  sources: SourceChunk[];
}

const API_BASE_URL: string = (import.meta.env.SAM_API_URL ?? '')
  .trim()
  .replace(/\/$/, '');

const HEALTH_PING_INTERVAL_MS = 10 * 60 * 1000;
const PEEK_INITIAL_DELAY_MS = 1500;
const PEEK_INTERVAL_MS = 10 * 1000;
const PEEK_VISIBLE_MS = 3500;

const MAINTENANCE_REPLY = `I'm currently getting a quick update and will be back shortly. Please wait a little while and try again—in the meantime, feel free to reach out to Sachin directly at ${contactInfo.email} or ${contactInfo.phone}.`;

const INITIAL_MESSAGE: ChatMessage = {
  id: 'sam-welcome',
  role: 'assistant',
  content:
    "Hi there! I'm SAM, Sachin's friend and guide. Ask me anything about him—what he's built, where he's worked, how to reach him, or what he's into.",
  timestamp: new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  }),
};

function getSourceBadge(src: SourceChunk): string {
  if (src.label && src.label.trim().length > 0) {
    return src.label;
  }
  if (src.page > 0) {
    return `Resume · Page ${src.page}`;
  }
  return src.source || 'Portfolio';
}

export default function SamChatWidget() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [showPeek, setShowPeek] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!API_BASE_URL) return;
    const healthUrl = `${API_BASE_URL}/health`;
    let isCancelled = false;

    const pingHealth = () => {
      if (isCancelled) return;
      void fetch(healthUrl, { method: 'GET', cache: 'no-store' }).catch(() => {
        // Silent keep-alive ping
      });
    };

    pingHealth();
    const intervalId = window.setInterval(pingHealth, HEALTH_PING_INTERVAL_MS);

    return () => {
      isCancelled = true;
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setShowPeek(false);
      return;
    }

    let hideTimerId: number | undefined;
    const triggerPeek = () => {
      setShowPeek(true);
      if (hideTimerId !== undefined) {
        window.clearTimeout(hideTimerId);
      }
      hideTimerId = window.setTimeout(() => {
        setShowPeek(false);
      }, PEEK_VISIBLE_MS);
    };

    const initialTimerId = window.setTimeout(triggerPeek, PEEK_INITIAL_DELAY_MS);
    const intervalId = window.setInterval(triggerPeek, PEEK_INTERVAL_MS);

    return () => {
      window.clearTimeout(initialTimerId);
      window.clearInterval(intervalId);
      if (hideTimerId !== undefined) {
        window.clearTimeout(hideTimerId);
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = setTimeout(() => inputRef.current?.focus(), 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages, isLoading]);

  const toggleSources = (messageId: string) => {
    setExpandedSources((prev) => ({
      ...prev,
      [messageId]: !prev[messageId],
    }));
  };

  const handleReset = () => {
    setMessages([
      {
        ...INITIAL_MESSAGE,
        id: `sam-welcome-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    ]);
    setExpandedSources({});
  };

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      if (!API_BASE_URL) {
        throw new Error('Backend URL not configured');
      }

      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: trimmed }),
      });

      if (!response.ok) {
        throw new Error('Service temporarily unavailable');
      }

      const data = (await response.json()) as ChatApiResponse;

      const assistantMessage: ChatMessage = {
        id: `sam-${Date.now()}`,
        role: 'assistant',
        content: data.answer,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        sources: Array.isArray(data.sources) ? data.sources : [],
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const friendlyNotice: ChatMessage = {
        id: `sam-notice-${Date.now()}`,
        role: 'assistant',
        content: MAINTENANCE_REPLY,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, friendlyNotice]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end font-sans">
      {isOpen && (
        <div
          role="dialog"
          aria-label="SAM Portfolio Assistant"
          className="mb-3 w-[92vw] max-w-[400px] h-[560px] max-h-[82vh] flex flex-col overflow-hidden rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/85 dark:bg-dark-900/90 backdrop-blur-2xl shadow-2xl shadow-neutral-950/20 transition-all"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-950 text-white shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold tracking-wider uppercase font-condensed">
                    SAM
                  </h2>
                  <span className="px-1.5 py-0.5 text-[10px] font-mono font-semibold rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                    Guide
                  </span>
                </div>
                <p className="text-[11px] font-mono text-neutral-400">
                  Sachin&apos;s friend &amp; guide
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="p-1.5 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
                className="p-1.5 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Scrollable Message List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAF8F5]/75 dark:bg-dark-950/75">
            {messages.map((msg) => {
              const isAssistant = msg.role === 'assistant';
              const isExpanded = Boolean(expandedSources[msg.id]);
              const hasSources = Boolean(msg.sources && msg.sources.length > 0);

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isAssistant ? 'items-start' : 'items-end'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm ${
                      isAssistant
                        ? 'bg-white dark:bg-dark-850 border border-neutral-200/90 dark:border-neutral-800 text-neutral-800 dark:text-neutral-100 rounded-tl-sm'
                        : 'bg-neutral-900 dark:bg-cyan-600 text-white rounded-tr-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{msg.content}</p>

                    {/* Collapsible Sources */}
                    {isAssistant && hasSources && (
                      <div className="mt-2.5 pt-2 border-t border-neutral-100 dark:border-neutral-800">
                        <button
                          type="button"
                          onClick={() => toggleSources(msg.id)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                        >
                          <FileText className="w-3 h-3" />
                          <span>View sources ({msg.sources?.length})</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3 h-3" />
                          ) : (
                            <ChevronDown className="w-3 h-3" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="mt-2 space-y-2">
                            {msg.sources?.map((src, idx) => (
                              <div
                                key={`${msg.id}-src-${idx}`}
                                className="p-2.5 rounded-xl bg-neutral-50 dark:bg-dark-900 border border-neutral-200/80 dark:border-neutral-800 text-[11px] text-neutral-700 dark:text-neutral-300"
                              >
                                <span className="inline-block mb-1 px-1.5 py-0.5 rounded bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 font-mono text-[10px] font-bold">
                                  {getSourceBadge(src)}
                                </span>
                                <p className="leading-snug whitespace-pre-wrap break-words">
                                  {src.text}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <span className="mt-1 px-1 text-[10px] font-mono text-neutral-400">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400 px-1">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-600 dark:text-cyan-400" />
                <span>Looking through Sachin&apos;s profile...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box */}
          <div className="p-3 border-t border-neutral-200/80 dark:border-neutral-800/80 bg-white/95 dark:bg-dark-900/95 flex items-center gap-2 shrink-0">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
              placeholder="Ask anything about Sachin..."
              aria-label="Ask SAM a question"
              className="flex-1 px-3.5 py-2.5 rounded-2xl bg-neutral-100 dark:bg-dark-800 border border-neutral-200 dark:border-neutral-700 text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-cyan-500 focus:bg-white dark:focus:bg-dark-850 transition-all disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => void handleSend()}
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="w-10 h-10 rounded-2xl bg-neutral-900 dark:bg-cyan-600 hover:bg-neutral-800 dark:hover:bg-cyan-500 text-white flex items-center justify-center transition-all disabled:opacity-40 cursor-pointer shrink-0 shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Bottom-Right Trigger Button + Peeking 3D SAM Mascot */}
      <div className="relative flex flex-col items-end">
        <AnimatePresence>
          {!isOpen && showPeek && (
            <motion.button
              key="sam-peek"
              type="button"
              onClick={() => {
                setShowPeek(false);
                setIsOpen(true);
              }}
              aria-label="Say hi and open chat with SAM"
              initial={{ opacity: 0, y: 58, scale: 0.72, rotate: -6 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 54, scale: 0.72, rotate: 6 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="absolute bottom-[calc(100%-14px)] right-1.5 z-0 flex items-start cursor-pointer group focus:outline-none"
            >
              <motion.span
                initial={{ opacity: 0, scale: 0.7, x: 10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.7, x: 8 }}
                transition={{ delay: 0.16, type: 'spring', stiffness: 360, damping: 22 }}
                className="relative -mr-2 mt-2 px-3 py-1 rounded-2xl rounded-br-sm bg-white/95 dark:bg-dark-900/95 backdrop-blur-md border border-sky-200/90 dark:border-sky-800/80 shadow-lg shadow-sky-500/15 text-xs font-semibold text-neutral-900 dark:text-white whitespace-nowrap"
              >
                Hii!
              </motion.span>

              <motion.img
                src="/sam-bot.png"
                alt="SAM waving"
                draggable={false}
                animate={{
                  y: [0, -4, 0, -3, 0],
                  rotate: [0, -4, 5, -3, 2, 0],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="w-[82px] sm:w-[92px] h-auto select-none drop-shadow-[0_10px_18px_rgba(14,165,233,0.28)] group-hover:scale-105 transition-transform"
              />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close SAM chat' : 'Ask SAM'}
          className="relative z-10 flex items-center gap-2.5 px-4 py-3 rounded-full bg-white/90 dark:bg-dark-900/90 hover:bg-white dark:hover:bg-dark-850 backdrop-blur-xl border border-neutral-200/90 dark:border-neutral-700/80 shadow-xl shadow-neutral-950/15 text-neutral-900 dark:text-white transition-all hover:scale-[1.03] active:scale-[0.97] cursor-pointer"
        >
          <span className="w-8 h-8 rounded-full bg-neutral-900 dark:bg-cyan-600 text-white flex items-center justify-center shrink-0">
            {isOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <MessageSquare className="w-4 h-4" />
            )}
          </span>
          <span className="flex flex-col text-left pr-1">
            <span className="text-xs font-bold tracking-wider uppercase font-condensed">
              Ask SAM
            </span>
            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Online
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
