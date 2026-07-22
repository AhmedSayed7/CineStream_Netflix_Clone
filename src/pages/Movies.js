import React, { useState, useEffect } from 'react';
import { html } from '../jsx.js';
import { endpoints, fetchData } from '../api.js';
import Banner from '../components/Banner.js';
import MovieRow from '../components/MovieRow.js';

export default function Movies() {
  const [data, setData] = useState({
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
        const [popular, topRated, nowPlaying, upcoming] = await Promise.all([
          fetchData(endpoints.popular),
          fetchData(endpoints.topRated),
          fetchData(endpoints.nowPlaying),
          fetchData(endpoints.upcoming)
        ]);

        setData({
          popular: popular?.results || [],
          topRated: topRated?.results || [],
          nowPlaying: nowPlaying?.results || [],
          upcoming: upcoming?.results || [],
          featured: popular?.results ? popular.results[Math.floor(Math.random() * Math.min(popular.results.length, 5))] : null
        });
      } catch (error) {
        console.error("Error loading Movies data", error);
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
        <${MovieRow} title="Popular Movies" movies=${data.popular} loading=${loading} />
        <${MovieRow} title="Top Rated" movies=${data.topRated} loading=${loading} />
        <${MovieRow} title="Now Playing" movies=${data.nowPlaying} loading=${loading} />
        <${MovieRow} title="Upcoming Releases" movies=${data.upcoming} loading=${loading} />
      </div>
    </div>
  `;
}