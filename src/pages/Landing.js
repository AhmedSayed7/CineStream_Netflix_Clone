import React, { useState, useEffect } from 'react';
import { html } from '../jsx.js';
import { endpoints, fetchData } from '../api.js';
import { useAuth } from '../AuthContext.js';
import RankedMovieRow from '../components/RankedMovieRow.js';

export default function Landing() {
  const [email, setEmail] = useState('');
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const loadTrending = async () => {
      const data = await fetchData(endpoints.trending);
      setTrending(data?.results?.slice(0, 10) || []);
      setLoading(false);
    };
    loadTrending();
  }, []);

  const handleGetStarted = (e) => {
    e.preventDefault();
    window.location.hash = `#/register?email=${encodeURIComponent(email)}`;
  };

  const reasons = [
    {
      title: 'Enjoy on your TV',
      description: 'Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.',
      icon: html`
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      `
    },
    {
      title: 'Download your shows to watch offline',
      description: 'Save your favorites easily and always have something to watch.',
      icon: html`
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      `
    },
    {
      title: 'Watch everywhere',
      description: 'Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.',
      icon: html`
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      `
    },
    {
      title: 'Create profiles for kids',
      description: 'Send kids on adventures with their favorite characters in a space made just for them — free with your membership.',
      icon: html`
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      `
    }
  ];

  const faqs = [
    {
      q: 'What is CineStream?',
      a: 'CineStream is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.'
    },
    {
      q: 'How much does CineStream cost?',
      a: 'Watch CineStream on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from USD 8.39 to USD 14.99 a month. No extra costs, no contracts.'
    },
    {
      q: 'Where can I watch?',
      a: 'Watch anywhere, anytime. Sign in with your CineStream account to watch instantly on the web at cinestream.com from your personal computer or on any internet-connected device that offers the CineStream app.'
    },
    {
      q: 'How do I cancel?',
      a: 'CineStream is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.'
    },
    {
      q: 'What can I watch on CineStream?',
      a: 'CineStream has an extensive library of feature films, documentaries, TV shows, anime, award-winning CineStream originals, and more. Watch as much as you want, anytime you want.'
    }
  ];

  return html`
    <div className="bg-black text-white">
      <!-- Hero Section -->
      <div className="relative h-[80vh] md:h-[95vh] w-full flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4ad-9c8d-40dd-945f-44b0331e1f92/7bd05141-45de-45d2-9036-18119785f78b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-cover bg-center opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">Unlimited movies, TV shows, and more</h1>
          <p className="text-xl md:text-2xl mb-8 font-medium">Starts at USD 8.39. Cancel anytime.</p>
          
          <div className="flex flex-col items-center gap-6">
            <p className="text-lg md:text-xl">Ready to watch? Enter your email to create or restart your membership.</p>
            <form onSubmit=${handleGetStarted} className="flex flex-col md:flex-row w-full max-w-2xl gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                required
                value=${email}
                onChange=${(e) => setEmail(e.target.value)}
                className="flex-1 bg-black/40 border border-gray-500 px-5 py-4 rounded text-lg focus:outline-none focus:ring-2 ring-white/50 backdrop-blur-sm"
              />
              <button 
                type="submit"
                className="bg-red-600 text-white px-8 py-4 rounded text-xl font-bold hover:bg-red-700 transition-all flex items-center justify-center gap-2 group"
              >
                Get Started
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>

      <!-- Trending Now Section -->
      <div className="py-16">
        <${RankedMovieRow} title="Trending Now" movies=${trending} loading=${loading} />
      </div>

      <!-- More Reasons to Join -->
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 py-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">More Reasons to Join</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          ${reasons.map(reason => html`
            <div key=${reason.title} className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-2xl border border-gray-800 hover:border-gray-700 transition-colors">
              <div className="mb-6">${reason.icon}</div>
              <h3 className="text-xl font-bold mb-4">${reason.title}</h3>
              <p className="text-gray-400 leading-relaxed">${reason.description}</p>
            </div>
          `)}
        </div>
      </div>

      <!-- FAQ Section -->
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 py-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Frequently Asked Questions</h2>
        <div className="max-w-4xl mx-auto space-y-2">
          ${faqs.map((faq, index) => html`
            <div key=${index} className="bg-[#232323] hover:bg-[#333] transition-colors">
              <button 
                onClick=${() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full p-6 flex items-center justify-between text-left text-xl md:text-2xl font-medium"
              >
                ${faq.q}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 transition-transform ${openFaq === index ? 'rotate-45' : ''}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                </svg>
              </button>
              ${openFaq === index && html`
                <div className="p-6 border-t border-black text-xl md:text-2xl leading-relaxed animate-fadeIn">
                  ${faq.a}
                </div>
              `}
            </div>
          `)}
        </div>
      </div>

      <!-- Footer CTA -->
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <p className="text-lg md:text-xl mb-6">Ready to watch? Enter your email to create or restart your membership.</p>
        <form onSubmit=${handleGetStarted} className="flex flex-col md:flex-row w-full gap-2">
          <input 
            type="email" 
            placeholder="Email address" 
            required
            value=${email}
            onChange=${(e) => setEmail(e.target.value)}
            className="flex-1 bg-black/40 border border-gray-500 px-5 py-4 rounded text-lg focus:outline-none focus:ring-2 ring-white/50"
          />
          <button 
            type="submit"
            className="bg-red-600 text-white px-8 py-4 rounded text-xl font-bold hover:bg-red-700 transition-all flex items-center justify-center gap-2"
          >
            Get Started
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </form>
      </div>

      <!-- Simple Footer -->
      <footer className="max-w-[1600px] mx-auto px-4 md:px-12 py-20 border-t border-gray-800 text-gray-500 text-sm">
        <p className="mb-8">Questions? Call 1-800-000-0000</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <a href="#" className="hover:underline">FAQ</a>
          <a href="#" className="hover:underline">Help Center</a>
          <a href="#" className="hover:underline">Account</a>
          <a href="#" className="hover:underline">Media Center</a>
          <a href="#" className="hover:underline">Investor Relations</a>
          <a href="#" className="hover:underline">Jobs</a>
          <a href="#" className="hover:underline">Ways to Watch</a>
          <a href="#" className="hover:underline">Terms of Use</a>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Cookie Preferences</a>
          <a href="#" className="hover:underline">Corporate Information</a>
          <a href="#" className="hover:underline">Contact Us</a>
        </div>
        <p>CineStream International</p>
      </footer>
    </div>
  `;
}