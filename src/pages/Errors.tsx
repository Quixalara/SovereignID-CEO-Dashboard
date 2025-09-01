import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock, AlertCircle, Info, X } from 'lucide-react';

interface ErrorLog {
  id: string;
  level: 'error' | 'warning' | 'info';
  message: string;
  timestamp: string;
  source: string;
  details?: string;
}

export default function Errors() {
  const [errors] = useState<ErrorLog[]>([
    {
      id: '1',
      level: 'error',
      message: 'API rate limit exceeded for IP 192.168.1.100',
      timestamp: '2024-01-15 14:30:25',
      source: 'API Gateway',
      details: 'Rate limit exceeded: 100 requests per minute'
    },
    {
      id: '2',
      level: 'warning',
      message: 'High CPU usage detected on server-01',
      timestamp: '2024-01-15 14:25:10',
      source: 'System Monitor',
      details: 'CPU usage: 85% (threshold: 80%)'
    },
    {
      id: '3',
      level: 'info',
      message: 'Database backup completed successfully',
      timestamp: '2024-01-15 14:20:00',
      source: 'Database Service'
    }
  ]);

  const getLevelIcon = (level: ErrorLog['level']) => {
    switch (level) {
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-warning" />;
      case 'info':
        return <Info className="w-4 h-4 text-primary" />;
    }
  };

  const getLevelColor = (level: ErrorLog['level']) => {
    switch (level) {
      case 'error':
        return 'bg-destructive/10 border-destructive/20 text-destructive';
      case 'warning':
        return 'bg-warning/10 border-warning/20 text-warning';
      case 'info':
        return 'bg-primary/10 border-primary/20 text-primary';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Error Monitoring</h1>
        <p className="text-gray-400">System errors and warning logs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Errors</p>
              <p className="text-2xl font-bold text-destructive">5</p>
              <p className="text-sm text-gray-400">Last 24 hours</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-destructive" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Warnings</p>
              <p className="text-2xl font-bold text-warning">3</p>
              <p className="text-sm text-gray-400">Last 24 hours</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-warning" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Error Rate</p>
              <p className="text-2xl font-bold text-accent">0.02%</p>
              <p className="text-sm text-gray-400">Very low</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-accent" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Error Logs</h3>
        <div className="space-y-4">
          {errors.map((error) => (
            <div key={error.id} className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
              {getLevelIcon(error.level)}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-foreground">{error.message}</span>
                  <span className={`px-2 py-1 rounded text-xs ${getLevelColor(error.level)}`}>
                    {error.level}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span>{error.timestamp}</span>
                  <span>Source: {error.source}</span>
                </div>
                {error.details && (
                  <p className="text-sm text-gray-300 mt-2">{error.details}</p>
                )}
              </div>
              <button className="p-1 text-gray-400 hover:text-foreground transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
