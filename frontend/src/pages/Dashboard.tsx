import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { BookOpen, Target, Zap } from 'lucide-react';

const radarData = [
  { subject: 'Part 1', A: 90, fullMark: 100 },
  { subject: 'Part 2', A: 75, fullMark: 100 },
  { subject: 'Part 3', A: 60, fullMark: 100 },
  { subject: 'Part 4', A: 85, fullMark: 100 },
  { subject: 'Part 5', A: 70, fullMark: 100 },
  { subject: 'Part 6', A: 65, fullMark: 100 },
  { subject: 'Part 7', A: 80, fullMark: 100 },
];

const lineData = [
  { name: 'Test 1', score: 450 },
  { name: 'Test 2', score: 520 },
  { name: 'Test 3', score: 680 },
  { name: 'Test 4', score: 710 },
  { name: 'Test 5', score: 850 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold mb-6">Your Progress Overview</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 hover:cursor-default">
        {/* Radar Chart */}
        <div className="glass-card flex flex-col items-center justify-center">
          <h2 className="text-xl font-semibold mb-4">Skill Assessment by Part</h2>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#9ca3af" opacity={0.3} />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#4b5563', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="Accuracy" dataKey="A" stroke="#5cbf92" fill="#5cbf92" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Progress Chart */}
        <div className="glass-card">
          <h2 className="text-xl font-semibold mb-4">Score History</h2>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#9ca3af" opacity={0.2} />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" domain={[0, 990]} />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="score" stroke="#5cbf92" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <h2 className="text-2xl font-bold mt-10 mb-6 shadow-sm">AI Recommendations for You</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card flex items-start space-x-4">
          <BookOpen className="w-10 h-10 text-gray-800" />
          <div>
            <h3 className="font-semibold text-lg">Weak Grammar</h3>
            <p className="text-sm text-gray-500 mt-1 mt-1">Present Perfect Tense</p>
            <button className="mt-3 px-4 py-2 bg-white/60 hover:bg-gray-100 rounded-xl text-sm font-medium transition-colors">Study Now</button>
          </div>
        </div>
        
        <div className="glass-card flex items-start space-x-4">
          <Zap className="w-10 h-10 text-gray-800" />
          <div>
            <h3 className="font-semibold text-lg">Vocab Suggestion</h3>
            <p className="text-sm text-gray-500 mt-1 mt-1">Business & Meetings</p>
            <button className="mt-3 px-4 py-2 bg-white/60 hover:bg-gray-100 rounded-xl text-sm font-medium transition-colors">Review Flashcards</button>
          </div>
        </div>

        <div className="glass-card flex items-start space-x-4">
          <Target className="w-10 h-10 text-gray-800" />
          <div>
            <h3 className="font-semibold text-lg">Next Goal</h3>
            <p className="text-sm text-gray-500 mt-1 mt-1">Focus on Part 3 (Listening)</p>
            <button className="mt-3 px-4 py-2 bg-white/60 hover:bg-gray-100 rounded-xl text-sm font-medium transition-colors">Practice Part 3</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
