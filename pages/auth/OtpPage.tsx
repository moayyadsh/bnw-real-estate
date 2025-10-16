
import React from 'react';
import { useNavigate } from 'react-router-dom';

const OtpPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to verify OTP would go here
    navigate('/login'); // Or to dashboard if auto-login
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-cover bg-center font-sans"
      style={{ backgroundImage: "url('https://picsum.photos/1920/1080?image=998')" }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 p-8 md:p-12 bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl w-full max-w-lg mx-4 text-center">
        <h1 className="text-4xl font-serif font-bold text-white mb-4">One Time Password</h1>
        <p className="text-gray-300 mb-8">Input the OTP sent to your registered email address/mobile number.</p>
        <form onSubmit={handleSubmit}>
          <div className="flex justify-center space-x-2 md:space-x-4 mb-8">
            {[...Array(6)].map((_, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                className="w-12 h-12 md:w-16 md:h-16 text-center text-2xl font-bold bg-white/20 text-white rounded-md border border-white/30 focus:outline-none focus:ring-2 focus:ring-brand-gold"
              />
            ))}
          </div>
          <button
            type="submit"
            className="w-full max-w-xs mx-auto bg-brand-gold text-white font-bold py-3 rounded-md hover:bg-opacity-90 transition-all duration-300"
          >
            Submit
          </button>
        </form>
        <div className="text-center text-gray-300 mt-6 text-sm">
          <p>
            Didn't receive the code? <a href="#" className="font-bold text-brand-gold hover:underline">Resend(59)</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OtpPage;
