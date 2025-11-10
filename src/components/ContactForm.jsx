import React, { useState } from "react";

const ContactForm = () => {
  // 🔹 State variables
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 🔹 Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔹 Validate email format
  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  // 🔹 Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // 🔸 Frontend Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setError("All fields are required.");
      return;
    }
    if (!validateEmail(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess("✅ Form Submitted Successfully!");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setError("Something went wrong. Please try again later.");
      }
    } catch (error) {
      setError("Network error. Please check your connection.");
    }
  };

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
      {/* ---------- Main Container ---------- */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

        {/* ---------- Left Text Box ---------- */}
        <div className="relative z-10 flex justify-center lg:justify-end">
          <div
            className="bg-[#FFF9F5CC] backdrop-blur-sm p-8 sm:p-10 lg:p-12 rounded-md shadow-md border border-white/30 max-w-xl w-full"
            style={{ maxWidth: "600px" }}
          >
            <p className="italic font-serif text-lg sm:text-xl lg:text-[18px] leading-snug text-[#0F3255]">
              Whether you have an idea in mind or simply want to explore how V can
              work together, we’re always a message away. <br />
              Let’s catch up over coffee or a call — great stories always begin with a
              good conversation.
            </p>
          </div>
        </div>

        {/* ---------- Right Form Section ---------- */}
        <div className="relative z-20 flex justify-center lg:justify-start">
          <div
            className="rounded-md shadow-lg flex flex-col items-center p-8 sm:p-10 lg:p-12 w-full max-w-lg"
            style={{
              backgroundImage: "url('/BG (2).png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Heading */}
            <div className="text-center mb-8">
              <h2
                className="font-['Halant'] text-[#0F3255] text-[30px] font-normal"
              >
                Join the Story
              </h2>
              <p className="font-['Halant'] text-[#0F3255] text-[18px] mt-2 font-light">
                Ready to bring your vision to life? Let’s talk.
              </p>
            </div>

            {/* ---------- Form ---------- */}
            <form onSubmit={handleSubmit} className="w-full max-w-[400px] space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 rounded-md border border-gray-300 bg-white text-[#0F3255] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#F15D2B]"
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-md border border-gray-300 bg-white text-[#0F3255] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#F15D2B]"
              />
              <input
                type="text"
                name="phone"
                placeholder="Your phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 rounded-md border border-gray-300 bg-white text-[#0F3255] placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#F15D2B]"
              />
              <textarea
                name="message"
                placeholder="Your message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3 rounded-md border border-gray-300 bg-white text-[#0F3255] placeholder-gray-600 resize-none focus:outline-none focus:ring-2 focus:ring-[#F15D2B]"
              ></textarea>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#F15D2B] text-white py-3 px-6 rounded-full text-lg font-medium hover:bg-[#d84a1f] transition mt-4"
              >
                Submit
              </button>

              {/* Error / Success Messages */}
              {error && <p className="text-red-600 text-center mt-3">{error}</p>}
              {success && <p className="text-green-600 text-center mt-3">{success}</p>}
            </form>

            {/* Contact Info */}
            <div className="text-center text-sm mt-6 text-[#0F3255] font-medium">
              <p>wewrite@varnanfilms.co.in | +91 95719 85467</p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Decorative Elements ---------- */}
      <img
        src="/Footer Vector (2).png"
        alt="Bottom Left Mandala"
        className="absolute bottom-0 left-0 w-64 sm:w-80 lg:w-[500px] opacity-80 -translate-x-1/4 -translate-y-1/4 pointer-events-none z-0"
      />
      <img
        src="/decorative.png"
        alt="Top Right Mandala"
        className="absolute top-0 right-0 w-64 sm:w-80 lg:w-[420px] opacity-80 translate-x-1/4 -translate-y-1/4 pointer-events-none z-0"
      />
    </section>
  );
};

export default ContactForm;
