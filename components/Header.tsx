"use client";

import { Activity, Bell, User, Settings, Wifi } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-16 glass border-b border-gray-800 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Activity className="w-6 h-6 text-axiom-primary" />
          <h1 className="text-xl font-bold text-white">Axiom HMI</h1>
        </div>
        <div className="h-6 w-px bg-gray-700" />
        <div className="text-sm text-gray-400">
          Manufacturing Plant - Zone A
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <Wifi className="w-4 h-4 text-axiom-success" />
          <span className="text-sm text-gray-400">Edge Connected</span>
        </div>

        <div className="text-sm text-gray-400">
          {time.toLocaleTimeString()}
        </div>

        <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors">
          <Bell className="w-5 h-5 text-gray-400" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-axiom-error rounded-full" />
        </button>

        <button className="p-2 rounded-lg hover:bg-white/5 transition-colors">
          <Settings className="w-5 h-5 text-gray-400" />
        </button>

        <button className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors">
          <User className="w-5 h-5 text-gray-400" />
          <span className="text-sm text-gray-300">Engineer</span>
        </button>
      </div>
    </header>
  );
}
