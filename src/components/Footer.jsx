import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#141414] px-4 py-10 text-xs text-neutral-500 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-[#e50914]">
            Cinephile<span className="text-neutral-200">Stream</span>
          </p>
          <p className="mt-1 max-w-md leading-relaxed text-neutral-500">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-neutral-400">
          <Link to="/" className="hover:text-white transition">Home</Link>
          <Link to="/movies" className="hover:text-white transition">Movies</Link>
          <Link to="/tv_shows" className="hover:text-white transition">TV Shows</Link>
          <Link to="/my-list" className="hover:text-white transition">My List</Link>
          <Link to="/recommend" className="hover:text-white transition">AI Picks</Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
