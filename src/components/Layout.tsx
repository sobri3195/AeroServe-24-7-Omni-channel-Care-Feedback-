import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import {
  Inbox,
  Users,
  BookOpen,
  BarChart3,
  Route,
  Award,
  Settings,
  MessageSquare,
  LogOut,
  Bell,
  Search,
} from 'lucide-react';

const Layout = () => {
  const location = useLocation();
  const { user, logout } = useAuthStore();

  const navigation = [
    { name: 'Inbox', path: '/inbox', icon: Inbox, roles: ['AGENT_L1', 'SUPERVISOR_L2', 'SERVICE_RECOVERY', 'MANAGEMENT', 'ADMIN'] },
    { name: 'Contacts', path: '/contacts', icon: Users, roles: ['AGENT_L1', 'SUPERVISOR_L2', 'MANAGEMENT', 'ADMIN'] },
    { name: 'Knowledge Base', path: '/kb', icon: BookOpen, roles: ['AGENT_L1', 'SUPERVISOR_L2', 'ADMIN'] },
    { name: 'Surveys', path: '/surveys', icon: MessageSquare, roles: ['SUPERVISOR_L2', 'MANAGEMENT', 'ADMIN'] },
    { name: 'Reports', path: '/reports', icon: BarChart3, roles: ['SUPERVISOR_L2', 'MANAGEMENT', 'ADMIN'] },
    { name: 'Routing', path: '/routing', icon: Route, roles: ['SUPERVISOR_L2', 'ADMIN'] },
    { name: 'Quality', path: '/quality', icon: Award, roles: ['SUPERVISOR_L2', 'MANAGEMENT', 'ADMIN'] },
    { name: 'Admin', path: '/admin', icon: Settings, roles: ['ADMIN'] },
  ];

  const visibleNavigation = navigation.filter(item => 
    user && item.roles.includes(user.role)
  );

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-blue-600">AeroServe 24/7</h1>
          <p className="text-xs text-gray-500 mt-1">Omni-channel Care</p>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {visibleNavigation.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center mb-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <div className="ml-3 flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 truncate">{user?.role.replace('_', ' ')}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center justify-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tickets, contacts, articles..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <button className="ml-4 p-2 text-gray-400 hover:text-gray-600 relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
