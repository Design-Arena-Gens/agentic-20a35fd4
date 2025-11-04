"use client";

import { useState } from 'react';
import { Search, Filter, Cpu, Zap, Gauge, Box } from 'lucide-react';

export default function AssetGraph() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const nodes = [
    { id: 'zone-a', label: 'Zone A', type: 'zone', children: ['machine-a1', 'machine-a2', 'machine-a3'] },
    { id: 'machine-a1', label: 'Machine A1', type: 'machine', status: 'operational', temp: 68.5, power: 2.1 },
    { id: 'machine-a2', label: 'Machine A2', type: 'machine', status: 'warning', temp: 82.1, power: 2.4 },
    { id: 'machine-a3', label: 'Machine A3', type: 'machine', status: 'operational', temp: 71.2, power: 2.0 },
    { id: 'pump-b1', label: 'Pump B1', type: 'pump', status: 'operational', flow: 152 },
    { id: 'sensor-d1', label: 'Sensor D1', type: 'sensor', status: 'operational' },
  ];

  const connections = [
    { from: 'machine-a1', to: 'pump-b1', type: 'flow' },
    { from: 'machine-a2', to: 'pump-b1', type: 'flow' },
    { from: 'machine-a3', to: 'pump-b1', type: 'flow' },
    { from: 'sensor-d1', to: 'machine-a1', type: 'data' },
    { from: 'sensor-d1', to: 'machine-a2', type: 'data' },
  ];

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'machine':
        return <Cpu className="w-5 h-5" />;
      case 'pump':
        return <Gauge className="w-5 h-5" />;
      case 'sensor':
        return <Zap className="w-5 h-5" />;
      default:
        return <Box className="w-5 h-5" />;
    }
  };

  const selectedNodeData = nodes.find((n) => n.id === selectedNode);

  return (
    <div className="w-full h-full flex bg-gradient-to-b from-gray-900 to-axiom-dark">
      {/* Graph View */}
      <div className="flex-1 p-6">
        <div className="glass rounded-lg p-4 mb-4 flex items-center space-x-4">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search assets..."
            className="flex-1 bg-transparent focus:outline-none"
          />
          <button className="p-2 rounded-lg hover:bg-white/5">
            <Filter className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Visual Graph */}
        <div className="glass rounded-lg p-8 h-[calc(100%-5rem)] relative overflow-hidden">
          <div className="text-sm text-gray-500 mb-6">Unified Asset Graph - Real-time System Map</div>

          {/* SVG Graph Visualization */}
          <svg className="w-full h-full">
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 10 3, 0 6" fill="#00d4ff" />
              </marker>
            </defs>

            {/* Connections */}
            {connections.map((conn, i) => {
              const fromIndex = nodes.findIndex((n) => n.id === conn.from);
              const toIndex = nodes.findIndex((n) => n.id === conn.to);
              const x1 = 150 + (fromIndex % 3) * 250;
              const y1 = 150 + Math.floor(fromIndex / 3) * 200;
              const x2 = 150 + (toIndex % 3) * 250;
              const y2 = 150 + Math.floor(toIndex / 3) * 200;

              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={conn.type === 'flow' ? '#00d4ff' : '#7c3aed'}
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                  opacity="0.6"
                />
              );
            })}

            {/* Nodes */}
            {nodes.slice(1).map((node, i) => {
              const x = 150 + (i % 3) * 250;
              const y = 150 + Math.floor(i / 3) * 200;
              const isSelected = selectedNode === node.id;

              return (
                <g key={node.id}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? 45 : 40}
                    fill={
                      node.status === 'warning'
                        ? 'rgba(245, 158, 11, 0.2)'
                        : 'rgba(0, 212, 255, 0.2)'
                    }
                    stroke={
                      node.status === 'warning' ? '#f59e0b' : '#00d4ff'
                    }
                    strokeWidth={isSelected ? 3 : 2}
                    className="cursor-pointer transition-all"
                    onClick={() => setSelectedNode(node.id)}
                  />
                  <text
                    x={x}
                    y={y + 60}
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="14"
                    className="cursor-pointer"
                    onClick={() => setSelectedNode(node.id)}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 glass rounded-lg p-3 space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-axiom-primary" />
              <span className="text-xs">Operational</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-axiom-accent" />
              <span className="text-xs">Warning</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-0.5 bg-axiom-primary" />
              <span className="text-xs">Flow</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-0.5 bg-axiom-secondary" />
              <span className="text-xs">Data</span>
            </div>
          </div>
        </div>
      </div>

      {/* Details Panel */}
      <div className="w-96 border-l border-gray-800 p-6">
        <div className="text-lg font-semibold mb-6">Asset Details</div>

        {selectedNodeData ? (
          <div className="space-y-6">
            <div className="glass rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-4">
                {getNodeIcon(selectedNodeData.type)}
                <div>
                  <div className="font-semibold">{selectedNodeData.label}</div>
                  <div className="text-xs text-gray-500 uppercase">{selectedNodeData.type}</div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    selectedNodeData.status === 'operational' ? 'bg-axiom-success' : 'bg-axiom-accent'
                  }`}
                />
                <span className="text-sm capitalize">{selectedNodeData.status}</span>
              </div>
            </div>

            {'temp' in selectedNodeData && (
              <div className="glass rounded-lg p-4">
                <div className="text-sm text-gray-400 mb-3">Live Metrics</div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Temperature</span>
                    <span className="font-semibold text-axiom-accent">{selectedNodeData.temp}°C</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Power Draw</span>
                    <span className="font-semibold text-axiom-primary">{selectedNodeData.power} kW</span>
                  </div>
                </div>
              </div>
            )}

            {'flow' in selectedNodeData && (
              <div className="glass rounded-lg p-4">
                <div className="text-sm text-gray-400 mb-3">Live Metrics</div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Flow Rate</span>
                  <span className="font-semibold text-axiom-primary">{selectedNodeData.flow} L/min</span>
                </div>
              </div>
            )}

            <div className="glass rounded-lg p-4">
              <div className="text-sm text-gray-400 mb-3">Connections</div>
              <div className="space-y-2">
                {connections
                  .filter((c) => c.from === selectedNode || c.to === selectedNode)
                  .map((conn, i) => {
                    const otherNode = nodes.find(
                      (n) => n.id === (conn.from === selectedNode ? conn.to : conn.from)
                    );
                    return (
                      <div key={i} className="text-sm flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${conn.type === 'flow' ? 'bg-axiom-primary' : 'bg-axiom-secondary'}`} />
                        <span>{otherNode?.label}</span>
                      </div>
                    );
                  })}
              </div>
            </div>

            <div className="glass rounded-lg p-4 bg-axiom-primary/10 border border-axiom-primary/20">
              <div className="text-sm font-medium mb-2">AI Recommendations</div>
              <div className="text-xs text-gray-300">
                {selectedNodeData.status === 'warning'
                  ? 'Consider scheduling maintenance. Temperature trending above optimal range.'
                  : 'All parameters within normal operating range. No action required.'}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-sm text-gray-500 text-center py-12">
            Select a node to view details
          </div>
        )}
      </div>
    </div>
  );
}
