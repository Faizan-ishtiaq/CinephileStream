import { Link } from "react-router-dom";
import MediaCard from "./MediaCard";

const MyList = ({ items, onSelectItem, isSaved, onToggleSave }) => {
  return (
    <main className="mx-auto min-h-screen max-w-[1600px] px-4 pt-24 pb-16 sm:px-8 lg:px-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          My List
        </h1>
        <p className="mt-1 text-sm text-neutral-400">
          Titles saved to your browser for quick access later.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-lg border border-white/10 bg-[#1a1a1a] px-6 py-16 text-center">
          <p className="text-lg font-medium text-neutral-200">
            Your list is empty
          </p>
          <p className="mt-2 text-sm text-neutral-400">
            Click the + button on any movie or series to save it here.
          </p>
          <Link
            to="/movies"
            className="mt-6 inline-block rounded bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
          >
            Browse Movies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {items.map((item) => (
            <MediaCard
              key={`${item.media_type}-${item.id}`}
              item={item}
              mediaType={item.media_type}
              onSelect={onSelectItem}
              isSaved={isSaved(item.id, item.media_type)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      )}
    </main>
  );
};

export default MyList;
