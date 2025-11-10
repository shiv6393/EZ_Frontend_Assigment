import React from "react";

const AboutUs = () => {
  return (
    <section
      className="relative w-full min-h-screen overflow-hidden bg-[#FDD0C1] text-gray-800"
      style={{
        backgroundImage: "url('/BG (2).png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ---------- Page Wrapper ---------- */}
      <div className="relative max-w-[1600px] mx-auto px-10 py-20">
        {/* ---------- Main Content Row ---------- */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-16">
          {/* ---------- LEFT SIDE ---------- */}
          <div className="flex-1 space-y-8">
            {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-serif text-[#0F3255] leading-snug">
              A montage of familiar faces and names.
            </h2>

            {/* Paragraph */}
            <p className="text-base text-gray-700 leading-relaxed max-w-[560px]">
              Some stories come from the biggest names. <br />
              Others begin with bold, rising voices. <br />
              We’ve been fortunate to walk alongside both – listening,
              creating, and building stories that matter.
            </p>

            {/* ---------- Stats Section (Updated) ---------- */}
            <div className="flex flex-wrap  mt-16 justify-start">
              {/* Card 1 */}
              <div
                className="relative shadow-lg text-center transform rotate-[-5deg] transition-transform hover:-translate-y-2 duration-300"
                style={{
                  backgroundImage: "url('/paper-texture.png')", // 🔹 Export this from Figma
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  width: "200px",
                  height: "180px",
                  boxShadow: "0 8px 15px rgba(0, 0, 0, 0.15)",
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <h3 className="text-5xl font-semibold text-[#0F3255]">85+</h3>
                  <p className="text-lg text-[#F15D2B] font-medium mt-2">
                    Projects
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div
                className="relative shadow-lg text-center transform rotate-[2deg] transition-transform hover:-translate-y-2 duration-300"
                style={{
                  backgroundImage: "url('/paper-texture.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  width: "200px",
                  height: "180px",
                  boxShadow: "0 8px 15px rgba(0, 0, 0, 0.15)",
                  marginTop: "20px", // slight staggered effect
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <h3 className="text-5xl font-semibold text-[#0F3255]">50+</h3>
                  <p className="text-lg text-[#F15D2B] font-medium mt-2">
                    Happy Clients
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div
                className="relative shadow-lg text-center transform rotate-[-3deg] transition-transform hover:-translate-y-2 duration-300"
                style={{
                  backgroundImage: "url('/paper-texture.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  width: "200px",
                  height: "180px",
                  boxShadow: "0 8px 15px rgba(0, 0, 0, 0.15)",
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <h3 className="text-5xl font-semibold text-[#0F3255]">10+</h3>
                  <p className="text-lg text-[#F15D2B] font-medium mt-2">
                    Experts Team
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ---------- RIGHT SIDE ---------- */}
          <div className="flex-1 text-center md:text-right space-y-10">
            {/* Cursive Text */}
            <p className="text-xl md:text-2xl italic font-serif text-[#0F3255] leading-relaxed max-w-[600px] mx-auto">
              Every project is more than just a brief – <br />
              it’s a new chapter waiting to be written. <br />
              Together, we’ve crafted tales that inspire, <br />
              connect, and endure.
            </p>

            {/* Illustration */}
            <div className="flex justify-center md:justify-end">
              <img
  src="/mountain.png"
  alt="Mountain Illustration"
  className="absolute object-contain"
  style={{
    width: "500px",
    height: "auto",
    top: "400px",  // distance from bottom edge
    right: "30px",   // distance from right edge
  }}
/>

            </div> 
          </div>
        </div>
      </div>

      {/* ---------- Floating Brand Logos (Single Image) ---------- */}
      <div
        className="absolute flex justify-center items-center"
        style={{
          width: "960.14px",
          height: "946.40px",
          top: "600px",
          left: "50%",
          transform: "translateX(-50%)",
          opacity: "1",
        }}
      >
        <img
          src="/Group 10.png" // 🔹 your single combined brand image
          alt="Brand Logos"
          className="w-full h-full object-contain"
        />
      </div>

      {/* ---------- Bottom Fade ---------- */}
      <div className="absolute bottom-0 left-0 w-full h-[100px] bg-gradient-to-t from-[#FDD0C1] to-transparent"></div>
    </section>
  );
};

export default AboutUs;
