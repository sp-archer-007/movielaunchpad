import { useState, useMemo } from "react";
import { MOCK_MOVIES } from "../data/movies";
import MovieCard from "../components/MovieCard";
import type { Genre, MovieStatus } from "../types";
import styles from "./ExplorePage.module.css";

const ALL_GENRES: Genre[] = [
  "Sci-Fi",
  "Thriller",
  "Horror",
  "Drama",
  "Action",
  "Comedy",
  "Documentary",
  "Animation",
  "Romance",
  "Fantasy",
];

const STATUS_OPTIONS: { value: MovieStatus | "all"; label: string }[] = [
  { value: "all", label: "All Status" },
  { value: "funding", label: "Funding" },
  { value: "funded", label: "Funded" },
  { value: "in_production", label: "In Production" },
  { value: "completed", label: "Completed" },
];

type SortKey = "newest" | "most_funded" | "most_supporters" | "ending_soon";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "most_funded", label: "Most Funded" },
  { value: "most_supporters", label: "Most Supporters" },
  { value: "ending_soon", label: "Ending Soon" },
];

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState<Genre | "all">("all");
  const [status, setStatus] = useState<MovieStatus | "all">("all");
  const [sort, setSort] = useState<SortKey>("newest");

  const filtered = useMemo(() => {
    let result = [...MOCK_MOVIES];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.director.toLowerCase().includes(q) ||
          m.genre.toLowerCase().includes(q)
      );
    }

    if (genre !== "all") {
      result = result.filter((m) => m.genre === genre);
    }

    if (status !== "all") {
      result = result.filter((m) => m.status === status);
    }

    switch (sort) {
      case "most_funded":
        result.sort((a, b) => b.raisedAmount - a.raisedAmount);
        break;
      case "most_supporters":
        result.sort((a, b) => b.supporterCount - a.supporterCount);
        break;
      case "ending_soon":
        result.sort(
          (a, b) =>
            new Date(a.endDate).getTime() - new Date(b.endDate).getTime()
        );
        break;
      default:
        result.sort(
          (a, b) =>
            new Date(b.launchDate).getTime() - new Date(a.launchDate).getTime()
        );
    }

    return result;
  }, [search, genre, status, sort]);

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Explore Projects</h1>
          <p className={styles.sub}>
            Discover indie films seeking support and browse their NFT reward
            tiers.
          </p>
        </div>

        {/* Filters */}
        <div className={styles.filters}>
          <div className={styles.searchWrap}>
            <svg
              className={styles.searchIcon}
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search by title, director, or genre..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search movies"
            />
          </div>

          <div className={styles.filterGroup}>
            <select
              className={styles.select}
              value={genre}
              onChange={(e) => setGenre(e.target.value as Genre | "all")}
              aria-label="Filter by genre"
            >
              <option value="all">All Genres</option>
              {ALL_GENRES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>

            <select
              className={styles.select}
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as MovieStatus | "all")
              }
              aria-label="Filter by status"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <select
              className={styles.select}
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="Sort order"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results */}
        <p className={styles.resultCount}>
          {filtered.length} project{filtered.length !== 1 ? "s" : ""} found
        </p>

        {filtered.length > 0 ? (
          <div className={styles.grid}>
            {filtered.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <p className={styles.emptyIcon}>🎞️</p>
            <p className={styles.emptyTitle}>No projects found</p>
            <p className={styles.emptyDesc}>
              Try adjusting your filters or search terms.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}