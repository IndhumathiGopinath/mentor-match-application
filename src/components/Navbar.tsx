import { Search, User, LogOut, LayoutDashboard, Globe, Shield } from 'lucide-react';
import { User as UserType } from '../types';
import { dataService } from '../services/dataService';

interface NavbarProps {
  user: UserType | null;
  onNavigate: (view: 'marketplace' | 'dashboard' | 'resources' | 'admin') => void;
  onLoginClick: () => void;
  onLogout: () => void;
}

export default function Navbar({ user, onNavigate, onLoginClick, onLogout }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 px-10 h-[72px] flex items-center">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onNavigate('marketplace')}
        >
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Expert<span className="text-blue-500">Bridge</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onNavigate('marketplace')}
            className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
          >
            Find Mentors
          </button>
          <button 
            onClick={() => onNavigate('dashboard')}
            className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
          >
            {user?.role === 'mentor' ? 'My Portal' : 'My Sessions'}
          </button>
          <button 
            onClick={() => onNavigate('resources')}
            className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
          >
            Resources
          </button>
          {user?.role === 'admin' && (
            <button 
              onClick={() => onNavigate('admin')}
              className="text-sm font-bold text-red-500 hover:text-red-600 transition-colors flex items-center gap-1"
            >
              <Shield className="w-4 h-4" />
              Admin
            </button>
          )}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-800 leading-none">{user.name}</p>
                <button 
                  onClick={onLogout}
                  className="text-[12px] text-slate-500 mt-1 hover:text-red-500 transition-colors"
                >
                  Logout
                </button>
              </div>
              <div 
                onClick={() => onNavigate('dashboard')}
                className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-500 font-bold cursor-pointer hover:bg-slate-300 transition-colors"
              >
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button 
                onClick={onLoginClick}
                className="text-sm font-medium text-slate-600 px-4 py-2 hover:bg-slate-50 rounded-lg"
              >
                Sign In
              </button>
              <button 
                onClick={onLoginClick}
                className="bg-slate-900 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-slate-800 transition-all"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
