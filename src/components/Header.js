import React, { useState, useEffect, useRef } from 'react';
import { html } from '../jsx.js';
import { endpoints, fetchData, THUMBNAIL_BASE_URL } from '../api.js';
import { useAuth } from '../AuthContext.js';

export default function Header() {
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#/');
  const searchRef = useRef(null);
  const userMenuRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
      setShowMobileMenu(false);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShowSuggestions(false);
        setShowUserMenu(false);
        setShowMobileMenu(false);
        if (!searchQuery) setIsSearchExpanded(false);
      }
    };

    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
        if (!searchQuery) setIsSearchExpanded(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setShowMobileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [searchQuery]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchQuery.trim().length > 1) {
        const data = await fetchData(endpoints.search(searchQuery));
        setSuggestions(data?.results?.slice(0, 5) || []);
        setShowSuggestions(true);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.hash = `#/search?q=${encodeURIComponent(searchQuery)}`;
      setShowSuggestions(false);
      setIsSearchExpanded(false);
      setShowMobileMenu(false);
    }
  };

  const selectSuggestion = (item) => {
    const type = item.media_type === 'tv' ? 'tv' : 'movie';
    window.location.hash = `#/${type}/${item.id}`;
    setSearchQuery('');
    setShowSuggestions(false);
    setIsSearchExpanded(false);
    setShowMobileMenu(false);
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const navLinks = [
    { name: 'Home', href: '#/' },
    { name: 'TV Shows', href: '#/tv' },
    { name: 'Movies', href: '#/movies' },
    { name: 'New & Popular', href: '#/latest' },
    { name: 'My List', href: '#/mylist' },
  ];

  const isAuthPage = currentHash === '#/login' || currentHash === '#/register';

  return html`
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled || isAuthPage ? 'bg-[#141414] py-3 shadow-2xl' : 'bg-transparent bg-gradient-to-b from-black/90 to-transparent py-5 md:py-7'}">
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-4 md:gap-12 min-w-0">
          <a href="#/" className="text-red-600 text-2xl md:text-4xl font-black tracking-tighter uppercase transition-transform hover:scale-105 shrink-0">CineStream</a>

          ${user && html`
            <nav className="hidden lg:flex gap-8 text-sm font-semibold">
              ${navLinks.map(link => html`
                <a 
                  key=${link.name}
                  href=${link.href} 
                  className="transition-colors ${currentHash === link.href ? 'text-white font-bold' : 'text-gray-300 hover:text-gray-400'}"
                >
                  ${link.name}
                </a>
              `)}
            </nav>
          `}
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          ${user && html`
            <div ref=${searchRef} className="relative flex items-center">
              <form onSubmit=${handleSearch} className="relative flex items-center">
                <div className="relative flex items-center group">
                  <input 
                    type="text" 
                    placeholder="Titles, people, genres"
                    value=${searchQuery}
                    onChange=${(e) => setSearchQuery(e.target.value)}
                    onFocus=${() => {
                      setIsSearchExpanded(true);
                      if (searchQuery.trim().length > 1) setShowSuggestions(true);
                    }}
                    className="bg-black/40 border border-gray-600 text-white text-sm rounded-full px-4 py-2 focus:outline-none focus:border-white transition-all focus:bg-black/80 ${isSearchExpanded ? 'w-48 sm:w-80 opacity-100' : 'w-0 sm:w-48 opacity-0 sm:opacity-100 pointer-events-none sm:pointer-events-auto'}"
                  />
                  <button 
                    type="button"
                    onClick=${() => setIsSearchExpanded(!isSearchExpanded)}
                    className="sm:hidden text-gray-400 hover:text-white p-1"
                    aria-label="Toggle search"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                  <button type="submit" className="hidden sm:block absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors" aria-label="Search">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </div>
              </form>

              ${showSuggestions && suggestions.length > 0 && html`
                <div className="absolute top-full right-0 mt-3 w-[calc(100vw-2rem)] sm:w-96 bg-[#141414] border border-gray-800 rounded-lg shadow-2xl overflow-hidden z-[60] animate-fadeIn backdrop-blur-xl">
                  ${suggestions.map(item => html`
                    <div 
                      key=${item.id}
                      onClick=${() => selectSuggestion(item)}
                      className="flex items-center gap-4 p-3 hover:bg-gray-800/80 cursor-pointer transition-colors border-b border-gray-800/50 last:border-0"
                    >
                      <img 
                        src="${item.poster_path ? THUMBNAIL_BASE_URL + item.poster_path : 'https://via.placeholder.com/45x68?text=No+Image'}" 
                        className="w-12 h-16 object-cover rounded shadow-md"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white truncate">${item.title || item.name}</p>
                        <p className="text-xs text-gray-400 font-medium">${(item.release_date || item.first_air_date)?.split('-')[0] || 'N/A'}</p>
                      </div>
                    </div>
                  `)}
                  <div 
                    onClick=${handleSearch}
                    className="p-3 text-center text-xs font-bold text-gray-400 hover:text-white hover:bg-gray-800 transition-colors border-t border-gray-800/50"
                  >
                    See all results for "${searchQuery}"
                  </div>
                </div>
              `}
            </div>
          `}

          <div className="flex items-center gap-3 md:gap-6">
            ${user && html`
              <div className="relative lg:hidden" ref=${mobileMenuRef}>
                <button
                  type="button"
                  onClick=${() => setShowMobileMenu(v => !v)}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-gray-200 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 ring-white/20"
                  aria-label="Open menu"
                  aria-expanded=${showMobileMenu}
                >
                  ${showMobileMenu
                    ? html`<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>`
                    : html`<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>`}
                </button>

                ${showMobileMenu && html`
                  <div className="absolute top-full right-0 mt-3 w-[min(92vw,320px)] bg-[#141414] border border-gray-800 rounded-xl shadow-2xl overflow-hidden z-[70] animate-fadeIn">
                    <div className="px-4 py-3 border-b border-gray-800">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Browse</p>
                    </div>
                    <nav className="py-2">
                      ${navLinks.map(link => html`
                        <a
                          key=${link.name}
                          href=${link.href}
                          onClick=${() => setShowMobileMenu(false)}
                          className="block px-4 py-3 text-sm font-semibold ${currentHash === link.href ? 'text-white bg-white/5' : 'text-gray-300 hover:text-white hover:bg-gray-800/60'}"
                        >
                          ${link.name}
                        </a>
                      `)}
                    </nav>
                    <div className="border-t border-gray-800 py-2">
                      <a href="#/account" onClick=${() => setShowMobileMenu(false)} className="block px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-gray-800/60">Account</a>
                      <a href="#/subscription" onClick=${() => setShowMobileMenu(false)} className="block px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-gray-800/60">Subscription</a>
                      <button
                        onClick=${() => {
                          setShowMobileMenu(false);
                          logout();
                        }}
                        className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-gray-800/60"
                      >
                        Sign out
                      </button>
                    </div>
                  </div>
                `}
              </div>
            `}

            ${user ? html`
              <button className="text-gray-300 hover:text-white hidden sm:block transition-transform hover:scale-110" aria-label="Notifications">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>

              <div className="relative" ref=${userMenuRef}>
                <div 
                  onClick=${() => setShowUserMenu(!showUserMenu)}
                  className="w-9 h-9 rounded bg-red-600 flex items-center justify-center font-black text-xs cursor-pointer hover:ring-2 ring-white transition-all shadow-lg"
                  role="button"
                  tabIndex="0"
                  aria-label="Open user menu"
                >
                  ${getInitials(user.name)}
                </div>

                ${showUserMenu && html`
                  <div className="absolute top-full right-0 mt-3 w-48 bg-[#141414] border border-gray-800 rounded shadow-2xl overflow-hidden z-[60] animate-fadeIn">
                    <div className="p-4 border-b border-gray-800">
                      <p className="text-sm font-bold text-white truncate">${user.name}</p>
                      <p className="text-xs text-gray-400 truncate">${user.email}</p>
                      <div className="mt-2 inline-block px-2 py-0.5 bg-red-600/20 text-red-500 text-[10px] font-bold rounded uppercase tracking-wider">
                        ${user.subscription} Plan
                      </div>
                    </div>
                    <div className="py-2">
                      <a href="#/account" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">Account</a>
                      <a href="#/mylist" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">My List</a>
                      <a href="#/subscription" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">Subscription</a>
                      <button 
                        onClick=${logout}
                        className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors border-t border-gray-800 mt-2"
                      >
                        Sign out of CineStream
                      </button>
                    </div>
                  </div>
                `}
              </div>
            ` : html`
              <div className="flex items-center gap-3">
                ${!isAuthPage && html`
                  <a href="#/login" className="bg-red-600 text-white text-xs md:text-sm font-bold px-4 py-2 rounded hover:bg-red-700 transition-colors shadow-lg">Sign In</a>
                `}
              </div>
            `}
          </div>
        </div>
      </div>
    </header>
  `;
}
