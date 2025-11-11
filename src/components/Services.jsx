import React from "react";
import Service1 from "./Service1";
import Service2 from "./Service2";
import Service3 from "./Service3";

const Services = () => {
  return (
    <>
    <section
      className="relative w-full min-h-screen overflow-hidden bg-[#FDD0C1] text-gray-800"
      style={{
        backgroundImage: "url('/BG (2).png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
     
      <div
        className="absolute text-center"
        style={{
          width: "100vh",
          height: "63px",
          top: "80px",
          left: "563px",
          fontFamily: "Halant, serif",
          fontWeight: 400,
          fontSize: "36px",
          lineHeight: "100%",
          color: "#252729",
        }}
      >
        The storyboard reveals the breadth of our craft.
      </div>

      
      <img
        src="/Vector 5.svg"
        alt="Decorative Bar"
        className="absolute"
        style={{
          width: "878.05px",
          height: "28.70px",
          top: "138px",
          left: "520px",
          objectFit: "contain",
        }}
      />

      
      <div
        className="absolute flex justify-center gap-16"
        style={{
          top: "190px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
       
        <div
          className="relative bg-white shadow-lg"
          style={{
            width: "400px",
            height: "448px",
            transform: "rotate(-6deg)",
            border: "none",
          }}
        >
          <img
            src="/Frame 31.png"
            alt="Film Production"
            
            
          />
        
          <img
            src="/tape.png"
            alt="Tape"
            className="absolute"
            style={{
              width: "234px",
              height: "106px",
              top: "-40px",
              left: "50%",
              transform: "translateX(-50%) rotate(-2deg)",
            }}
          />
         
        </div>

        
        <div
          className="relative bg-white shadow-lg"
          style={{
            width: "400px",
            height: "448px",
            transform: "rotate(0deg)",
            border: "none",
          }}
        >
          <img
            src="/tape.png"
            alt="Tape"
            className="absolute"
            style={{
              width: "234px",
              height: "106px",
              top: "-40px",
              left: "50%",
              transform: "translateX(-50%) rotate(1deg)",
            }}
          />
          <img
            src="/Frame 31 (1).png"
            alt="Branding"
           
          />

        </div>

        
        <div
          className="relative bg-white shadow-lg"
          style={{
            width: "400px",
            height: "48px",
            transform: "rotate(5deg)",
            border: "none",
          }}
        >
          <img
            src="/tape.png"
            alt="Tape"
            className="absolute"
            style={{
              width: "234px",
              height: "106px",
              top: "-40px",
              left: "50%",
              transform: "translateX(-50%) rotate(3deg)",
            }}
          />
          <img
            src="/Frame 31 (2).png"
            alt="Art Curation"
           
          />
      
        </div>
      </div>

     
      <img
        src="/Frame 33 (1).svg"
        alt="Bottom Decorative Border"
        className="absolute"
        style={{
          width: "1920px",
          height: "80.47px",
          bottom: "0px",
          left: "0px",
          objectFit: "cover",
        }}
      />
    </section>
    <Service1 />
    <Service2 />
    <Service3 />
    </>
    
  );
};

export default Services;
