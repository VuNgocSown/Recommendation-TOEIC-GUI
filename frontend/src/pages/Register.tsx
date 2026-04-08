import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const UserIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M19.9502 17C19.9502 19.7313 17.7313 21.5 15.5498 21.5H8.9502C6.7687 21.5 4.5 19.7313 4.5 17.5498C4.5001 14.4848 6.4848 12.0001 9.5498 12H14.9502C18.0152 12.0001 19.9999 14.4848 19.9502 17Z" stroke="#84888B" strokeWidth="1.5" />
        <circle cx="12" cy="6.75" r="4" stroke="#84888B" strokeWidth="1.5" />
    </svg>
);

const EmailIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#84888B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 6L12 13L2 6" />
    </svg>
);

const LockIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#84888B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
);

const EyeIcon = ({ visible }: { visible: boolean }) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#84888B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {visible ? (
            <>
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
            </>
        ) : (
            <>
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
            </>
        )}
    </svg>
);

export const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Mật khẩu xác nhận không khớp');
            return;
        }

        setIsLoading(true);
        try {
            // Mock API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            // Navigate to login after successful registration
            navigate('/login');
        } catch (err: any) {
            setError('Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#f4fdf8] via-[#e8f9f0] to-[#cbf1dc] p-4 text-gray-800">
            <div className="w-full max-w-[620px] bg-white/70 backdrop-blur-xl border border-white/80 rounded-3xl shadow-xl px-10 md:px-16 py-10 transition-all">
                <h1 className="text-[38px] font-bold text-[#5cbf92] text-center mb-2">Đăng ký</h1>
                <p className="text-gray-500 text-center text-sm leading-relaxed mb-6">
                    Vui lòng nhập đầy đủ thông tin theo như yêu cầu dưới đây
                </p>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm text-center mb-4 border border-red-100">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <div className="absolute left-5 top-1/2 -translate-y-1/2">
                            <UserIcon />
                        </div>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Nhập tên tài khoản tại đây"
                            required
                            className="w-full pl-14 pr-5 py-3.5 bg-white border border-[#E0E0FA] rounded-full text-gray-700 text-sm placeholder-[#84888B] focus:outline-none focus:border-[#5cbf92] focus:ring-1 focus:ring-[#5cbf92] transition-all"
                        />
                    </div>

                    <div className="relative">
                        <div className="absolute left-5 top-1/2 -translate-y-1/2">
                            <EmailIcon />
                        </div>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Nhập địa chỉ email của bạn tại đây"
                            required
                            className="w-full pl-14 pr-5 py-3.5 bg-white border border-[#E0E0FA] rounded-full text-gray-700 text-sm placeholder-[#84888B] focus:outline-none focus:border-[#5cbf92] focus:ring-1 focus:ring-[#5cbf92] transition-all"
                        />
                    </div>

                    <div className="relative">
                        <div className="absolute left-5 top-1/2 -translate-y-1/2">
                            <LockIcon />
                        </div>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Nhập mật khẩu tại đây"
                            required
                            className="w-full pl-14 pr-14 py-3.5 bg-white border border-[#E0E0FA] rounded-full text-gray-700 text-sm placeholder-[#84888B] focus:outline-none focus:border-[#5cbf92] focus:ring-1 focus:ring-[#5cbf92] transition-all"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-5 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <EyeIcon visible={showPassword} />
                        </button>
                    </div>

                    <div className="relative">
                        <div className="absolute left-5 top-1/2 -translate-y-1/2">
                            <LockIcon />
                        </div>
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Nhập lại mật khẩu của bạn"
                            required
                            className="w-full pl-14 pr-14 py-3.5 bg-white border border-[#E0E0FA] rounded-full text-gray-700 text-sm placeholder-[#84888B] focus:outline-none focus:border-[#5cbf92] focus:ring-1 focus:ring-[#5cbf92] transition-all"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-5 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <EyeIcon visible={showConfirmPassword} />
                        </button>
                    </div>

                    <div className="pt-5">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full max-w-[300px] mx-auto block bg-gradient-to-r from-[#6bce9f] to-[#40a377] hover:from-[#7ee0b1] hover:to-[#4db386] text-white font-bold py-3.5 px-8 rounded-full transition-all shadow-lg shadow-[#5cbf92]/30 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Đang xử lý...' : 'Đăng ký'}
                        </button>
                    </div>
                </form>

                <div className="flex items-center my-6">
                    <div className="flex-1 h-px bg-gray-200"></div>
                    <span className="px-4 text-gray-400 text-sm">hoặc</span>
                    <div className="flex-1 h-px bg-gray-200"></div>
                </div>

                <div className="text-center">
                    <Link
                        to="/login"
                        className="inline-block border border-[#5cbf92] text-[#40a377] font-semibold bg-white/50 py-3 px-6 rounded-full hover:bg-[#5cbf92] hover:text-white transition-all duration-300 text-sm shadow-sm"
                    >
                        Đăng nhập qua tài khoản đã có
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
