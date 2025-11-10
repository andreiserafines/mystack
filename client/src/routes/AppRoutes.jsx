import LandingPage from "../pages/LandingPage";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 transition-colors duration-300 p-2 items-center justify-between flex flex-col">
      <Navbar />
      <LandingPage />
      <Footer />
    </div>
  );
}
