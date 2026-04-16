import React, { useState, useEffect } from 'react';
import '@/App.css';
import axios from 'axios';
import { AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Shield, AlertTriangle, Ban, Target, Activity, Clock, Menu, X } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const COLORS = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#10b981',
  external: '#3b82f6',
  insider: '#f97316'
};

function App() {
  const [metrics, setMetrics] = useState(null);
  const [threats, setThreats] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [riskData, setRiskData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');

  // Fetch all dashboard data
  const fetchDashboardData = async () => {
    try {
      const [metricsRes, threatsRes, trendRes, riskRes] = await Promise.all([
        axios.get(`${API}/dashboard/metrics`),
        axios.get(`${API}/dashboard/threats`),
        axios.get(`${API}/dashboard/trend`),
        axios.get(`${API}/dashboard/risk-distribution`)
      ]);

      setMetrics(metricsRes.data);
      setThreats(threatsRes.data);
      setTrendData(trendRes.data);
      setRiskData(riskRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    // Refresh data every 30 seconds for real-time feel
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-white text-xl">Loading Dashboard...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100">
      {/* Sidebar */}
      <aside className={`${
        sidebarOpen ? 'w-64' : 'w-20'
      } bg-gray-800 border-r border-gray-700 transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b border-gray-700 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-blue-500" />
              <span className="font-bold text-sm">SOC CONTROLS</span>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-700 rounded"
            data-testid="sidebar-toggle-btn"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 p-4">
          <button
            onClick={() => setActiveView('dashboard')}
            className={`w-full flex items-center gap-3 p-3 rounded mb-2 transition ${
              activeView === 'dashboard'
                ? 'bg-blue-600 text-white'
                : 'hover:bg-gray-700 text-gray-300'
            }`}
            data-testid="nav-dashboard-btn"
          >
            <Activity className="w-5 h-5" />
            {sidebarOpen && <span>Dashboard</span>}
          </button>

          <button
            onClick={() => setActiveView('threats')}
            className={`w-full flex items-center gap-3 p-3 rounded mb-2 transition ${
              activeView === 'threats'
                ? 'bg-blue-600 text-white'
                : 'hover:bg-gray-700 text-gray-300'
            }`}
            data-testid="nav-threat-log-btn"
          >
            <AlertTriangle className="w-5 h-5" />
            {sidebarOpen && <span>Threat Logs</span>}
          </button>

          <button
            className="w-full flex items-center gap-3 p-3 rounded mb-2 hover:bg-gray-700 text-gray-300"
            data-testid="nav-system-status-btn"
          >
            <Target className="w-5 h-5 text-green-500" />
            {sidebarOpen && (
              <div className="flex items-center justify-between w-full">
                <span>System Status</span>
                <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">ACTIVE</span>
              </div>
            )}
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="bg-gray-800 border-b border-gray-700 p-6">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-blue-500" />
            <div>
              <h1 className="text-2xl font-bold" data-testid="dashboard-title">Enterprise AI Security Dashboard</h1>
              <p className="text-gray-400 text-sm">Real-time monitoring and AI-driven threat mitigation</p>
            </div>
          </div>
        </header>

        <div className="p-6">
          {activeView === 'dashboard' && (
            <>
              {/* KPI Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <MetricCard
                  title="Active Alerts"
                  value={metrics?.active_alerts || 0}
                  icon={<AlertTriangle className="w-6 h-6" />}
                  color="text-red-500"
                  testId="metric-active-alerts"
                />
                <MetricCard
                  title="Avg Risk Score"
                  value={`${metrics?.avg_risk_score || 0}/100`}
                  icon={<Target className="w-6 h-6" />}
                  color="text-yellow-500"
                  testId="metric-risk-score"
                />
                <MetricCard
                  title="Blocked IPs"
                  value={metrics?.blocked_ips?.toLocaleString() || 0}
                  icon={<Ban className="w-6 h-6" />}
                  color="text-blue-500"
                  testId="metric-blocked-ips"
                />
                <MetricCard
                  title="AI Accuracy"
                  value={`${metrics?.ai_accuracy || 0}%`}
                  icon={<Shield className="w-6 h-6" />}
                  color="text-green-500"
                  testId="metric-ai-accuracy"
                />
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Threat Origin Trend */}
                <div className="lg:col-span-2 bg-gray-800 rounded-lg p-6 border border-gray-700">
                  <h3 className="text-lg font-semibold mb-4" data-testid="threat-trend-title">Threat Origin Trend</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={trendData}>
                      <defs>
                        <linearGradient id="colorExternal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={COLORS.external} stopOpacity={0.8}/>
                          <stop offset="95%" stopColor={COLORS.external} stopOpacity={0.1}/>
                        </linearGradient>
                        <linearGradient id="colorInsider" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={COLORS.insider} stopOpacity={0.8}/>
                          <stop offset="95%" stopColor={COLORS.insider} stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="timestamp" stroke="#9ca3af" />
                      <YAxis stroke="#9ca3af" />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                        labelStyle={{ color: '#f3f4f6' }}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="external_threats"
                        stackId="1"
                        stroke={COLORS.external}
                        fill="url(#colorExternal)"
                        name="External Threats"
                      />
                      <Area
                        type="monotone"
                        dataKey="insider_threats"
                        stackId="1"
                        stroke={COLORS.insider}
                        fill="url(#colorInsider)"
                        name="Insider Threats"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Risk Distribution */}
                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                  <h3 className="text-lg font-semibold mb-4" data-testid="risk-distribution-title">Risk Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={riskData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="percentage"
                        label={({ risk_level, percentage }) => `${risk_level}: ${percentage}%`}
                      >
                        {riskData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[entry.risk_level.toLowerCase()]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="mt-4 space-y-2">
                    {riskData.map((item) => (
                      <div key={item.risk_level} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: COLORS[item.risk_level.toLowerCase()] }}
                          />
                          <span>{item.risk_level}</span>
                        </div>
                        <span className="text-gray-400">{item.percentage}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Threat Timeline */}
              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold" data-testid="threat-timeline-title">Threat Timeline</h3>
                  <span className="text-sm text-gray-400">Real-time Threat Log</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-700">
                      <tr>
                        <th className="p-3 text-left">Timestamp</th>
                        <th className="p-3 text-left">Threat Type</th>
                        <th className="p-3 text-left">Source IP</th>
                        <th className="p-3 text-left">AI Risk Score</th>
                        <th className="p-3 text-left">Action Taken</th>
                        <th className="p-3 text-left">Rule Triggered</th>
                      </tr>
                    </thead>
                    <tbody>
                      {threats.slice(0, 10).map((threat) => (
                        <tr
                          key={threat.id}
                          className="border-b border-gray-700 hover:bg-gray-750 transition"
                          data-testid="threat-row"
                        >
                          <td className="p-3 text-gray-400">{threat.timestamp}</td>
                          <td className="p-3">
                            <span className={`px-2 py-1 rounded text-xs ${
                              threat.threat_type === 'External' ? 'bg-blue-500/20 text-blue-400' :
                              threat.threat_type === 'Insider' ? 'bg-orange-500/20 text-orange-400' :
                              'bg-purple-500/20 text-purple-400'
                            }`}>
                              {threat.threat_type}
                            </span>
                          </td>
                          <td className="p-3 font-mono text-sm">{threat.source_ip}</td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <span className={`font-semibold ${
                                threat.risk_score >= 70 ? 'text-red-500' :
                                threat.risk_score >= 40 ? 'text-yellow-500' :
                                'text-green-500'
                              }`}>
                                {threat.risk_score}
                              </span>
                            </div>
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-1 rounded text-xs ${
                              threat.action_taken === 'Blocked' ? 'bg-red-500/20 text-red-400' :
                              threat.action_taken === 'Flagged' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-gray-500/20 text-gray-400'
                            }`}>
                              {threat.action_taken}
                            </span>
                          </td>
                          <td className="p-3 text-gray-400 text-xs">{threat.rule_triggered}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeView === 'threats' && (
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h2 className="text-xl font-bold mb-4">All Threat Events</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-700">
                    <tr>
                      <th className="p-3 text-left">Timestamp</th>
                      <th className="p-3 text-left">Threat Type</th>
                      <th className="p-3 text-left">Source IP</th>
                      <th className="p-3 text-left">Risk Score</th>
                      <th className="p-3 text-left">Action</th>
                      <th className="p-3 text-left">Rule</th>
                    </tr>
                  </thead>
                  <tbody>
                    {threats.map((threat) => (
                      <tr key={threat.id} className="border-b border-gray-700 hover:bg-gray-750">
                        <td className="p-3 text-gray-400">{threat.timestamp}</td>
                        <td className="p-3">{threat.threat_type}</td>
                        <td className="p-3 font-mono">{threat.source_ip}</td>
                        <td className="p-3">{threat.risk_score}</td>
                        <td className="p-3">{threat.action_taken}</td>
                        <td className="p-3 text-gray-400">{threat.rule_triggered}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function MetricCard({ title, value, icon, color, testId }) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-gray-600 transition" data-testid={testId}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-2">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div className={color}>{icon}</div>
      </div>
    </div>
  );
}

export default App;
