import React from 'react';
import { html } from '../jsx.js';
import { BACKDROP_BASE_URL } from '../api.js';
import { useAuth } from '../AuthContext.js';

export default function Banner({ movie }) {
  const { user } = useAuth();
  if (!movie) return null;

  const isPremium = user?.subscription === 'premium';
  const isTV = movie.first_air_date !== undefined || movie.media_type === 'tv';
  const type = isTV ? 'tv' : 'movie';
  const title = movie.title || movie.name;

  return html`
    <div 
      className="relative h-[80vh] sm:h-[85vh] md:h-[90vh] lg:h-[95vh] w-full bg-cover bg-center flex items-end transition-all duration-1000 ease-in-out overflow-hidden"
      style=${{ backgroundImage: `url(${BACKDROP_BASE_URL}${movie.backdrop_path})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/60 to-transparent" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-4 md:px-12 pb-12 md:pb-20 lg:pb-28 w-full animate-fadeIn pt-44 md:pt-64 lg:pt-80">
        <div className="flex flex-col gap-4 md:gap-6">
          <div className="flex items-center gap-2">
            <span className="bg-red-600 text-[10px] md:text-xs font-black px-2 py-0.5 rounded-sm tracking-widest uppercase shadow-lg">Trending</span>
            <span className="text-gray-300 text-xs md:text-sm font-bold drop-shadow-md">#1 in ${isTV ? 'TV Shows' : 'Movies'} Today</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-2 max-w-4xl drop-shadow-2xl leading-[1.1] tracking-tight text-white break-words">
            ${title}
          </h1>

          <p className="hidden sm:block text-base md:text-xl text-gray-200 mb-4 max-w-2xl line-clamp-3 drop-shadow-lg leading-relaxed font-medium">
            ${movie.overview}
          </p>

          <div className="mt-4 md:mt-6 flex flex-wrap items-center gap-4 md:gap-5 w-full max-w-xl">
            <a 
              href="${isPremium ? `#/${type}/${movie.id}` : '#/subscription'}"
              className="inline-flex items-center justify-center gap-3 bg-white text-black px-6 sm:px-7 md:px-9 py-3 md:py-3.5 rounded-md font-black text-sm md:text-lg shadow-2xl hover:bg-white/85 transition-all transform hover:scale-[1.03] active:scale-[0.98] w-full sm:w-auto min-w-0 sm:min-w-[170px] md:min-w-[200px]"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded bg-black/5 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </span>
              <span className="truncate">${isPremium ? 'Play' : 'Upgrade to Watch'}</span>
            </a>

            <a 
              href="#/${type}/${movie.id}"
              className="inline-flex items-center justify-center gap-3 bg-gray-500/25 text-white px-6 sm:px-7 md:px-9 py-3 md:py-3.5 rounded-md font-black text-sm md:text-lg backdrop-blur-md shadow-2xl border border-white/10 hover:bg-gray-500/40 transition-all transform hover:scale-[1.03] active:scale-[0.98] w-full sm:w-auto min-w-0 sm:min-w-[170px] md:min-w-[200px]"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded bg-white/10 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </span>
              <span className="truncate">More Info</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}