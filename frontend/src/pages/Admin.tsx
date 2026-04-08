import React, { useState } from 'react';
import { PlusCircle, Search, Edit2, Trash2 } from 'lucide-react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('lessons');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button className="flex items-center gap-2 bg-white text-[#48af81] px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
          <PlusCircle className="w-5 h-5" />
          Add New
        </button>
      </div>

      <div className="flex gap-4 border-b border-gray-200 pb-4 mb-6">
        <button onClick={() => setActiveTab('lessons')} className={`px-4 py-2 font-bold ${activeTab === 'lessons' ? 'text-gray-800 border-b-2 border-gray-300' : 'text-gray-400 hover:text-gray-800'}`}>Lessons</button>
        <button onClick={() => setActiveTab('questions')} className={`px-4 py-2 font-bold ${activeTab === 'questions' ? 'text-gray-800 border-b-2 border-gray-300' : 'text-gray-400 hover:text-gray-800'}`}>Questions</button>
        <button onClick={() => setActiveTab('vocab')} className={`px-4 py-2 font-bold ${activeTab === 'vocab' ? 'text-gray-800 border-b-2 border-gray-300' : 'text-gray-400 hover:text-gray-800'}`}>Vocabulary</button>
        <button onClick={() => setActiveTab('users')} className={`px-4 py-2 font-bold ${activeTab === 'users' ? 'text-gray-800 border-b-2 border-gray-300' : 'text-gray-400 hover:text-gray-800'}`}>Users</button>
      </div>

      <div className="glass-card mb-6">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-3.5 text-gray-400" />
          <input 
            type="text" 
            placeholder={`Search ${activeTab}...`} 
            className="w-full bg-white/50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-gray-800 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white focus:bg-white/60 transition-all font-medium"
          />
        </div>
      </div>

      <div className="glass-card bg-white/60 p-0 overflow-hidden backdrop-blur-3xl rounded-2xl border border-gray-200 shadow-2xl">
        <table className="w-full text-left">
          <thead className="bg-white/50 text-gray-500 font-semibold p-4">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Title / Content</th>
              <th className="p-4">Category</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[1, 2, 3, 4, 5].map((item) => (
              <tr key={item} className="hover:bg-white/40 transition-colors">
                <td className="p-4 font-mono text-gray-400">#{item}040</td>
                <td className="p-4 font-medium">Present Perfect vs Simple Past</td>
                <td className="p-4"><span className="bg-purple-500/50 text-purple-100 text-xs px-3 py-1 rounded-full font-bold">Grammar</span></td>
                <td className="p-4 text-right space-x-3">
                  <button className="p-2 hover:bg-blue-500/20 hover:text-blue-300 rounded-lg transition-colors inline-block text-gray-500">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-colors inline-block text-gray-500">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;
