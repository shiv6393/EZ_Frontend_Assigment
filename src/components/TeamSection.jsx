import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ Import React Router hook

const StoriesSection = () => {
  const navigate = useNavigate(); // ✅ Initialize navigation

  return (
    <section
      className="relative w-full min-h-screen overflow-hidden bg-[#FDD0C1] text-gray-800"
      style={{
        backgroundImage: "url('/BG (2).png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Background Border */}
      <div className="absolute inset-0 border-[12px] border-[#f4c2a2] opacity-20 pointer-events-none"></div>

      {/* Left Tilted Note */}
      <div
        className="absolute bg-[#FFFDFB] shadow-lg p-6 italic text-[#103255] hidden lg:block"
        style={{
          width: "420px",
          top: "100px",
          left: "150px",
          transform: "rotate(-5deg)",
        }}
      >
        <p className="text-lg leading-relaxed">
          Some craft films. Some build brands. Some curate art. We bring it all
          together — a collective of storytellers driven by one belief: every
          project deserves to be more than just a message; it should become a
          masterpiece.
        </p>
        <p className="text-lg italic mt-4">
          From first spark to final frame, from raw ideas to timeless visuals — we shape stories that stay with you.
        </p>
      </div>

      {/* Mobile version of the note */}
      <div className="lg:hidden absolute top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-[#FFFDFB] shadow-lg p-6 italic text-[#103255] text-center transform -rotate-3">
        <p className="text-base leading-relaxed">
          Some craft films. Some build brands. Some curate art. We bring it all
          together — a collective of storytellers driven by one belief: every
          project deserves to be more than just a message; it should become a
          masterpiece.
        </p>
        <p className="text-base italic mt-4">
          From first spark to final frame — we shape stories that stay with you.
        </p>
      </div>

      {/* India Gate */}
      <img
        src="/indiagate.png"
        alt="India Gate"
        className="absolute object-contain hidden lg:block"
        style={{
          width: "400px",
          height: "300px",
          top: "450px",
          left: "70px",
        }}
      />
      <img
        src="/indiagate.png"
        alt="India Gate"
        className="lg:hidden absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-auto object-contain"
      />

      {/* Branding Experts Label */}
      <div className="absolute hidden lg:block" style={{ top: "330px", left: "600px" }}>
        <img
          src="/Vector (2).svg"
          alt="Left Arrow"
          style={{
            width: "200px",
            height: "180px",
            display: "block",
            margin: "0 auto",
          }}
        />
        <div
          className="text-[#103255] italic text-[22px] text-center mt-2"
          style={{
            position: "relative",
            top: "20px",
            right: "60px",
          }}
        >
          Branding Experts
        </div>
      </div>

      {/* Center Card */}
      <div
        className="absolute flex flex-col items-center justify-center rounded-xl hidden lg:flex"
        style={{
          width: "420px",
          height: "320px",
          top: "250px",
          left: "800px",
        }}
      >
        <img
          src="/Group 2.svg"
          alt="Team Silhouettes"
          className="object-contain w-[380px] h-[280px]"
        />
        <div className="text-center">
          <p className="text-2xl italic text-[#103255]">
            Take a closer look at the stories V bring to life.
          </p>
          <button
            onClick={() => navigate("/highlight-reel")} // ✅ Navigate to Highlight Reel
            className="mt-6 bg-[#F15D2B] text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-[#d84a1f] transition"
            style={{ position: "relative", left: "30px" }}
          >
            View Portfolio
          </button>
        </div>
      </div>

      {/* Mobile Center Card */}
      <div className="lg:hidden absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-md flex flex-col items-center">
        <img
          src="/Group 2.svg"
          alt="Team"
          className="w-64 h-auto object-contain"
        />
        <p className="text-xl italic text-[#103255] text-center mt-4">
          Take a closer look at the stories V bring to life.
        </p>
        <button
          onClick={() => navigate("/highlight-reel")} // ✅ Navigate on click
          className="mt-6 bg-[#F15D2B] text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-[#d84a1f] transition"
        >
          View Portfolio
        </button>
      </div>

      {/* Film Makers Label */}
      <div
        className="absolute hidden lg:flex flex-col items-center italic text-[22px]"
        style={{
          top: "150px",
          left: "900px",
        }}
      >
        <span>Film Makers</span>
        <img
          src="/leftarrow.svg"
          alt="Arrow"
          className="mt-1 w-[140px] h-[80px] object-contain"
        />
      </div>

      {/* Art Curators Label */}
      <div
        className="absolute hidden xl:flex flex-col items-center italic text-[22px]"
        style={{
          top: "200px",
          left: "1700px",
        }}
      >
        <span>Art Curators</span>
        <img
          src="/rightarrow.svg"
          alt="Right Arrow"
          className="mt-2 w-[130px] h-[100px] object-contain"
        />
      </div>
    </section>
  );
};

export default StoriesSection;
