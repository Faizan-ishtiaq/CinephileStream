import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { buildTmdbUrl, getPosterUrl } from "../api/Tmdb";
import useFetch from "../Hooks/useFetch";
import { CloseIcon, MenuIcon, SearchIcon } from "./Icons";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/movies", label: "Movies" },
  { to: "/tv_shows", label: "TV Shows" },
  { to: "/my-list", label: "My List" },
  { to: "/recommend", label: "AI Picks" },
];

function Navbar({ query, setQuery, onSelectItem }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const searchRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const safeQuery = (query || "").trim();
  const url = safeQuery
    ? buildTmdbUrl("search/multi", { query: safeQuery })
    : null;

  const { data, loading, error } = useFetch(url, 350);

  const suggestions = data
    .filter((item) => item.media_type === "movie" || item.media_type === "tv")
    .slice(0, 6);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowSuggestions(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleSearchChange = (e) => {
    setQuery(e.target.value);
    setShowSuggestions(true);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!safeQuery) return;
    setShowSuggestions(false);
    if (location.pathname === "/recommend" || location.pathname === "/my-list") {
      navigate("/");
    }
  };

  const handleClearSearch = () => {
    setQuery("");
    setShowSuggestions(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "bg-[#141414]/95 backdrop-blur-md border-b border-white/5"
          : "bg-gradient-to-b from-black/85 via-black/45 to-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            onClick={() => {
              setQuery("");
              setMenuOpen(false);
            }}
            className="shrink-0 text-xl font-extrabold tracking-tight text-[#e50914] sm:text-2xl"
          >
            Cinephile<span className="text-white">Stream</span>
          </Link>

          <ul className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `text-sm transition-colors ${
                      isActive
                        ? "font-semibold text-white"
                        : "font-normal text-neutral-300 hover:text-white"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative" ref={searchRef}>
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <SearchIcon className="pointer-events-none absolute left-3 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                aria-label="Search movies and TV shows"
                placeholder="Titles, shows..."
                value={query}
                onFocus={() => safeQuery && setShowSuggestions(true)}
                onChange={handleSearchChange}
                className="h-9 w-36 rounded bg-black/60 pl-9 pr-8 text-sm text-white placeholder-neutral-400 outline-none ring-1 ring-white/20 transition-all focus:w-48 focus:bg-black/85 focus:ring-white/50 sm:w-52 sm:focus:w-64"
              />
              {query && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="absolute right-2 text-neutral-400 hover:text-white"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              )}
            </form>

            {showSuggestions && safeQuery !== "" && (
              <div className="absolute right-0 top-11 w-72 sm:w-80 overflow-hidden rounded-md bg-[#181818] shadow-2xl ring-1 ring-white/10">
                {loading && (
                  <p className="px-4 py-3 text-xs text-neutral-400">Searching...</p>
                )}

                {!loading && error && (
                  <p className="px-4 py-3 text-xs text-red-400">{error}</p>
                )}

                {!loading && !error && suggestions.length === 0 && (
                  <p className="px-4 py-3 text-xs text-neutral-400">
                    No matches for &ldquo;{safeQuery}&rdquo;
                  </p>
                )}

                {!loading && !error && suggestions.length > 0 && (
                  <ul className="max-h-80 overflow-y-auto divide-y divide-white/5">
                    {suggestions.map((item) => {
                      const title = item.title || item.name;
                      const year = (
                        item.release_date ||
                        item.first_air_date ||
                        ""
                      ).slice(0, 4);
                      const poster = getPosterUrl(item.poster_path, "w92");

                      return (
                        <li key={`${item.media_type}-${item.id}`}>
                          <button
                            type="button"
                            onClick={() => {
                              setShowSuggestions(false);
                              onSelectItem?.(item);
                            }}
                            className="flex w-full items-center gap-3 px-3 py-2 text-left transition hover:bg-white/10"
                          >
                            {poster ? (
                              <img
                                src={poster}
                                alt={title}
                                className="h-12 w-8 shrink-0 rounded-sm object-cover bg-neutral-800"
                              />
                            ) : (
                              <div className="h-12 w-8 shrink-0 rounded-sm bg-neutral-800" />
                            )}
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-white">
                                {title}
                              </p>
                              <p className="text-xs text-neutral-400">
                                {item.media_type === "tv" ? "TV Series" : "Movie"}
                                {year ? ` · ${year}` : ""}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            className="md:hidden p-1.5 text-neutral-200 hover:text-white"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <CloseIcon className="w-6 h-6" />
            ) : (
              <MenuIcon className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/5 bg-[#141414] px-4 py-3">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block py-2.5 text-sm ${
                      isActive
                        ? "font-semibold text-white"
                        : "text-neutral-300 hover:text-white"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
