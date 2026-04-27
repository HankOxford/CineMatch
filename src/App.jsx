import React, { useEffect, useState, useCallback } from "react";
import "./index.css";
import MovieCard from "./components/MovieCard";
import CompareView from "./components/CompareView";
import Watchlist from "./components/Watchlist";

const TMDB_API_KEY = "080fc08c92782d3b64107982e5ba518b";
const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_IMG = "https://image.tmdb.org/t/p/w300";

function App() {
  const [movies, setMovies] = useState([]);
  const [genresList, setGenresList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [minYear, setMinYear] = useState(1900);
  const [maxYear, setMaxYear] = useState(new Date().getFullYear());
  const [sortBy, setSortBy] = useState("relevance");
  const [compareIds, setCompareIds] = useState([]);
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const raw = localStorage.getItem("cinematch_watchlist");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Helper function to format TMDB data
  const formatMovie = useCallback((m, currentGenres) => {
    const year = m.release_date ? Number(m.release_date.split("-")[0]) : 0;
    const foundGenre = currentGenres.find((g) => g.id === m.genre_ids?.[0]);
    return {
      id: m.id,
      title: m.title || m.name,
      year,
      genre: foundGenre ? foundGenre.name : "Unknown",
      rating: m.vote_average || 0,
      poster: m.poster_path
        ? `${TMDB_IMG}${m.poster_path}`
        : "https://via.placeholder.com/300x450?text=No+Poster",
    };
  }, []);

  // Sync Watchlist to LocalStorage
  useEffect(() => {
    localStorage.setItem("cinematch_watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  // Initial Data Fetch (Genres and then Popular Movies)
  useEffect(() => {
    let mounted = true;
    const initData = async () => {
      setLoading(true);
      try {
        // 1. Fetch Genres first
        const gRes = await fetch(
          `${TMDB_BASE}/genre/movie/list?api_key=${TMDB_API_KEY}`,
        );
        const gData = await gRes.json();
        const fetchedGenres = gData.genres || [];

        if (mounted) setGenresList(fetchedGenres);

        // 2. Fetch Popular Movies using the fetched genres
        const mRes = await fetch(
          `${TMDB_BASE}/movie/popular?api_key=${TMDB_API_KEY}`,
        );
        const mData = await mRes.json();

        if (mounted && mData.results) {
          setMovies(mData.results.map((m) => formatMovie(m, fetchedGenres)));
        }
      } catch (e) {
        console.error("Fetch Error:", e);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    initData();
    return () => {
      mounted = false;
    };
  }, [formatMovie]);

  // Search Logic with Debounce
  useEffect(() => {
    if (!query.trim()) return;

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${TMDB_BASE}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}`,
        );
        const data = await res.json();
        if (data.results) {
          setMovies(data.results.map((m) => formatMovie(m, genresList)));
        }
      } catch (e) {
        console.error("Search Error:", e);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query, genresList, formatMovie]);

  // Handlers
  const toggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev.slice(-1), id],
    );
  };

  const addToWatchlist = (movie) => {
    if (!watchlist.find((m) => m.id === movie.id)) {
      setWatchlist((prev) => [...prev, movie]);
    }
  };

  // Filter & Sort Logic
  const filtered = movies.filter((m) => {
    const matchesGenre = genre === "All" || m.genre === genre;
    const matchesYear = m.year >= minYear && m.year <= maxYear;
    return matchesGenre && matchesYear;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "newest") return b.year - a.year;
    if (sortBy === "oldest") return a.year - b.year;
    if (sortBy === "highest") return b.rating - a.rating;
    if (sortBy === "alpha") return a.title.localeCompare(b.title);
    return 0;
  });

  const selectedForCompare = movies.filter((m) => compareIds.includes(m.id));

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4 md:p-6">
      <header className="max-w-5xl mx-auto mb-8">
        <h1 className="text-4xl font-bold tracking-tight">CineMatch</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Discover and compare films.
        </p>
      </header>

      <main className="max-w-5xl mx-auto">
        {/* Controls Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
          <input
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="lg:col-span-2 border rounded-lg px-4 py-2 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="border rounded-lg px-3 py-2 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
          >
            <option value="All">All Genres</option>
            {genresList.map((g) => (
              <option key={g.id} value={g.name}>
                {g.name}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <input
              type="number"
              value={minYear}
              onChange={(e) => setMinYear(Number(e.target.value))}
              className="w-full border rounded-lg px-2 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
              placeholder="Min"
            />
            <input
              type="number"
              value={maxYear}
              onChange={(e) => setMaxYear(Number(e.target.value))}
              className="w-full border rounded-lg px-2 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
              placeholder="Max"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border rounded-lg px-3 py-2 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
          >
            <option value="relevance">Relevance</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="highest">Highest Rating</option>
            <option value="alpha">A-Z</option>
          </select>
        </section>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Results ({sorted.length})</h2>
              {loading && (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sorted.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isCompared={compareIds.includes(movie.id)}
                  onToggleCompare={() => toggleCompare(movie.id)}
                  onAdd={() => addToWatchlist(movie)}
                />
              ))}
            </div>
          </div>

          <aside className="w-full lg:w-80 space-y-6">
            <CompareView
              movies={selectedForCompare}
              clear={() => setCompareIds([])}
            />
            <Watchlist
              items={watchlist}
              remove={(id) =>
                setWatchlist(watchlist.filter((m) => m.id !== id))
              }
              clear={() => setWatchlist([])}
            />
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
