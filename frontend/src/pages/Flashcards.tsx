import React, { useState, useEffect } from 'react';
import { RefreshCw, Shuffle, ChevronLeft, ChevronRight, Check, X, Trophy } from 'lucide-react';

interface Flashcard {
    id: number;
    type: string;
    text: string;
    hint: string;
    answer: string;
    phonetic?: string;
    example?: string;
}

const MOCK_CARDS: Flashcard[] = [
    { 
        id: 1, type: 'Business & Office', text: 'Cung cấp chỗ cho ai, điều tiết', 
        answer: 'Accommodate', phonetic: '/əˈkɒmədeɪt/', 
        example: 'The meeting room can accommodate 50 people.',
        hint: 'Chạm để lật thẻ' 
    },
    { 
        id: 2, type: 'Business & Office', text: 'Hợp đồng, giao kèo', 
        answer: 'Contract', phonetic: '/ˈkɒntrækt/', 
        example: 'We signed a new contract yesterday.',
        hint: 'Chạm để lật thẻ' 
    },
    { 
        id: 3, type: 'Business & Office', text: 'Sự đàm phán, thương lượng', 
        answer: 'Negotiation', phonetic: '/nɪˌɡəʊʃiˈeɪʃn/', 
        example: 'The contract is under negotiation.',
        hint: 'Chạm để lật thẻ' 
    },
    { 
        id: 4, type: 'Business & Office', text: 'Bắt buộc, ép buộc', 
        answer: 'Obligate', phonetic: '/ˈɒblɪɡeɪt/', 
        example: 'Contractors are obligated to follow the rules.',
        hint: 'Chạm để lật thẻ' 
    },
    { 
        id: 5, type: 'Business & Office', text: 'Sự sắp xếp, sự thu xếp', 
        answer: 'Arrangement', phonetic: '/əˈreɪndʒmənt/', 
        example: 'We made an arrangement to meet at 10 AM.',
        hint: 'Chạm để lật thẻ' 
    },
];

const Flashcards = () => {
    const [cards, setCards] = useState<Flashcard[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [userInput, setUserInput] = useState('');
    const [answerStatus, setAnswerStatus] = useState<'correct' | 'incorrect' | null>(null);
    const [isFlipped, setIsFlipped] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [correctCards, setCorrectCards] = useState<Set<number>>(new Set());
    const [wrongCards, setWrongCards] = useState<Set<number>>(new Set());

    useEffect(() => {
        // Giả lập API call
        const fetchCards = async () => {
            setIsLoading(true);
            setTimeout(() => {
                setCards([...MOCK_CARDS]);
                setIsLoading(false);
            }, 500);
        };
        fetchCards();
    }, []);

    const totalCards = cards.length;
    const currentCard = cards[currentIndex];

    const handleNext = () => {
        if (currentIndex < totalCards - 1) {
            setCurrentIndex(prev => prev + 1);
            setUserInput('');
            setIsFlipped(false);
            setAnswerStatus(null);
        } else {
            setShowResult(true);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
            setUserInput('');
            setIsFlipped(false);
            setAnswerStatus(null);
        }
    };

    const handleCheckAnswer = () => {
        if (!userInput.trim() || !currentCard) return;

        const normalizedInput = userInput.trim().toLowerCase();
        const normalizedAnswer = currentCard.answer.toLowerCase();

        if (normalizedInput === normalizedAnswer || normalizedInput.includes(normalizedAnswer)) {
            setAnswerStatus('correct');
            setCorrectCards(prev => new Set([...prev, currentIndex]));
            setWrongCards(prev => { const next = new Set(prev); next.delete(currentIndex); return next; });
            
            // Tự động lật mặt thẻ nếu trả lời đúng
            setIsFlipped(true); 
        } else {
            if (!correctCards.has(currentIndex)) {
                setWrongCards(prev => new Set([...prev, currentIndex]));
            }
            setAnswerStatus('incorrect');
        }
    };

    const handleShuffle = () => {
        const shuffled = [...cards].sort(() => Math.random() - 0.5);
        setCards(shuffled);
        setCurrentIndex(0);
        setUserInput('');
        setIsFlipped(false);
        setAnswerStatus(null);
        setCorrectCards(new Set());
        setWrongCards(new Set());
    };

    const resetSession = () => {
        setCurrentIndex(0);
        setUserInput('');
        setIsFlipped(false);
        setAnswerStatus(null);
        setCorrectCards(new Set());
        setWrongCards(new Set());
        setShowResult(false);
    };

    if (isLoading) {
        return (
            <div className="flex-1 flex items-center justify-center p-8 h-[70vh]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-[#5cbf92] border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-500 font-medium animate-pulse">Đang tải thẻ học...</p>
                </div>
            </div>
        );
    }

    if (cards.length === 0) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center p-8 h-[70vh]">
                <p className="text-gray-500 mb-4">Chưa có thẻ nào trong chủ đề này.</p>
                <button onClick={resetSession} className="text-[#5cbf92] hover:text-[#40a377] font-medium underline">
                    Tải lại thẻ
                </button>
            </div>
        );
    }

    if (showResult) {
        const percentage = totalCards > 0 ? Math.round((correctCards.size / totalCards) * 100) : 0;
        const radius = 58;
        const strokeWidth = 14;
        const circumference = 2 * Math.PI * radius;
        const correctDash = totalCards > 0 ? (correctCards.size / totalCards) * circumference : 0;
        const wrongDash = totalCards > 0 ? (wrongCards.size / totalCards) * circumference : 0;
        const notAttempted = totalCards - correctCards.size - wrongCards.size;
        
        return (
            <div className="flex-1 p-8">
                <div className="max-w-3xl mx-auto space-y-6">
                    <div className="bg-white/80 backdrop-blur-xl border border-white/80 rounded-3xl shadow-xl p-10 flex flex-col items-center">
                        <div className="bg-gradient-to-br from-[#6bce9f]/20 to-[#40a377]/10 w-24 h-24 rounded-full flex items-center justify-center mb-8 border-4 border-white shadow-lg">
                            <Trophy className="w-12 h-12 text-[#5cbf92]" />
                        </div>
                        
                        <h2 className="text-2xl font-bold text-gray-800 mb-10">Kết quả ôn luyện</h2>
                        
                        <div className="flex flex-wrap items-center justify-center gap-12 w-full mb-10">
                            {/* SVG Chart */}
                            <div className="relative flex-shrink-0">
                                <svg width="160" height="160" viewBox="0 0 148 148">
                                    <circle cx="74" cy="74" r={radius} fill="none" stroke="#f1f5f9" strokeWidth={strokeWidth} />
                                    {wrongCards.size > 0 && (
                                        <circle
                                            cx="74" cy="74" r={radius} fill="none"
                                            stroke="#f87171" strokeWidth={strokeWidth}
                                            strokeDasharray={`${wrongDash} ${circumference}`}
                                            strokeDashoffset={-correctDash}
                                            strokeLinecap="round"
                                            transform="rotate(-90 74 74)"
                                        />
                                    )}
                                    {correctCards.size > 0 && (
                                        <circle
                                            cx="74" cy="74" r={radius} fill="none"
                                            stroke="#5cbf92" strokeWidth={strokeWidth}
                                            strokeDasharray={`${correctDash} ${circumference}`}
                                            strokeDashoffset={0}
                                            strokeLinecap="round"
                                            transform="rotate(-90 74 74)"
                                        />
                                    )}
                                    <text x="74" y="80" textAnchor="middle" dominantBaseline="middle" fontSize="26" fontWeight="bold" fill="#1f2937">
                                        {percentage}%
                                    </text>
                                </svg>
                            </div>
                            
                            {/* Text stats */}
                            <div className="flex flex-col gap-6">
                                <div className="flex items-center gap-4">
                                    <span className="w-10 h-10 rounded-xl border-2 border-[#5cbf92] text-[#5cbf92] bg-[#5cbf92]/10 font-bold flex items-center justify-center text-sm shadow-sm">{correctCards.size}</span>
                                    <span className="text-[#40a377] font-semibold text-[17px]">Trả lời chính xác</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-10 h-10 rounded-xl border-2 border-red-400 text-red-500 bg-red-50 font-bold flex items-center justify-center text-sm shadow-sm">{wrongCards.size}</span>
                                    <span className="text-red-500 font-semibold text-[17px]">Trả lời chưa đúng</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="w-10 h-10 rounded-xl border-2 border-gray-300 text-gray-400 bg-gray-50 font-bold flex items-center justify-center text-sm shadow-sm">{notAttempted}</span>
                                    <span className="text-gray-400 font-semibold text-[17px]">Bỏ qua</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex w-full gap-4 max-w-lg">
                            <button
                                onClick={resetSession}
                                className="flex-1 px-6 py-4 bg-white border-2 border-[#5cbf92] text-[#40a377] rounded-2xl hover:bg-[#5cbf92]/5 font-bold transition-all"
                            >
                                Học lại chủ đề
                            </button>
                            <button
                                onClick={resetSession}
                                className="flex-1 px-6 py-4 bg-gradient-to-r from-[#6bce9f] to-[#40a377] hover:from-[#7ee0b1] hover:to-[#4db386] text-white rounded-2xl font-bold shadow-lg shadow-[#5cbf92]/30 transition-all"
                            >
                                Ôn lại thẻ này
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 p-8">
            <div className="max-w-4xl mx-auto flex flex-col items-center">
                {/* Header Title Optional */}
                <div className="mb-6 text-center">
                    <h2 className="text-2xl font-extrabold text-gray-800 mb-2">Luyện từ vựng Flashcard</h2>
                    <p className="text-sm font-medium text-gray-500">Gõ lại từ vựng tiếng Anh tương ứng với nghĩa, hoặc lật thẻ để xem kết quả.</p>
                </div>

                {/* Progress Bar Container */}
                <div className="w-full max-w-2xl mb-8">
                    <div className="flex items-center gap-4">
                        <div className="flex-1 relative h-3 bg-gray-100 rounded-full overflow-visible">
                            {/* Percentage indicator needle */}
                            <div 
                                className="absolute -top-7 -translate-x-1/2 flex flex-col items-center transition-all duration-300"
                                style={{ left: `${Math.max(5, Math.min(95, ((currentIndex + 1) / totalCards) * 100))}%` }}
                            >
                                <div className="bg-gray-800 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-md">
                                    {Math.round(((currentIndex + 1) / totalCards) * 100)}%
                                </div>
                                <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] border-t-gray-800"></div>
                            </div>
                            
                            {/* Fill */}
                            <div 
                                className="h-full bg-gradient-to-r from-[#6bce9f] to-[#40a377] rounded-full transition-all duration-300 shadow-sm"
                                style={{ width: `${((currentIndex + 1) / totalCards) * 100}%` }}
                            ></div>
                        </div>
                        <span className="text-sm font-bold text-gray-500 w-12 text-right">
                            {currentIndex + 1} / {totalCards}
                        </span>
                    </div>
                </div>

                {/* Main Controls - Top */}
                <div className="flex items-center justify-center gap-4 mb-8 w-full">
                    <button
                        onClick={handleShuffle}
                        className="flex items-center gap-2 px-5 py-2.5 bg-white border border-[#E0E0FA] rounded-xl hover:bg-[#5cbf92]/10 hover:border-[#5cbf92] transition-colors shadow-sm text-gray-600 hover:text-[#5cbf92] font-semibold text-sm group"
                    >
                        <Shuffle className="w-4 h-4 group-hover:animate-spin" />
                        Trộn thẻ
                    </button>
                    <button
                        onClick={resetSession}
                        className="flex items-center gap-2 px-5 py-2.5 bg-white border border-[#E0E0FA] rounded-xl hover:bg-[#5cbf92]/10 hover:border-[#5cbf92] transition-colors shadow-sm text-gray-600 hover:text-[#5cbf92] font-semibold text-sm group"
                    >
                         <RefreshCw className="w-4 h-4" />
                        Làm mới
                    </button>
                </div>

                {/* Flashcard Component */}
                {currentCard && (
                    <div className="flex items-center justify-center gap-6 w-full mb-10 relative">
                        {/* Prev Button */}
                        <button
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                            className={`hidden md:flex w-12 h-12 items-center justify-center rounded-full border-2 transition-all ${
                                currentIndex === 0 
                                ? 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed' 
                                : 'border-[#5cbf92] bg-white text-[#5cbf92] hover:bg-[#5cbf92] hover:text-white shadow-md hover:shadow-[#5cbf92]/30 hover:-translate-x-1'
                            }`}
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        {/* Card Box (3D Flip Effect Container) */}
                        <div 
                            className="w-full max-w-[500px] h-[320px] perspective-1000 cursor-pointer group"
                            onClick={() => setIsFlipped(!isFlipped)}
                        >
                            {/* Inner Box doing the flip */}
                            <div className={`relative w-full h-full duration-500 preserve-3d shadow-xl rounded-[28px] ${isFlipped ? 'rotate-y-180' : ''}`}>
                                
                                {/* FRONT SIDE */}
                                <div className="absolute w-full h-full backface-hidden bg-white rounded-[28px] border-2 border-transparent group-hover:border-[#5cbf92]/20 flex flex-col p-8 transition-colors">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-[#5cbf92] font-bold text-xs uppercase tracking-wider px-3 py-1 bg-[#5cbf92]/10 rounded-full">{currentCard.type}</span>
                                    </div>
                                    
                                    <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                                        <p className="text-3xl font-extrabold text-gray-800 leading-tight">
                                            {currentCard.text}
                                        </p>
                                    </div>

                                    <div className="mt-auto pt-6 text-center border-t border-gray-50">
                                        <span className="text-gray-400 text-sm font-medium flex items-center justify-center gap-2">
                                            <RefreshCw className="w-4 h-4 opacity-50" />
                                            {currentCard.hint}
                                        </span>
                                    </div>
                                </div>

                                {/* BACK SIDE */}
                                <div className="absolute w-full h-full backface-hidden rounded-[28px] flex flex-col p-8 rotate-y-180 bg-gradient-to-br from-[#6bce9f] to-[#40a377] text-white shadow-xl shadow-[#5cbf92]/20">
                                    <div className="flex justify-between items-center mb-6 opacity-80">
                                        <span className="font-bold text-xs uppercase tracking-wider px-3 py-1 bg-white/20 rounded-full">Từ vựng tiếng Anh</span>
                                    </div>
                                    
                                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                                        <h3 className="text-4xl font-extrabold mb-3 drop-shadow-sm">{currentCard.answer}</h3>
                                        {currentCard.phonetic && (
                                            <p className="text-white/80 font-medium text-lg font-mono mb-4">{currentCard.phonetic}</p>
                                        )}
                                        {currentCard.example && (
                                            <div className="bg-black/10 px-5 py-3 rounded-xl max-w-[90%] text-sm font-medium mt-2 leading-relaxed">
                                                "{currentCard.example}"
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-auto pt-6 text-center border-t border-white/10">
                                        <span className="text-white/70 text-sm font-medium">Chạm lại để úp thẻ</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Next Button */}
                        <button
                            onClick={handleNext}
                            className={`hidden md:flex w-12 h-12 items-center justify-center rounded-full border-2 transition-all ${
                                'border-[#5cbf92] bg-white text-[#5cbf92] hover:bg-[#5cbf92] hover:text-white shadow-md hover:shadow-[#5cbf92]/30 hover:translate-x-1'
                            }`}
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                )}

                {/* Input Area */}
                <div className="w-full max-w-[500px]">
                    <div className="bg-white p-2 rounded-2xl border-2 border-gray-100 focus-within:border-[#5cbf92] focus-within:shadow-md focus-within:shadow-[#5cbf92]/20 transition-all flex items-center">
                        <input
                            type="text"
                            value={userInput}
                            onChange={(e) => {
                                setUserInput(e.target.value);
                                setAnswerStatus(null);
                            }}
                            onKeyDown={(e) => e.key === 'Enter' && handleCheckAnswer()}
                            placeholder="Gõ thử từ vựng tiếng Anh..."
                            className="flex-1 bg-transparent px-5 py-3 text-gray-800 placeholder-gray-400 focus:outline-none font-medium"
                        />
                        <button
                            onClick={handleCheckAnswer}
                            className="bg-[#5cbf92] hover:bg-[#4dd39d] text-white font-bold px-6 py-3 rounded-xl transition-all shadow-sm"
                        >
                            Kiểm tra
                        </button>
                    </div>

                    {/* Mobile Prev/Next Nav - visible only on small screens */}
                    <div className="flex items-center justify-center gap-4 mt-6 md:hidden">
                        <button
                            onClick={handlePrev}
                            disabled={currentIndex === 0}
                            className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 disabled:opacity-50"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <span className="text-gray-500 font-medium">Tiếp tục</span>
                        <button
                            onClick={handleNext}
                            className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 text-gray-600"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Feedback Status */}
                    <div className="h-10 mt-4 flex items-center justify-center w-full">
                        {answerStatus && (
                            <div className={`py-2 px-5 rounded-xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 ${answerStatus === 'correct'
                                ? 'bg-green-100 text-green-800 font-bold border border-green-200'
                                : 'bg-red-100 text-red-800 font-bold border border-red-200'
                                }`}>
                                {answerStatus === 'correct' ? (
                                    <>
                                        <Check className="w-5 h-5" />
                                        <span>Tuyệt vời! Chính xác.</span>
                                    </>
                                ) : (
                                    <>
                                        <X className="w-5 h-5" />
                                        <span>Chưa chính xác. Đáp án: <span className="underline decoration-2">{currentCard?.answer}</span></span>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Flashcards;