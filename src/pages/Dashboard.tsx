import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Activity, 
  AlertTriangle, 
  Shield, 
  TrendingUp, 
  TrendingDown,
  Database,
  Server,
  Clock,
  CheckCircle
} from 'lucide-react';

interface SystemStats {
  totalUsers: number;
  activeUsers: number;
  newUsersToday: number;
  totalConnections: number;
  activeConnections: number;
  errorsToday: number;
  systemUptime: string;
  databaseStatus: 'online' | 'offline';
  apiStatus: 'online' | 'offline';
}

export default function Dashboard() {
  const [stats, setStats] = useState<SystemStats>({
    totalUsers: 1247,
    activeUsers: 892,
    newUsersToday: 23,
    totalConnections: 3456,
    activeConnections: 2891,
    errorsToday: 5,
    systemUptime: '99.8%',
    databaseStatus: 'online',
    apiStatus: 'online'
  });

  const [recentActivity, setRecentActivity] = useState([
    { id: 1, type: 'user_registration', message: 'New user registered: john.doe@example.com', time: '2 minutes ago', status: 'success' },
    { id: 2, type: 'connection_created', message: 'Web3 connection established for user #1234', time: '5 minutes ago', status: 'success' },
    { id: 3, type: 'error', message: 'API rate limit exceeded for IP 192.168.1.100', time: '8 minutes ago', status: 'error' },
    { id: 4, type: 'vault_access', message: 'Vault accessed by user #5678', time: '12 minutes ago', status: 'success' },
    { id: 5, type: 'premium_upgrade', message: 'User upgraded to premium plan', time: '15 minutes ago', status: 'success' }
  ]);

  const [alerts, setAlerts] = useState([
    { id: 1, type: 'warning', message: 'Database backup scheduled for tonight', priority: 'medium' },
    { id: 2, type: 'info', message: 'New feature deployment in 2 hours', priority: 'low' },
    { id: 3, type: 'error', message: 'High CPU usage detected on server-01', priority: 'high' }
  ]);

  // Simuler des mises à jour en temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 10) - 5,
        errorsToday: Math.max(0, prev.errorsToday + Math.floor(Math.random() * 3) - 1)
      }));
    }, 30000); // Mise à jour toutes les 30 secondes

    return () => clearInterval(interval);
  }, []);

  const StatCard = ({ title, value, change, icon: Icon, color = 'primary' }: any) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">{title}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          {change && (
            <div className={`flex items-center gap-1 text-sm ${
              change > 0 ? 'text-accent' : 'text-destructive'
            }`}>
              {change > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{Math.abs(change)}%</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg bg-${color}/10 flex items-center justify-center`}>
          <Icon className={`w-6 h-6 text-${color}`} />
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard Overview</h1>
          <p className="text-gray-400">Real-time monitoring of SovereignID platform</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-sm text-accent">Live</span>
          </div>
          <span className="text-sm text-gray-400">Last updated: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          change={12}
          icon={Users}
          color="primary"
        />
        <StatCard
          title="Active Users"
          value={stats.activeUsers.toLocaleString()}
          change={-3}
          icon={Activity}
          color="accent"
        />
        <StatCard
          title="New Users Today"
          value={stats.newUsersToday}
          change={8}
          icon={TrendingUp}
          color="accent"
        />
        <StatCard
          title="Active Connections"
          value={stats.activeConnections.toLocaleString()}
          change={5}
          icon={Shield}
          color="primary"
        />
      </div>

      {/* Métriques système */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Statut système */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">System Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4" />
                <span className="text-sm">Database</span>
              </div>
              <div className={`flex items-center gap-1 ${
                stats.databaseStatus === 'online' ? 'text-accent' : 'text-destructive'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  stats.databaseStatus === 'online' ? 'bg-accent' : 'bg-destructive'
                }`}></div>
                <span className="text-sm capitalize">{stats.databaseStatus}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4" />
                <span className="text-sm">API Server</span>
              </div>
              <div className={`flex items-center gap-1 ${
                stats.apiStatus === 'online' ? 'text-accent' : 'text-destructive'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  stats.apiStatus === 'online' ? 'bg-accent' : 'bg-destructive'
                }`}></div>
                <span className="text-sm capitalize">{stats.apiStatus}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Uptime</span>
              </div>
              <span className="text-sm text-accent">{stats.systemUptime}</span>
            </div>
          </div>
        </motion.div>

        {/* Erreurs récentes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Recent Errors</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Errors Today</span>
              <span className="text-2xl font-bold text-destructive">{stats.errorsToday}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Error Rate</span>
              <span className="text-sm text-accent">0.02%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Last Error</span>
              <span className="text-sm text-gray-400">2 hours ago</span>
            </div>
          </div>
        </motion.div>

        {/* Alertes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">Active Alerts</h3>
          <div className="space-y-2">
            {alerts.map(alert => (
              <div key={alert.id} className="flex items-center gap-2 p-2 rounded bg-muted/50">
                <AlertTriangle className={`w-4 h-4 ${
                  alert.type === 'error' ? 'text-destructive' : 
                  alert.type === 'warning' ? 'text-warning' : 'text-primary'
                }`} />
                <span className="text-sm text-gray-300">{alert.message}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Activité récente */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivity.map(activity => (
            <div key={activity.id} className="flex items-center gap-3 p-3 rounded bg-muted/30">
              <div className={`w-2 h-2 rounded-full ${
                activity.status === 'success' ? 'bg-accent' : 'bg-destructive'
              }`}></div>
              <div className="flex-1">
                <p className="text-sm text-foreground">{activity.message}</p>
                <p className="text-xs text-gray-400">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
