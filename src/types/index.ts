export type Genre =
  | "Sci-Fi"
  | "Drama"
  | "Horror"
  | "Comedy"
  | "Action"
  | "Documentary"
  | "Thriller"
  | "Animation"
  | "Romance"
  | "Fantasy";

export type MovieStatus = "funding" | "funded" | "in_production" | "completed";

export interface NftRewardTier {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  pledgeAmount: number;
  totalSupply: number;
  claimed: number;
  perks: string[];
}

export interface Movie {
  id: string;
  title: string;
  tagline: string;
  synopsis: string;
  genre: Genre;
  director: string;
  posterUrl: string;
  bannerUrl: string;
  trailerUrl: string | null;
  status: MovieStatus;
  goalAmount: number;
  raisedAmount: number;
  supporterCount: number;
  launchDate: string;
  endDate: string;
  nftRewards: NftRewardTier[];
  featured: boolean;
}

export interface CollectedNft {
  id: string;
  movieId: string;
  movieTitle: string;
  tierName: string;
  imageUrl: string;
  mintNumber: number;
  totalSupply: number;
  acquiredDate: string;
}

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  title: string;
  message: string;
}