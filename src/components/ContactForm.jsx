import React from "react";

const ContactForm = () => {
  return (
    <section
      className="relative w-full min-h-screen bg-[#FDD0C1] overflow-hidden"
      style={{
        backgroundImage: "url('/BG (2).png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-28">

        {/* Grid: Left Text + Right Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* LEFT: Emotional Text Box (Same Style) */}
          <div className="relative z-10 flex justify-center lg:justify-end">
            <div
              className="bg-[#FFF9F5CC] backdrop-blur-sm p-8 sm:p-10 lg:p-12 
                         rounded-md shadow-md border border-white/30
                         max-w-xl w-full"
              style={{
                width: "100%",
                maxWidth: "600px",
                height: "auto",
                minHeight: "145px",
              }}
            >
              <p className="italic font-serif text-lg sm:text-xl lg:text-[18px] 
                            leading-snug text-[#0F3255]">
                Whether you have an idea in mind or simply want to explore how V can
                work together, we’re always a message away. <br className="hidden sm:block" />
                Let’s catch up over coffee or a call — <br className="hidden sm:block" />
                great stories always begin with a good conversation.
              </p>
            </div>
          </div>

          {/* RIGHT: Form (Same Background + Style) */}
          <div className="relative z-20 flex justify-center lg:justify-start">
            <div
              className="rounded-md shadow-lg flex flex-col items-center 
                         p-8 sm:p-10 lg:p-12 w-full max-w-lg"
              style={{
                backgroundImage: "url('/BG (2).png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Heading */}
              <div className="text-center mb-8">
                <h2
                  style={{
                    fontFamily: "Halant, serif",
                    fontWeight: 400,
                    fontSize: "30px",
                    color: "#0F3255",
                  }}
                  className="text-4xl sm:text-5xl lg:text-[30px]"
                >
                  Join the Story
                </h2>
                <p
                  style={{
                    fontFamily: "Halant, serif",
                    fontWeight: 300,
                    fontSize: "18px",
                    marginTop: "8px",
                    color: "#0F3255",
                  }}
                  className="mt-2 text-lg sm:text-xl lg:text-[18px]"
                >
                  Ready to bring your vision to life? Let’s talk.
                </p>
              </div>

              {/* Form */}
              <form className="w-full max-w-[400px] space-y-4">
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full p-3 rounded-md border border-gray-300 
                             bg-white text-[#0F3255] placeholder-gray-600 
                             focus:outline-none focus:ring-2 focus:ring-[#F15D2B]"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full p-3 rounded-md border border-gray-300 
                             bg-white text-[#0F3255] placeholder-gray-600 
                             focus:outline-none focus:ring-2 focus:ring-[#F15D2B]"
                />
                <input
                  type="text"
                  placeholder="Your subject"
                  className="w-full p-3 rounded-md border border-gray-300 
                             bg-white text-[#0F3255] placeholder-gray-600 
                             focus:outline-none focus:ring-2 focus:ring-[#F15D2B]"
                />
                <textarea
                  placeholder="Your message"
                  rows={5}
                  className="w-full p-3 rounded-md border border-gray-300 
                             bg-white text-[#0F3255] placeholder-gray-600 
                             resize-none focus:outline-none focus:ring-2 focus:ring-[#F15D2B]"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-[#F15D2B] text-white py-3 px-6 
                             rounded-full text-lg font-medium 
                             hover:bg-[#d84a1f] transition mt-4"
                >
                  Submit
                </button>
              </form>

              {/* Contact Info */}
              <div className="text-center text-sm mt-6 text-[#0F3255] font-medium">
                <p>wewrite@varnanfilms.co.in | +91 95719 85467</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Mandalas (Same as Original) */}
      <img
        src="/Footer Vector (2).png"
        alt="Bottom Left Mandala"
        className="absolute bottom-0 left-0 w-64 sm:w-80 lg:w-[500px] 
                    opacity-80 -translate-x-1/4 -translate-y-1/4 
                    pointer-events-none z-0"
        loading="lazy"
      />
      <img
        src="/decorative.png"
        alt="Top Right Mandala"
        className="absolute top-0 right-0 w-64 sm:w-80 lg:w-[420px] 
                    opacity-80 translate-x-1/4 -translate-y-1/4 
                    pointer-events-none z-0"
        loading="lazy"
      />

      {/* Bottom Bar */}
      <img
        src="/bottom-bar.png"
        alt="Bottom Border"
        className="absolute bottom-0 left-0 w-full h-3 object-cover z-10"
      />

      {/* Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 
                      bg-gradient-to-t from-[#FDD0C1] to-transparent 
                      pointer-events-none z-10" />
    </section>
  );
};

export default ContactForm;