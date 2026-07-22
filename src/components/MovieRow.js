import React, { useRef, useState, useEffect } from 'react';
import { html } from '../jsx.js';
import MovieCard from './MovieCard.js';

export default function MovieRow({ title, movies, loading }) {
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

  return html`
    <div className="mb-8 md:mb-14 group relative">
      <h2 className="px-4 md:px-12 text-lg md:text-2xl font-bold mb-3 md:mb-6 text-gray-100 hover:text-white transition-colors cursor-pointer inline-flex items-center gap-2">
        ${title}
        <span className="text-xs text-cyan-500 opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0 font-medium">Explore All ></span>
      </h2>
      
      <div className="relative movie-row-container">
        ${showLeftArrow && html`
          <button 
            onClick=${() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-40 bg-black/40 w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hidden md:flex hover:bg-black/70 hover:scale-110"
            aria-label="Scroll Left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
          </button>
        `}

        <div 
          ref=${rowRef}
          className="flex gap-2 md:gap-5 overflow-x-scroll scrollbar-hide px-4 md:px-12 pb-12 pt-6 scroll-smooth touch-pan-x"
        >
          ${loading 
            ? Array.from({ length: 10 }).map((_, i) => html`<div key=${i} className="shrink-0"><${MovieCard} loading=${true} /></div>`)
            : movies.map(movie => html`<div key=${movie.id} className="movie-card shrink-0"><${MovieCard} movie=${movie} /></div>`)
          }
        </div>

        ${showRightArrow && html`
          <button 
            onClick=${() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-40 bg-black/40 w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hidden md:flex hover:bg-black/70 hover:scale-110"
            aria-label="Scroll Right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
          </button>
        `}
      </div>
    </div>
  `;
}