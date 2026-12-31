import { useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { useWatchlist } from "./Hooks/useWatchlist";
import DetailModal from "./components/DetailModal";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Movies from "./components/Movies";
import MyList from "./components/MyList";
import Navbar from "./components/Navbar";
import Recommend from "./components/Recommend";
import TvShows from "./components/TvShows";

const NotFound = () => (
  <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
    <h1 className="text-5xl font-extrabold text-white">404</h1>
    <p className="mt-3 text-sm text-neutral-400">
      This page doesn&apos;t exist.
    </p>
    <Link
      to="/"
      className="mt-6 rounded bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
    >
      Back to Home
    </Link>
  </main>
);

function App() {
  const [query, setQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);
  const { items: watchlist, isSaved, toggleItem } = useWatchlist();

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-[#141414] text-white">
        <Navbar
          query={query}
          setQuery={setQuery}
          onSelectItem={setSelectedItem}
        />

        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  query={query}
                  onSelectItem={setSelectedItem}
                  isSaved={isSaved}
                  onToggleSave={toggleItem}
                />
              }
            />
            <Route
              path="/movies"
              element={
                <Movies
                  query={query}
                  onSelectItem={setSelectedItem}
                  isSaved={isSaved}
                  onToggleSave={toggleItem}
                />
              }
            />
            <Route
              path="/tv_shows"
              element={
                <TvShows
                  query={query}
                  onSelectItem={setSelectedItem}
                  isSaved={isSaved}
                  onToggleSave={toggleItem}
                />
              }
            />
            <Route
              path="/my-list"
              element={
                <MyList
                  items={watchlist}
                  onSelectItem={setSelectedItem}
                  isSaved={isSaved}
                  onToggleSave={toggleItem}
                />
              }
            />
            <Route path="/recommend" element={<Recommend />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        <Footer />

        <DetailModal
          key={selectedItem ? `${selectedItem.media_type || "movie"}-${selectedItem.id}` : "none"}
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          isSaved={
            selectedItem
              ? isSaved(selectedItem.id, selectedItem.media_type === "tv" ? "tv" : "movie")
              : false
          }
          onToggleSave={toggleItem}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
