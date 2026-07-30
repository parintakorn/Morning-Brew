import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import BestSeller from "./components/BestSeller";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Location from "./components/Location";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] font-sans antialiased text-[#2D2D2D]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <BestSeller />
        <WhyChooseUs />
        <Gallery />
        <Reviews />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
