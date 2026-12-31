import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { buildTmdbUrl } from "../api/Tmdb";
import useFetch from "../Hooks/useFetch";
import MediaCard from "./MediaCard";

import "swiper/css";
import "swiper/css/navigation";

const SKELETON_COUNT = 7;

const MovieRow = ({
  title,
  endpoint,
  mediaType = "movie",
  query = "",
  onSelectItem,
  isSaved,
  onToggleSave,
}) => {
  const safeQuery = (query || "").trim();

  const url = safeQuery
    ? buildTmdbUrl(`search/${mediaType}`, { query: safeQuery })
    : buildTmdbUrl(endpoint);

  const { data: movies, loading, error } = useFetch(url, safeQuery ? 400 : 0);

  if (!loading && !error && movies.length === 0) {
    if (!safeQuery) return null;
    return (
      <section className="mb-10 px-4 sm:px-8 lg:px-12">
        <h2 className="mb-3 text-lg font-semibold text-white sm:text-xl">
          {title}
        </h2>
        <p className="text-sm text-neutral-400">
          No matches found for &ldquo;{safeQuery}&rdquo;.
        </p>
      </section>
    );
  }

  return (
    <section className="mb-10">
      <h2 className="mb-3 px-4 text-lg font-semibold tracking-tight text-white sm:px-8 sm:text-xl lg:px-12">
        {title}
      </h2>

      {loading && (
        <div className="grid grid-cols-2 gap-3 px-4 sm:grid-cols-4 sm:px-8 md:grid-cols-5 lg:grid-cols-6 lg:px-12 xl:grid-cols-7">
          {Array.from({ length: SKELETON_COUNT }).map((_, idx) => (
            <div key={idx} className={idx >= 2 ? "hidden sm:block" : ""}>
              <div className="skeleton aspect-[2/3] w-full rounded-md" />
              <div className="skeleton mt-2 h-3.5 w-3/4 rounded" />
            </div>
          ))}
        </div>
      )}

      {error && (
        <p className="px-4 text-sm text-red-400 sm:px-8 lg:px-12">{error}</p>
      )}

      {!loading && !error && (
        <div className="row-swiper-wrap px-4 sm:px-8 lg:px-12">
          <Swiper
            className="row-swiper"
            modules={[Navigation]}
            navigation
            spaceBetween={12}
            breakpoints={{
              320: { slidesPerView: 2.15, slidesPerGroup: 2 },
              480: { slidesPerView: 3.1, slidesPerGroup: 3 },
              768: { slidesPerView: 4.15, slidesPerGroup: 4 },
              1024: { slidesPerView: 5.2, slidesPerGroup: 5 },
              1280: { slidesPerView: 6.2, slidesPerGroup: 6 },
              1536: { slidesPerView: 7.2, slidesPerGroup: 7 },
            }}
          >
            {movies.map((movie) => {
              const type =
                movie.media_type === "tv" || movie.media_type === "movie"
                  ? movie.media_type
                  : mediaType;

              return (
                <SwiperSlide key={`${type}-${movie.id}`}>
                  <MediaCard
                    item={movie}
                    mediaType={type}
                    onSelect={onSelectItem}
                    isSaved={isSaved?.(movie.id, type)}
                    onToggleSave={onToggleSave}
                  />
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      )}
    </section>
  );
};

export default MovieRow;
