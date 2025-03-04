import React from "react";


import HeroSection from "./components/HeroSection";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";
import BrandCarousel from "./components/BrandCarousel";
import Services from "./components/Services";
import NavigationBar from "./components/Navbar";
import ContactUs from "./components/ContactUs";
import ProductDetails from "./components/ProductDetails";
import ProductImage from "./components/ProductImage";
import WhyChooseUs from "./components/WhyChooseUs";

function App() {
  return (
    <div>
      <NavigationBar />
      <HeroSection />
      <AboutUs/>
      <Services />
      <ProductImage/>
      <ProductDetails/>
      <WhyChooseUs/>
      <BrandCarousel/>
      <ContactUs/>
      <Footer />
    </div>
  );
}

export default App;
