"use client";

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, Grid } from '@react-three/drei';
import { Suspense, useState } from 'react';
import { Maximize2, Minimize2, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import IndustrialMachine from './3d/IndustrialMachine';
import ProcessFlow from './3d/ProcessFlow';

export default function DynamicProcessCanvas() {
  const [zoom, setZoom] = useState(1);
  const [showThermal, setShowThermal] = useState(false);
  const [showFlow, setShowFlow] = useState(true);

  return (
    <div className="w-full h-full relative bg-gradient-to-b from-axiom-dark to-gray-900">
      {/* Control Panel */}
      <div className="absolute top-4 right-4 z-10 glass rounded-lg p-4 space-y-3">
        <div className="text-xs font-medium text-gray-400 uppercase">View Controls</div>

        <button className="w-full flex items-center space-x-2 px-3 py-2 rounded bg-white/5 hover:bg-white/10 transition-colors">
          <Maximize2 className="w-4 h-4" />
          <span className="text-sm">Full View</span>
        </button>

        <button
          onClick={() => setShowThermal(!showThermal)}
          className={`w-full flex items-center space-x-2 px-3 py-2 rounded transition-colors ${
            showThermal ? 'bg-axiom-accent/20 text-axiom-accent' : 'bg-white/5 hover:bg-white/10'
          }`}
        >
          <span className="text-sm">Thermal Map</span>
        </button>

        <button
          onClick={() => setShowFlow(!showFlow)}
          className={`w-full flex items-center space-x-2 px-3 py-2 rounded transition-colors ${
            showFlow ? 'bg-axiom-primary/20 text-axiom-primary' : 'bg-white/5 hover:bg-white/10'
          }`}
        >
          <span className="text-sm">Flow Vectors</span>
        </button>

        <div className="pt-3 border-t border-gray-700">
          <div className="text-xs text-gray-500 mb-2">Zoom Level</div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
              className="p-2 rounded bg-white/5 hover:bg-white/10"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <div className="flex-1 text-center text-sm">{Math.round(zoom * 100)}%</div>
            <button
              onClick={() => setZoom(Math.min(3, zoom + 0.1))}
              className="p-2 rounded bg-white/5 hover:bg-white/10"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>

        <button className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded bg-white/5 hover:bg-white/10 transition-colors">
          <RotateCcw className="w-4 h-4" />
          <span className="text-sm">Reset View</span>
        </button>
      </div>

      {/* Status Overlay */}
      <div className="absolute bottom-4 left-4 z-10 glass rounded-lg p-4">
        <div className="flex items-center space-x-4">
          <div>
            <div className="text-xs text-gray-500">System Status</div>
            <div className="text-lg font-bold text-axiom-success">Operational</div>
          </div>
          <div className="h-8 w-px bg-gray-700" />
          <div>
            <div className="text-xs text-gray-500">Efficiency</div>
            <div className="text-lg font-bold text-axiom-primary">94.2%</div>
          </div>
          <div className="h-8 w-px bg-gray-700" />
          <div>
            <div className="text-xs text-gray-500">Temp Avg</div>
            <div className="text-lg font-bold text-axiom-accent">72°C</div>
          </div>
        </div>
      </div>

      {/* 3D Canvas */}
      <Canvas>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[10, 10, 10]} />
          <OrbitControls enableDamping dampingFactor={0.05} />

          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
          <pointLight position={[-10, -10, -5]} intensity={0.5} />

          <Environment preset="warehouse" />

          <Grid
            args={[20, 20]}
            cellSize={1}
            cellThickness={0.5}
            cellColor="#00d4ff"
            sectionSize={5}
            sectionThickness={1}
            sectionColor="#7c3aed"
            fadeDistance={30}
            fadeStrength={1}
            infiniteGrid
          />

          <IndustrialMachine position={[0, 0, 0]} showThermal={showThermal} />
          <IndustrialMachine position={[5, 0, 0]} showThermal={showThermal} />
          <IndustrialMachine position={[-5, 0, 0]} showThermal={showThermal} />

          {showFlow && <ProcessFlow />}
        </Suspense>
      </Canvas>
    </div>
  );
}
