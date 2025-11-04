"use client";

import { useState, useEffect } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Activity, AlertTriangle, CheckCircle, TrendingUp, TrendingDown } from 'lucide-react';

export default function DiagnosticsPanel() {
  const [liveData, setLiveData] = useState<any[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newPoint = {
        time: new Date().toLocaleTimeString(),
        temperature: 65 + Math.random() * 15,
        pressure: 2.0 + Math.random() * 0.5,
        flow: 140 + Math.random() * 20,
        efficiency: 85 + Math.random() * 15,
      };

      setLiveData((prev) => [...prev.slice(-19), newPoint]);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const alerts = [
    { id: 1, type: 'warning', message: 'Temperature approaching threshold', component: 'Machine A2', time: '2m ago' },
    { id: 2, type: 'info', message: 'Maintenance due in 48 hours', component: 'Pump B1', time: '15m ago' },
    { id: 3, type: 'success', message: 'System optimization complete', component: 'Overall', time: '1h ago' },
  ];

  const metrics = [
    { label: 'System Health', value: '94%', trend: 'up', color: 'text-axiom-success' },
    { label: 'Avg Temperature', value: '72.4°C', trend: 'up', color: 'text-axiom-accent' },
    { label: 'Energy Usage', value: '2.4 kW', trend: 'down', color: 'text-axiom-primary' },
    { label: 'Throughput', value: '152 u/h', trend: 'up', color: 'text-axiom-success' },
  ];

  return (
    <div className="w-full h-full overflow-auto bg-gradient-to-b from-gray-900 to-axiom-dark p-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {metrics.map((metric) => (
          <div key={metric.label} className="glass rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm text-gray-400">{metric.label}</div>
              {metric.trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-axiom-success" />
              ) : (
                <TrendingDown className="w-4 h-4 text-axiom-primary" />
              )}
            </div>
            <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
          </div>
        ))}
      </div>

      {/* Live Charts */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="glass rounded-lg p-6">
          <div className="text-lg font-semibold mb-4">Temperature & Pressure</div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={liveData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
              <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#fff' }}
              />
              <Legend />
              <Line type="monotone" dataKey="temperature" stroke="#f59e0b" strokeWidth={2} dot={false} name="Temp (°C)" />
              <Line type="monotone" dataKey="pressure" stroke="#00d4ff" strokeWidth={2} dot={false} name="Pressure (bar)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass rounded-lg p-6">
          <div className="text-lg font-semibold mb-4">Flow Rate & Efficiency</div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={liveData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
              <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#fff' }}
              />
              <Legend />
              <Area type="monotone" dataKey="flow" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.3} name="Flow (L/min)" />
              <Area type="monotone" dataKey="efficiency" stroke="#10b981" fill="#10b981" fillOpacity={0.3} name="Efficiency (%)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Alerts & Events */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 glass rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="text-lg font-semibold">Active Alerts</div>
            <button className="text-sm text-axiom-primary hover:underline">View All</button>
          </div>

          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`glass rounded-lg p-4 border-l-4 ${
                  alert.type === 'warning'
                    ? 'border-axiom-accent bg-axiom-accent/5'
                    : alert.type === 'info'
                    ? 'border-axiom-primary bg-axiom-primary/5'
                    : 'border-axiom-success bg-axiom-success/5'
                }`}
              >
                <div className="flex items-start space-x-3">
                  {alert.type === 'warning' && <AlertTriangle className="w-5 h-5 text-axiom-accent mt-0.5" />}
                  {alert.type === 'info' && <Activity className="w-5 h-5 text-axiom-primary mt-0.5" />}
                  {alert.type === 'success' && <CheckCircle className="w-5 h-5 text-axiom-success mt-0.5" />}
                  <div className="flex-1">
                    <div className="font-medium">{alert.message}</div>
                    <div className="text-sm text-gray-400 mt-1">
                      {alert.component} • {alert.time}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-lg p-6">
          <div className="text-lg font-semibold mb-4">Component Status</div>
          <div className="space-y-3">
            {[
              { name: 'Machine A1', status: 'Operational', uptime: '99.8%' },
              { name: 'Machine A2', status: 'Warning', uptime: '97.2%' },
              { name: 'Pump B1', status: 'Operational', uptime: '99.9%' },
              { name: 'Conveyor C1', status: 'Operational', uptime: '100%' },
              { name: 'Sensor D1', status: 'Operational', uptime: '99.5%' },
            ].map((component) => (
              <div key={component.name} className="glass rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-sm">{component.name}</div>
                    <div className="text-xs text-gray-500">Uptime: {component.uptime}</div>
                  </div>
                  <div
                    className={`w-2 h-2 rounded-full ${
                      component.status === 'Operational' ? 'bg-axiom-success' : 'bg-axiom-accent'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Predictive Insights */}
      <div className="mt-6 glass rounded-lg p-6 bg-gradient-to-r from-axiom-primary/10 to-axiom-secondary/10 border border-axiom-primary/20">
        <div className="flex items-start space-x-4">
          <Activity className="w-6 h-6 text-axiom-primary flex-shrink-0 mt-1" />
          <div>
            <div className="text-lg font-semibold mb-2">AI Predictive Insights</div>
            <div className="text-gray-300 text-sm space-y-2">
              <p>
                • Based on current thermal patterns, Machine A2 may require cooling system maintenance within 72 hours to prevent efficiency degradation.
              </p>
              <p>
                • Flow rate optimization detected: Adjusting valve B3 by 5% could increase overall throughput by 3.2%.
              </p>
              <p>
                • Energy consumption trending 12% below baseline - current operational parameters are highly efficient.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
