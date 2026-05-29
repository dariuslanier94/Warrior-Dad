import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

import { Link } from "react-router-dom";

import { useState } from "react";

import {
  HiOutlineMail,
  HiMenuAlt3,
  HiX,
} from "react-icons/hi";

function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#080a0f] text-white overflow-x-hidden">
      {/* Top Banner */}
      <div className="h-10 bg-[#c8a96a] text-black flex items-center justify-center relative text-[11px] font-bold tracking-[0.18em] uppercase px-4 text-center">
        <span className="flex items-center gap-2">
          <span>⚡</span> Warrior Dad launches May 23, 2026 — Pre-order now
        </span>

        <span className="absolute right-5 top-3 cursor-pointer">×</span>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-24 bg-[#070707]/80 backdrop-blur-xl border-b border-white/5 px-6 md:px-20 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-9 w-9 rounded-full bg-slate-300" />

          <span className="text-[#c8a96a] uppercase tracking-[0.25em] font-bold text-xs sm:text-sm">
            Warrior Dad Stories
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-9 text-[11px] uppercase tracking-[0.25em]">
          <Link
            to="/"
            className="text-[#c8a96a] hover:text-white transition"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="hover:text-[#c8a96a] transition"
          >
            Shop
          </Link>

          <Link
            to="/about"
            className="hover:text-[#c8a96a] transition"
          >
            About
          </Link>

          <Link
            to="/blog"
            className="hover:text-[#c8a96a] transition"
          >
            Blog
          </Link>

          <Link
            to="/forge"
            className="hover:text-[#c8a96a] transition"
          >
            The Forge
          </Link>

          <Link
            to="/contact"
            className="hover:text-[#c8a96a] transition"
          >
            Contact
          </Link>

          <Link
            to="/preorder"
            className="border border-[#c8a96a] rounded-full px-6 py-3 text-[#c8a96a] hover:bg-[#c8a96a] hover:text-black transition duration-300"
          >
            Pre-Order
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-3xl text-white"
        >
          {mobileOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed top-24 left-0 w-full bg-[#080a0f]/95 backdrop-blur-xl border-b border-white/10 z-40 lg:hidden">
          <div className="flex flex-col px-8 py-8 gap-6 uppercase tracking-[0.25em] text-sm">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/about">About</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/forge">The Forge</Link>
            <Link to="/contact">Contact</Link>

            <Link
              to="/preorder"
              className="text-[#c8a96a]"
            >
              Pre-Order
            </Link>
          </div>
        </div>
      )}

     {/* Hero */}
      <section
    className="relative min-h-[760px] flex items-center px-6 sm:px-8 lg:px-20 overflow-hidden bg-cover bg-center lg:bg-top pt-24"
    style={{
      backgroundImage: `
      linear-gradient(
        90deg,
        rgba(0,0,0,0.92) 0%,
        rgba(0,0,0,0.78) 32%,
        rgba(0,0,0,0.45) 58%,
        rgba(0,0,0,0.88) 100%
      ),
      url('/hero-bg.png')
    `,
  }}
>
        <div className="relative z-10 max-w-[700px]">
          <p className="text-[#c8a96a] uppercase tracking-[0.35em] text-[11px] mb-6">
            ✦ Disabled Veteran-Owned · Book Launch 2026
          </p>

          <h1 className="uppercase font-black leading-[0.95] tracking-[0.04em] text-5xl sm:text-6xl md:text-7xl xl:text-[8rem]">
            Warrior <br />
            <span className="text-[#c8a96a]">Dad</span> <br />
            Stories
          </h1>

          <p className="mt-9 text-slate-300 italic font-serif text-lg md:text-xl leading-8 max-w-2xl">
            From the frontlines to the home front — stories forged in service,
            strengthened by love, and written for legacy.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button className="bg-[#c8a96a] text-black rounded-full px-8 py-4 text-[11px] uppercase tracking-[0.18em] font-bold transition-all duration-300 hover:scale-105 hover:bg-[#d8b87a]">
              Pre-Order Now
            </button>

            <button className="border border-[#c8a96a] rounded-full text-[#c8a96a] px-8 py-4 text-[11px] uppercase tracking-[0.18em] transition-all duration-300 hover:bg-[#c8a96a]/10 hover:scale-105">
              Read A Sample →
            </button>
          </div>

          <div className="mt-10 flex items-center gap-3 text-[#c8a96a] text-sm">
            ★★★★★

            <span className="text-slate-500 text-xs">
              Praised by veterans & families
            </span>
          </div>
        </div>
      </section>

      {/* As Seen On */}
      <div className="h-16 bg-[#171b25] border-y border-white/5 px-6 md:px-20 flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.35em] text-slate-500">
          As Seen On
        </span>

        <div className="flex gap-6 text-slate-500 text-xs uppercase tracking-widest">
          <span>YT</span>
          <span>IG</span>
          <span>X</span>
          <span>IN</span>
        </div>
      </div>

      {/* Three Text Columns */}
      <section className="bg-[#101118] px-6 sm:px-8 md:px-20 py-24">
        <div className="max-w-7xl mx-auto grid gap-14 lg:grid-cols-3">
          {[
            [
              "Stories With Soul.",
              "Raw, honest narratives from the warrior experience — told without filter, written with purpose.",
            ],
            [
              "Leadership With Purpose.",
              "Lessons forged in service that apply at home, at work, and in every moment that matters.",
            ],
            [
              "Legacy Without Limits.",
              "Building something that outlasts the uniform — words that echo long after the mission ends.",
            ],
          ].map(([title, text], index) => (
            <div
              key={title}
              className="transition-all duration-500 hover:-translate-y-2"
            >
              <h3
                className={`uppercase text-3xl md:text-4xl font-black tracking-wide leading-tight ${
                  index === 1
                    ? "text-[#c8a96a]"
                    : "text-white"
                }`}
              >
                {title}
              </h3>

              <p className="mt-5 text-slate-400 italic font-serif leading-8 text-lg">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Book Showcase */}
      <section className="bg-[#171b25] px-6 sm:px-8 md:px-20 py-28 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[320px_1fr] gap-16 lg:gap-28 items-center">
          <div className="flex flex-col items-center">
            <div className="relative w-64">
              <img
                src="/book-cover.png"
                alt="Warrior Dad Book"
                className="w-full h-[390px] object-cover rounded-[2rem] border border-white/10 shadow-2xl"
              />
            </div>

            <div className="mt-5 text-[#c8a96a]">
              ★★★★★
            </div>

            <p className="text-xs text-slate-500">
              Hardcover + Ebook available
            </p>
          </div>

          <div>
            <p className="text-[#c8a96a] uppercase tracking-[0.35em] text-[11px] mb-4">
              The Book
            </p>

            <h2 className="text-5xl uppercase font-black tracking-wide">
              Warrior Dad
            </h2>

            <h3 className="text-3xl uppercase font-black text-slate-500 mt-2">
              A Collection of Odes
            </h3>

            <p className="mt-8 text-slate-300 font-serif text-lg leading-8 max-w-3xl">
              A raw, powerful collection of poetry that bridges the gap between battlefield
              and home, exploring the dual identity of warriors who fight abroad and love
              fiercely at home.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-10">
              {[
                ["May 23", "Launch Date"],
                ["2 Formats", "Hardcover + Ebook"],
                ["120+ Pages", "Of Poetry"],
              ].map(([big, small]) => (
                <div key={big}>
                  <h4 className="text-[#c8a96a] uppercase text-3xl md:text-4xl font-black">
                    {big}
                  </h4>

                  <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 mt-2">
                    {small}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <button className="bg-[#c8a96a] text-black rounded-full px-10 py-4 text-[11px] uppercase tracking-[0.18em] font-bold transition-all duration-300 hover:scale-105">
                Pre-Order Hardcover
              </button>

              <button className="border border-[#c8a96a] rounded-full text-[#c8a96a] px-10 py-4 text-[11px] uppercase tracking-[0.18em] transition-all duration-300 hover:bg-[#c8a96a]/10">
                Get Ebook
              </button>
            </div>

            <p className="mt-4 text-xs text-slate-600">
              Ships on launch day · Free companion guide included
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsCarousel />

      {/* Footer */}
      <footer className="bg-[#080a0f] px-8 md:px-20 py-20 border-t border-white/5">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-slate-300" />

              <span className="text-[#c8a96a] uppercase tracking-[0.22em] font-bold">
                Warrior Dad Stories
              </span>
            </div>

            <p className="mt-6 text-slate-500 italic font-serif">
              Stories forged in service, strengthened by love.
            </p>
          </div>

          <div className="flex flex-col gap-4 text-xs uppercase tracking-[0.25em] text-slate-400">
            <a>Home</a>
            <a>Shop</a>
            <a>About</a>
            <a>Blog</a>
            <a>The Creative Forge</a>
            <a>Contact</a>
          </div>

          <div>
            <div className="flex gap-5 text-slate-500 text-lg">
              <FaLinkedinIn className="hover:text-[#c8a96a] transition" />
              <FaFacebookF className="hover:text-[#c8a96a] transition" />
              <FaInstagram className="hover:text-[#c8a96a] transition" />
              <FaXTwitter className="hover:text-[#c8a96a] transition" />
            </div>

            <p className="mt-5 text-slate-500 text-sm flex gap-3 items-center">
              <HiOutlineMail className="text-base" />
              contact@warriordadstories.com
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row gap-6 md:gap-0 justify-between items-center text-slate-600 text-sm">
          <p>© 2026 Warrior Dad Stories</p>

          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            <p>A Disabled Veteran-Owned Business</p>

            <a
              href="/admin"
              className="uppercase tracking-[0.2em] hover:text-[#c8a96a] transition"
            >
              Admin
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function TestimonialsCarousel() {
  const testimonials = [
    {
      quote:
        "This book captures what so many of us have felt but could never put into words. Each poem is a mirror reflecting both the weight of service and the beauty of being a father. Powerful, raw, and unforgettable.",
      name: "Marcus Thompson",
      role: "Combat Veteran, Father of Three",
    },
    {
      quote:
        "Warrior Dad is more than poetry — it is truth laid bare. It speaks to sacrifice, identity, and the quiet strength of fatherhood after service.",
      name: "James Holloway",
      role: "Retired Army Sergeant",
    },
    {
      quote:
        "Every page feels personal. These stories honor veterans while reminding fathers that vulnerability can still be strength.",
      name: "Daniel Reyes",
      role: "Marine Veteran & Mentor",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const active = testimonials[activeIndex];

  return (
    <section className="bg-[#1c222d] py-28 px-6 md:px-8 border-t border-white/5">
      <SectionTitle
        eyebrow="Critical Acclaim"
        title="Readers Are Moved."
      />

      <div className="max-w-4xl mx-auto mt-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 md:p-14 transition-all duration-700 ease-out shadow-2xl">
        <p className="text-slate-300 italic font-serif text-xl md:text-2xl leading-10">
          "{active.quote}"
        </p>

        <div className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6">
          <div className="h-10 w-10 rounded-full bg-slate-700" />

          <div>
            <p className="text-sm">{active.name}</p>

            <p className="text-xs text-slate-500">
              {active.role}
            </p>

            <p className="text-[#c8a96a] mt-2">
              ★★★★★
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-center gap-3">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-2 w-2 rounded-full transition ${
              activeIndex === index
                ? "bg-[#c8a96a]"
                : "bg-slate-600"
            }`}
            aria-label={`View testimonial ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
}) {
  return (
    <div className={align === "left" ? "text-left" : "text-center"}>
      <p className="text-[#c8a96a] uppercase tracking-[0.35em] text-[11px] mb-4">
        {eyebrow}
      </p>

      <h2 className="uppercase text-4xl md:text-5xl lg:text-6xl font-black tracking-wide leading-tight">
        {title}
      </h2>

      {subtitle && (
        <h3 className="uppercase text-2xl md:text-3xl font-black text-slate-500 mt-2">
          {subtitle}
        </h3>
      )}
    </div>
  );
}

export default Home;