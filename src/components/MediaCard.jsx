import { getPosterUrl } from "../api/Tmdb";
import { CheckIcon, PlusIcon, StarIcon } from "./Icons";

const MediaCard = ({
  item,
  mediaType = "movie",
  onSelect,
  isSaved = false,
  onToggleSave,
}) => {
  const type = item.media_type === "tv" || item.media_type === "movie"
    ? item.media_type
    : mediaType;
  const title = item.title || item.name || "Untitled";
  const year = (item.release_date || item.first_air_date || "").slice(0, 4);
  const rating = item.vote_average ? item.vote_average.toFixed(1) : null;
  const poster = getPosterUrl(item.poster_path, "w500");

  return (
    <article
      className="group relative flex flex-col cursor-pointer select-none"
      onClick={() => onSelect?.({ ...item, media_type: type })}
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md bg-[#1f1f1f] transition-transform duration-300 ease-out group-hover:scale-[1.03] group-hover:z-10 ring-1 ring-white/5 group-hover:ring-white/25">
        {poster ? (
          <img
            src={poster}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-opacity duration-300"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#1c1c1c] p-4 text-center">
            <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
              No Poster
            </span>
            <span className="mt-2 line-clamp-3 text-sm font-medium text-neutral-300">
              {title}
            </span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 transition-opacity duration-250 group-hover:opacity-100 flex flex-col justify-end p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{title}</p>
              <div className="mt-0.5 flex items-center gap-2 text-xs text-neutral-300">
                {rating && Number(rating) > 0 && (
                  <span className="inline-flex items-center gap-1 text-amber-400 font-medium">
                    <StarIcon className="w-3 h-3" />
                    {rating}
                  </span>
                )}
                {year && <span>{year}</span>}
              </div>
            </div>

            {onToggleSave && (
              <button
                type="button"
                aria-label={isSaved ? `Remove ${title} from My List` : `Add ${title} to My List`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(item, type);
                }}
                className="shrink-0 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/60 text-white transition hover:border-white hover:bg-white hover:text-black"
              >
                {isSaved ? (
                  <CheckIcon className="w-4 h-4" />
                ) : (
                  <PlusIcon className="w-4 h-4" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      <h3 className="mt-2 line-clamp-1 text-sm font-medium text-neutral-200 transition-colors group-hover:text-white">
        {title}
      </h3>
      <div className="mt-0.5 flex items-center gap-2 text-xs text-neutral-500">
        {year && <span>{year}</span>}
        {year && rating && Number(rating) > 0 && <span>·</span>}
        {rating && Number(rating) > 0 && <span>{rating}</span>}
      </div>
    </article>
  );
};

export default MediaCard;
