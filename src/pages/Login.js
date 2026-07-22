import React, { useState } from 'react';
import { html } from '../jsx.js';
import { useAuth } from '../AuthContext.js';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await login(email, password);
      if (result.success) {
        window.location.hash = '#/';
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return html`
    <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-black/60 bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4ad-9c8d-40dd-945f-44b0331e1f92/7bd05141-45de-45d2-9036-18119785f78b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center bg-no-repeat bg-blend-overlay">
      <div className="w-full max-w-md p-8 md:p-16 bg-black/75 rounded-lg shadow-2xl backdrop-blur-sm">
        <h1 className="text-3xl font-bold mb-8 text-white">Sign In</h1>
        
        ${error && html`<div className="bg-orange-600/20 border border-orange-600 text-orange-500 px-4 py-3 rounded mb-6 text-sm">${error}</div>`}
        
        <form onSubmit=${handleSubmit} className="space-y-6">
          <div>
            <input 
              type="email" 
              placeholder="Email" 
              required
              value=${email}
              onChange=${(e) => setEmail(e.target.value)}
              className="w-full bg-[#333] text-white px-5 py-4 rounded focus:outline-none focus:ring-2 ring-gray-500 transition-all placeholder-gray-400"
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="Password" 
              required
              value=${password}
              onChange=${(e) => setPassword(e.target.value)}
              className="w-full bg-[#333] text-white px-5 py-4 rounded focus:outline-none focus:ring-2 ring-gray-500 transition-all placeholder-gray-400"
            />
          </div>
          <button 
            type="submit" 
            disabled=${loading}
            className="w-full bg-red-600 text-white font-bold py-4 rounded hover:bg-red-700 transition-colors active:scale-[0.98] disabled:opacity-50"
          >
            ${loading ? 'Signing In...' : 'Sign In'}
          </button>
          
          <div className="flex items-center justify-between text-xs text-gray-400">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded bg-gray-700 border-none" />
              Remember me
            </label>
            <a href="#" className="hover:underline">Need help?</a>
          </div>
        </form>
        
        <div className="mt-12 text-gray-500">
          <p>New to CineStream? <a href="#/register" className="text-white hover:underline">Sign up now.</a></p>
          <p className="text-xs mt-4 leading-tight">This page is protected by Google reCAPTCHA to ensure you're not a bot. <span className="text-blue-500 hover:underline cursor-pointer">Learn more.</span></p>
        </div>
      </div>
    </div>
  `;
}