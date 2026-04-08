import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Trophy } from 'lucide-react';

const UserIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M19.9502 17C19.9502 19.7313 17.7313 21.5 15.5498 21.5H8.9502C6.7687 21.5 4.5 19.7313 4.5 17.5498C4.5001 14.4848 6.4848 12.0001 9.5498 12H14.9502C18.0152 12.0001 19.9999 14.4848 19.9502 17Z" stroke="#84888B" strokeWidth="1.5" />
        <circle cx="12" cy="6.75" r="4" stroke="#84888B" strokeWidth="1.5" />
    </svg>
);

const CalendarIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#84888B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
);

const CompleteProfile = () => {
    const { targetScore, setTargetScore, fullName, setFullName } = useUser();
    
    // Local state for the form so we only commit changes on Save
    const [localFullName, setLocalFullName] = useState(fullName);
    const [localTargetScore, setLocalTargetScore] = useState(targetScore);
    const [birthDate, setBirthDate] = useState('1998-01-01');
    const [gender, setGender] = useState('MALE');

    const [isLoading, setIsLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false); 

    const navigate = useNavigate();

    // Reset local state if context changes externally
    useEffect(() => {
        setLocalFullName(fullName);
        setLocalTargetScore(targetScore);
    }, [fullName, targetScore]);

    const handleAction = async (e: React.FormEvent) => {
        e.preventDefault();

        // If viewing, switch to edit mode
        if (!isEditing) {
            setIsEditing(true);
            return;
        }

        // If editing, submit data
        setIsLoading(true);
        try {
            await new Promise((resolve) => setTimeout(resolve, 800));
            // on success: update context state
            setFullName(localFullName);
            setTargetScore(localTargetScore);
            setIsEditing(false);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] w-full flex items-center justify-center p-8 relative">
            {/* Profile Card */}
            <div className="w-full max-w-[900px] h-full min-h-[600px] bg-white/70 backdrop-blur-xl border border-white/80 rounded-[23px] shadow-xl p-12 flex flex-col">
                {/* Content */}
                <div className="flex-1 flex flex-col items-center justify-center">
                    <div className="max-w-[500px] w-full">
                        {/* Title */}
                        <h1 className="text-[36px] font-bold text-[#5cbf92] text-center mb-8">
                            {isEditing ? 'Cập nhật hồ sơ' : 'Hồ sơ của bạn'}
                        </h1>

                        {/* Profile Form */}
                        <form onSubmit={handleAction} className="space-y-6 w-full">
                            {/* Full Name Input */}
                            <div className="relative">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2">
                                    <UserIcon />
                                </div>
                                <input
                                    type="text"
                                    value={localFullName}
                                    onChange={(e) => setLocalFullName(e.target.value)}
                                    placeholder="Họ và tên"
                                    required
                                    disabled={!isEditing}
                                    className={`w-full pl-14 pr-5 py-3.5 bg-white border rounded-full text-gray-700 text-sm placeholder-[#84888B] focus:outline-none transition-all
                                        ${isEditing ? 'border-[#E0E0FA] focus:border-[#5cbf92] focus:ring-1 focus:ring-[#5cbf92]' : 'border-transparent bg-gray-50 text-gray-900 font-medium opacity-80'}
                                    `}
                                />
                            </div>

                            {/* Birth Date Input */}
                            <div className="relative">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2">
                                    <CalendarIcon />
                                </div>
                                <input
                                    type="date"
                                    value={birthDate}
                                    onChange={(e) => setBirthDate(e.target.value)}
                                    placeholder="Ngày tháng năm sinh"
                                    disabled={!isEditing}
                                    className={`w-full pl-14 pr-5 py-3.5 bg-white border rounded-full text-gray-700 text-sm placeholder-[#84888B] focus:outline-none transition-all
                                        ${isEditing ? 'border-[#E0E0FA] focus:border-[#5cbf92] focus:ring-1 focus:ring-[#5cbf92]' : 'border-transparent bg-gray-50 text-gray-900 font-medium opacity-80'}
                                    `}
                                />
                            </div>

                            {/* Gender Select */}
                            <div className="relative">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2">
                                    <UserIcon />
                                </div>
                                <select
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value)}
                                    disabled={!isEditing}
                                    className={`w-full pl-14 pr-5 py-3.5 bg-white border rounded-full text-gray-700 text-sm focus:outline-none transition-all appearance-none
                                         ${isEditing ? 'border-[#E0E0FA] focus:border-[#5cbf92] focus:ring-1 focus:ring-[#5cbf92] cursor-pointer' : 'border-transparent bg-gray-50 text-gray-900 font-medium cursor-default opacity-80'}
                                    `}
                                >
                                    <option value="MALE">Nam</option>
                                    <option value="FEMALE">Nữ</option>
                                    <option value="OTHER">Khác</option>
                                </select>
                            </div>

                            {/* Target Score Select */}
                            <div className="relative">
                                <div className="absolute left-5 top-1/2 -translate-y-1/2">
                                    <Trophy size={20} className="text-[#84888B]" />
                                </div>
                                <select
                                    value={localTargetScore}
                                    onChange={(e) => setLocalTargetScore(e.target.value)}
                                    disabled={!isEditing}
                                    className={`w-full pl-14 pr-5 py-3.5 bg-white border rounded-full text-gray-700 text-sm focus:outline-none transition-all appearance-none cursor-pointer
                                         ${isEditing ? 'border-[#E0E0FA] focus:border-[#5cbf92] focus:ring-1 focus:ring-[#5cbf92]' : 'border-transparent bg-gray-50 text-gray-900 font-medium opacity-80 cursor-default'}
                                    `}
                                >
                                    <option value="">Mục tiêu điểm (Tuỳ chọn)</option>
                                    <option value="300">Toeic 300+</option>
                                    <option value="450">Toeic 450+</option>
                                    <option value="600">Toeic 600+</option>
                                    <option value="750">Toeic 750+</option>
                                    <option value="900">Toeic 900+</option>
                                </select>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Action Button */}
                <div className="flex justify-end pt-10">
                    <button
                        onClick={handleAction}
                        disabled={isLoading}
                        className={`font-bold py-3.5 px-10 rounded-full transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-70 text-sm
                            ${isEditing 
                                ? 'bg-gradient-to-r from-[#6bce9f] to-[#40a377] hover:from-[#7ee0b1] hover:to-[#4db386] text-white shadow-[#5cbf92]/30' 
                                : 'bg-white border-2 border-[#5cbf92] text-[#40a377] hover:bg-[#5cbf92]/5'
                            }
                        `}
                    >
                        {isLoading ? 'Đang lưu...' : isEditing ? 'Hoàn tất' : 'Cập nhật'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CompleteProfile;
