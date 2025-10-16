
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../App';

const LoginPage: React.FC = () => {
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    authContext?.login();
    navigate('/dashboard');
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-cover bg-center font-sans"
      style={{ backgroundImage: "url('https://picsum.photos/1920/1080?image=998')" }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 p-8 md:p-12 bg-white/10 backdrop-blur-lg rounded-xl shadow-2xl w-full max-w-md mx-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-white">Secure Investor Portal Login</h1>
        </div>
        <form onSubmit={handleLogin}>
          <div className="mb-6">
            <input
              type="email"
              placeholder="Email Address / Username"
              className="w-full px-4 py-3 bg-white/20 text-white rounded-md border border-white/30 focus:outline-none focus:ring-2 focus:ring-brand-gold placeholder-gray-300"
              defaultValue="user12@bnw.ae"
            />
          </div>
          <div className="mb-6">
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 bg-white/20 text-white rounded-md border border-white/30 focus:outline-none focus:ring-2 focus:ring-brand-gold placeholder-gray-300"
              defaultValue="password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-brand-gold text-white font-bold py-3 rounded-md hover:bg-opacity-90 transition-all duration-300"
          >
            LOGIN
          </button>
        </form>
        <div className="text-center text-gray-300 mt-6 text-sm">
          <p>
            Not registered yet?{' '}
            <Link to="/register" className="font-bold text-brand-gold hover:underline">
              REGISTER HERE
            </Link>
          </p>
          <p className="mt-2">
            <a href="#" className="hover:underline">Forgot Password?</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
