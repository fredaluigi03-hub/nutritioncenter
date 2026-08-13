import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Loader } from "./components/Loader";
import { ScrollToTop } from "./components/ScrollToTop";
import { Home } from "./pages/Home";
import { ShopPage } from "./pages/ShopPage";
import { ProductPage } from "./pages/ProductPage";
import { ResultsPage } from "./pages/ResultsPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { ChiSiamoPage } from "./pages/ChiSiamoPage";
import { BookingPage } from "./pages/BookingPage";
import { AccountPage } from "./pages/AccountPage";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Loader />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/shop/:slug" element={<ProductPage />} />
        <Route path="/risultati" element={<ResultsPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/chi-siamo" element={<ChiSiamoPage />} />
        <Route path="/prenota" element={<BookingPage />} />
        <Route path="/account" element={<AccountPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
