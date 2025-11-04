"use client";

import { Box, Code, Activity, Network, ChevronLeft, ChevronRight } from 'lucide-react';

type ViewMode = 'canvas' | 'programming' | 'diagnostics' | 'asset-graph';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  activeView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export default function Sidebar({ collapsed, onToggle, activeView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'canvas' as ViewMode, icon: Box, label: 'Process Canvas', description: '3D/AR View' },
    { id: 'programming' as ViewMode, icon: Code, label: 'Programming', description: 'Logic Editor' },
    { id: 'diagnostics' as ViewMode, icon: Activity, label: 'Diagnostics', description: 'Live Metrics' },
    { id: 'asset-graph' as ViewMode, icon: Network, label: 'Asset Graph', description: 'System Map' },
  ];

  return (
    <aside
      className={`glass border-r border-gray-800 transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      } flex flex-col`}
    >
      <div className="flex-1 py-6">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center px-6 py-4 transition-colors ${
              activeView === item.id
                ? 'bg-axiom-primary/10 border-l-2 border-axiom-primary text-axiom-primary'
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {!collapsed && (
              <div className="ml-4 text-left">
                <div className="font-medium">{item.label}</div>
                <div className="text-xs opacity-70">{item.description}</div>
              </div>
            )}
          </button>
        ))}
      </div>

      <button
        onClick={onToggle}
        className="p-4 border-t border-gray-800 hover:bg-white/5 transition-colors flex items-center justify-center"
      >
        {collapsed ? (
          <ChevronRight className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        )}
      </button>
    </aside>
  );
}
