import React from "react";

const Service3 = () => {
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
      <header
        className="flex items-center justify-between border-b border-[#0F3255] bg-[#FFF7F6CC] backdrop-blur-sm absolute top-0 left-0 px-20"
        style={{
          width: "1920px",
          height: "103px",
        }}
      >
        {/* Left Logo */}
        <div className="flex items-center">
          <img
            src="/VFilms Logo.png"
            alt="V Films Logo"
            style={{
              width: "120px",
              height: "50px",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Right Menu Icon */}
        <div>
          <img
            src="/menu-icon.png"
            alt="Menu Icon"
            style={{
              width: "50px",
              height: "50px",
            }}
          />
        </div>
      </header>

      {/* ---------- PAGE TITLE ---------- */}
      <div
        className="absolute text-center"
        style={{
          width: "1102px",
          height: "29px",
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
          “V take art where it belongs — to its people.” — Vernita Verma
        </h2>
      </div>

      {/* ---------- Decorative Underline ---------- */}
      <img
        src="/heading-bar.png"
        alt="Underline"
        className="absolute"
        style={{
          width: "700px",
          height: "28px",
          top: "185px",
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

      {/* ---------- ART CURATION IMAGE CARD ---------- */}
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
          src="/Frame 31 (2).png"
          alt="Art Curation"
          className="w-full h-[480px] object-cover"
        />
        <p className="text-[#0F3255] text-lg font-serif py-2">Art Curation</p>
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
          Art isn’t meant to sit on distant walls — it’s meant to breathe, to
          travel, to belong. <br />
          Through every festival, every performance, and every gathering, we
          help stories find their stage and their people.
          <br />
          <br />
          V curates:
        </p>

        <ul
          className="list-disc pl-5 mt-3 text-[18px]"
          style={{ fontFamily: "Halant, serif" }}
        >
          <li>Art Festivals</li>
          <li>Live Performances</li>
          <li>Community Events</li>
          <li>Cultural Storytelling</li>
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
      {/* Bottom-Left Art Tools Icon */}
      <img
        src="/art-tools.png"
        alt="Art Tools Icon"
        className="absolute"
        style={{
          width: "115px",
          height: "115px",
          bottom: "150px",
          left: "180px",
        }}
      />

      {/* Right Frame Icon */}
      <img
        src="/frame-icon.png"
        alt="Frame Icon"
        className="absolute"
        style={{
          width: "141px",
          height: "141px",
          top: "350px",
          right: "150px",
        }}
      />

      {/* Middle Icon on right side */}
      <img
        src="/pattern-icon.png"
        alt="Pattern Icon"
        className="absolute"
        style={{
          width: "113px",
          height: "113px",
          top: "600px",
          right: "300px",
        }}
      />

      {/* Bottom Art Gallery Icon */}
      <img
        src="/gallery-icon.png"
        alt="Gallery Icon"
        className="absolute"
        style={{
          width: "165px",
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

export default Service3;
