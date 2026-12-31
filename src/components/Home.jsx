import { buildTmdbUrl, getBackdropUrl } from "../api/Tmdb";
import useFetch from "../Hooks/useFetch";
import { CheckIcon, InfoIcon, PlayIcon, PlusIcon, StarIcon } from "./Icons";
import MovieRow from "./MovieRow";

const Home = ({ query, onSelectItem, isSaved, onToggleSave }) => {
  const safeQuery = (query || "").trim();
  const heroUrl = !safeQuery ? buildTmdbUrl("trending/movie/day") : null;
  const { data: trending, loading: heroLoading } = useFetch(heroUrl, 0);

  const featured =
    trending.find((item) => item.backdrop_path && item.overview) || trending[0];

  if (safeQuery) {
    return (
      <main className="min-h-screen bg-[#141414] pt-24 pb-12">
        <h1 className="mb-8 px-4 text-2xl font-semibold text-white sm:px-8 sm:text-3xl lg:px-12">
          Results for &ldquo;{safeQuery}&rdquo;
        </h1>
        <MovieRow
          title="Movies"
          endpoint="trending/movie/day"
          mediaType="movie"
          query={safeQuery}
          onSelectItem={onSelectItem}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
        />
        <MovieRow
          title="TV Shows"
          endpoint="trending/tv/day"
          mediaType="tv"
          query={safeQuery}
          onSelectItem={onSelectItem}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
        />
      </main>
    );
  }

  const heroBackdrop = featured
    ? getBackdropUrl(featured.backdrop_path, "original")
    : null;
  const heroTitle = featured?.title || featured?.name;
  const heroYear = (
    featured?.release_date ||
    featured?.first_air_date ||
    ""
  ).slice(0, 4);
  const heroRating = featured?.vote_average
    ? featured.vote_average.toFixed(1)
    : null;
  const heroSaved = featured ? isSaved(featured.id, "movie") : false;

  return (
    <main className="min-h-screen bg-[#141414] pb-12">
      {/* Hero Billboard */}
      <section className="relative h-[76vh] min-h-[500px] max-h-[820px] w-full overflow-hidden bg-[#141414]">
        {heroLoading && (
          <div className="skeleton h-full w-full" />
        )}

        {!heroLoading && heroBackdrop && (
          <>
            <img
              src={heroBackdrop}
              alt={heroTitle || "Featured title"}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/65 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/20 to-black/30" />
          </>
        )}

        {featured && (
          <div className="absolute inset-0 flex items-end pb-24 sm:pb-32">
            <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12">
              <div className="max-w-xl">
                <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl drop-shadow-md">
                  {heroTitle}
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-neutral-200">
                  {heroRating && Number(heroRating) > 0 && (
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-400">
                      <StarIcon className="w-3.5 h-3.5" />
                      {heroRating}
                    </span>
                  )}
                  {heroYear && <span>{heroYear}</span>}
                  <span className="rounded border border-white/30 px-1.5 py-0.5 text-[11px] font-medium uppercase tracking-wider">
                    Trending
                  </span>
                </div>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-200 sm:text-base drop-shadow">
                  {featured.overview}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectItem({ ...featured, media_type: "movie" })
                    }
                    className="inline-flex items-center gap-2 rounded bg-white px-6 py-2.5 text-sm font-semibold text-black transition hover:bg-neutral-200"
                  >
                    <PlayIcon className="w-4 h-4" />
                    Watch
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectItem({ ...featured, media_type: "movie" })
                    }
                    className="inline-flex items-center gap-2 rounded bg-neutral-500/45 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-neutral-500/65"
                  >
                    <InfoIcon className="w-4 h-4" />
                    More Info
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSave(featured, "movie")}
                    aria-label={heroSaved ? "Remove from My List" : "Add to My List"}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-black/40 text-white backdrop-blur-sm transition hover:border-white"
                  >
                    {heroSaved ? (
                      <CheckIcon className="w-4 h-4" />
                    ) : (
                      <PlusIcon className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Catalog rows */}
      <div className="relative z-10 -mt-12 sm:-mt-20">
        <MovieRow
          title="Popular Movies"
          endpoint="movie/popular"
          mediaType="movie"
          onSelectItem={onSelectItem}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
        />
        <MovieRow
          title="Airing Today"
          endpoint="tv/airing_today"
          mediaType="tv"
          onSelectItem={onSelectItem}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
        />
        <MovieRow
          title="Top Rated Movies"
          endpoint="movie/top_rated"
          mediaType="movie"
          onSelectItem={onSelectItem}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
        />
        <MovieRow
          title="Top Rated Series"
          endpoint="tv/top_rated"
          mediaType="tv"
          onSelectItem={onSelectItem}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
        />
        <MovieRow
          title="Upcoming Movies"
          endpoint="movie/upcoming"
          mediaType="movie"
          onSelectItem={onSelectItem}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
        />
        <MovieRow
          title="On the Air"
          endpoint="tv/on_the_air"
          mediaType="tv"
          onSelectItem={onSelectItem}
          isSaved={isSaved}
          onToggleSave={onToggleSave}
        />
      </div>
    </main>
  );
};

export default Home;
