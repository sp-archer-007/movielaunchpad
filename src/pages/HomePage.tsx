import { Link } from "react-router-dom";
import { MOCK_MOVIES } from "../data/movies";
import MovieCard from "../components/MovieCard";
import styles from "./HomePage.module.css";

const featuredMovies = MOCK_MOVIES.filter((m) => m.featured);
const recentMovies = MOCK_MOVIES.filter((m) => m.status === "funding").slice(0, 4);

const STATS = [
  { value: "$1.2M+", label: "Total Raised" },
  { value: "7,200+", label: "Supporters" },
  { value: "24", label: "Films Launched" },
  { value: "18,000+", label: "NFTs Minted" },
];

export default function HomePage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={`${styles.heroInner} container`}>
          <div className={styles.heroContent}>
            <span className={styles.heroBadge}>Web3 Film Crowdfunding</span>
            <h1 className={styles.heroTitle}>
              Launch Indie Films.
              <br />
              <span className={styles.heroAccent}>Reward Early Believers.</span>
            </h1>
            <p className={styles.heroSub}>
              MovieLaunchpad connects independent filmmakers with passionate
              supporters. Back the films you believe in and earn exclusive NFT
              rewards — from digital collectibles to producer credits and
              premiere passes.
            </p>
            <div className={styles.heroCta}>
              <Link to="/explore" className={styles.btnPrimary}>
                Explore Projects
              </Link>
              <button
                className={styles.btnSecondary}
                onClick={() =>
                  document
                    .getElementById("how-it-works")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                How It Works
              </button>
            </div>
          </div>

          <div className={styles.heroVisual} aria-hidden="true">
            <div className={styles.heroCard}>
              <img
                src={featuredMovies[0]?.posterUrl}
                alt=""
                className={styles.heroCardImg}
              />
              <div className={styles.heroCardGlint} />
            </div>
            <div className={styles.heroCardBg}>
              <img
                src={featuredMovies[1]?.posterUrl}
                alt=""
                className={styles.heroCardImg}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        <div className="container">
          <div className={styles.statsGrid}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Featured Launches</h2>
              <p className={styles.sectionSub}>
                Hand-picked films with exceptional stories and reward tiers.
              </p>
            </div>
            <Link to="/explore" className={styles.viewAll}>
              View All &rarr;
            </Link>
          </div>
          <div className={styles.grid3}>
            {featuredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.section} id="how-it-works">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>How It Works</h2>
              <p className={styles.sectionSub}>
                Three steps to support indie cinema and build your NFT
                collection.
              </p>
            </div>
          </div>
          <div className={styles.stepsGrid}>
            <div className={styles.step}>
              <div className={styles.stepNum}>01</div>
              <h3 className={styles.stepTitle}>Discover</h3>
              <p className={styles.stepDesc}>
                Browse upcoming indie film projects from talented filmmakers
                around the world. Filter by genre, funding status, or NFT
                rewards.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNum}>02</div>
              <h3 className={styles.stepTitle}>Pledge & Claim</h3>
              <p className={styles.stepDesc}>
                Choose a reward tier and pledge your support. Your contribution
                helps bring the film to life, and you instantly receive an
                exclusive NFT.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNum}>03</div>
              <h3 className={styles.stepTitle}>Collect & Enjoy</h3>
              <p className={styles.stepDesc}>
                Your NFTs unlock perks like premiere access, signed memorabilia,
                credits, and more. Trade or keep them as your indie film legacy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Active campaigns */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Currently Funding</h2>
              <p className={styles.sectionSub}>
                Active campaigns you can support right now.
              </p>
            </div>
            <Link to="/explore" className={styles.viewAll}>
              View All &rarr;
            </Link>
          </div>
          <div className={styles.grid4}>
            {recentMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className="container">
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaTitle}>Ready to Launch Your Film?</h2>
            <p className={styles.ctaSub}>
              Join MovieLaunchpad as a filmmaker and get access to a community of
              passionate supporters who want to see your vision come to life.
            </p>
            <button
              className={styles.btnPrimary}
              onClick={() =>
                alert(
                  "Filmmaker onboarding coming soon! This is a demo button."
                )
              }
            >
              Apply as Filmmaker
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}