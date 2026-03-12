import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import styles from "./CollectionPage.module.css";

export default function CollectionPage() {
  const { collection, walletConnected, connectWallet } = useApp();

  if (!walletConnected) {
    return (
      <div className={styles.page}>
        <div className="container">
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon} aria-hidden="true">
              🔒
            </span>
            <h1 className={styles.emptyTitle}>Connect Your Wallet</h1>
            <p className={styles.emptyDesc}>
              Connect your wallet to view your NFT collection from supported
              films.
            </p>
            <button className={styles.connectBtn} onClick={connectWallet}>
              Connect Wallet
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>My Collection</h1>
            <p className={styles.sub}>
              Your NFT rewards from films you've supported. {collection.length}{" "}
              item{collection.length !== 1 ? "s" : ""} total.
            </p>
          </div>
        </div>

        {collection.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon} aria-hidden="true">
              🎞️
            </span>
            <h2 className={styles.emptyTitle}>No NFTs Yet</h2>
            <p className={styles.emptyDesc}>
              Support a film project to claim your first NFT reward.
            </p>
            <Link to="/explore" className={styles.connectBtn}>
              Explore Projects
            </Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {collection.map((nft) => (
              <div key={nft.id} className={styles.card}>
                <div className={styles.imageWrap}>
                  <img
                    src={nft.imageUrl}
                    alt={`${nft.tierName} NFT`}
                    className={styles.image}
                    loading="lazy"
                  />
                  <div className={styles.mintBadge}>
                    #{nft.mintNumber} / {nft.totalSupply}
                  </div>
                </div>
                <div className={styles.body}>
                  <h3 className={styles.tierName}>{nft.tierName}</h3>
                  <Link
                    to={`/movie/${nft.movieId}`}
                    className={styles.movieLink}
                  >
                    {nft.movieTitle}
                  </Link>
                  <div className={styles.meta}>
                    <span className={styles.date}>
                      Acquired{" "}
                      {new Date(nft.acquiredDate).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <div className={styles.actions}>
                    <button
                      className={styles.actionBtn}
                      onClick={() =>
                        alert(
                          `Viewing "${nft.tierName}" details on blockchain explorer (demo)`
                        )
                      }
                    >
                      View on Chain
                    </button>
                    <button
                      className={styles.actionBtnSecondary}
                      onClick={() =>
                        alert(
                          `Listing "${nft.tierName}" on marketplace (demo)`
                        )
                      }
                    >
                      List for Sale
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}