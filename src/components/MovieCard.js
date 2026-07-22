import React from 'react';
import { html } from '../jsx.js';
import { POSTER_BASE_URL } from '../api.js';
import { useAuth } from '../AuthContext.js';

export default function MovieCard({ movie, loading }) {
  const { toggleWatchlist, isInWatchlist } = useAuth();
  
  if (loading) {
    return html`
      <div className="flex-none w-[110px] sm:w-[140px] md:w-[200px] aspect-[2/3] bg-gray-800 rounded-md animate-pulse" />
    `;
  }

  if (!movie) return null;

  const isTV = movie.first_air_date !== undefined || movie.media_type === 'tv';
  const type = isTV ? 'tv' : 'movie';
  const title = movie.title || movie.name;
  const releaseDate = movie.release_date || movie.first_air_date;
  const releaseYear = releaseDate ? releaseDate.split('-')[0] : 'N/A';
  const inWatchlist = isInWatchlist(movie.id);

  const posterUrl = movie.poster_path 
    ? `${POSTER_BASE_URL}${movie.poster_path}` 
    : 'https://via.placeholder.com/500x750?text=No+Image';

  const handleToggleWatchlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatchlist({ ...movie, media_type: type });
  };

  return html`
    <a 
      href="#/${type}/${movie.id}"
      className="block w-[110px] sm:w-[140px] md:w-[200px] relative group"
    >
      <div className="relative overflow-hidden rounded-md shadow-lg bg-gray-900 aspect-[2/3]">
        <img 
          src="${posterUrl}" 
          alt="${title}"
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500"
          onError=${(e) => { e.target.src = 'https://via.placeholder.com/500x750?text=No+Image'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2 md:p-4">
          <p className="text-[10px] md:text-sm font-bold truncate mb-1 text-white">${title}</p>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[8px] md:text-[10px] text-green-400 font-bold">${Math.round(movie.vote_average * 10)}% Match</span>
            <span className="text-[8px] md:text-[10px] border border-gray-500 px-1 rounded text-gray-300">${releaseYear}</span>
          </div>
          <div className="flex gap-2">
            <div className="bg-white text-black rounded-full p-1.5 hover:bg-gray-200 transition-colors shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 md:h-4 md:w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <button 
              onClick=${handleToggleWatchlist}
              className="bg-gray-500/50 text-white rounded-full p-1.5 hover:bg-gray-500/80 transition-colors backdrop-blur-sm shadow-md"
            >
              ${inWatchlist ? html`
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 md:h-4 md:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
              ` : html`
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 md:h-4 md:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
              `}
            </button>
          </div>
        </div>
      </div>
    </a>
  `;
}