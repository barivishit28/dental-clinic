import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Gallery from "./components/sections/Gallery";
import Testimonials from "./components/sections/Testimonials";
import FAQ from "./components/sections/FAQS";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";

function App() {
  return (
    <>
      <Navbar /> 
      
      <main>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <FAQ />
      <Contact />
      </main> 
      <Footer />  
      <>
  <div className="w-full py-4 text-center bg-[#efefea] text-sm text-gray-600">
    Developed with ❤️ by{" "}
    <a
      href="https://heyvishit.vercel.app/"
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-gray-900 hover:text-blue-600 transition-colors underline underline-offset-4"
    >
      Vishit Bari
    </a>
  </div>
</>
    </>
    </>
  );
}

export default App; 
