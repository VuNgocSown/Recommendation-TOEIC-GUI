import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Trophy, Settings, ListPlus, Layers } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Onboarding', path: '/onboarding', icon: ListPlus },
    { name: 'Learning Hub', path: '/learning', icon: BookOpen },
    { name: 'Leaderboard', path: '/leaderboard', icon: Trophy },
    { name: 'Admin', path: '/admin', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200 h-screen sticky top-0 flex flex-col shadow-sm">
      <div className="p-6 flex items-center justify-center gap-3">
        <span className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#40a377] to-[#5cbf92]">
          Study TOEIC
        </span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-[#6bce9f]/20 to-[#40a377]/10 text-[#40a377] shadow-sm'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-gradient-to-br from-[#6bce9f]/10 to-[#40a377]/5 p-4 rounded-2xl text-center border border-[#5cbf92]/20">
          <p className="text-sm font-bold text-gray-800 mb-1">Upgrade to Premium</p>
          <p className="text-xs text-gray-500 mb-4">Unlimited tests & AI feedback</p>
          <button className="w-full text-white bg-gradient-to-r from-[#6bce9f] to-[#40a377] hover:from-[#7ee0b1] hover:to-[#4db386] py-2 rounded-xl font-medium text-sm transition-all shadow-md">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
