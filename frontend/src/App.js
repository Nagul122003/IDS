import React, { useState, useEffect } from 'react';
import '@/App.css';
import axios from 'axios';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Shield, AlertTriangle, Ban, Target, Activity, Clock, Menu, X, Users, Zap, TrendingUp } from 'lucide-react';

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
  const [userRisks, setUserRisks] = useState([]);
  const [automatedActions, setAutomatedActions] = useState([]);
  const [performance, setPerformance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');

  // Fetch all dashboard data
  const fetchDashboardData = async () => {
    try {
      const [metricsRes, threatsRes, trendRes, riskRes, userRisksRes, actionsRes, perfRes] = await Promise.all([
        axios.get(`${API}/dashboard/metrics`),
        axios.get(`${API}/dashboard/threats`),
        axios.get(`${API}/dashboard/trend`),
        axios.get(`${API}/dashboard/risk-distribution`),
        axios.get(`${API}/dashboard/user-risks`),
        axios.get(`${API}/dashboard/automated-actions`),
        axios.get(`${API}/dashboard/performance`)
      ]);

      setMetrics(metricsRes.data);
      setThreats(threatsRes.data);
      setTrendData(trendRes.data);
      setRiskData(riskRes.data);
      setUserRisks(userRisksRes.data);
      setAutomatedActions(actionsRes.data);
      setPerformance(perfRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-white text-xl">Loading SOC Dashboard...</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100">
      {/* Animated Background Elements */}
      <div className="cyber-orb orb-1"></div>
      <div className="cyber-orb orb-2"></div>
      <div className="cyber-orb orb-3"></div>
      <div className="cyber-lines"></div>
      
      {/* Sidebar */}
      <aside className={`${
        sidebarOpen ? 'w-64' : 'w-20'
      } sidebar-glass transition-all duration-300 flex flex-col relative z-10`}>
        <div className="p-4 border-b border-gray-700 flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-blue-500" />
              <div>
                <span className="font-bold text-sm block">SOC CONTROLS</span>
                <span className="text-xs text-gray-400">Member 4 - Dashboard</span>
              </div>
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
            className={`w-full flex items-center gap-3 p-3 rounded mb-2 transition btn-glow ${
              activeView === 'dashboard'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/50'
                : 'hover:bg-gray-700/50 text-gray-300'
            }`}
            data-testid="nav-dashboard-btn"
          >
            <Activity className="w-5 h-5" />
            {sidebarOpen && <span>Dashboard</span>}
          </button>

          <button
            onClick={() => setActiveView('user-risks')}
            className={`w-full flex items-center gap-3 p-3 rounded mb-2 transition btn-glow ${
              activeView === 'user-risks'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/50'
                : 'hover:bg-gray-700/50 text-gray-300'
            }`}
            data-testid="nav-user-risks-btn"
          >
            <Users className="w-5 h-5" />
            {sidebarOpen && <span>User Risk Scores</span>}
          </button>

          <button
            onClick={() => setActiveView('automated-actions')}
            className={`w-full flex items-center gap-3 p-3 rounded mb-2 transition btn-glow ${
              activeView === 'automated-actions'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/50'
                : 'hover:bg-gray-700/50 text-gray-300'
            }`}
            data-testid="nav-automated-actions-btn"
          >
            <Zap className="w-5 h-5" />
            {sidebarOpen && <span>Automated Actions</span>}
          </button>

          <button
            onClick={() => setActiveView('performance')}
            className={`w-full flex items-center gap-3 p-3 rounded mb-2 transition btn-glow ${
              activeView === 'performance'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/50'
                : 'hover:bg-gray-700/50 text-gray-300'
            }`}
            data-testid="nav-performance-btn"
          >
            <TrendingUp className="w-5 h-5" />
            {sidebarOpen && <span>Performance Comparison</span>}
          </button>

          <button
            onClick={() => setActiveView('threats')}
            className={`w-full flex items-center gap-3 p-3 rounded mb-2 transition btn-glow ${
              activeView === 'threats'
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/50'
                : 'hover:bg-gray-700/50 text-gray-300'
            }`}
            data-testid="nav-threat-log-btn"
          >
            <AlertTriangle className="w-5 h-5" />
            {sidebarOpen && <span>Threat Logs</span>}
          </button>

          <button
            className="w-full flex items-center gap-3 p-3 rounded mb-2 hover:bg-gray-700/50 text-gray-300 transition"
            data-testid="nav-system-status-btn"
          >
            <Target className="w-5 h-5 text-green-500" />
            {sidebarOpen && (
              <div className="flex items-center justify-between w-full">
                <span>System Status</span>
                <span className="text-xs bg-green-500 text-white px-2 py-1 rounded status-pulse">ACTIVE</span>
              </div>
            )}
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative z-10">
        <header className="header-glass p-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Shield className="w-8 h-8 text-blue-500 animate-pulse" />
              <div className="absolute inset-0 w-8 h-8 bg-blue-500 rounded-full opacity-20 blur-xl"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text" data-testid="dashboard-title">Enterprise AI Security Dashboard</h1>
              <p className="text-gray-400 text-sm">Real-time monitoring and AI-driven threat mitigation | Member 4 Project</p>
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
                {/* Threat Origin Trend - M4 Task 2 */}
                <div className="lg:col-span-2 glass-card neon-border rounded-lg p-6 chart-container">
                  <h3 className="text-lg font-semibold mb-4" data-testid="threat-trend-title">
                    Threat Origin Trend (External vs Insider)
                  </h3>
                  <p className="text-sm text-gray-400 mb-4">Comparison chart for research paper results section</p>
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
                <div className="glass-card neon-border rounded-lg p-6 chart-container">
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
              <div className="glass-card neon-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold" data-testid="threat-timeline-title">Threat Timeline & Recent Alerts</h3>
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
                          className="border-b border-gray-700 hover:bg-gray-750 transition threat-row-highlight"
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
                            <span className={`font-semibold ${
                              threat.risk_score >= 70 ? 'text-red-500' :
                              threat.risk_score >= 40 ? 'text-yellow-500' :
                              'text-green-500'
                            }`}>
                              {threat.risk_score}
                            </span>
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

          {/* User Risk Scores View - M4 Task 1 */}
          {activeView === 'user-risks' && (
            <div className="glass-card neon-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold">Risk Scores Per User</h2>
                  <p className="text-sm text-gray-400 mt-1">Real-time display of user risk scores from M2's AI model</p>
                </div>
                <Users className="w-8 h-8 text-blue-500" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-700">
                    <tr>
                      <th className="p-3 text-left">User ID</th>
                      <th className="p-3 text-left">Username</th>
                      <th className="p-3 text-left">Department</th>
                      <th className="p-3 text-left">Risk Score</th>
                      <th className="p-3 text-left">Last Activity</th>
                      <th className="p-3 text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userRisks.map((user) => (
                      <tr key={user.user_id} className="border-b border-gray-700 hover:bg-gray-750" data-testid="user-risk-row">
                        <td className="p-3 font-mono">{user.user_id}</td>
                        <td className="p-3">{user.username}</td>
                        <td className="p-3">{user.department}</td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <div className="w-32 bg-gray-700 rounded-full h-2 overflow-hidden">
                              <div
                                className={`h-2 rounded-full risk-bar transition-all duration-500 ${
                                  user.current_risk_score >= 70 ? 'bg-red-500' :
                                  user.current_risk_score >= 40 ? 'bg-yellow-500' :
                                  'bg-green-500'
                                }`}
                                style={{ width: `${user.current_risk_score}%` }}
                              />
                            </div>
                            <span className={`font-bold ${
                              user.current_risk_score >= 70 ? 'text-red-500' :
                              user.current_risk_score >= 40 ? 'text-yellow-500' :
                              'text-green-500'
                            }`}>
                              {user.current_risk_score}
                            </span>
                          </div>
                        </td>
                        <td className="p-3 text-gray-400">{user.last_activity}</td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            user.status === 'Blocked' ? 'bg-red-500/20 text-red-400' :
                            user.status === 'Flagged' ? 'bg-yellow-500/20 text-yellow-400' :
                            user.status === 'Monitoring' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Automated Actions View - From M3 Integration */}
          {activeView === 'automated-actions' && (
            <div className="glass-card neon-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold">Automated Response Actions Log</h2>
                  <p className="text-sm text-gray-400 mt-1">Actions from M3's automated response system</p>
                </div>
                <Zap className="w-8 h-8 text-yellow-500" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-700">
                    <tr>
                      <th className="p-3 text-left">Timestamp</th>
                      <th className="p-3 text-left">Trigger</th>
                      <th className="p-3 text-left">Action Taken</th>
                      <th className="p-3 text-left">Target</th>
                      <th className="p-3 text-left">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {automatedActions.map((action) => (
                      <tr key={action.id} className="border-b border-gray-700 hover:bg-gray-750" data-testid="action-row">
                        <td className="p-3 text-gray-400">{action.timestamp}</td>
                        <td className="p-3">
                          <span className="px-2 py-1 rounded text-xs bg-red-500/20 text-red-400">
                            {action.trigger}
                          </span>
                        </td>
                        <td className="p-3 font-semibold">{action.action_taken}</td>
                        <td className="p-3 text-gray-300">{action.target}</td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            action.result === 'Success' ? 'bg-green-500/20 text-green-400' :
                            action.result === 'Partial' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {action.result}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Performance Comparison View - M4 Task 3 */}
          {activeView === 'performance' && (
            <div>
              <div className="glass-card neon-border rounded-lg p-6 mb-6 chart-container">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold">Performance Comparison: AI vs Traditional</h2>
                    <p className="text-sm text-gray-400 mt-1">M4 Task 3 - Outcome 4 for research paper</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-500" />
                </div>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={performance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="detection_method" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                    />
                    <Legend />
                    <Bar dataKey="detection_rate" fill="#10b981" name="Detection Rate (%)" />
                    <Bar dataKey="false_positives" fill="#ef4444" name="False Positives" />
                    <Bar dataKey="response_time" fill="#3b82f6" name="Response Time (s)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {performance.map((metric, index) => (
                  <div key={index} className="glass-card neon-border rounded-lg p-6">
                    <h3 className="text-lg font-bold mb-4">{metric.detection_method}</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Detection Rate:</span>
                        <span className="font-bold text-green-500">{metric.detection_rate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">False Positives:</span>
                        <span className="font-bold text-red-500">{metric.false_positives}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Response Time:</span>
                        <span className="font-bold text-blue-500">{metric.response_time}s</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* All Threats View */}
          {activeView === 'threats' && (
            <div className="glass-card neon-border rounded-lg p-6">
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
    <div className="glass-card neon-border rounded-lg p-6 metric-card group" data-testid={testId}>
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-gray-400 text-sm mb-2">{title}</p>
          <p className="text-3xl font-bold data-stream">{value}</p>
        </div>
        <div className={`${color} group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

export default App;
