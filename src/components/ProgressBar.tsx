import styles from "./ProgressBar.module.css";

interface Props {
  current: number;
  goal: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export default function ProgressBar({
  current,
  goal,
  size = "md",
  showLabel = true,
}: Props) {
  const pct = Math.min((current / goal) * 100, 100);
  const funded = pct >= 100;

  return (
    <div className={styles.wrapper}>
      <div className={`${styles.track} ${styles[size]}`}>
        <div
          className={`${styles.fill} ${funded ? styles.funded : ""}`}
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={current}
          aria-valuemin={0}
          aria-valuemax={goal}
          aria-label={`${pct.toFixed(0)}% funded`}
        />
      </div>
      {showLabel && (
        <div className={styles.labels}>
          <span className={styles.pct}>{pct.toFixed(0)}% funded</span>
          <span className={styles.amounts}>
            ${current.toLocaleString()} / ${goal.toLocaleString()}
          </span>
        </div>
      )}
    </div>
  );
}