import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "cinephile_watchlist_v1";

const readStored = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const useWatchlist = () => {
  const [items, setItems] = useState(readStored);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [items]);

  const isSaved = useCallback(
    (id, mediaType) =>
      items.some((item) => item.id === id && item.media_type === mediaType),
    [items]
  );

  const toggleItem = useCallback((item, fallbackMediaType = "movie") => {
    const mediaType = item.media_type || fallbackMediaType;
    setItems((prev) => {
      const exists = prev.some(
        (entry) => entry.id === item.id && entry.media_type === mediaType
      );
      if (exists) {
        return prev.filter(
          (entry) => !(entry.id === item.id && entry.media_type === mediaType)
        );
      }
      return [
        {
          id: item.id,
          media_type: mediaType,
          title: item.title || item.name,
          name: item.name || item.title,
          poster_path: item.poster_path || null,
          backdrop_path: item.backdrop_path || null,
          vote_average: item.vote_average ?? 0,
          release_date: item.release_date || item.first_air_date || "",
          overview: item.overview || "",
        },
        ...prev,
      ];
    });
  }, []);

  return { items, isSaved, toggleItem };
};
