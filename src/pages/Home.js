import React, { useState, useEffect } from 'react';
import { html } from '../jsx.js';
import { endpoints, fetchData } from '../api.js';
import Banner from '../components/Banner.js';
import MovieRow from '../components/MovieRow.js';
import RankedMovieRow from '../components/RankedMovieRow.js';

export default function Home() {
  const [data, setData] = useState({
    trending: [],
    popular: [],
    topRated: [],
    nowPlaying: [],
    upcoming: [],
    featured: null
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAllData = async () => {
      try {
        const [trending, popular, topRated, nowPlaying, upcoming] = await Promise.all([
          fetchData(endpoints.trending),
          fetchData(endpoints.popular),
          fetchData(endpoints.topRated),
          fetchData(endpoints.nowPlaying),
          fetchData(endpoints.upcoming)
        ]);

        setData({
          trending: trending?.results || [],
          popular: popular?.results || [],
          topRated: topRated?.results || [],
          nowPlaying: nowPlaying?.results || [],
          upcoming: upcoming?.results || [],
          featured: trending?.results ? trending.results[Math.floor(Math.random() * Math.min(trending.results.length, 5))] : null
        });
      } catch (error) {
        console.error("Error loading home data", error);
      } finally {
        setLoading(false);
      }
    };

    loadAllData();
  }, []);

  return html`
    <div className="pb-20 bg-[#141414]">
      ${loading 
        ? html`<div className="h-[65vh] md:h-[90vh] bg-gray-900 animate-pulse" />`
        : html`<${Banner} movie=${data.featured} />`
      }
      <div className="mt-14 md:mt-24 relative z-20">
        <${RankedMovieRow} title="Top 10 Movies Today" movies=${data.trending} loading=${loading} />
        <${MovieRow} title="Popular on CineStream" movies=${data.popular} loading=${loading} />
        <${MovieRow} title="Top Rated" movies=${data.topRated} loading=${loading} />
        <${MovieRow} title="Now Playing" movies=${data.nowPlaying} loading=${loading} />
        <${MovieRow} title="Upcoming Releases" movies=${data.upcoming} loading=${loading} />
      </div>
    </div>
  `;
}