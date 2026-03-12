import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon} aria-hidden="true">
                🎬
              </span>
              <span className={styles.logoText}>
                Movie<strong>Launchpad</strong>
              </span>
            </div>
            <p className={styles.tagline}>
              Empowering independent filmmakers to launch movies and reward
              early supporters with NFTs.
            </p>
          </div>

          <div className={styles.col}>
            <h4 className={styles.heading}>Platform</h4>
            <Link to="/explore" className={styles.link}>
              Explore Movies
            </Link>
            <Link to="/collection" className={styles.link}>
              My Collection
            </Link>
          </div>

          <div className={styles.col}>
            <h4 className={styles.heading}>Resources</h4>
            <span className={styles.link}>Documentation</span>
            <span className={styles.link}>FAQ</span>
            <span className={styles.link}>Blog</span>
          </div>

          <div className={styles.col}>
            <h4 className={styles.heading}>Community</h4>
            <span className={styles.link}>Discord</span>
            <span className={styles.link}>Twitter</span>
            <span className={styles.link}>Telegram</span>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; 2026 MovieLaunchpad. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}