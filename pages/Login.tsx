import React, { useState } from 'react';
import { useNavigate } from '../components/Layout';
import { Stethoscope, ArrowRight, Eye, EyeOff, Lock, AlertCircle, ChevronLeft } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (step === 1) {
        // Remove spaces for validation check
        const cleanPhone = phone.replace(/\s/g, '');
        if (cleanPhone.length < 9) {
            setError("Iltimos, to'g'ri telefon raqamini kiriting");
            return;
        }
        setStep(2);
    } else {
        // Password validation
        if (password.length < 6) {
            setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak");
            return;
        }
        // Authenticate logic here
        navigate('/'); // Go to home
    }
  };

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digits and limit to 9 digits
    const digits = value.replace(/\D/g, '').slice(0, 9);
    
    let res = "";
    if (digits.length > 0) res += digits.slice(0, 2);
    if (digits.length > 2) res += " " + digits.slice(2, 5);
    if (digits.length > 5) res += " " + digits.slice(5, 7);
    if (digits.length > 7) res += " " + digits.slice(7, 9);
    
    return res;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhone(formatted);
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl border border-slate-100 relative">
        {step === 2 && (
            <button 
                onClick={() => { setStep(1); setError(''); }}
                className="absolute top-8 left-8 text-slate-400 hover:text-slate-600 transition-colors"
            >
                <ChevronLeft size={24} />
            </button>
        )}

        <div className="flex justify-center mb-8">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white">
              <Stethoscope size={24} />
            </div>
        </div>

        <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">
            {step === 1 ? 'Xush kelibsiz!' : 'Parolni kiriting'}
        </h2>
        <p className="text-center text-slate-500 mb-6 text-sm">
            {step === 1 ? 'Davom etish uchun telefon raqamingizni kiriting' : `+998 ${phone} hisobi uchun maxfiy so'zni kiriting`}
        </p>

        {error && (
            <div className="mb-6 bg-red-50 text-red-600 p-3 rounded-xl flex items-center gap-2 text-sm animate-pulse">
                <AlertCircle size={18} className="shrink-0" />
                {error}
            </div>
        )}

        <form onSubmit={handleLogin}>
            {step === 1 ? (
                <div className="mb-6">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Telefon raqam</label>
                    <div className={`flex items-center border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 transition-all bg-slate-50 ${error ? 'border-red-300 ring-red-200' : 'border-slate-200 focus-within:border-blue-500'}`}>
                        <span className="text-slate-500 font-medium mr-2 select-none">+998</span>
                        <input 
                            type="tel" 
                            className="flex-grow bg-transparent outline-none font-medium text-slate-900 placeholder-slate-400"
                            placeholder="90 123 45 67"
                            value={phone}
                            onChange={handlePhoneChange}
                            maxLength={12} // 9 digits + 3 spaces
                            autoFocus
                        />
                    </div>
                </div>
            ) : (
                <div className="mb-6">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Parol</label>
                    <div className={`flex items-center border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 transition-all bg-slate-50 ${error ? 'border-red-300 ring-red-200' : 'border-slate-200 focus-within:border-blue-500'}`}>
                        <Lock size={18} className="text-slate-400 mr-2" />
                        <input 
                            type={showPassword ? "text" : "password"}
                            className="flex-grow bg-transparent outline-none font-medium text-slate-900 placeholder-slate-400"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(''); }}
                            autoFocus
                        />
                        <button 
                            type="button" 
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-slate-400 hover:text-slate-600 focus:outline-none ml-2"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                    <div className="flex justify-end mt-2">
                        <button type="button" className="text-xs text-blue-600 font-medium hover:underline">
                            Parolni unutdingizmi?
                        </button>
                    </div>
                </div>
            )}

            <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-200"
            >
                {step === 1 ? 'Davom etish' : 'Kirish'} <ArrowRight size={20} />
            </button>
        </form>
        
        {step === 1 && (
            <p className="text-center text-slate-400 text-sm mt-6">
                Hisobingiz yo'qmi? <span className="text-blue-600 font-bold cursor-pointer hover:underline">Ro'yxatdan o'tish</span>
            </p>
        )}
      </div>
    </div>
  );
};

export default Login;