import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users as UsersIcon, Search, Filter, Download, Eye, Edit, Trash2 } from 'lucide-react';

interface User {
  id: string;
  username: string;
  email: string;
  status: 'active' | 'inactive' | 'suspended';
  plan: 'free' | 'premium';
  joinedDate: string;
  lastLogin: string;
  connections: number;
}

export default function Users() {
  const [users] = useState<User[]>([
    { id: '1', username: 'john.doe', email: 'john@example.com', status: 'active', plan: 'premium', joinedDate: '2024-01-15', lastLogin: '2024-01-15 14:30', connections: 5 },
    { id: '2', username: 'jane.smith', email: 'jane@example.com', status: 'active', plan: 'free', joinedDate: '2024-01-14', lastLogin: '2024-01-15 12:15', connections: 2 },
    { id: '3', username: 'bob.wilson', email: 'bob@example.com', status: 'inactive', plan: 'free', joinedDate: '2024-01-10', lastLogin: '2024-01-12 09:45', connections: 0 },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'suspended'>('all');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">User Management</h1>
          <p className="text-gray-400">Manage and monitor user accounts</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Users
        </button>
      </div>

      {/* Filtres */}
      <div className="card">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-muted border border-border rounded-lg text-foreground"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-4 py-2 bg-muted border border-border rounded-lg text-foreground"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* Liste des utilisateurs */}
      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">User</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Plan</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Joined</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Last Login</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Connections</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-border/50 hover:bg-muted/30"
                >
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-sm font-medium text-foreground">{user.username}</p>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.status === 'active' ? 'bg-accent/20 text-accent' :
                      user.status === 'inactive' ? 'bg-gray-500/20 text-gray-400' :
                      'bg-destructive/20 text-destructive'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.plan === 'premium' ? 'bg-primary/20 text-primary' : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {user.plan}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-400">{user.joinedDate}</td>
                  <td className="py-3 px-4 text-sm text-gray-400">{user.lastLogin}</td>
                  <td className="py-3 px-4 text-sm text-gray-400">{user.connections}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button className="p-1 text-gray-400 hover:text-primary transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-primary transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-destructive transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
