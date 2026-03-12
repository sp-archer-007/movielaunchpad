import { Link } from "react-router-dom";
import type { Movie } from "../types";
import ProgressBar from "./ProgressBar";
import StatusBadge from "./StatusBadge";
import styles from "./MovieCard.module.css";

interface Props {
  movie: Movie;
}

export default function MovieCard({ movie }: Props) {
  const daysLeft = Math.max(
    0,
    Math.ceil(
      (new Date(movie.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    )
  );

  return (
    <Link to={`/movie/${movie.id}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={movie.posterUrl}
          alt={`${movie.title} poster`}
          className={styles.image}
          loading="lazy"
        />
        <div className={styles.overlay}>
          <StatusBadge status={movie.status} />
          {movie.featured && <span className={styles.featured}>Featured</span>}
        </div>
        <div className={styles.genreTag}>{movie.genre}</div>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{movie.title}</h3>
        <p className={styles.tagline}>{movie.tagline}</p>

        <div className={styles.meta}>
          <span className={styles.director}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            {movie.director}
          </span>
          {movie.status === "funding" && (
            <span className={styles.daysLeft}>{daysLeft}d left</span>
          )}
        </div>

        <ProgressBar
          current={movie.raisedAmount}
          goal={movie.goalAmount}
          size="sm"
          showLabel={false}
        />

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              ${(movie.raisedAmount / 1000).toFixed(0)}k
            </span>
            <span className={styles.statLabel}>raised</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {movie.supporterCount.toLocaleString()}
            </span>
            <span className={styles.statLabel}>supporters</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{movie.nftRewards.length}</span>
            <span className={styles.statLabel}>NFT tiers</span>
          </div>
        </div>
      </div>
    </Link>
  );
}