import React, { useState, useEffect } from 'react';
import { html } from '../jsx.js';
import { endpoints, fetchData } from '../api.js';
import Banner from '../components/Banner.js';
import MovieRow from '../components/MovieRow.js';

export default function TVShows() {
  const [data, setData] = useState({
    trending: [],
    popular: [],
    topRated: [],
    onTheAir: [],
    featured: null
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAllData = async () => {
      try {
        const [trending, popular, topRated, onTheAir] = await Promise.all([
          fetchData(endpoints.trendingTV),
          fetchData(endpoints.popularTV),
          fetchData(endpoints.topRatedTV),
          fetchData(endpoints.onTheAirTV)
        ]);

        setData({
          trending: trending?.results || [],
          popular: popular?.results || [],
          topRated: topRated?.results || [],
          onTheAir: onTheAir?.results || [],
          featured: trending?.results ? trending.results[Math.floor(Math.random() * Math.min(trending.results.length, 5))] : null
        });
      } catch (error) {
        console.error("Error loading TV data", error);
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
        <${MovieRow} title="Trending TV Shows" movies=${data.trending} loading=${loading} />
        <${MovieRow} title="Popular on CineStream" movies=${data.popular} loading=${loading} />
        <${MovieRow} title="Top Rated" movies=${data.topRated} loading=${loading} />
        <${MovieRow} title="On The Air" movies=${data.onTheAir} loading=${loading} />
      </div>
    </div>
  `;
}