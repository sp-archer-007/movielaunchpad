import type { MovieStatus } from "../types";
import styles from "./StatusBadge.module.css";

const STATUS_MAP: Record<MovieStatus, { label: string; className: string }> = {
  funding: { label: "Funding", className: "funding" },
  funded: { label: "Funded", className: "funded" },
  in_production: { label: "In Production", className: "production" },
  completed: { label: "Completed", className: "completed" },
};

export default function StatusBadge({ status }: { status: MovieStatus }) {
  const { label, className } = STATUS_MAP[status];
  return <span className={`${styles.badge} ${styles[className]}`}>{label}</span>;
}