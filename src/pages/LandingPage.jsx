import React, { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import {
  FaBed,
  FaCouch,
  FaUtensils,
  FaChair,
  FaDoorOpen,
  FaBuilding,
  FaCheckCircle,
  FaWhatsapp,
  FaTiktok,
  FaInstagram,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const LandingPage = () => {
  // ----- Scroll animations (fade-in) -----
  const { ref: heroRef, inView: heroInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const { ref: servicesRef, inView: servicesInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const { ref: portfolioRef, inView: portfolioInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const { ref: whyRef, inView: whyInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const { ref: contactRef, inView: contactInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // ----- Sticky navbar background change on scroll -----
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ----- Smooth scroll to section -----
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // ----- Contact form state (UI only) -----
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  // Inside the LandingPage component, replace the existing handleSubmit with:

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, message } = formData;
    const whatsappNumber = "2348164043985"; // Primary WhatsApp number (international format)

    // Construct the WhatsApp message
    const text = `Hello EG-ZACT,%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Message:* ${encodeURIComponent(message)}`;

    // Open WhatsApp with the pre-filled message
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");

    // Optional: Show a confirmation alert
    alert(
      "Thank you! You'll be redirected to WhatsApp to complete your inquiry.",
    );

    // Clear the form
    setFormData({ name: "", phone: "", message: "" });
  };

  // ----- WhatsApp floating button -----
  const whatsappNumber = "2348164043985"; // formatted without leading zero
  const whatsappMessage =
    "Hello EG-ZACT, I'm interested in your furniture services.";

  // ----- Service data -----
  const services = [
    {
      icon: FaBed,
      title: "Bedframes",
      desc: "Luxury bedframes crafted for comfort and style.",
    },
    {
      icon: FaCouch,
      title: "Sofas",
      desc: "Premium sofas that redefine living room elegance.",
    },
    {
      icon: FaUtensils,
      title: "Kitchen Cabinets",
      desc: "Modern, durable cabinets tailored to your space.",
    },
    {
      icon: FaChair,
      title: "Dining Sets",
      desc: "Sophisticated dining furniture for memorable meals.",
    },
    {
      icon: FaDoorOpen,
      title: "Doors",
      desc: "High‑quality interior doors, custom made.",
    },
    {
      icon: FaBuilding,
      title: "Office Demarcation",
      desc: "Efficient, stylish partitions for workspaces.",
    },
  ];

  // ----- Portfolio images (Unsplash placeholders – replace with real images) -----
  const portfolioItems = [
    {
      src: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600",
      alt: "Modern bedframe",
    },
    {
      src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
      alt: "Luxury sofa",
    },
    {
      src: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600",
      alt: "Kitchen cabinets",
    },
    {
      src: "https://images.unsplash.com/photo-1617098900591-3f90928e8c54?w=600",
      alt: "Dining set",
    },
    {
      src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600",
      alt: "Interior door",
    },
    {
      src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600",
      alt: "Office demarcation",
    },
  ];

  return (
    <div className="bg-black text-white font-sans">
      {/* ----- Sticky Navbar ----- */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/90 backdrop-blur-md py-3 shadow-lg"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-5 md:px-10 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-amber-500">EG‑ZACT</span>
            <span className="text-sm text-gray-300 sm:inline">RC‑7390406</span>
          </div>
          <div className="hidden md:flex gap-8 text-gray-200">
            <button
              onClick={() => scrollToSection("hero")}
              className="hover:text-amber-400 transition"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="hover:text-amber-400 transition"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="hover:text-amber-400 transition"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="hover:text-amber-400 transition"
            >
              Contact
            </button>
          </div>
          <button
            onClick={() => scrollToSection("contact")}
            className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-5 py-2 rounded-full transition text-sm md:text-base"
          >
            Contact Us
          </button>
        </div>
      </nav>

      {/* ----- Hero Section ----- */}
      <section
        id="hero"
        ref={heroRef}
        className={`min-h-screen flex items-center relative bg-cover bg-center transition-opacity duration-1000 ${
          heroInView ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974')",
        }}
      >
        <div className="container mx-auto px-5 md:px-10 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Premium Interior Furniture{" "}
              <span className="text-amber-500">That Defines Your Space</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
              Bespoke designs, exceptional craftsmanship, and affordable luxury
              for Nigerian homes and offices.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-amber-500 hover:bg-amber-400 text-black font-semibold px-8 py-3 rounded-full transition transform hover:scale-105"
              >
                Get a Quote
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black font-semibold px-8 py-3 rounded-full transition transform hover:scale-105"
              >
                View Projects
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ----- Services Section ----- */}
      <section
        id="services"
        ref={servicesRef}
        className={`py-20 bg-gradient-to-b from-black to-gray-900 transition-all duration-700 ${
          servicesInView
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >
        <div className="container mx-auto px-5 md:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-amber-500">Services</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Specialized in all forms of interior furniture, crafted to meet
              your unique taste.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="bg-gray-900/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-800 hover:border-amber-500/50 shadow-xl transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="text-amber-500 text-4xl mb-4">
                    <Icon />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-400">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----- Portfolio / Gallery ----- */}
      <section
        id="portfolio"
        ref={portfolioRef}
        className={`py-20 bg-black transition-all duration-700 ${
          portfolioInView
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >
        <div className="container mx-auto px-5 md:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-amber-500">Portfolio</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A glimpse of our finest work – where elegance meets functionality.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {portfolioItems.map((item, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-2xl group shadow-2xl"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-72 object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white font-medium">{item.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ----- Why Choose Us ----- */}
      <section
        id="why"
        ref={whyRef}
        className={`py-20 bg-gray-950 transition-all duration-700 ${
          whyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="container mx-auto px-5 md:px-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Choose <span className="text-amber-500">EG‑ZACT?</span>
              </h2>
              <ul className="space-y-4">
                {[
                  "Custom designs tailored to your taste",
                  "High‑quality, locally sourced materials",
                  "Professional installation & after‑sales support",
                  "Affordable luxury – premium finish at fair prices",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FaCheckCircle className="text-amber-500 text-xl mt-1 flex-shrink-0" />
                    <span className="text-gray-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800"
                alt="Craftsmanship"
                className="rounded-2xl shadow-2xl border border-gray-800"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ----- Contact Section ----- */}
      <section
        id="contact"
        ref={contactRef}
        className={`py-20 bg-black transition-all duration-700 ${
          contactInView
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >
        <div className="container mx-auto px-5 md:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get In <span className="text-amber-500">Touch</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Let’s bring your vision to life. Visit our showroom or send us a
              message.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-amber-500" /> Showroom Address
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Directly Opposite Prof. Owoniyi Block Industry, <br />
                  after Ilorin West LGA Secretariat, Lubcon Road, <br />
                  Mandate Area, Ilorin, Kwara State.
                </p>
              </div>
              <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <FaPhoneAlt className="text-amber-500" /> Call or WhatsApp
                </h3>
                <div className="space-y-2">
                  <a
                    href="tel:+2348164043985"
                    className="block text-gray-300 hover:text-amber-400"
                  >
                    08164043985
                  </a>
                  <a
                    href="tel:+2347081152848"
                    className="block text-gray-300 hover:text-amber-400"
                  >
                    07081152848
                  </a>
                </div>
              </div>
              <div className="bg-gray-900 p-6 rounded-2xl border border-gray-800">
                <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.tiktok.com/@egzactfurnitures"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-amber-400 text-2xl"
                  >
                    <FaTiktok />
                  </a>
                  <a
                    href="https://www.instagram.com/egzactfurnitures"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-amber-400 text-2xl"
                  >
                    <FaInstagram />
                  </a>
                </div>
                <p className="text-gray-400 text-sm mt-2">@egzactfurnitures</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 shadow-xl">
              <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-gray-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition"
                    placeholder="08012345678"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-1">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-black font-semibold py-3 rounded-lg transition transform hover:scale-[1.02]"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ----- Footer ----- */}
      <footer className="bg-black border-t border-gray-800 py-8">
        <div className="container mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-amber-500">EG‑ZACT</span>
              <span className="text-gray-500 text-sm">RC‑7390406</span>
            </div>
            <div className="flex gap-6 text-gray-400 text-sm">
              <button
                onClick={() => scrollToSection("hero")}
                className="hover:text-amber-400"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="hover:text-amber-400"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="hover:text-amber-400"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="hover:text-amber-400"
              >
                Contact
              </button>
            </div>
            <div className="flex gap-4 text-xl">
              <a
                href="https://wa.me/2348164043985"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-green-500"
              >
                <FaWhatsapp />
              </a>
              <a
                href="https://www.tiktok.com/@egzactfurnitures"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-amber-400"
              >
                <FaTiktok />
              </a>
              <a
                href="https://www.instagram.com/egzactfurnitures"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-amber-400"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
          <div className="text-center text-gray-600 text-sm mt-6">
            © {new Date().getFullYear()} EG‑ZACT Interior Furnitures. Your
            satisfaction is our priority.
          </div>
        </div>
      </footer>

      {/* ----- Floating WhatsApp Button ----- */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="text-3xl" />
      </a>
    </div>
  );
};

export default LandingPage;
