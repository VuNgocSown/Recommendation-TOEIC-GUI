import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < 10) {
      setStep(step + 1);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="glass-card w-full max-w-2xl text-center p-12 relative overflow-hidden">
        {/* Background glow decoration */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-r from-[#6bce9f] to-[#40a377] hover:from-[#7ee0b1] hover:to-[#4db386] rounded-full blur-3xl opacity-20 -z-10 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl opacity-20 -z-10 animate-pulse delay-1000"></div>

        <h1 className="text-3xl font-bold mb-4">Diagnostic Test</h1>
        <p className="text-gray-500 mb-8">Question {step} of 10</p>
        
        <div className="glass bg-white/40 p-6 rounded-xl mb-8 border border-gray-200 text-left">
          {step <= 5 ? (
            <div className="mb-4">
              <div className="h-12 w-full bg-white/60 rounded-lg flex items-center px-4 mb-4">
                <span className="text-sm">🎧 Playing audio...</span>
              </div>
              <p className="font-medium text-lg mb-2">Listen to the audio and select the best response.</p>
            </div>
          ) : (
            <p className="font-medium text-lg mb-4">
              The company has decided to _______ its budget for research and development.
            </p>
          )}

          <div className="space-y-3 mt-6">
            {['A. expansion', 'B. expending', 'C. expand', 'D. expanded'].map((option, idx) => (
              <button 
                key={idx} 
                className="w-full text-left p-4 rounded-xl bg-white/50 hover:bg-white/60 transition-all border border-transparent hover:border-gray-200 text-lg"
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <button 
          onClick={handleNext} 
          className="bg-white text-[#48af81] px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all w-1/2"
        >
          {step === 10 ? 'Finish Test' : 'Next Question'}
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
