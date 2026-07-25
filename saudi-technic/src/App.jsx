import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Agencies from "./pages/Agencies";
import Clients from "./pages/Clients";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import { GlobalStyle } from "./components/Shared";

export default function App() {
  const [page, setPage] = useState("Home");

  const renderPage = () => {
    switch (page) {
      case "About Us": return <About />;
      case "Products": return <Products />;
      case "Agencies": return <Agencies />;
      case "Clients": return <Clients />;
      case "Careers": return <Careers />;
      case "Contact Us": return <Contact />;
      default: return <Home setPage={setPage} />;
    }
  };

  return (
    <div className="sti-root min-h-screen">
      <GlobalStyle />
      <Navbar page={page} setPage={setPage} />
      {renderPage()}
      <Footer setPage={setPage} />
    </div>
  );
}