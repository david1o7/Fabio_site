import React, { useState, useEffect } from "react";
import { Element } from "react-scroll";
import { colors } from "./LandingShared.jsx";
import Nav from "./Nav";
import Hero from "./Hero";
import StatsBar from "./StatsBar";
import FeaturesGrid from "./FeaturesGrid";
import About from "./About";
import SplitSection from "./SplitSection";
import Speaking from "./Speaking";
import Agenda from "./Agenda";
import Testimonials from "./Testimonials";
import Booking from "./Booking";
import Footer from "./Footer";

export default function FabioLanding() {
  const [scrolled, setScrolled] = useState(false);

  // ── Scroll state for Nav border ──
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Google Fonts ──
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500;600;700;800&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  // ── GSAP ScrollTrigger — fade + slide in from right ──
  useEffect(() => {
    let ctx;

    // Dynamically load GSAP + ScrollTrigger from CDN — no npm install needed
    const loadGSAP = async () => {
      if (window.gsap && window.ScrollTrigger) {
        initAnimations();
        return;
      }

      const loadScript = (src) =>
        new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = src;
          s.onload = resolve;
          s.onerror = reject;
          document.head.appendChild(s);
        });

      await loadScript(
        "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
      );
      await loadScript(
        "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"
      );

      initAnimations();
    };

    const initAnimations = () => {
      const { gsap, ScrollTrigger } = window;
      gsap.registerPlugin(ScrollTrigger);

      const sections = document.querySelectorAll("[data-landing-section]");

      ctx = gsap.context(() => {
        sections.forEach((el) => {
          gsap.fromTo(
            el,
            {
              opacity: 0,
              x: 60,       // start offset to the right
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.88,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",  // fires when section top hits 88% down viewport
                toggleActions: "play none none none", // animate once, no reverse
              },
            }
          );
        });
      });
    };

    loadGSAP();

    return () => {
      if (ctx) ctx.revert();
      if (window.ScrollTrigger) {
        window.ScrollTrigger.getAll().forEach((t) => t.kill());
      }
    };
  }, []);

  return (
    <div
      style={{
        background: colors.warmWhite,
        color: colors.black,
        overflowX: "hidden",
      }}
    >
      <Nav scrolled={scrolled} />

      {/* Hero is immediately visible */}
      <Element name="hero">
        <Hero />
      </Element>

      {/* data-landing-section marks each block for GSAP to target */}
      <Element name="stats">
        <div data-landing-section>
          <StatsBar />
        </div>
      </Element>
      <Element name="topics">
        <div data-landing-section>
          <FeaturesGrid />
        </div>
      </Element>
      <Element name="about">
        <div data-landing-section>
          <About />
        </div>
      </Element>
      <Element name="split">
        <div data-landing-section>
          <SplitSection />
        </div>
      </Element>
      <Element name="speaking">
        <div data-landing-section>
          <Speaking />
        </div>
      </Element>
      <Element name="events">
        <div data-landing-section>
          <Agenda />
        </div>
      </Element>
      <Element name="testimonials">
        <div data-landing-section>
          <Testimonials />
        </div>
      </Element>
      <Element name="booking">
        <div data-landing-section>
          <Booking />
        </div>
      </Element>

      <div data-landing-section>
        <Footer />
      </div>
    </div>
  );
}
