import React from "react";

const HighlightReel = () => {
  return (
    <section
    className="relative w-full min-h-screen overflow-hidden bg-[#FDD0C1] text-gray-800"
      style={{
        
        backgroundImage: "url('/BG (2).png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ---------- Heading Section ---------- */}
      <div className="text-center mb-8 mt-10">
        <h2
          style={{
            fontFamily: "Halant, serif",
            fontWeight: 400,
             marginTop: "100px",
           
            fontSize: "36px",
            color: "#252729",
          }}
        >
          The Highlight Reel
        </h2>
        <p
          style={{
            fontFamily: "Halant, serif",
            fontWeight: 300,
            fontSize: "20px",
            color: "#252729",
          }}
        >
          Watch the magic we’ve captured.
        </p>
      </div>

      {/* ---------- Left Camera Illustration ---------- */}
      <img
        src="/leftcam.svg"
        alt="Vintage Camera"
        className="absolute"
        style={{
          width: "224px",
          height: "410px",
          top: "150px",
          left: "100px",
        }}
      />

      {/* ---------- Unified Film Frame Container ---------- */}
      <div
        className="absolute flex justify-center items-center"
        style={{
          width: "781px",
          height: "503px",
          top: "200px",
          left: "369px",
        }}
      >
        {/* ---------- Left Frame + Arrow ---------- */}
        <div
          className="absolute left-0 flex justify-center items-center"
          style={{
            width: "95px",
            height: "406px",
          }}
        >
          <img
            src="/Rectangle 45.png"
            alt="Left Frame"
            style={{
              width: "95px",
              height: "206px",
              objectFit: "contain",
            }}
          />
          <img
            src="/Vector 10.png"
            alt="Left Arrow"
            className="absolute"
            style={{
              width: "40px",
              height: "130px",
            }}
          />
        </div>

        {/* ---------- Center Video Thumbnail ---------- */}
        <div
          className="relative flex justify-center items-center z-10"
          style={{
            width: "740px",
            height: "430px",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <img
            src="/Group 11.png"
            alt="Highlight Reel Video"
            className="w-full h-full object-cover"
          />
        </div>

        {/* ---------- Right Frame + Arrow ---------- */}
        <div
          className="absolute right-0 flex justify-center items-center"
          style={{
            width: "95px",
            height: "406px",
          }}
        >
          <img
            src="/Rectangle 45.png"
            alt="Right Frame"
            style={{
              width: "95px",
              height: "406px",
              objectFit: "contain",
            }}
          />
          <img
            src="/Vector 9.png"
            alt="Right Arrow"
            className="absolute"
            style={{
              width: "40px",
              height: "130px",
            }}
          />
        </div>
      </div>

      {/* ---------- Right Decorative Mandala ---------- */}
      <img
        src="/decorative.png"
        alt="Right Pattern"
        className="absolute"
        style={{
          width: "400px",
          height: "400px",
          bottom: "0px",
          right: "0px",
          opacity: "0.8",
        }}
      />

      {/* ---------- Bottom Decorative Border ---------- */}
      {/* <img
        src="/decorative.png"
        alt="Bottom Border"
        className="absolute bottom-0 left-0 w-full"
        style={{
          height: "113px",
          objectFit: "cover",
        }}
      /> */}
    </section>
  );
};

export default HighlightReel;
