import type { NftRewardTier } from "../types";
import { useApp } from "../context/AppContext";
import styles from "./NftRewardCard.module.css";

interface Props {
  tier: NftRewardTier;
  movieId: string;
  movieTitle: string;
}

export default function NftRewardCard({ tier, movieId, movieTitle }: Props) {
  const { walletConnected, connectWallet, addToCollection, addToast } = useApp();
  const soldOut = tier.claimed >= tier.totalSupply;
  const remaining = tier.totalSupply - tier.claimed;
  const claimedPct = (tier.claimed / tier.totalSupply) * 100;

  function handleClaim() {
    if (!walletConnected) {
      addToast({
        type: "info",
        title: "Wallet Required",
        message: "Please connect your wallet first to claim NFTs.",
      });
      connectWallet();
      return;
    }

    if (soldOut) {
      addToast({
        type: "error",
        title: "Sold Out",
        message: `"${tier.name}" is fully claimed.`,
      });
      return;
    }

    addToCollection({
      id: `c-${Date.now()}`,
      movieId,
      movieTitle,
      tierName: tier.name,
      imageUrl: tier.imageUrl,
      mintNumber: tier.claimed + 1,
      totalSupply: tier.totalSupply,
      acquiredDate: new Date().toISOString().split("T")[0],
    });
  }

  return (
    <div className={`${styles.card} ${soldOut ? styles.soldOut : ""}`}>
      <div className={styles.imageWrap}>
        <img
          src={tier.imageUrl}
          alt={`${tier.name} NFT artwork`}
          className={styles.image}
          loading="lazy"
        />
        {soldOut && <div className={styles.soldOutOverlay}>Sold Out</div>}
        {!soldOut && remaining <= 50 && (
          <div className={styles.scarce}>
            Only {remaining} left
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.header}>
          <h4 className={styles.name}>{tier.name}</h4>
          <span className={styles.price}>${tier.pledgeAmount}</span>
        </div>

        <p className={styles.description}>{tier.description}</p>

        <div className={styles.supply}>
          <div className={styles.supplyTrack}>
            <div
              className={styles.supplyFill}
              style={{ width: `${claimedPct}%` }}
            />
          </div>
          <span className={styles.supplyText}>
            {tier.claimed.toLocaleString()} / {tier.totalSupply.toLocaleString()} claimed
          </span>
        </div>

        <ul className={styles.perks}>
          {tier.perks.map((perk) => (
            <li key={perk} className={styles.perk}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {perk}
            </li>
          ))}
        </ul>

        <button
          className={`${styles.claimBtn} ${soldOut ? styles.claimBtnDisabled : ""}`}
          onClick={handleClaim}
          disabled={soldOut}
          aria-label={soldOut ? "Sold out" : `Claim ${tier.name} for $${tier.pledgeAmount}`}
        >
          {soldOut ? "Sold Out" : `Pledge $${tier.pledgeAmount} & Claim NFT`}
        </button>
      </div>
    </div>
  );
}