import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Loader } from "./components/Loader";
import { ScrollToTop } from "./components/ScrollToTop";
import { Home } from "./pages/Home";
import { ShopPage } from "./pages/ShopPage";
import { ResultsPage } from "./pages/ResultsPage";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Loader />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/risultati" element={<ResultsPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
