import React, { useState, useEffect } from 'react';
import { html } from '../jsx.js';
import { endpoints, fetchData } from '../api.js';
import Banner from '../components/Banner.js';
import MovieRow from '../components/MovieRow.js';

export default function NewAndPopular() {
  const [data, setData] = useState({
    trending: [],
    upcoming: [],
    nowPlaying: [],
    featured: null
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAllData = async () => {
      try {
        const [trending, upcoming, nowPlaying] = await Promise.all([
          fetchData(endpoints.trending),
          fetchData(endpoints.upcoming),
          fetchData(endpoints.nowPlaying)
        ]);

        setData({
          trending: trending?.results || [],
          upcoming: upcoming?.results || [],
          nowPlaying: nowPlaying?.results || [],
          featured: trending?.results ? trending.results[0] : null
        });
      } catch (error) {
        console.error("Error loading New & Popular data", error);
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
        <${MovieRow} title="New on CineStream" movies=${data.nowPlaying} loading=${loading} />
        <${MovieRow} title="Trending Now" movies=${data.trending} loading=${loading} />
        <${MovieRow} title="Coming Soon" movies=${data.upcoming} loading=${loading} />
      </div>
    </div>
  `;
}