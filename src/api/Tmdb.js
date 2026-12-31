export const API_KEY = import.meta.env.VITE_TMDB_API_KEY || "";
export const BASE_URL = "https://api.themoviedb.org/3";
export const IMG_URL = "https://image.tmdb.org/t/p/w500";
export const BACKDROP_URL = "https://image.tmdb.org/t/p/original";
export const BACKDROP_SM_URL = "https://image.tmdb.org/t/p/w1280";
export const BACKEND_URL =
  import.meta.env.VITE_API_URL || "https://cinephile-stream-backend-ooc9.vercel.app";

export const getPosterUrl = (path, size = "w500") => {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

export const getBackdropUrl = (path, size = "original") => {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

export const buildTmdbUrl = (path, params = {}) => {
  const search = new URLSearchParams({ api_key: API_KEY });
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  });
  return `${BASE_URL}/${path}?${search.toString()}`;
};
