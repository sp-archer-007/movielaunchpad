import { useParams, Link } from "react-router-dom";
import { MOCK_MOVIES } from "../data/movies";
import ProgressBar from "../components/ProgressBar";
import StatusBadge from "../components/StatusBadge";
import NftRewardCard from "../components/NftRewardCard";
import styles from "./MovieDetailPage.module.css";

export default function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const movie = MOCK_MOVIES.find((m) => m.id === id);

  if (!movie) {
    return (
      <div className={styles.notFound}>
        <div className="container">
          <p className={styles.notFoundIcon}>🎬</p>
          <h1 className={styles.notFoundTitle}>Movie Not Found</h1>
          <p className={styles.notFoundDesc}>
            The project you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/explore" className={styles.backBtn}>
            &larr; Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const daysLeft = Math.max(
    0,
    Math.ceil(
      (new Date(movie.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    )
  );

  const fundedPct = Math.min(
    (movie.raisedAmount / movie.goalAmount) * 100,
    100
  );

  return (
    <div className={styles.page}>
      {/* Banner */}
      <div className={styles.banner}>
        <img
          src={movie.bannerUrl}
          alt=""
          className={styles.bannerImg}
          aria-hidden="true"
        />
        <div className={styles.bannerOverlay} />
      </div>

      <div className="container">
        <Link to="/explore" className={styles.breadcrumb}>
          &larr; Back to Explore
        </Link>

        <div className={styles.layout}>
          {/* Main Info */}
          <div className={styles.main}>
            <div className={styles.titleRow}>
              <StatusBadge status={movie.status} />
              <span className={styles.genre}>{movie.genre}</span>
            </div>

            <h1 className={styles.title}>{movie.title}</h1>
            <p className={styles.tagline}>{movie.tagline}</p>

            <div className={styles.directorRow}>
              <svg
                width="16"
                height="16"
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
              Directed by <strong>{movie.director}</strong>
            </div>

            <div className={styles.synopsis}>
              <h2 className={styles.sectionLabel}>Synopsis</h2>
              <p>{movie.synopsis}</p>
            </div>

            {/* NFT Rewards */}
            <div className={styles.rewardsSection}>
              <h2 className={styles.sectionLabel}>NFT Reward Tiers</h2>
              <p className={styles.sectionSub}>
                Pledge to support this film and claim your exclusive NFT. Each
                tier unlocks unique perks and collectibles.
              </p>
              <div className={styles.rewardsGrid}>
                {movie.nftRewards.map((tier) => (
                  <NftRewardCard
                    key={tier.id}
                    tier={tier}
                    movieId={movie.id}
                    movieTitle={movie.title}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.card}>
              <div className={styles.fundingHeader}>
                <span className={styles.raised}>
                  ${movie.raisedAmount.toLocaleString()}
                </span>
                <span className={styles.goal}>
                  of ${movie.goalAmount.toLocaleString()} goal
                </span>
              </div>

              <ProgressBar
                current={movie.raisedAmount}
                goal={movie.goalAmount}
                size="lg"
                showLabel={false}
              />

              <div className={styles.fundingPct}>
                {fundedPct.toFixed(0)}% funded
              </div>

              <div className={styles.statsRow}>
                <div className={styles.stat}>
                  <span className={styles.statVal}>
                    {movie.supporterCount.toLocaleString()}
                  </span>
                  <span className={styles.statLbl}>Supporters</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statVal}>{daysLeft}</span>
                  <span className={styles.statLbl}>Days Left</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statVal}>
                    {movie.nftRewards.length}
                  </span>
                  <span className={styles.statLbl}>NFT Tiers</span>
                </div>
              </div>

              <div className={styles.dates}>
                <div className={styles.dateRow}>
                  <span className={styles.dateLabel}>Launched</span>
                  <span className={styles.dateValue}>
                    {new Date(movie.launchDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className={styles.dateRow}>
                  <span className={styles.dateLabel}>Ends</span>
                  <span className={styles.dateValue}>
                    {new Date(movie.endDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Test Actions</h3>
              <p className={styles.cardDesc}>
                Demo buttons to simulate platform interactions.
              </p>
              <div className={styles.testButtons}>
                <button
                  className={styles.testBtn}
                  onClick={() =>
                    alert(
                      `Sharing "${movie.title}" — link copied to clipboard! (demo)`
                    )
                  }
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                    <polyline points="16 6 12 2 8 6" />
                    <line x1="12" y1="2" x2="12" y2="15" />
                  </svg>
                  Share Project
                </button>
                <button
                  className={styles.testBtn}
                  onClick={() =>
                    alert(
                      `You're now following "${movie.title}" — you'll be notified of updates! (demo)`
                    )
                  }
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  Follow Updates
                </button>
                <button
                  className={styles.testBtn}
                  onClick={() =>
                    alert(
                      `Report submitted for "${movie.title}" — our team will review it. (demo)`
                    )
                  }
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                    <line x1="4" y1="22" x2="4" y2="15" />
                  </svg>
                  Report Issue
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}