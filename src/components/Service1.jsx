import React from "react";

const Service1 = () => {
  return (
    <section
      className="relative mx-auto overflow-hidden text-[#0F3255]"
      style={{
      
        height: "1080px",
        backgroundImage: "url('/BG (2).png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ---------- NAVBAR ---------- */}
    
      {/* ---------- PAGE TITLE ---------- */}
      <div
        className="absolute text-center"
        style={{
          width: "1100px",
          height: "63px",
          top: "130px",
          left: "410px",
        }}
      >
        <h2
          style={{
            fontFamily: "Halant, serif",
            fontWeight: 400,
            fontSize: "36px",
            color: "#252729",
          }}
        >
          “Filmmaking is a chance to live many lifetimes.” — Robert Altman
        </h2>
      </div>

      {/* ---------- Decorative Underline ---------- */}
      <img
        src="/Vector 5.svg"
        alt="Underline"
        className="absolute"
        style={{
          width: "700px",
          height: "28px",
          top: "190px",
          left: "610px",
          objectFit: "cover",
        }}
      />

      {/* ---------- BACK BUTTON ---------- */}
      <button
        className="absolute text-[#F15D2B] border border-[#F15D2B] rounded-full font-medium hover:bg-[#F15D2B] hover:text-white transition"
        style={{
          width: "105px",
          height: "48px",
          top: "250px",
          left: "180px",
        }}
      >
        ← Back
      </button>

      {/* ---------- FILM IMAGE CARD ---------- */}
      <div
        className="absolute bg-white border-2 border-[#0F3255] shadow-lg text-center"
        style={{
          width: "429px",
          height: "548px",
          top: "320px",
          left: "180px",
        }}
      >
        <img
          src="/Frame 30.png"
          alt="Film Production"
          className="w-full h-[480px] object-cover"
        />
        <p className="text-[#0F3255] text-lg font-serif py-2">
          Film Production
        </p>
      </div>

      {/* ---------- DESCRIPTION SECTION ---------- */}
      <div
        className="absolute text-left leading-relaxed"
        style={{
          width: "636px",
          height: "440px",
          top: "350px",
          left: "750px",
        }}
      >
        <p
          className="text-[18px]"
          style={{ fontFamily: "Halant, serif", fontWeight: 400 }}
        >
          Who says films are just an escape? <br />
          We see them as a way to live many lives — to feel, to explore, and to
          tell stories that stay. <br />
          And with each film, we carry new memories and new reasons to keep
          creating.
        </p>

        <ul className="list-disc pl-5 mt-5 text-[18px]" style={{ fontFamily: "Halant, serif" }}>
          <li>Documentaries</li>
          <li>Corporate Videos</li>
          <li>2D Animation Videos</li>
          <li>3D Animation Videos</li>
        </ul>

        <button
          className="mt-8 text-white bg-[#F15D2B] rounded-full py-2 px-6 text-[16px] font-medium hover:bg-[#d84a1f] transition"
          style={{
            width: "139px",
            height: "50px",
          }}
        >
          Explore Now
        </button>
      </div>

      {/* ---------- DECORATIVE ICONS ---------- */}
      {/* Left Camera Icon */}
      <img
        src="/cam1.png"
        alt="Camera Icon"
        className="absolute"
        style={{
          width: "115px",
          height: "110px",
          bottom: "150px",
          left: "180px",
        }}
      />

      {/* Right Film Reel */}
      <img
        src="/filmreel.png"
        alt="Film Reel Icon"
        className="absolute"
        style={{
          width: "115px",
          height: "141px",
          top: "350px",
          right: "150px",
        }}
      />

      {/* Center Tape Reel */}
      <img
        src="/filmicon2.png"
        alt="Tape Reel Icon"
        className="absolute"
        style={{
          width: "113px",
          height: "92px",
          top: "600px",
          right: "300px",
        }}
      />

      {/* Bottom Tripod Icon */}
      <img
        src="/tripod.png"
        alt="Tripod Icon"
        className="absolute"
        style={{
          width: "93px",
          height: "165px",
          bottom: "100px",
          right: "200px",
        }}
      />

      {/* ---------- BOTTOM DECORATIVE BORDER ---------- */}
      <img
        src="/bottom-bar.png"
        alt="Bottom Decorative Border"
        className="absolute"
        style={{
          width: "1920px",
          height: "113px",
          bottom: "0px",
          left: "0px",
          objectFit: "cover",
        }}
      />
    </section>
  );
};

export default Service1;
