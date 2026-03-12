import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/collection", label: "My Collection" },
];

export default function Navbar() {
  const { walletConnected, walletAddress, connectWallet, disconnectWallet } =
    useApp();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.nav} role="navigation" aria-label="Main navigation">
      <div className={`${styles.inner} container`}>
        <Link to="/" className={styles.logo} aria-label="MovieLaunchpad Home">
          <span className={styles.logoIcon} aria-hidden="true">
            🎬
          </span>
          <span className={styles.logoText}>
            Movie<strong>Launchpad</strong>
          </span>
        </Link>

        <div className={`${styles.links} ${menuOpen ? styles.linksOpen : ""}`}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`${styles.link} ${
                location.pathname === link.to ? styles.linkActive : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className={styles.actions}>
          {walletConnected ? (
            <button
              className={styles.walletBtn}
              onClick={disconnectWallet}
              aria-label="Disconnect wallet"
            >
              <span className={styles.walletDot} />
              <span className={styles.walletAddr}>{walletAddress}</span>
            </button>
          ) : (
            <button
              className={styles.connectBtn}
              onClick={connectWallet}
              aria-label="Connect wallet"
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
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M16 12h2" />
                <path d="M2 10h20" />
              </svg>
              Connect Wallet
            </button>
          )}

          <button
            className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu} role="menu">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
              role="menuitem"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}