const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';
export const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/w1280';
export const POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w500';
export const THUMBNAIL_BASE_URL = 'https://image.tmdb.org/t/p/w300';

export const endpoints = {
  trending: `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`,
  popular: `${BASE_URL}/movie/popular?api_key=${API_KEY}`,
  topRated: `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`,
  nowPlaying: `${BASE_URL}/movie/now_playing?api_key=${API_KEY}`,
  upcoming: `${BASE_URL}/movie/upcoming?api_key=${API_KEY}`,

  trendingTV: `${BASE_URL}/trending/tv/week?api_key=${API_KEY}`,
  popularTV: `${BASE_URL}/tv/popular?api_key=${API_KEY}`,
  topRatedTV: `${BASE_URL}/tv/top_rated?api_key=${API_KEY}`,
  onTheAirTV: `${BASE_URL}/tv/on_the_air?api_key=${API_KEY}`,

  search: (query) => `${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
  details: (id, type = 'movie') => `${BASE_URL}/${type}/${id}?api_key=${API_KEY}`,
  videos: (id, type = 'movie') => `${BASE_URL}/${type}/${id}/videos?api_key=${API_KEY}`,
  credits: (id, type = 'movie') => `${BASE_URL}/${type}/${id}/credits?api_key=${API_KEY}`,
  recommendations: (id, type = 'movie') => `${BASE_URL}/${type}/${id}/recommendations?api_key=${API_KEY}`
};

const memoryCache = new Map();
const inflight = new Map();
const LS_PREFIX = 'cineStream_cache_v1:';
const DEFAULT_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

const readLSCache = (url) => {
  try {
    const raw = localStorage.getItem(LS_PREFIX + url);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    if (typeof parsed.timestamp !== 'number') return null;
    if (Date.now() - parsed.timestamp > DEFAULT_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
};

const writeLSCache = (url, data) => {
  try {
    localStorage.setItem(LS_PREFIX + url, JSON.stringify({ timestamp: Date.now(), data }));
  } catch {
    // ignore quota errors
  }
};

export const fetchData = async (url, options = {}) => {
  const { signal, ttlMs = DEFAULT_TTL_MS, force = false } = options;

  if (!force) {
    if (memoryCache.has(url)) return memoryCache.get(url);

    const cached = readLSCache(url);
    if (cached !== null) {
      memoryCache.set(url, cached);
      return cached;
    }
  }

  if (inflight.has(url)) return inflight.get(url);

  const p = (async () => {
    try {
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      memoryCache.set(url, data);
      if (ttlMs > 0) writeLSCache(url, data);
      return data;
    } catch (error) {
      if (error?.name === 'AbortError') throw error;
      console.error('Fetch error:', error);
      return null;
    } finally {
      inflight.delete(url);
    }
  })();

  inflight.set(url, p);
  return p;
};
