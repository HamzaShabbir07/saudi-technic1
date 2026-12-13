import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Partners from "./pages/Partners";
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
      case "Partners": return <Partners />;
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
      <a
        href="https://wa.me/966555382647"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-6 right-6 z-[60] flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
      >
        <svg viewBox="0 0 24 24" className="h-11 w-11 fill-current" aria-hidden="true">
          <path d="M20.52 3.48A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.333.158 11.89c0 2.096.547 4.142 1.588 5.946L0 24l6.335-1.662a11.9 11.9 0 0 0 5.708 1.453h.005c6.554 0 11.89-5.334 11.893-11.89a11.82 11.82 0 0 0-3.476-8.413ZM12.05 21.39h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.511-5.26c.002-5.45 4.438-9.884 9.893-9.884 2.64.001 5.12 1.03 6.985 2.898a9.825 9.825 0 0 1 2.893 6.99c-.003 5.45-4.44 9.884-9.887 9.884Zm5.421-7.403c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.064 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z" />
        </svg>
      </a>
    </div>
  );
}