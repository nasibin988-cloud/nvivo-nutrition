'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface MealPlanData {
  title: string;
  subtitle: string;
  patientSummary: string;
  profile: object;
  strategies: object[];
  days: object[];
  weeklyTips: string[];
  shoppingList: object;
}

function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => generateSessionId());
  const [isInitialized, setIsInitialized] = useState(false);
  const [mealPlan, setMealPlan] = useState<MealPlanData | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Start conversation on mount
  useEffect(() => {
    const initConversation = async () => {
      if (isInitialized) return;
      setIsLoading(true);
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'start', sessionId }),
        });
        const data = await response.json();
        if (data.message) {
          setMessages([{
            id: '1',
            role: 'assistant',
            content: data.message,
            timestamp: new Date(),
          }]);
        }
        setIsInitialized(true);
      } catch (error) {
        console.error('Failed to start conversation:', error);
        setMessages([{
          id: '1',
          role: 'assistant',
          content: 'Welcome to NVIVO Nutrition. I\'m here to help you create a personalized meal plan booklet. What\'s your main health or nutrition goal?',
          timestamp: new Date(),
        }]);
        setIsInitialized(true);
      } finally {
        setIsLoading(false);
      }
    };
    initConversation();
  }, [sessionId, isInitialized]);

  const sendMessage = useCallback(async (messageText: string) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'chat',
          sessionId,
          message: messageText.trim(),
        }),
      });

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      if (data.message) {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.message,
          timestamp: new Date(),
        }]);
      }

      // Check if a meal plan was generated
      if (data.mealPlan) {
        setMealPlan(data.mealPlan);
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I encountered an error processing your request. Please try again.',
        timestamp: new Date(),
      }]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  }, [sessionId, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const resetConversation = async () => {
    try {
      await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'clear', sessionId }),
      });
      setMessages([]);
      setIsInitialized(false);
      setMealPlan(null);
    } catch (error) {
      console.error('Failed to reset:', error);
    }
  };

  const downloadBooklet = async () => {
    if (!mealPlan || isDownloading) return;
    setIsDownloading(true);

    try {
      const response = await fetch('/api/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mealPlan }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `NVIVO-Meal-Plan-${new Date().toISOString().split('T')[0]}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Failed to download PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  // Format inline text with bold/italic
  const formatInlineText = (text: string) => {
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let key = 0;

    while (remaining.length > 0) {
      const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
      if (boldMatch && boldMatch.index !== undefined) {
        if (boldMatch.index > 0) {
          parts.push(<span key={key++}>{remaining.slice(0, boldMatch.index)}</span>);
        }
        parts.push(<span key={key++} className="font-semibold text-white">{boldMatch[1]}</span>);
        remaining = remaining.slice(boldMatch.index + boldMatch[0].length);
      } else {
        parts.push(<span key={key++}>{remaining}</span>);
        break;
      }
    }
    return parts;
  };

  // Format message content with markdown-like styling
  const formatContent = (content: string) => {
    const paragraphs = content.split(/\n\n+/);

    return paragraphs.map((para, idx) => {
      if (/^\d+\.\s/.test(para) || para.includes('\n1.') || para.includes('\n2.')) {
        const lines = para.split('\n');
        return (
          <ol key={idx} className="mt-2 space-y-1 list-none">
            {lines.map((line, i) => {
              const numMatch = line.match(/^(\d+)\.\s*(.*)$/);
              if (numMatch) {
                return (
                  <li key={i} className="flex items-start">
                    <span className="text-teal-400 mr-2 min-w-[1.5rem]">{numMatch[1]}.</span>
                    <span>{formatInlineText(numMatch[2])}</span>
                  </li>
                );
              }
              return <span key={i}>{formatInlineText(line)}</span>;
            })}
          </ol>
        );
      }

      const hasBullets = para.includes('\n-') || para.startsWith('-') ||
                         para.includes('\n*') || para.includes(' * ') ||
                         (para.startsWith('*') && !para.startsWith('**'));
      if (hasBullets) {
        const lines = para.includes(' * ')
          ? para.split(/\s\*\s/).map((l, i) => i === 0 ? l : '* ' + l)
          : para.split('\n');
        return (
          <ul key={idx} className="mt-2 space-y-1">
            {lines.map((line, i) => {
              const trimmed = line.trim();
              if (trimmed.startsWith('-') || (trimmed.startsWith('*') && !trimmed.startsWith('**'))) {
                const content = trimmed.startsWith('-') ? trimmed.substring(1).trim() : trimmed.substring(1).trim();
                return (
                  <li key={i} className="flex items-start">
                    <span className="text-teal-400 mr-2">•</span>
                    <span>{formatInlineText(content)}</span>
                  </li>
                );
              }
              if (trimmed) {
                return <div key={i} className="font-medium text-white mt-2">{formatInlineText(trimmed)}</div>;
              }
              return null;
            })}
          </ul>
        );
      }

      if (para.startsWith('**') && para.endsWith('**') && para.split('**').length === 3) {
        return (
          <h3 key={idx} className="text-lg font-semibold text-white mt-4 mb-2">
            {para.replace(/\*\*/g, '')}
          </h3>
        );
      }

      if (para.startsWith('*') && !para.startsWith('**') && para.endsWith('*')) {
        return (
          <p key={idx} className="text-teal-300 italic mt-2">
            {para.slice(1, -1)}
          </p>
        );
      }

      return <p key={idx} className="mt-2">{formatInlineText(para)}</p>;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-xl sticky top-0 z-50 border-b border-slate-700/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="flex items-center gap-2">
                <div className="bg-white text-teal-700 font-bold px-2 py-1 rounded text-sm tracking-tighter">
                  NVIVO
                </div>
                <span className="text-white font-light text-lg tracking-wide">HEALTH</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {mealPlan && (
                <button
                  onClick={downloadBooklet}
                  disabled={isDownloading}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 transition-all text-sm text-white font-medium animate-fadeIn disabled:opacity-50"
                >
                  {isDownloading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>Download Booklet</span>
                    </>
                  )}
                </button>
              )}
              <button
                onClick={resetConversation}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 border border-slate-600/50 transition-all text-sm text-slate-400 hover:text-white"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>New Chat</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <main className="flex-1 overflow-hidden">
        <div className="max-w-4xl mx-auto h-full flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-5 py-4 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-br-md'
                      : 'bg-slate-800/80 backdrop-blur border border-slate-700/50 text-slate-200 rounded-bl-md'
                  }`}
                >
                  {message.role === 'assistant' ? (
                    <div className="text-sm leading-relaxed space-y-1">
                      {formatContent(message.content)}
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start animate-fadeIn">
                <div className="bg-slate-800/80 backdrop-blur border border-slate-700/50 rounded-2xl rounded-bl-md px-5 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-1">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"
                          style={{ animationDelay: `${i * 150}ms` }}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-slate-500">Thinking...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-slate-700/50 bg-slate-900/80 backdrop-blur-xl p-4 sm:p-6">
            <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
              <div className="flex items-end space-x-4">
                <div className="flex-1 relative">
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type your message..."
                    rows={1}
                    className="w-full px-5 py-4 bg-slate-800/80 border border-slate-600/50 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/20 transition-all resize-none text-sm"
                    style={{ minHeight: '56px', maxHeight: '200px' }}
                    disabled={isLoading}
                  />
                </div>
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="p-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-2xl hover:from-teal-600 hover:to-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex-shrink-0"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
              <p className="text-xs text-slate-600 mt-3 text-center">
                Press Enter to send, Shift+Enter for new line
              </p>
            </form>
          </div>
        </div>
      </main>

      {/* Tagline Footer */}
      <div className="text-center py-3 text-xs text-slate-600">
        Your Health. Intelligently Guided.
      </div>
    </div>
  );
}
