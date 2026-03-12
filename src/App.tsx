import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ToastContainer from "./components/Toast";
import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import MovieDetailPage from "./pages/MovieDetailPage";
import CollectionPage from "./pages/CollectionPage";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/movie/:id" element={<MovieDetailPage />} />
          <Route path="/collection" element={<CollectionPage />} />
        </Routes>
      </main>
      <Footer />
      <ToastContainer />
    </>
  );
}