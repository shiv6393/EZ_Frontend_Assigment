import React from "react";
import AboutUs from "./AboutUs";
import TeamSection from "./TeamSection";
import Services from "./Services";
import Portfolio from "./Portfolio";
import ContactForm from "./ContactForm";
import Service1 from "./Service1";
import Service2 from "./Service2";
import Service3 from "./Service3";
import { Menu } from "lucide-react";

export default function Hero() {
  return (
    <>
      {/* HERO SECTION - FULLY RESPONSIVE */}
      <section
        className="relative w-full min-h-screen bg-[#FDD0C1] text-gray-800 overflow-hidden flex flex-col justify-center items-center px-6 py-16 md:py-0"
        style={{
          backgroundImage: "url('/BG (2).png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Decorative Border */}
        <div className="absolute inset-0 border-[8px] md:border-[12px] border-[#f4c2a2] opacity-20 pointer-events-none"></div>

        {/* Mobile Menu Icon */}
        <div className="absolute top-8 right-6 md:hidden z-50">
          <Menu className="w-8 h-8 text-[#0e2236]" />
        </div>

        {/* Desktop Navbar Icon (Hamburger)
        <div className="hidden md:block absolute right-10 top-10 text-[#0e2236] cursor-pointer z-50">
          <div className="w-10 h-[2px] bg-[#0e2236] mb-2"></div>
          <div className="w-10 h-[2px] bg-[#0e2236] mb-2"></div>
          <div className="w-10 h-[2px] bg-[#0e2236]"></div>
        </div> */}

        {/* Mandala + Logo Container */}
        <div className="relative w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-0">
          {/* Left: Mandala + Logo */}
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[565px] lg:h-[565px] flex-shrink-0">
            {/* Mandala Background */}
            <div
              className="absolute inset-0 bg-no-repeat bg-contain bg-center opacity-30"
              style={{
                backgroundImage: "url('/Hero Mandala.png')",
              }}
            ></div>

            {/* Logo */}
            <img
              src="/VFilms Logo.png"
              alt="VFilms Logo"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-auto sm:w-64 lg:w-[388px] lg:h-[150px] object-contain"
            />
          </div>

          {/* Right: Text Content */}
          <div className="flex flex-col gap-6 lg:gap-8 max-w-xl text-center lg:text-left">
            {/* Main Heading */}
            <h1
              className="text-[#0F3255] italic leading-tight font-['Island_Moments'] 
                           text-4xl sm:text-5xl md:text-6xl lg:text-6xl 
                           tracking-wide"
              style={{ lineHeight: "1.2" }}
            >
              Varnan is where stories find
              <br className="hidden sm:block" /> their voice and form
            </h1>

            {/* Subheading */}
            <p
              className="text-[#d14529] font-medium font-['Playfair_Display'] 
                           text-2xl sm:text-3xl md:text-4xl"
            >
              Films . Brands . Art
            </p>

            {/* Paragraph */}
            <p
              className="text-gray-700 leading-relaxed font-['Inter'] 
                           text-sm sm:text-base md:text-lg 
                           max-w-md mx-auto lg:mx-0"
            >
              Since 2009, V’ve been telling stories – stories of people, their
              journeys, and the places that shape them. Some begin in polished
              boardrooms, others in humble village squares. But every story starts
              the same way – by listening with intention. V believes it takes trust,
              patience, and an eye for the unseen to capture what truly matters. V
              doesn’t just tell stories – V honors them.
            </p>
          </div>
        </div>
      </section>

      {/* OTHER SECTIONS - Keep them responsive too */}
      <div className="w-full">
        <TeamSection />
        <AboutUs />
        <Services />
        <Portfolio />
       
        <Service1 />
        <Service2 />
        <Service3 />
        <ContactForm />
      </div>
    </>
  );
}