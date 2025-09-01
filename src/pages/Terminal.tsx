import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon, Play, Copy, Trash2, History, HelpCircle } from 'lucide-react';

interface Command {
  id: string;
  command: string;
  description: string;
  category: 'system' | 'database' | 'users' | 'monitoring' | 'maintenance';
  output?: string;
  timestamp: Date;
}

const predefinedCommands = [
  {
    command: 'system.status',
    description: 'Check system status and health',
    category: 'system' as const,
    output: `System Status Report
├── CPU Usage: 23%
├── Memory Usage: 45%
├── Disk Usage: 67%
├── Network: Active
└── Services: All Running`
  },
  {
    command: 'users.list',
    description: 'List all registered users',
    category: 'users' as const,
    output: `User List (1,247 total)
├── Active Users: 892
├── Premium Users: 156
├── New Today: 23
└── Suspended: 2`
  },
  {
    command: 'database.backup',
    description: 'Create database backup',
    category: 'database' as const,
    output: `Database Backup Started
├── Tables: 12
├── Records: 45,678
├── Size: 2.3 GB
└── Status: Completed`
  },
  {
    command: 'errors.recent',
    description: 'Show recent error logs',
    category: 'monitoring' as const,
    output: `Recent Errors (Last 24h)
├── Total Errors: 5
├── Critical: 0
├── Warnings: 3
└── Info: 2`
  },
  {
    command: 'system.restart',
    description: 'Restart system services',
    category: 'system' as const,
    output: `System Restart Initiated
├── API Server: Restarting...
├── Database: Connected
├── Cache: Cleared
└── Status: Complete`
  },
  {
    command: 'analytics.generate',
    description: 'Generate analytics report',
    category: 'monitoring' as const,
    output: `Analytics Report Generated
├── User Growth: +12%
├── Revenue: $15,234
├── Conversion Rate: 3.2%
└── Report Saved: /reports/analytics-2024-01-15.pdf`
  }
];

export default function Terminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Command[]>([]);
  const [currentCommand, setCurrentCommand] = useState<Command | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = async (command: string) => {
    if (!command.trim()) return;

    setIsExecuting(true);
    const newCommand: Command = {
      id: Date.now().toString(),
      command: command.trim(),
      description: '',
      category: 'system',
      timestamp: new Date()
    };

    setCurrentCommand(newCommand);

    // Simuler l'exécution de la commande
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Chercher une commande prédéfinie
    const predefined = predefinedCommands.find(cmd => 
      cmd.command.toLowerCase() === command.toLowerCase()
    );

    if (predefined) {
      newCommand.description = predefined.description;
      newCommand.category = predefined.category;
      newCommand.output = predefined.output;
    } else {
      newCommand.output = `Command not found: ${command}
Type 'help' for available commands.`;
    }

    setHistory(prev => [...prev, newCommand]);
    setCurrentCommand(null);
    setIsExecuting(false);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const runPredefinedCommand = (command: string) => {
    setInput(command);
    executeCommand(command);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Terminal</h1>
          <p className="text-gray-400">Command execution interface for system administration</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={clearHistory}
            className="btn-secondary flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Clear History
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Terminal principal */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card h-96"
          >
            <div className="flex items-center gap-2 mb-4">
              <TerminalIcon className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Terminal</h3>
            </div>

            {/* Zone de sortie */}
            <div
              ref={terminalRef}
              className="flex-1 bg-black rounded-lg p-4 font-mono text-sm text-green-400 overflow-y-auto mb-4"
            >
              <div className="mb-2 text-gray-400">
                SovereignID CEO Terminal v1.0.0
              </div>
              <div className="mb-2 text-gray-400">
                Type 'help' for available commands
              </div>
              
              {history.map((cmd) => (
                <div key={cmd.id} className="mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-blue-400">$</span>
                    <span className="text-white">{cmd.command}</span>
                    <span className="text-gray-500 text-xs">
                      {cmd.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  {cmd.output && (
                    <div className="ml-4 text-gray-300 whitespace-pre-line">
                      {cmd.output}
                    </div>
                  )}
                </div>
              ))}

              {currentCommand && (
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-blue-400">$</span>
                    <span className="text-white">{currentCommand.command}</span>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              )}

              {/* Ligne de commande */}
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <span className="text-blue-400">$</span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent text-white outline-none"
                  placeholder="Enter command..."
                  disabled={isExecuting}
                  autoFocus
                />
              </form>
            </div>
          </motion.div>
        </div>

        {/* Commandes prédéfinies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <div className="card">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5" />
              Quick Commands
            </h3>
            <div className="space-y-3">
              {predefinedCommands.map((cmd, index) => (
                <div key={index} className="p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{cmd.command}</span>
                    <button
                      onClick={() => runPredefinedCommand(cmd.command)}
                      className="p-1 text-gray-400 hover:text-primary transition-colors"
                    >
                      <Play className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{cmd.description}</p>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded text-xs ${
                      cmd.category === 'system' ? 'bg-blue-500/20 text-blue-400' :
                      cmd.category === 'database' ? 'bg-green-500/20 text-green-400' :
                      cmd.category === 'users' ? 'bg-purple-500/20 text-purple-400' :
                      cmd.category === 'monitoring' ? 'bg-orange-500/20 text-orange-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {cmd.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Historique des commandes */}
          <div className="card">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <History className="w-5 h-5" />
              Command History
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {history.slice(-5).reverse().map((cmd) => (
                <div key={cmd.id} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground truncate">{cmd.command}</p>
                    <p className="text-xs text-gray-400">{cmd.timestamp.toLocaleTimeString()}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(cmd.command)}
                    className="p-1 text-gray-400 hover:text-primary transition-colors"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {history.length === 0 && (
                <p className="text-sm text-gray-400 text-center py-4">No commands executed yet</p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
