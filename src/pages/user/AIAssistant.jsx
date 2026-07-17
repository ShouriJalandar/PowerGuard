import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { aiSuggestedQuestions, aiResponses, defaultAiResponse } from '../../data/mockData';
import { MdSend, MdSmartToy, MdPerson, MdClearAll, MdAutoAwesome } from 'react-icons/md';

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: "Hello! I'm your PowerGuard AI Assistant. Ask me anything about your electricity usage, bills, or energy saving tips.",
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: text,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    await new Promise((r) => setTimeout(r, 1200));

    const matchText = text.trim();
    const aiText = aiResponses[matchText] || defaultAiResponse;

    const aiMsg = {
      id: Date.now() + 1,
      role: 'assistant',
      content: aiText,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, aiMsg]);
  };

  const handleClear = () => {
    setMessages([
      {
        id: 1,
        role: 'assistant',
        content: "Hello! I'm your PowerGuard AI Assistant. Ask me anything about your electricity usage, bills, or energy saving tips.",
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // Helper to render markdown-like structures: bold and lists
  const renderMessageContent = (content) => {
    return content.split('\n').map((line, idx) => {
      let renderedLine = line;

      // Handle bold texts
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = boldRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        parts.push(<strong key={match.index} className="font-extrabold text-gray-900 dark:text-white">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }

      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      const finalContent = parts.length > 0 ? parts : renderedLine;

      return (
        <span key={idx} className="block mt-1 first:mt-0 leading-relaxed text-xs font-medium">
          {finalContent}
        </span>
      );
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] space-y-4">
      {/* Title Header */}
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-darkborder/50 pb-3 flex-shrink-0">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase flex items-center gap-2">
            AI Assistant <MdAutoAwesome className="text-primary-500 animate-pulse" size={20} />
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
            AI energy consultant for energy billing analysis
          </p>
        </div>
        <button
          onClick={handleClear}
          className="px-3 py-2 border border-gray-200 dark:border-darkborder rounded-xl text-xs font-bold text-gray-500 hover:text-danger hover:border-danger/30 flex items-center gap-1.5 transition-colors cursor-pointer bg-white dark:bg-darkcard"
        >
          <MdClearAll size={16} />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Messages List Area */}
      <div className="flex-1 overflow-y-auto bg-white dark:bg-darkcard border border-gray-100 dark:border-darkborder rounded-2xl p-4 space-y-4 custom-scrollbar transition-colors duration-300">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar Icon */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm ${isUser ? 'bg-primary-600' : 'bg-gradient-primary'}`}>
                  {isUser ? <MdPerson size={16} /> : <MdSmartToy size={16} />}
                </div>

                {/* Bubble card */}
                <div className={`rounded-2xl p-4 shadow-sm border ${
                  isUser
                    ? 'bg-primary-600 text-white border-primary-600 rounded-tr-none'
                    : 'bg-gray-50 dark:bg-darkbg text-gray-700 dark:text-gray-300 border-gray-100 dark:border-darkborder/50 rounded-tl-none'
                }`}>
                  {renderMessageContent(msg.content)}
                  <span className={`text-[9px] font-bold mt-1.5 block text-right ${isUser ? 'text-blue-200' : 'text-gray-400 dark:text-gray-500'}`}>
                    {msg.time}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Typing loading indicator */}
        {isTyping && (
          <div className="flex gap-3 max-w-[80%] mr-auto">
            <div className="w-8 h-8 rounded-full bg-gradient-primary text-white flex items-center justify-center flex-shrink-0">
              <MdSmartToy size={16} />
            </div>
            <div className="bg-gray-50 dark:bg-darkbg border border-gray-100 dark:border-darkborder/50 rounded-2xl rounded-tl-none p-4 flex items-center justify-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Questions Area */}
      <div className="flex-shrink-0 flex flex-wrap gap-2 py-1 select-none">
        {aiSuggestedQuestions.map((q) => (
          <button
            key={q}
            onClick={() => handleSend(q)}
            className="text-[10px] font-bold border border-primary-100 dark:border-primary-900/50 bg-primary-50/50 dark:bg-primary-900/10 text-primary-600 dark:text-primary-400 hover:bg-primary-600 hover:text-white px-3 py-1.5 rounded-full transition-all duration-150 cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Input Text Area */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="flex gap-2 flex-shrink-0"
      >
        <input
          type="text"
          placeholder="Ask AI energy assistant (e.g. why is my bill high?)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 pl-4 pr-12 py-3.5 text-xs font-semibold bg-white dark:bg-darkcard text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 border border-gray-150 dark:border-darkborder rounded-2xl shadow-sm focus:outline-none focus:border-primary-500 transition-colors duration-300"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="w-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-lg shadow-primary-500/20 hover:bg-primary-700 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          <MdSend size={18} />
        </button>
      </form>
    </div>
  );
};

export default AIAssistant;
