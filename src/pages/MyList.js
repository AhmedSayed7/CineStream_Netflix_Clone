import React from 'react';
import { html } from '../jsx.js';
import { useAuth } from '../AuthContext.js';
import MovieCard from '../components/MovieCard.js';

export default function MyList() {
  const { user } = useAuth();
  const watchlist = user?.watchlist || [];

  return html`
    <div className="pt-24 md:pt-32 px-4 md:px-12 pb-20 min-h-screen bg-[#141414]">
      <div className="max-w-[1600px] mx-auto">
        <h1 className="text-2xl md:text-4xl font-bold mb-8 text-white">My List</h1>
        
        ${watchlist.length > 0 ? html`
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-y-6 md:gap-y-8 gap-x-2 md:gap-x-4">
            ${watchlist.map(item => html`<${MovieCard} key=${item.id} movie=${item} />`)}
          </div>
        ` : html`
          <div className="text-center py-20 md:py-32">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 md:h-20 md:w-20 mx-auto text-gray-700 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 4v16m8-8H4" />
            </svg>
            <p className="text-lg md:text-xl text-gray-500">You haven't added anything to your list yet.</p>
            <p className="text-xs md:text-sm text-gray-600 mt-2">Find something to watch and add it to your list to keep track of it.</p>
            <a href="#/" className="inline-block mt-8 bg-white text-black px-6 py-2 rounded font-bold hover:bg-gray-200 transition-colors">Browse Movies</a>
          </div>
        `}
      </div>
    </div>
  `;
}