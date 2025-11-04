"use client";

import { useState } from 'react';
import { MessageSquare, Send, X, Sparkles, Mic, Image } from 'lucide-react';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m your Axiom AI Assistant. I can help you optimize operations, troubleshoot issues, generate control logic, and provide predictive insights. How can I assist you today?',
    },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages([...messages, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        role: 'assistant',
        content: `I understand you're asking about "${input}". Based on the current system state, I recommend checking the thermal readings on Machine A2, which is showing elevated temperatures. Would you like me to generate an optimization plan?`,
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);

    setInput('');
  };

  const suggestions = [
    'Optimize energy consumption',
    'Diagnose Machine A2 warning',
    'Generate maintenance schedule',
    'Explain current flow rates',
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-axiom-primary to-axiom-secondary flex items-center justify-center shadow-lg hover:shadow-xl transition-all glow-primary"
      >
        <Sparkles className="w-6 h-6 text-white" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] glass rounded-lg shadow-2xl flex flex-col border border-gray-800">
      {/* Header */}
      <div className="p-4 border-b border-gray-800 flex items-center justify-between bg-gradient-to-r from-axiom-primary/10 to-axiom-secondary/10">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-axiom-primary" />
          <div>
            <div className="font-semibold">AI Assistant</div>
            <div className="text-xs text-gray-400">Powered by Axiom Intelligence</div>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="p-1 rounded hover:bg-white/5 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, i) => (
          <div
            key={i}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.role === 'user'
                  ? 'bg-axiom-primary text-white'
                  : 'glass bg-white/5'
              }`}
            >
              <div className="text-sm">{message.content}</div>
            </div>
          </div>
        ))}

        {/* Suggestions */}
        {messages.length === 1 && (
          <div className="space-y-2">
            <div className="text-xs text-gray-500 uppercase">Suggestions</div>
            {suggestions.map((suggestion, i) => (
              <button
                key={i}
                onClick={() => setInput(suggestion)}
                className="w-full text-left text-sm glass rounded-lg p-3 hover:bg-white/10 transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center space-x-2 mb-2">
          <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
            <Mic className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
            <Image className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 glass rounded-lg px-4 py-3 bg-black/20 focus:outline-none focus:ring-2 focus:ring-axiom-primary text-sm"
          />
          <button
            onClick={handleSend}
            className="px-4 py-3 rounded-lg bg-axiom-primary hover:bg-axiom-primary/80 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
