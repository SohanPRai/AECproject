import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, LayoutDashboard, History, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import clsx from 'clsx';
import { useLocation } from 'react-router-dom';

const Sidebar = () => {
  const { logout, userData } = useAuth();
  const location = useLocation();

  const links = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Task List', path: '/tasks', icon: <CheckCircle size={20} /> },
    { name: 'History', path: '/history', icon: <History size={20} /> },
  ];

  return (
    <div className="w-64 bg-surface border-r border-slate-200 flex flex-col h-full shadow-sm">
      <div className="p-6 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
          <CheckCircle className="text-accent" /> TaskFlow
        </h1>
        {userData && (
          <p className="text-sm text-textLight mt-2 truncate">Hello, {userData.fullName}</p>
        )}
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={clsx(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium text-sm",
              location.pathname === link.path 
                ? "bg-primary text-white shadow-md" 
                : "text-textLight hover:bg-slate-100 hover:text-text"
            )}
          >
            {link.icon}
            {link.name}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-200">
        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-textLight hover:bg-red-50 hover:text-red-600 transition-colors font-medium text-sm"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
