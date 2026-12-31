import { useEffect, useState } from "react";

const INITIAL_STATE = {
  url: null,
  data: [],
  raw: null,
  totalPages: 1,
  error: null,
};

const useFetch = (url, delay = 0) => {
  const [state, setState] = useState(INITIAL_STATE);

  useEffect(() => {
    if (!url) return undefined;

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Request failed (${res.status})`);
        }
        const json = await res.json();
        setState({
          url,
          data: Array.isArray(json.results) ? json.results : [],
          raw: json,
          totalPages: Math.min(json.total_pages || 1, 500),
          error: null,
        });
      } catch (err) {
        if (err.name === "AbortError") return;
        setState({
          url,
          data: [],
          raw: null,
          totalPages: 1,
          error: "Could not load titles right now. Please try again.",
        });
      }
    }, delay);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [url, delay]);

  const isCurrent = Boolean(url) && state.url === url;

  return {
    data: isCurrent ? state.data : [],
    raw: isCurrent ? state.raw : null,
    totalPages: isCurrent ? state.totalPages : 1,
    loading: Boolean(url) && !isCurrent,
    error: isCurrent ? state.error : null,
  };
};

export default useFetch;
