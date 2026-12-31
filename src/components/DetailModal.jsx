import { useEffect, useState } from "react";
import { buildTmdbUrl, getBackdropUrl, getPosterUrl } from "../api/Tmdb";
import useFetch from "../Hooks/useFetch";
import { CheckIcon, CloseIcon, PlayIcon, PlusIcon, StarIcon } from "./Icons";

const DetailModal = ({ item, onClose, isSaved, onToggleSave }) => {
  const [showTrailer, setShowTrailer] = useState(false);

  const mediaType = item?.media_type === "tv" ? "tv" : "movie";
  const detailUrl = item
    ? buildTmdbUrl(`${mediaType}/${item.id}`, {
        append_to_response: "videos,credits",
      })
    : null;

  const { raw: details, loading } = useFetch(detailUrl, 0);

  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const data = details || item;
  const title = data.title || data.name || "Untitled";
  const year = (data.release_date || data.first_air_date || "").slice(0, 4);
  const rating = data.vote_average ? data.vote_average.toFixed(1) : null;
  const backdrop =
    getBackdropUrl(data.backdrop_path, "w1280") ||
    getPosterUrl(data.poster_path, "w500");

  const trailer = details?.videos?.results?.find(
    (v) => v.site === "YouTube" && v.type === "Trailer"
  ) || details?.videos?.results?.find((v) => v.site === "YouTube");

  const runtime =
    mediaType === "movie" && details?.runtime
      ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`
      : mediaType === "tv" && details?.number_of_seasons
        ? `${details.number_of_seasons} ${
            details.number_of_seasons === 1 ? "Season" : "Seasons"
          }`
        : null;

  const genres = details?.genres?.map((g) => g.name).slice(0, 4) || [];
  const cast = details?.credits?.cast?.slice(0, 6).map((c) => c.name) || [];

  const watchUrl =
    mediaType === "movie"
      ? `https://vsembed.ru/embed/movie/${item.id}`
      : `https://vsembed.ru/embed/tv/${item.id}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 px-3 py-8 backdrop-blur-sm sm:py-12"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="modal-panel relative w-full max-w-3xl overflow-hidden rounded-lg bg-[#181818] shadow-2xl ring-1 ring-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-3 top-3 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-[#181818]/90 text-white transition hover:bg-neutral-700"
        >
          <CloseIcon className="w-5 h-5" />
        </button>

        {/* Backdrop / Trailer */}
        <div className="relative aspect-video w-full bg-[#0f0f0f]">
          {showTrailer && trailer ? (
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&rel=0`}
              title={`${title} trailer`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          ) : (
            <>
              {backdrop ? (
                <img
                  src={backdrop}
                  alt={title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-neutral-500">
                  No preview available
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/25 to-transparent" />

              <div className="absolute bottom-5 left-6 right-6">
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl drop-shadow">
                  {title}
                </h2>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {trailer ? (
                    <button
                      type="button"
                      onClick={() => setShowTrailer(true)}
                      className="inline-flex items-center gap-2 rounded bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
                    >
                      <PlayIcon className="w-4 h-4" />
                      Play Trailer
                    </button>
                  ) : (
                    <a
                      href={watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
                    >
                      <PlayIcon className="w-4 h-4" />
                      Watch Now
                    </a>
                  )}

                  {trailer && (
                    <a
                      href={watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded bg-neutral-600/70 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-600"
                    >
                      Watch Stream
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onToggleSave(data, mediaType)}
                    aria-label={isSaved ? "Remove from My List" : "Add to My List"}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-[#2a2a2a]/70 text-white transition hover:border-white"
                  >
                    {isSaved ? (
                      <CheckIcon className="w-4 h-4" />
                    ) : (
                      <PlusIcon className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Metadata body */}
        <div className="grid gap-6 p-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-300">
              {rating && Number(rating) > 0 && (
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-400">
                  <StarIcon className="w-3.5 h-3.5" />
                  {rating} / 10
                </span>
              )}
              {year && <span>{year}</span>}
              {runtime && <span>{runtime}</span>}
              <span className="rounded border border-neutral-600 px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-neutral-300">
                {mediaType === "tv" ? "Series" : "Movie"}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-200">
              {data.overview || "No synopsis available for this title."}
            </p>
          </div>

          <div className="space-y-3 text-xs leading-relaxed text-neutral-400">
            {loading && !details && (
              <div className="space-y-2">
                <div className="skeleton h-3 w-3/4 rounded" />
                <div className="skeleton h-3 w-1/2 rounded" />
              </div>
            )}
            {genres.length > 0 && (
              <p>
                <span className="text-neutral-500">Genres: </span>
                <span className="text-neutral-200">{genres.join(", ")}</span>
              </p>
            )}
            {cast.length > 0 && (
              <p>
                <span className="text-neutral-500">Cast: </span>
                <span className="text-neutral-200">{cast.join(", ")}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailModal;
