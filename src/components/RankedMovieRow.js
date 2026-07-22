import React, { useRef, useState, useEffect } from 'react';
import { html } from '../jsx.js';
import { POSTER_BASE_URL } from '../api.js';

export default function RankedMovieRow({ title, movies, loading }) {
  const rowRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const handleScroll = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const row = rowRef.current;
    if (row) {
      row.addEventListener('scroll', handleScroll);
      handleScroll();
    }
    return () => row?.removeEventListener('scroll', handleScroll);
  }, [movies, loading]);

  const scroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (!loading && (!movies || movies.length === 0)) return null;

  const isTop10 = (title || '').toLowerCase().includes('top 10');

  return html`
    <section className="mb-10 md:mb-16 group relative">
      <div className="px-4 md:px-12 mb-3 md:mb-6 flex items-end justify-between gap-4">
        <div className="min-w-0">
          ${isTop10
            ? html`
                <div className="flex items-center gap-3">
                  <span className="top10-badge" aria-hidden="true">
                    <span className="top10-badge__num">TOP</span>
                    <span className="top10-badge__label">10</span>
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-lg md:text-2xl font-extrabold text-gray-100 tracking-tight leading-tight truncate">
                      ${title}
                    </h2>
                    <p className="text-xs md:text-sm text-gray-400 font-medium">Updated daily • Most watched on CineStream</p>
                  </div>
                </div>
              `
            : html`<h2 className="text-lg md:text-2xl font-bold text-gray-100 hover:text-white transition-colors cursor-pointer">${title}</h2>`}
        </div>

        <a
          href="#/latest"
          className="hidden sm:inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-gray-300 hover:text-white transition-colors"
          aria-label="Explore more"
        >
          Explore
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/5 border border-white/10">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
          </span>
        </a>
      </div>

      <div className="relative movie-row-container">
        ${showLeftArrow && html`
          <button 
            onClick=${() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-40 bg-black/40 w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hidden md:flex hover:bg-black/70"
            aria-label="Scroll Left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
          </button>
        `}

        <div 
          ref=${rowRef}
          className="flex gap-4 md:gap-8 overflow-x-scroll scrollbar-hide px-4 md:px-12 pb-10 pt-4 scroll-smooth touch-pan-x"
        >
          ${loading 
            ? Array.from({ length: 10 }).map((_, i) => html`
                <div key=${i} className="flex-none w-[160px] md:w-[220px] aspect-[2/3] bg-gray-800 rounded-lg animate-pulse" />
              `)
            : movies
                .slice(0, 10)
                .filter(m => m && m.poster_path)
                .map((movie, index) => {
                  const isTV = movie.first_air_date !== undefined || movie.media_type === 'tv';
                  const type = isTV ? 'tv' : 'movie';
                  const poster = movie.poster_path ? `${POSTER_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image';
                  const name = movie.title || movie.name;
                  return html`
                    <a 
                      key=${movie.id}
                      href="#/${type}/${movie.id}"
                      className="flex-none relative group/item cursor-pointer"
                      aria-label="Open details for ${name}"
                    >
                      <div className="flex items-end">
                        <span className="top10-rank" aria-hidden="true">${index + 1}</span>
                        <div className="w-[120px] md:w-[160px] lg:w-[200px] aspect-[2/3] rounded-lg overflow-hidden shadow-2xl transition-transform group-hover/item:scale-105 bg-gray-900">
                          <img 
                            src="${poster}" 
                            alt="${name}"
                            className="w-full h-full object-cover"
                            loading="lazy"
                            onError=${(e) => { e.target.src = 'https://via.placeholder.com/500x750?text=No+Image'; }}
                          />
                        </div>
                      </div>
                    </a>
                  `;
                })
          }
        </div>

        ${showRightArrow && html`
          <button 
            onClick=${() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-40 bg-black/40 w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hidden md:flex hover:bg-black/70"
            aria-label="Scroll Right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
          </button>
        `}
      </div>
    </section>
  `;
}
