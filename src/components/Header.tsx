import { useAuth } from '../hooks/useAuth';
import { Bell, Settings, LogOut, User, Activity } from 'lucide-react';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-muted border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Titre et breadcrumb */}
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold text-foreground">CEO Dashboard</h1>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>•</span>
            <span>SovereignID Administration</span>
          </div>
        </div>

        {/* Actions et profil */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 text-gray-400 hover:text-foreground transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
          </button>

          {/* Statut système */}
          <div className="flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="text-xs text-accent">System Online</span>
          </div>

          {/* Profil utilisateur */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{user?.username}</p>
              <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Menu actions */}
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-foreground transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button 
              onClick={logout}
              className="p-2 text-gray-400 hover:text-destructive transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
