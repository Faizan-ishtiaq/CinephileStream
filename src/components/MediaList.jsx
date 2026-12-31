import { useState } from "react";
import { buildTmdbUrl } from "../api/Tmdb";
import useFetch from "../Hooks/useFetch";
import MediaCard from "./MediaCard";

const MOVIE_FILTERS = [
  { id: "popular", label: "Popular" },
  { id: "top_rated", label: "Top Rated" },
  { id: "now_playing", label: "Now Playing" },
  { id: "upcoming", label: "Upcoming" },
];

const TV_FILTERS = [
  { id: "popular", label: "Popular" },
  { id: "airing_today", label: "Airing Today" },
  { id: "on_the_air", label: "On the Air" },
  { id: "top_rated", label: "Top Rated" },
];

const MediaList = ({ mediaType, query, onSelectItem, isSaved, onToggleSave }) => {
  const [type, setType] = useState("popular");
  const safeQuery = (query || "").trim();
  const paginationKey = `${mediaType}|${type}|${safeQuery}`;
  const [pagination, setPagination] = useState({ key: paginationKey, page: 1 });
  const page = pagination.key === paginationKey ? pagination.page : 1;

  const url = safeQuery
    ? buildTmdbUrl(`search/${mediaType}`, { query: safeQuery, page })
    : buildTmdbUrl(`${mediaType}/${type}`, { page });

  const { data: items, totalPages, loading, error } = useFetch(
    url,
    safeQuery ? 400 : 0
  );

  const filters = mediaType === "movie" ? MOVIE_FILTERS : TV_FILTERS;
  const heading = mediaType === "movie" ? "Movies" : "TV Shows";

  const handleFilterChange = (nextType) => {
    setType(nextType);
    setPagination({ key: `${mediaType}|${nextType}|${safeQuery}`, page: 1 });
  };

  const changePage = (nextPage) => {
    setPagination({ key: paginationKey, page: nextPage });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="mx-auto min-h-screen max-w-[1600px] px-4 pt-24 pb-16 sm:px-8 lg:px-12">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {safeQuery ? `Search: ${safeQuery}` : heading}
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            {safeQuery
              ? `Showing matching ${heading.toLowerCase()}`
              : `Browse ${heading.toLowerCase()} by category`}
          </p>
        </div>

        {!safeQuery && (
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => handleFilterChange(filter.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  type === filter.id
                    ? "bg-white text-black"
                    : "bg-white/10 text-neutral-200 hover:bg-white/20"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {loading && (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div key={idx}>
              <div className="skeleton aspect-[2/3] w-full rounded-md" />
              <div className="skeleton mt-2 h-3.5 w-3/4 rounded" />
              <div className="skeleton mt-1.5 h-3 w-1/3 rounded" />
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-md border border-red-500/30 bg-red-500/10 p-6 text-center text-sm text-red-300">
          {error}
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-lg font-medium text-neutral-200">No titles found</p>
          <p className="mt-1 text-sm text-neutral-400">
            {safeQuery
              ? `Try a different search term than "${safeQuery}".`
              : "Please check back shortly."}
          </p>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {items.map((item) => (
              <MediaCard
                key={item.id}
                item={item}
                mediaType={mediaType}
                onSelect={onSelectItem}
                isSaved={isSaved?.(item.id, mediaType)}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => changePage(page - 1)}
                disabled={page <= 1}
                className="rounded border border-white/20 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
              >
                Previous
              </button>

              <span className="text-sm text-neutral-400">
                Page <span className="font-semibold text-white">{page}</span> of{" "}
                {totalPages}
              </span>

              <button
                type="button"
                onClick={() => changePage(page + 1)}
                disabled={page >= totalPages}
                className="rounded border border-white/20 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
};

export default MediaList;
