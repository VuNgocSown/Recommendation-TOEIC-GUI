import React, { useState } from 'react';
import { Flame, Target, BookOpen } from 'lucide-react';
import welcomeIllustration from '../assets/images/welcome_illustration_v3.png';

const Badge = ({ icon, text, bgColor = 'bg-white', textColor = 'text-gray-700', border = false }: any) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[12px] font-bold ${bgColor} ${textColor} ${border ? 'border border-gray-200/60 shadow-sm' : ''}`}>
    {icon && <span className="text-[13px]">{icon}</span>}
    {text}
  </span>
);

const topThree = [
  {
    rank: 1,
    name: 'AlexR_21',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    accuracy: '98.5%',
    questionsDone: 1520,
    testsDone: 12,
  },
  {
    rank: 2,
    name: 'LearnWithMira',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    accuracy: '97.2%',
    questionsDone: 1340,
    testsDone: 9,
  },
  {
    rank: 3,
    name: 'CodeJunkie',
    avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    accuracy: '95.8%',
    questionsDone: 1120,
    testsDone: 10,
  }
];

const leaderboardList = [
  { rank: 4, name: 'DesignGuru', avatar: 'https://i.pravatar.cc/150?u=1', questionsDone: 980, testsDone: 8, accuracy: '94.1%', isYou: false },
  { rank: 5, name: 'MathMaster', avatar: 'https://i.pravatar.cc/150?u=2', questionsDone: 890, testsDone: 7, accuracy: '93.5%', isYou: false },
  { rank: 6, name: 'GrowthHacker', avatar: 'https://i.pravatar.cc/150?u=3', questionsDone: 832, testsDone: 6, accuracy: '92.8%', isYou: false },
  { rank: 7, name: 'DevWizard', avatar: 'https://i.pravatar.cc/150?u=4', questionsDone: 791, testsDone: 5, accuracy: '91.2%', isYou: false },
  { rank: 8, name: 'You', avatar: 'https://i.pravatar.cc/150?u=5', questionsDone: 790, testsDone: 4, accuracy: '90.5%', isYou: true },
  { rank: 9, name: 'UIUXExplorer', avatar: 'https://i.pravatar.cc/150?u=6', questionsDone: 788, testsDone: 4, accuracy: '89.9%', isYou: false },
];

const Leaderboard = () => {
  const [activeMode, setActiveMode] = useState('Luyện đề');
  const [activePart, setActivePart] = useState('Trung bình');

  return (
    <div className="w-full h-full flex flex-col font-sans">
      
      {/* Header and Filters */}
      <div className="flex flex-col mb-8 gap-4">
        <h1 className="text-[28px] font-extrabold text-gray-900">Bảng xếp hạng</h1>
        
        <div className="flex flex-wrap gap-4 items-center justify-start xl:gap-8">
          <div className="flex items-center bg-gray-50 border border-gray-100 p-[5px] rounded-[14px] shadow-sm">
            {['Luyện đề', 'Luyện tập tự do'].map((mode) => (
              <button
                key={mode}
                onClick={() => setActiveMode(mode)}
                className={`px-5 py-2 rounded-[10px] text-sm font-bold transition-all ${
                  activeMode === mode ? 'bg-white text-[#40a377] shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'text-gray-500 hover:text-[#40a377]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="flex items-center bg-gray-50 border border-gray-100 p-[5px] rounded-[14px] shadow-sm overflow-x-auto max-w-full">
            {['Trung bình', 'Part 1', 'Part 2', 'Part 3', 'Part 4', 'Part 5', 'Part 6', 'Part 7'].map((part) => (
              <button
                key={part}
                onClick={() => setActivePart(part)}
                className={`px-4 py-2 rounded-[10px] text-sm font-bold whitespace-nowrap transition-all ${
                  activePart === part ? 'bg-white text-[#40a377] shadow-[0_1px_3px_rgba(0,0,0,0.08)]' : 'text-gray-500 hover:text-[#40a377]'
                }`}
              >
                {part}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Banner */}
      <div className="relative w-full bg-gradient-to-r from-[#40a377] to-[#5cbf92] rounded-[24px] p-8 md:p-10 mb-10 overflow-hidden flex flex-col md:flex-row items-center justify-between min-h-[220px] shadow-[0_10px_40px_-10px_rgba(64,163,119,0.4)]">
        <div className="absolute inset-0 overflow-hidden rounded-[24px] pointer-events-none">
            <div className="absolute top-[-50px] right-[-10%] w-[500px] h-[500px] bg-[#6bce9f] opacity-30 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-[-150px] left-[10%] w-[300px] h-[300px] bg-[#7ee0b1] opacity-20 rounded-full blur-[60px]"></div>
        </div>

        <div className="relative z-10 max-w-[60%] w-full md:pr-4 mb-6 md:mb-0">
          <h2 className="text-white text-3xl md:text-[38px] font-extrabold mb-4 tracking-tight leading-[1.1]">
            Bạn sắp vào Top 10 rồi!
          </h2>
          <p className="text-white/90 text-[16px] mb-8 leading-relaxed">
            Chỉ cần tăng thêm <span className="font-extrabold text-[#e8f8f0]">0.7% tỉ lệ đúng</span> nữa để lọt vào Top 10!<br />
            Hãy tiếp tục luyện tập để cải thiện độ chính xác của bạn.
          </p>
          <button className="bg-white text-[#40a377] px-8 py-3.5 rounded-[12px] font-bold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-transform duration-300">
            Luyện tập ngay
          </button>
        </div>
        
        {/* Banner Image */}
        <div className="relative z-10 w-full max-w-[280px] md:max-w-[340px] flex justify-center items-center">
            <img 
                src={welcomeIllustration} 
                alt="Keep up the good work" 
                className="w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500" 
            />
        </div>
      </div>

      {/* Top 3 Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-4">
        {topThree.map((user) => (
          <div key={user.rank} className="bg-white border border-gray-100 rounded-[24px] p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] relative flex flex-col hover:-translate-y-1 hover:shadow-[0_12px_30px_-4px_rgba(64,163,119,0.15)] transition-all duration-300">
            
            <div className="flex justify-between items-start w-full mb-6 relative">
              <div className="relative inline-block">
                <div className="w-[64px] h-[64px] rounded-full bg-gray-50 overflow-hidden border-[4px] border-white shadow-sm z-10">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </div>
                <div className={`absolute -bottom-1 -right-1 w-[24px] h-[24px] rounded-full flex items-center justify-center text-[12px] font-extrabold text-white border-2 border-white shadow-sm z-20 ${
                  user.rank === 1 ? 'bg-[#FFC024]' : user.rank === 2 ? 'bg-[#A8B3C4]' : 'bg-[#E3936D]'
                }`}>
                  {user.rank}
                </div>
              </div>
              <div className="text-[#40a377] font-extrabold text-[24px] flex items-center gap-1.5 self-start pt-1">
                <Target className="w-5 h-5 text-[#40a377]" strokeWidth={3} />
                {user.accuracy}
              </div>
            </div>
            
            <div className="flex-1 text-left">
                <h3 className="font-extrabold text-gray-900 text-[18px] mb-2">{user.name}</h3>
                <div className="flex flex-col gap-2 text-gray-500 text-[13px] font-medium">
                    <span className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[#5cbf92]" /> Đã làm {user.questionsDone} câu
                    </span>
                    <span className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-[#5cbf92]" /> Tỉ lệ đúng trung bình cao
                    </span>
                </div>
            </div>

          </div>
        ))}
      </div>

      {/* Leaderboard List */}
      <div className="bg-white border border-gray-100 rounded-[24px] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] overflow-hidden p-2">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm border-collapse">
            <thead>
              <tr className="text-gray-400 font-medium text-[13px] border-b border-gray-100/50">
                <th className="py-5 px-6 font-medium w-20 text-center">Hạng</th>
                <th className="py-5 px-6 font-medium">Người dùng</th>
                <th className="py-5 px-6 font-medium text-center">Số câu đã làm</th>
                <th className="py-5 px-6 font-medium text-center">Số đề hoàn thành</th>
                <th className="py-5 px-6 font-medium text-right w-36">Tỉ lệ đúng</th>
              </tr>
            </thead>
            <tbody>
              {leaderboardList.map((user) => (
                <tr 
                  key={user.rank} 
                  className={`border-b border-gray-50/80 last:border-0 hover:bg-[#ebf7f1] transition-colors ${
                    user.isYou ? 'bg-[#f4fbf7] shadow-[inset_4px_0_0_0_#40a377]' : ''
                  }`}
                >
                  <td className="py-5 px-6 font-bold text-gray-500 text-center text-[15px]">{user.rank}</td>
                  <td className="py-5 px-6">
                    <div className="flex items-center gap-3.5">
                      <div className={`w-[42px] h-[42px] rounded-full overflow-hidden bg-gray-100 border ${user.isYou ? 'border-[#40a377]' : 'border-gray-200/60'}`}>
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                      </div>
                      <span className={`font-bold text-[15px] ${user.isYou ? 'text-gray-900' : 'text-gray-800'}`}>{user.name}</span>
                    </div>
                  </td>
                  <td className="py-5 px-6 text-gray-500 font-medium text-center">{user.questionsDone} câu</td>
                  <td className="py-5 px-6 text-gray-500 font-medium text-center">{user.testsDone} đề</td>
                  <td className="py-5 px-6">
                    <div className="flex items-center justify-end font-extrabold text-[16px] text-[#40a377]">
                      {user.accuracy}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default Leaderboard;