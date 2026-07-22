import React, { useState, useEffect } from 'react';
import { html } from '../jsx.js';
import { endpoints, fetchData } from '../api.js';
import MovieCard from '../components/MovieCard.js';

export default function Search({ query }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const performSearch = async () => {
      if (!query) return;
      setLoading(true);
      try {
        const data = await fetchData(endpoints.search(query));
        setResults(data?.results || []);
      } catch (error) {
        console.error("Search error", error);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [query]);

  return html`
    <div className="pt-24 md:pt-32 px-4 md:px-12 pb-20 min-h-screen bg-[#141414]">
      <div className="max-w-[1600px] mx-auto">
        <h2 className="text-lg md:text-2xl font-semibold mb-6 md:mb-8 text-gray-400">
          Search results for: <span className="text-white">"${query}"</span>
        </h2>
        
        ${loading ? html`
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-y-6 md:gap-y-8 gap-x-2 md:gap-x-4">
            ${Array.from({ length: 12 }).map((_, i) => html`<${MovieCard} key=${i} loading=${true} />`)}
          </div>
        ` : results.length > 0 ? html`
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-y-6 md:gap-y-8 gap-x-2 md:gap-x-4">
            ${results.map(movie => html`<${MovieCard} key=${movie.id} movie=${movie} />`)}
          </div>
        ` : html`
          <div className="text-center py-20 md:py-32">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 md:h-20 md:w-20 mx-auto text-gray-700 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-lg md:text-xl text-gray-500">No movies found matching your search.</p>
            <p className="text-xs md:text-sm text-gray-600 mt-2">Try different keywords or check for typos.</p>
            <a href="#/" className="inline-block mt-8 bg-white text-black px-6 py-2 rounded font-bold hover:bg-gray-200 transition-colors">Back to Home</a>
          </div>
        `}
      </div>
    </div>
  `;
}