"use client";

import { useState } from 'react';
import { Play, Save, Upload, Download, Code2, MessageSquare } from 'lucide-react';

type ProgrammingMode = 'visual' | 'text' | 'natural';

export default function ProgrammingPanel() {
  const [mode, setMode] = useState<ProgrammingMode>('visual');
  const [code, setCode] = useState(`// IEC 61131-3 Structured Text
PROGRAM PLC_PRG
VAR
    Temperature: REAL;
    Pressure: REAL;
    FlowRate: REAL;
    SafetyLimit: REAL := 85.0;
END_VAR

// Main Control Logic
IF Temperature > SafetyLimit THEN
    // Emergency shutdown
    FlowRate := 0.0;
    CALL EmergencyStop();
ELSE
    // Normal operation
    FlowRate := CalculateOptimalFlow(Temperature, Pressure);
END_IF
`);

  const [naturalInput, setNaturalInput] = useState('');

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-gray-900 to-axiom-dark">
      {/* Toolbar */}
      <div className="glass border-b border-gray-800 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setMode('visual')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                mode === 'visual'
                  ? 'bg-axiom-primary text-white'
                  : 'bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              Visual Logic
            </button>
            <button
              onClick={() => setMode('text')}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 ${
                mode === 'text'
                  ? 'bg-axiom-primary text-white'
                  : 'bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>IEC 61131-3</span>
            </button>
            <button
              onClick={() => setMode('natural')}
              className={`px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 ${
                mode === 'natural'
                  ? 'bg-axiom-primary text-white'
                  : 'bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Natural Language</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex items-center space-x-2">
              <Upload className="w-4 h-4" />
              <span>Import</span>
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
            <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors flex items-center space-x-2">
              <Save className="w-4 h-4" />
              <span>Save</span>
            </button>
            <button className="px-4 py-2 rounded-lg bg-axiom-success hover:bg-axiom-success/80 transition-colors flex items-center space-x-2">
              <Play className="w-4 h-4" />
              <span>Deploy</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden flex">
        {/* Main Editor */}
        <div className="flex-1 p-6">
          {mode === 'visual' && (
            <div className="h-full glass rounded-lg p-6">
              <div className="text-lg font-semibold mb-4">Visual Logic Builder</div>
              <div className="grid grid-cols-3 gap-4">
                {/* Logic blocks */}
                {['Input', 'Compare', 'Timer', 'Counter', 'Math', 'Output'].map((block) => (
                  <div
                    key={block}
                    className="glass rounded-lg p-4 cursor-move hover:bg-white/10 transition-colors border-2 border-dashed border-gray-700"
                  >
                    <div className="font-medium">{block}</div>
                    <div className="text-xs text-gray-500 mt-1">Drag to canvas</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 glass rounded-lg p-6 min-h-[300px] border-2 border-dashed border-gray-700">
                <div className="text-sm text-gray-500 mb-4">Drop logic blocks here</div>
                <div className="flex items-center space-x-4">
                  <div className="glass rounded-lg p-4 bg-axiom-primary/10 border border-axiom-primary">
                    <div className="text-sm font-medium">Temperature Input</div>
                    <div className="text-xs text-gray-400 mt-1">Sensor A1</div>
                  </div>
                  <div className="text-axiom-primary">→</div>
                  <div className="glass rounded-lg p-4 bg-axiom-accent/10 border border-axiom-accent">
                    <div className="text-sm font-medium">Compare</div>
                    <div className="text-xs text-gray-400 mt-1">&gt; 85.0°C</div>
                  </div>
                  <div className="text-axiom-primary">→</div>
                  <div className="glass rounded-lg p-4 bg-axiom-error/10 border border-axiom-error">
                    <div className="text-sm font-medium">Emergency Stop</div>
                    <div className="text-xs text-gray-400 mt-1">Output B1</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {mode === 'text' && (
            <div className="h-full flex flex-col">
              <div className="text-lg font-semibold mb-4">Structured Text Editor</div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="flex-1 glass rounded-lg p-4 font-mono text-sm bg-black/20 focus:outline-none focus:ring-2 focus:ring-axiom-primary resize-none"
                spellCheck={false}
              />
            </div>
          )}

          {mode === 'natural' && (
            <div className="h-full glass rounded-lg p-6 flex flex-col">
              <div className="text-lg font-semibold mb-4">Natural Language Programming</div>
              <div className="text-sm text-gray-400 mb-4">
                Describe what you want the system to do in plain English
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto mb-4">
                <div className="glass rounded-lg p-4 bg-axiom-primary/10 border-l-4 border-axiom-primary">
                  <div className="text-sm font-medium mb-2">Input</div>
                  <div className="text-gray-300">
                    "When the temperature sensor reads above 85 degrees celsius, immediately shut down the flow valve and trigger an emergency alert."
                  </div>
                </div>

                <div className="glass rounded-lg p-4 bg-axiom-success/10 border-l-4 border-axiom-success">
                  <div className="text-sm font-medium mb-2">Generated Code</div>
                  <pre className="text-xs text-gray-300 font-mono">
                    IF Temperature &gt; 85.0 THEN{'\n'}
                    {'  '}FlowValve := CLOSED;{'\n'}
                    {'  '}CALL TriggerEmergencyAlert();{'\n'}
                    END_IF
                  </pre>
                </div>
              </div>

              <div className="flex space-x-2">
                <input
                  type="text"
                  value={naturalInput}
                  onChange={(e) => setNaturalInput(e.target.value)}
                  placeholder="Describe your control logic..."
                  className="flex-1 glass rounded-lg px-4 py-3 bg-black/20 focus:outline-none focus:ring-2 focus:ring-axiom-primary"
                />
                <button className="px-6 py-3 rounded-lg bg-axiom-primary hover:bg-axiom-primary/80 transition-colors">
                  Generate
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Side Panel */}
        <div className="w-80 border-l border-gray-800 p-6 space-y-4">
          <div>
            <div className="text-sm font-semibold text-gray-400 uppercase mb-3">Variables</div>
            <div className="space-y-2">
              {[
                { name: 'Temperature', type: 'REAL', value: '72.4°C' },
                { name: 'Pressure', type: 'REAL', value: '2.1 bar' },
                { name: 'FlowRate', type: 'REAL', value: '150 L/min' },
                { name: 'SafetyLimit', type: 'REAL', value: '85.0°C' },
              ].map((variable) => (
                <div key={variable.name} className="glass rounded-lg p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm">{variable.name}</div>
                      <div className="text-xs text-gray-500">{variable.type}</div>
                    </div>
                    <div className="text-sm text-axiom-primary">{variable.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-gray-400 uppercase mb-3">Validation</div>
            <div className="glass rounded-lg p-4 bg-axiom-success/10 border border-axiom-success">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-axiom-success" />
                <div className="text-sm">No errors</div>
              </div>
              <div className="text-xs text-gray-400 mt-2">All syntax valid</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
