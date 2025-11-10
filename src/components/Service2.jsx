import React from "react";

const Service2 = () => {
  return (
    <section
      className="relative mx-auto overflow-hidden text-[#0F3255]"
      style={{
        width: "1920px",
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
          width: "1037px",
          height: "63px",
          top: "130px",
          left: "440px",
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
          “A brand is a voice, and a product is a souvenir.” — Lisa Gansky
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

      {/* ---------- BRANDING IMAGE CARD ---------- */}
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
          src="/Frame 31 (1).png"
          alt="Branding"
          className="w-full h-[480px] object-cover"
        />
        <p className="text-[#0F3255] text-lg font-serif py-2">Branding</p>
      </div>

      {/* ---------- DESCRIPTION SECTION ---------- */}
      <div
        className="absolute text-left leading-relaxed"
        style={{
          width: "636px",
          height: "484px",
          top: "350px",
          left: "750px",
        }}
      >
        <p
          className="text-[18px]"
          style={{ fontFamily: "Halant, serif", fontWeight: 400 }}
        >
          A brand isn’t just what you see — it’s what you remember, what you
          carry home, and what you trust. <br />
          We shape brands that people remember, return to, and fall in love
          with.
          <br />
          <br />
          V crafts:
        </p>

        <ul
          className="list-disc pl-5 mt-3 text-[18px]"
          style={{ fontFamily: "Halant, serif" }}
        >
          <li>Branding & Communication</li>
          <li>Market Mapping</li>
          <li>Content Management</li>
          <li>Social Media Management</li>
          <li>Rebranding</li>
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
      {/* Bottom-Left Grid Icon */}
      <img
        src="/grid-icon.png"
        alt="Grid Icon"
        className="absolute"
        style={{
          width: "110px",
          height: "110px",
          bottom: "150px",
          left: "180px",
        }}
      />

      {/* Right Star Badge Icon */}
      <img
        src="/badge-star.png"
        alt="Star Badge Icon"
        className="absolute"
        style={{
          width: "130px",
          height: "130px",
          top: "350px",
          right: "150px",
        }}
      />

      {/* Middle Icon on right side */}
      <img
        src="/list-icon.png"
        alt="List Icon"
        className="absolute"
        style={{
          width: "113px",
          height: "113px",
          top: "600px",
          right: "300px",
        }}
      />

      {/* Bottom Medal Icon */}
      <img
        src="/award-icon.png"
        alt="Award Icon"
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

export default Service2;
