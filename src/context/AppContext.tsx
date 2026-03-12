import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { CollectedNft, ToastMessage } from "../types";
import { MOCK_COLLECTION } from "../data/collection";

interface AppState {
  walletConnected: boolean;
  walletAddress: string;
  collection: CollectedNft[];
  toasts: ToastMessage[];
  connectWallet: () => void;
  disconnectWallet: () => void;
  addToCollection: (nft: CollectedNft) => void;
  addToast: (toast: Omit<ToastMessage, "id">) => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppState | null>(null);

let toastCounter = 0;

export function AppProvider({ children }: { children: ReactNode }) {
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress] = useState("0x7a3F...b92E");
  const [collection, setCollection] = useState<CollectedNft[]>(MOCK_COLLECTION);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((toast: Omit<ToastMessage, "id">) => {
    const id = `toast-${++toastCounter}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const connectWallet = useCallback(() => {
    setWalletConnected(true);
    addToast({
      type: "success",
      title: "Wallet Connected",
      message: `Connected as ${walletAddress}`,
    });
  }, [addToast, walletAddress]);

  const disconnectWallet = useCallback(() => {
    setWalletConnected(false);
    addToast({
      type: "info",
      title: "Wallet Disconnected",
      message: "Your wallet has been disconnected.",
    });
  }, [addToast]);

  const addToCollection = useCallback(
    (nft: CollectedNft) => {
      setCollection((prev) => [nft, ...prev]);
      addToast({
        type: "success",
        title: "NFT Claimed!",
        message: `"${nft.tierName}" from ${nft.movieTitle} added to your collection.`,
      });
    },
    [addToast]
  );

  return (
    <AppContext.Provider
      value={{
        walletConnected,
        walletAddress,
        collection,
        toasts,
        connectWallet,
        disconnectWallet,
        addToCollection,
        addToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}