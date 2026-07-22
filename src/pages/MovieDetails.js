import React, { useState, useEffect } from 'react';
import { html } from '../jsx.js';
import { endpoints, fetchData, BACKDROP_BASE_URL, IMAGE_BASE_URL } from '../api.js';
import { useAuth } from '../AuthContext.js';

export default function MovieDetails({ mediaId, mediaType = 'movie' }) {
  const { user, toggleWatchlist, isInWatchlist } = useAuth();
  const [media, setMedia] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);

  const isPremium = user?.subscription === 'premium';
  const inWatchlist = isInWatchlist(parseInt(mediaId));

  useEffect(() => {
    const loadDetails = async () => {
      setLoading(true);
      try {
        const [details, videos, credits] = await Promise.all([
          fetchData(endpoints.details(mediaId, mediaType)),
          fetchData(endpoints.videos(mediaId, mediaType)),
          fetchData(endpoints.credits(mediaId, mediaType))
        ]);

        setMedia(details);
        setCast(credits?.cast?.slice(0, 10) || []);
        
        const officialTrailer = videos?.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube') || videos?.results?.find(v => v.site === 'YouTube');
        setTrailer(officialTrailer);
      } catch (error) {
        console.error("Error loading media details", error);
      } finally {
        setLoading(false);
        window.scrollTo(0, 0);
      }
    };

    loadDetails();
  }, [mediaId, mediaType]);

  if (loading) return html`
    <div className="h-screen bg-[#141414] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  `;
  
  if (!media) return html`
    <div className="h-screen bg-[#141414] flex flex-col items-center justify-center gap-4">
      <p className="text-xl text-gray-400">Content not found</p>
      <a href="#/" className="bg-white text-black px-6 py-2 rounded font-bold">Back to Home</a>
    </div>
  `;

  const formatCurrency = (amount) => {
    if (!amount) return 'N/A';
    return `$${(amount / 1000000).toFixed(1)}M`;
  };

  const handleRestrictedAction = (e) => {
    if (!isPremium) {
      e.preventDefault();
      window.location.hash = '#/subscription';
    }
  };

  const handleToggleWatchlist = () => {
    toggleWatchlist({ ...media, media_type: mediaType });
  };

  const title = media.title || media.name;
  const releaseDate = media.release_date || media.first_air_date;
  const runtime = media.runtime || (media.episode_run_time ? media.episode_run_time[0] : null);

  return html`
    <div className="min-h-screen bg-[#141414] pb-20">
      <div className="fixed top-6 left-4 md:top-28 md:left-8 z-[60]">
        <button onClick=${() => window.history.back()} className="flex items-center justify-center w-10 h-10 md:w-auto md:h-auto md:px-4 md:py-2 text-white bg-black/60 hover:bg-black/80 rounded-full transition-all backdrop-blur-md group shadow-xl border border-white/10">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-5 md:w-5 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="hidden md:inline ml-2 text-sm font-medium">Back</span>
        </button>
      </div>

      <div 
        className="relative h-[50vh] md:h-[75vh] lg:h-[85vh] bg-cover bg-center"
        style=${{ backgroundImage: `url(${BACKDROP_BASE_URL}${media.backdrop_path})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent" />
      </div>

      <div className="max-w-[1600px] mx-auto px-4 md:px-12 -mt-24 md:-mt-40 lg:-mt-56 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-20">
          <div className="flex-1 min-w-0">
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-4 drop-shadow-2xl leading-tight break-words">${title}</h1>
            
            <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs md:text-sm font-semibold mb-6 text-gray-300">
              <span className="text-green-400 font-bold">${Math.round(media.vote_average * 10)}% Match</span>
              <span>${releaseDate?.split('-')[0]}</span>
              <span className="border border-gray-500 px-1.5 py-0.5 text-[10px] rounded text-gray-400">HD</span>
              ${runtime && html`<span>${runtime}m</span>`}
              ${media.number_of_seasons && html`<span>${media.number_of_seasons} Seasons</span>`}
              ${media.adult && html`<span className="border border-red-600 px-1.5 py-0.5 text-[10px] rounded text-red-600">18+</span>`}
            </div>

            <div className="flex gap-3 md:gap-4 mb-8">
              <button 
                onClick=${handleRestrictedAction}
                className="flex-1 md:flex-none bg-white text-black px-8 py-3 rounded-md font-bold flex items-center justify-center gap-2 hover:bg-white/80 transition-all transform active:scale-95 shadow-lg"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                ${isPremium ? 'Play' : 'Upgrade to Watch'}
              </button>
              <button 
                onClick=${handleToggleWatchlist}
                className="flex-1 md:flex-none bg-gray-600/60 text-white px-8 py-3 rounded-md font-bold flex items-center justify-center gap-2 hover:bg-gray-600/80 transition-all transform active:scale-95 backdrop-blur-md shadow-lg"
              >
                ${inWatchlist ? html`
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                ` : html`
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                `}
                My List
              </button>
            </div>

            <p className="text-base md:text-lg lg:text-xl text-gray-200 mb-8 leading-relaxed max-w-4xl drop-shadow-sm">${media.overview}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              <div>
                <h3 className="text-gray-500 text-xs md:text-sm font-medium mb-3 uppercase tracking-wider">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  ${media.genres?.map(g => html`<span key=${g.id} className="bg-gray-800/80 border border-gray-700 px-3 py-1 rounded-full text-[10px] md:text-xs text-gray-300">${g.name}</span>`)}
                </div>
              </div>
              <div>
                <h3 className="text-gray-500 text-xs md:text-sm font-medium mb-3 uppercase tracking-wider">Production</h3>
                <p className="text-xs md:text-sm text-gray-300">${(media.production_companies || []).slice(0, 3).map(c => c.name).join(', ')}</p>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-gray-500 text-xs md:text-sm font-medium mb-4 uppercase tracking-wider">Top Cast</h3>
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
                ${cast.map(person => html`
                  <div key=${person.id} className="flex-none w-24 text-center">
                    <div className="w-20 h-20 mx-auto mb-2 rounded-full overflow-hidden border-2 border-gray-800 shadow-lg">
                      <img 
                        src="${person.profile_path ? IMAGE_BASE_URL + person.profile_path : 'https://via.placeholder.com/100x100?text=No+Image'}" 
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <p className="text-[10px] font-bold text-white truncate px-1">${person.name}</p>
                    <p className="text-[9px] text-gray-500 truncate px-1">${person.character}</p>
                  </div>
                `)}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-[320px] xl:w-[400px] shrink-0">
            <h3 className="text-gray-500 text-xs md:text-sm font-medium mb-4 uppercase tracking-wider">Trailer & Clips</h3>
            ${!isPremium ? html`
              <div 
                onClick=${() => window.location.hash = '#/subscription'}
                className="aspect-video bg-gray-900/50 rounded-xl border border-gray-800 flex flex-col items-center justify-center text-center p-6 cursor-pointer group hover:bg-gray-800/50 transition-all"
              >
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <h4 className="text-white font-bold mb-2">Premium Feature</h4>
                <p className="text-xs text-gray-400">Upgrade to Premium to watch trailers and exclusive clips.</p>
                <button className="mt-4 text-xs font-bold text-red-500 hover:text-red-400">Upgrade Now →</button>
              </div>
            ` : trailer ? html`
              <div className="aspect-video rounded-xl overflow-hidden shadow-2xl bg-black border border-gray-800 group relative">
                <iframe 
                  width="100%" 
                  height="100%" 
                  src="https://www.youtube.com/embed/${trailer.key}?autoplay=0&modestbranding=1&rel=0" 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            ` : html`
              <div className="aspect-video bg-gray-900/50 rounded-xl border border-gray-800 flex flex-col items-center justify-center text-gray-500 gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span className="text-sm">No Trailer Available</span>
              </div>
            `}
            
            <div className="mt-8 p-6 bg-gray-900/30 rounded-xl border border-gray-800/50 backdrop-blur-sm">
              <h4 className="text-white font-bold mb-4 text-sm md:text-base">${mediaType === 'movie' ? 'Movie' : 'TV Show'} Info</h4>
              <div className="space-y-3 text-xs md:text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Status</span>
                  <span className="text-gray-300">${media.status}</span>
                </div>
                ${mediaType === 'movie' && html`
                  <div className="flex justify-between">
                    <span className="text-gray-500">Budget</span>
                    <span className="text-gray-300">${isPremium ? formatCurrency(media.budget) : 'Premium only'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Revenue</span>
                    <span className="text-gray-300">${isPremium ? formatCurrency(media.revenue) : 'Premium only'}</span>
                  </div>
                `}
                ${mediaType === 'tv' && html`
                  <div className="flex justify-between">
                    <span className="text-gray-500">Seasons</span>
                    <span className="text-gray-300">${media.number_of_seasons}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Episodes</span>
                    <span className="text-gray-300">${media.number_of_episodes}</span>
                  </div>
                `}
                <div className="flex justify-between">
                  <span className="text-gray-500">Original Language</span>
                  <span className="text-gray-300 uppercase">${media.original_language}</span>
                </div>
              </div>
              ${!isPremium && mediaType === 'movie' && html`
                <div className="mt-4 pt-4 border-t border-gray-800">
                  <p className="text-[10px] text-gray-500 italic">Some financial details are restricted to Premium members.</p>
                </div>
              `}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}