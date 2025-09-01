import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  AlertTriangle, 
  Terminal, 
  Settings,
  Shield,
  Activity,
  Database,
  Server
} from 'lucide-react';

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    description: 'Overview and key metrics'
  },
  {
    name: 'Users',
    href: '/users',
    icon: Users,
    description: 'User management and analytics'
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
    description: 'Detailed analytics and reports'
  },
  {
    name: 'Errors',
    href: '/errors',
    icon: AlertTriangle,
    description: 'Error logs and monitoring'
  },
  {
    name: 'Terminal',
    href: '/terminal',
    icon: Terminal,
    description: 'Command execution interface'
  },
  {
    name: 'Settings',
    href: '/settings',
    icon: Settings,
    description: 'System configuration'
  }
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-muted border-r border-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground">SovereignID</h2>
            <p className="text-xs text-gray-400">CEO Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group ${
                isActive
                  ? 'bg-primary/10 text-primary border border-primary/20'
                  : 'text-gray-400 hover:text-foreground hover:bg-muted/50'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <div className="flex-1">
              <span className="text-sm font-medium">{item.name}</span>
              <p className="text-xs text-gray-500 group-hover:text-gray-400">
                {item.description}
              </p>
            </div>
          </NavLink>
        ))}
      </nav>

      {/* Statut système */}
      <div className="p-4 border-t border-border">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">System Status</span>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              <span className="text-accent">Online</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">Database</span>
            <div className="flex items-center gap-1">
              <Database className="w-3 h-3 text-accent" />
              <span className="text-accent">Connected</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">API Server</span>
            <div className="flex items-center gap-1">
              <Server className="w-3 h-3 text-accent" />
              <span className="text-accent">Running</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
