import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, HelpCircle, ChevronRight } from 'lucide-react';

const mockQuestionsPart6 = [
  {
    passageId: 1,
    title: 'Questions 144-146 refer to the following e-mail.',
    content: (
      <div className="space-y-4 text-gray-800 leading-relaxed">
        <div><strong>To:</strong> all kitchen staff and Harmon employees,</div>
        <p>
          From Sunday, March 23 to Thursday, March 27, the employee cafeteria kitchens will undergo renovations as new appliances and equipment ____(143) to replace the old ones. ____(144). Instead, the convenience shops will carry more sandwiches, prepared lunch boxes, and snacks for the employees during this time. The renovations will increase the number of sinks, ovens, and stove tops so that a larger volume of meals can be provided ____(145) the lunch and dinner rushes. We apologize for the inconvenience but we hope that the changes will ____(146) the services in the cafeteria.
        </p>
      </div>
    ),
    questions: [
      {
        id: 144,
        options: [
          'A. This will take a lot of work.',
          'B. As a result, the convenience shops will be closed.',
          'C. Because of this, hot meals will not be available for the patrons.',
          'D. There will be noise and chaos as a result.'
        ]
      },
      {
        id: 145,
        options: [
          'A. before',
          'B. after',
          'C. during',
          'D. within'
        ]
      },
      {
        id: 146,
        options: [
          'A. develop',
          'B. improve',
          'C. rectify',
          'D. recover'
        ]
      }
    ]
  }
];

const mockQuestionsPart7 = [
  {
    passageId: 2,
    title: 'Questions 147-149 refer to the following e-mail.',
    content: (
      <div className="space-y-4 text-gray-800 leading-relaxed">
        <div>
          <strong>To:</strong> employees@simnetsolutions.com<br />
          <strong>From:</strong> management@simnetsolutions.com<br />
          <strong>Subject:</strong> Seminar Opportunity<br />
          <strong>Date:</strong> February 5
        </div>
        <p>Dear Female Employees,</p>
        <p>
          Only one week remains until registration will be closed for the Women's Leadership Seminar. This seminar is offered free of charge to all of our female employees at Simnet Solutions. To accommodate our female employees' busy schedules, identical seminars will be held on two different dates—February 21 and February 23. In order to register for this specially designed seminar, you must e-mail James Taylor in human resources by 5:00 PM. on February 12. This seminar will teach our female employees about how to communicate with confidence and credibility in the workplace.
        </p>
        <p>The Simnet Solutions Management Team</p>
      </div>
    ),
    questions: [
      {
        id: 147,
        text: 'What is indicated about the seminar?',
        options: [
          'A. It will feature speaker James Taylor.',
          'B. It is held annually.',
          'C. Its fee is more expensive than the last one.',
          'D. It is designed for women.'
        ]
      },
      {
        id: 148,
        text: 'When will the free registration offer end?',
        options: [
          'A. On February 5',
          'B. On February 12',
          'C. On February 21',
          'D. On February 23'
        ]
      },
      {
        id: 149,
        text: 'Where most likely is Nancy?',
        options: [
          'A. At a conference room',
          'B. At the IT department',
          'C. At her desk',
          'D. In the supply room'
        ]
      }
    ]
  }
];

const PracticeTest = () => {
  const navigate = useNavigate();
  const [activePart, setActivePart] = useState('Part 6');
  const [highlightEnabled, setHighlightEnabled] = useState(true);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleSelectAnswer = (qId: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: String.fromCharCode(65 + optionIndex) }));
  };

  const isAnswered = (qId: number) => answers.hasOwnProperty(qId);

  const currentMockData = activePart === 'Part 6' ? mockQuestionsPart6 : mockQuestionsPart7;

  return (
    <div className="min-h-screen bg-[#f4fdf8] flex flex-col font-sans">
      {/* Top Header */}
      <header className="h-[64px] bg-white border-b border-gray-200 px-6 flex items-center justify-center sticky top-0 z-50">
        <div className="flex items-center gap-4 relative w-full max-w-[1500px]">
          <h1 className="text-[20px] font-extrabold text-gray-900 tracking-tight mx-auto">New Economy TOEIC Test 1</h1>
          <button 
            onClick={() => navigate('/learning')}
            className="absolute right-0 px-4 py-1.5 rounded-md border border-gray-300 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Thoát
          </button>
        </div>
      </header>

      <div className="flex-1 w-full max-w-[1500px] mx-auto p-4 md:p-6 flex flex-col lg:flex-row gap-6 items-start">
        
        {/* Main Content Area */}
        <div className="flex-1 w-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
          
          {/* Main Controls (Tabs, Toggle) */}
          <div className="p-6 border-b border-gray-100 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              {/* Fake Toggle Switch */}
              <button 
                onClick={() => setHighlightEnabled(!highlightEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${highlightEnabled ? 'bg-[#40a377]' : 'bg-gray-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${highlightEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
              <span className="text-sm font-semibold text-gray-700 italic flex items-center gap-1.5">
                Highlight nội dung <HelpCircle className="w-4 h-4 text-gray-400" />
              </span>
            </div>

            <div className="flex gap-3">
              {['Part 6', 'Part 7'].map((part) => (
                <button
                  key={part}
                  onClick={() => setActivePart(part)}
                  className={`px-5 py-1.5 rounded-md text-sm font-semibold transition-all ${
                    activePart === part 
                      ? 'bg-[#ebf7f1] text-[#40a377]' 
                      : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {part}
                </button>
              ))}
            </div>
          </div>

          {/* Reading & Questions Area */}
          <div className="flex flex-col p-6 gap-8 overflow-y-auto">
            {currentMockData.map((section, index) => (
              <div key={index} className="grid grid-cols-1 xl:grid-cols-2 gap-8 border-b border-gray-100 pb-12 last:border-0">
                
                {/* Left: Reading Passage */}
                <div className="bg-[#f9fafb] p-6 text-[15px] rounded-lg h-fit sticky top-6">
                  {section.content}
                </div>

                {/* Right: Questions */}
                <div className="flex flex-col gap-10">
                  {section.questions.map((q) => (
                    <div key={q.id} className="flex gap-4">
                      {/* Question Number Badge */}
                      <div className="flex-shrink-0">
                        <div className="w-[34px] h-[34px] rounded-md bg-[#ebf7f1] text-[#40a377] font-bold text-sm flex items-center justify-center">
                          {q.id}
                        </div>
                      </div>
                      
                      {/* Question Content & Options */}
                      <div className="flex-1 pt-1.5">
                        {q.text && <p className="text-gray-900 font-medium mb-4">{q.text}</p>}
                        <div className="flex flex-col gap-3">
                          {q.options.map((opt, optIndex) => (
                            <label key={optIndex} className="flex items-start gap-3 cursor-pointer group">
                              <input 
                                type="radio" 
                                name={`question-${q.id}`}
                                className="mt-1 w-4 h-4 text-[#40a377] border-gray-300 focus:ring-[#40a377]"
                                onChange={() => handleSelectAnswer(q.id, optIndex)}
                                checked={answers[q.id] === String.fromCharCode(65 + optIndex)}
                              />
                              <span className="text-gray-700 leading-relaxed group-hover:text-gray-900">{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Next Part Button */}
            <div className="mt-4 flex justify-end">
              <button 
                onClick={() => setActivePart('Part 7')}
                className="flex items-center gap-1 text-[#40a377] font-bold hover:text-[#2d815d] transition-colors"
              >
                TIẾP THEO <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Sidebar Tracker */}
        <div className="w-full lg:w-[320px] bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col sticky top-20 flex-shrink-0">
          <div className="text-gray-500 font-medium text-sm mb-1">Thời gian làm bài:</div>
          <div className="text-[32px] font-bold text-gray-900 font-mono mb-6">00:23</div>

          <button className="w-full py-3 border border-[#40a377] text-[#40a377] font-bold rounded-md hover:bg-[#ebf7f1] transition-colors mb-4">
            NỘP BÀI
          </button>

          <button className="text-red-500 font-medium text-sm flex items-center gap-1 mb-4 italic hover:underline">
            Khôi phục/lưu bài làm <ChevronRight className="w-4 h-4" />
          </button>

          <p className="text-[#f59e0b] text-[13px] font-medium leading-relaxed italic mb-6">
            Chú ý: bạn có thể click vào số thứ tự câu hỏi trong bài để đánh dấu review
          </p>

          <div className="flex flex-col gap-6 overflow-y-auto max-h-[calc(100vh-380px)] pr-2">
            
            {/* Part 6 Grid */}
            <div>
              <h3 className="font-bold text-gray-900 mb-3">Part 6</h3>
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 16 }, (_, i) => 131 + i).map(num => (
                  <button 
                    key={num} 
                    className={`w-9 h-9 border rounded-md flex items-center justify-center text-[13px] font-medium transition-colors ${
                      isAnswered(num) 
                        ? 'bg-[#40a377] text-white border-[#40a377]' 
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            {/* Part 7 Grid */}
            <div>
              <h3 className="font-bold text-gray-900 mb-3">Part 7</h3>
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 54 }, (_, i) => 147 + i).map(num => (
                  <button 
                    key={num} 
                    className={`w-9 h-9 border rounded-md flex items-center justify-center text-[13px] font-medium transition-colors ${
                      isAnswered(num) 
                        ? 'bg-[#40a377] text-white border-[#40a377]' 
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default PracticeTest;