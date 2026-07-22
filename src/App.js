import React, { useState, useEffect } from 'react';
import { html } from './jsx.js';
import { AuthProvider, useAuth } from './AuthContext.js';
import Header from './components/Header.js';
import Home from './pages/Home.js';
import Landing from './pages/Landing.js';
import MovieDetails from './pages/MovieDetails.js';
import Search from './pages/Search.js';
import Login from './pages/Login.js';
import Register from './pages/Register.js';
import Subscription from './pages/Subscription.js';
import TVShows from './pages/TVShows.js';
import Movies from './pages/Movies.js';
import NewAndPopular from './pages/NewAndPopular.js';
import MyList from './pages/MyList.js';
import Account from './pages/Account.js';

function AppContent() {
  const [route, setRoute] = useState(window.location.hash || '#/');
  const { user, loading } = useAuth();

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (loading) {
    return html`
      <div className="h-screen bg-[#141414] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    `;
  }

  const renderRoute = () => {
    // Public routes
    if (route.startsWith('#/login')) return html`<${Login} />`;
    if (route.startsWith('#/register')) return html`<${Register} />`;
    
    // Protected routes - redirect to landing if not logged in
    if (!user) {
      if (route === '#/') return html`<${Landing} />`;
      // For any other route, if not logged in, show landing or redirect
      return html`<${Landing} />`;
    }

    // Authenticated routes
    if (route === '#/subscription') return html`<${Subscription} />`;
    if (route === '#/account') return html`<${Account} />`;
    if (route === '#/tv') return html`<${TVShows} />`;
    if (route === '#/movies') return html`<${Movies} />`;
    if (route === '#/latest') return html`<${NewAndPopular} />`;
    if (route === '#/mylist') return html`<${MyList} />`;
    
    if (route.startsWith('#/movie/')) {
      const id = route.split('/')[2];
      return html`<${MovieDetails} mediaId=${id} mediaType="movie" />`;
    }
    if (route.startsWith('#/tv/')) {
      const id = route.split('/')[2];
      return html`<${MovieDetails} mediaId=${id} mediaType="tv" />`;
    }
    if (route.startsWith('#/search')) {
      const params = new URLSearchParams(route.split('?')[1]);
      const query = params.get('q');
      return html`<${Search} query=${query} />`;
    }
    
    return html`<${Home} />`;
  };

  return html`
    <div className="min-h-screen bg-[#141414]">
      <${Header} />
      <main>
        ${renderRoute()}
      </main>
    </div>
  `;
}

export default function App() {
  return html`
    <${AuthProvider}>
      <${AppContent} />
    </${AuthProvider}>
  `;
}