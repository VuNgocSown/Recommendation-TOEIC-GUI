import React, { useState } from 'react';
import { Search, Bell, User, MessageCircle, LogOut, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import userAvatar from '../../assets/images/avatar_v2.png';
import { useUser } from '../../context/UserContext';

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const { targetScore, fullName } = useUser();

  return (
    <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-gray-200 sticky top-0 z-50 flex items-center justify-between px-8 shadow-sm">
      <div className="flex-1 max-w-2xl">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#5cbf92] transition-colors" />
          <input
            type="text"
            placeholder="Search lessons, vocabulary, or practice tests..."
            className="w-full bg-gray-50/50 border border-gray-200 rounded-2xl py-3 pl-12 pr-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5cbf92]/30 focus:border-[#5cbf92] transition-all font-medium"
          />
        </div>
      </div>

      <div className="flex items-center gap-6 ml-6">
        <button className="relative p-2 text-gray-400 hover:text-[#5cbf92] transition-colors rounded-xl hover:bg-gray-50">
          <MessageCircle className="w-6 h-6" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-400 rounded-full border-2 border-white"></span>
        </button>

        <button className="relative p-2 text-gray-400 hover:text-[#5cbf92] transition-colors rounded-xl hover:bg-gray-50">
          <Bell className="w-6 h-6" />
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-yellow-400 rounded-full border-2 border-white animate-pulse"></span>
        </button>

        <div className="h-8 w-px bg-gray-200"></div>

        <div className="relative">
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-3 hover:bg-gray-50 p-2 pr-4 rounded-xl transition-all border border-transparent hover:border-gray-200 group"
          >
            <img 
              src={userAvatar} 
              alt="User Avatar" 
              className="w-10 h-10 rounded-full object-cover shadow-md group-hover:shadow-lg transition-all"
            />
            <div className="text-left hidden md:block">
              <p className="text-sm font-bold text-gray-800">{fullName}</p>
              <p className="text-xs text-gray-500 font-medium">Target: {targetScore}</p>
            </div>
          </button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-100 rounded-xl shadow-lg shadow-[#5cbf92]/10 overflow-hidden z-50">
              <div className="p-2 space-y-1">
                <button 
                  onClick={() => {
                    navigate('/profile');
                    setIsDropdownOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:text-[#5cbf92] hover:bg-gray-50 rounded-lg transition-colors font-medium"
                >
                  <Settings className="w-4 h-4" />
                  Hồ sơ cá nhân
                </button>
                <div className="h-px bg-gray-100 my-1"></div>
                <button 
                  onClick={() => navigate('/login')}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  Đăng xuất
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
