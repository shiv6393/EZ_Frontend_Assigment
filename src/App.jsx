import React from "react";
import { Routes, Route } from "react-router-dom";
import Hero from "./components/Hero";

import Services from "./components/Services";
import StoriesSection from "./components/TeamSection";
import HighlightReel from "./components/Portfolio";
import ContactForm from "./components/ContactForm";


export default function App() {
  return (
    <div className="font-sans text-gray-800">
      <main className="">
        <Routes>
        
          <Route path="/" element={<Hero />} />
          <Route path="/services" element={<Services />} />
          
          <Route path="/StoriesSection" element={<StoriesSection />} />
        <Route path="/highlight-reel" element={<HighlightReel />} /> 
        
        <Route path="/LetsTalk" element={<ContactForm />} /> 
          {/* <Route path="/about" element={<AboutUs />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<ContactForm />} /> */}
        </Routes>
      </main>
    </div>
  );
}
