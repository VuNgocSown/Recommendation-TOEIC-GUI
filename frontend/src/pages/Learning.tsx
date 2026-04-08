import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Flashcards from './Flashcards';

const Learning = () => {
  const [activeTab, setActiveTab] = useState('grammar');
  const navigate = useNavigate();

  const tabs = [
    { id: 'grammar', label: 'Grammar' },
    { id: 'vocabulary', label: 'Vocabulary Flashcards' },
    { id: 'test', label: 'Full Practice Test' },
    { id: 'random', label: 'Random Practice' },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">Learning Hub</h1>
      
      {/* Tabs */}
      <div className="flex space-x-4 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-full font-semibold transition-all shadow-md whitespace-nowrap ${
              activeTab === tab.id 
                ? 'bg-gradient-to-r from-[#6bce9f] to-[#40a377] text-white shadow-xl scale-105' 
                : 'glass text-gray-600 hover:bg-white/80 hover:text-[#40a377]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'vocabulary' ? (
        <div className="glass-card relative overflow-hidden p-0 border-0 bg-transparent shadow-none">
          <Flashcards />
        </div>
      ) : (
        <div className="glass-card min-h-[60vh] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
          {activeTab === 'grammar' && (
            <div className="w-full">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Present Simple & Continuous</h2>
              <div className="w-full max-w-2xl aspect-video bg-gray-100 rounded-xl flex items-center justify-center mb-6 shadow-md border border-gray-200 mx-auto">
                <span className="text-gray-400 font-medium">▶ Video Lecture Player</span>
              </div>
              <p className="mb-8 max-w-xl mx-auto text-gray-600 text-lg">
                The present simple is used to describe habits, routines, and factual information. 
                The present continuous is used for actions happening right now.
              </p>
              <button className="bg-white border-2 border-[#5cbf92] text-[#40a377] hover:bg-[#5cbf92]/10 px-8 py-3 rounded-xl transition-all font-bold">
                Take Practice Quiz
              </button>
            </div>
          )}

          {activeTab === 'test' && (
            <div className="max-w-2xl">
              <div className="w-24 h-24 bg-gradient-to-br from-[#6bce9f]/20 to-[#40a377]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-4xl">📝</span>
              </div>
              <h2 className="text-3xl font-bold mb-4 text-gray-800">Official TOEIC Format Test</h2>
              <p className="text-lg text-gray-500 mb-10">
                200 questions • 120 minutes • All 7 Parts
              </p>
              <button 
                onClick={() => navigate('/practice-test')}
                className="bg-gradient-to-r from-[#6bce9f] to-[#40a377] hover:from-[#7ee0b1] hover:to-[#4db386] text-white px-10 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all text-xl"
              >
                Start Exam
              </button>
            </div>
          )}

          {activeTab === 'random' && (
            <div className="max-w-xl text-center w-full flex flex-col items-center">
              <h2 className="text-2xl font-bold mb-4 text-gray-800">Quick AI Practice</h2>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Select specific parts or let our AI choose questions based on your weak points.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-10 w-full">
                {[1, 2, 3, 4, 5, 6, 7].map((part) => (
                  <label key={part} className="flex items-center space-x-3 glass bg-white/60 p-4 rounded-xl cursor-pointer hover:bg-white/80 transition-colors border border-gray-100 hover:border-[#5cbf92]/30">
                    <input type="checkbox" className="w-5 h-5 rounded border-gray-200 bg-white checked:bg-[#5cbf92] accent-[#40a377]" />
                    <span className="font-medium text-gray-700">Part {part}</span>
                  </label>
                ))}
                <label className="flex items-center space-x-3 glass bg-gradient-to-br from-[#6bce9f]/10 to-[#40a377]/10 p-4 rounded-xl cursor-pointer hover:from-[#6bce9f]/20 transition-colors border border-[#5cbf92]/30">
                  <input type="checkbox" className="w-5 h-5 rounded border-gray-200 bg-white checked:bg-[#5cbf92] accent-[#40a377]" defaultChecked />
                  <span className="font-bold text-[#40a377]">AI Recommended</span>
                </label>
              </div>
              <button className="bg-gradient-to-r from-[#6bce9f] to-[#40a377] hover:from-[#7ee0b1] hover:to-[#4db386] text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:scale-105 transition-all w-1/2 min-w-[200px]">
                Start Practice
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Learning;
