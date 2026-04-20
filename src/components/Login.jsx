import React, { useState } from 'react';
import logo from '../assets/logo.6lrMPvRL.png';

const VALID_CNIC = "1293485482713"; 
const VALID_PASSWORD = "123";

const Login = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  
  const [password, setPassword] = useState('123');
  const [error, setError] = useState('');
  const [cnic, setCnic] = useState('12934-8548271-3');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!cnic || !password) {
      setError('Please enter CNIC and Password.');
      return;
    }

  
    const rawCnic = cnic.replace(/-/g, '');

    if (rawCnic === VALID_CNIC && password === VALID_PASSWORD) {
      onLogin(); 
    } else {
      setError('Invalid CNIC or Password. Please try again.');
    }
  };

  const handleQuickLogin = () => {
    onLogin(); 
  };

  const handleCnicChange = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 13) val = val.slice(0, 13);
    if (val.length > 12) {
      val = val.slice(0, 5) + '-' + val.slice(5, 12) + '-' + val.slice(12, 13);
    } else if (val.length > 5) {
      val = val.slice(0, 5) + '-' + val.slice(5);
    }
    setCnic(val);
    if (error) setError(''); 
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans">

  
      <div className="mb-8 text-center">
        <img
          src={logo}
          alt="SMIT Logo"
          className="h-10 mx-auto mb-2"
        />
        <h1 className="text-xl font-semibold text-gray-700">Student Portal</h1>
      </div>


      <div className="flex bg-gray-200 p-1 rounded-lg mb-6 w-full max-w-md">
        <button
          onClick={() => setActiveTab('login')}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'login' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setActiveTab('create')}
          className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'create' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
          }`}
        >
          Create Password
        </button>
      </div>

      
      {activeTab === 'login' ? (
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm w-full max-w-md">
          <h2 className="text-lg font-bold mb-2">Login</h2>
          <p className="text-sm text-gray-600 mb-6">
            Kindly provide the CNIC number and password used during SMIT course registration.
          </p>

          
          {error && (
            <div className="mb-4 px-4 py-2 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <circle cx="12" cy="12" r="10" strokeWidth="2" />
                <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2" strokeLinecap="round" />
                <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
        
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                CNIC *
              </label>
              <input
                type="text"
               placeholder="12934-8548271-3"
                value={cnic}
                onChange={handleCnicChange}
                maxLength={15}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                  error ? 'border-red-300 bg-red-50' : 'border-gray-300'
                }`}
              />
            </div>

        
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition pr-10 ${
                    error ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

        
            <button
              type="submit"
              className="w-full bg-[#1e3a8a] text-white py-2 rounded-md font-semibold hover:bg-blue-900 transition-colors"
            >
              LOGIN
            </button>
          </form>
        </div>
      ) : (
        
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm w-full max-w-md">
          <h2 className="text-lg font-bold mb-2">Create Password</h2>
          <p className="text-sm text-gray-600 mb-6">
            Enter your CNIC to create a new password for your student account.
          </p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">CNIC *</label>
              <input
                type="text"
                placeholder="00000-0000000-0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Password *</label>
              <input
                type="password"
                placeholder="••••••"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password *</label>
              <input
                type="password"
                placeholder="••••••"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="w-full bg-[#1e3a8a] text-white py-2 rounded-md font-semibold hover:bg-blue-900 transition-colors">
              CREATE PASSWORD
            </button>
          </div>
        </div>
      )}

    
      <div className="mt-6">
        <button
          onClick={handleQuickLogin}
          className="text-sm text-gray-600 hover:text-blue-900 border border-gray-300 px-6 py-2 rounded-md bg-white hover:bg-gray-50 transition-colors"
        >
          Login as Idrees Ahmed
        </button>
      </div>
    </div>
  );
};

export default Login;
