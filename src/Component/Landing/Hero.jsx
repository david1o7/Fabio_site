import React, { useState, useEffect } from "react";
import { scroller } from "react-scroll";
import { colors, fonts, useIsMobile, HoverButton } from "./LandingShared.jsx";
import img from "../../assets/image4.png";

export default function Hero() {
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const fade = (d) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(28px)",
    transition: `opacity 0.8s ${d}s ease, transform 0.8s ${d}s ease`,
  });

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: isMobile ? "100svh" : "100vh",
        background: "#0a0a0a",
        overflow: "hidden",
        display: "flex",
        alignItems: isMobile ? "flex-start" : "flex-end",
        fontFamily: fonts.sans,
      }}
    >
      {/* ── BACKGROUND LAYER ── */}
      <div style={{ position: "absolute", inset: 0 }}>

        {/* Desktop — image fills the right half */}
        {!isMobile && (
          <>
            <img
              src={img}
              alt="Fabio on stage"
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "58%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
                display: "block",
              }}
            />
            {/* Left-to-right gradient fades image into dark bg */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to right, #0a0a0a 28%, rgba(10,10,10,0.75) 52%, rgba(10,10,10,0.15) 75%, transparent 100%)",
              }}
            />
            {/* Bottom fade so content text has clean contrast */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(10,10,10,0.6) 0%, transparent 40%)",
              }}
            />
          </>
        )}

        {/* Mobile — image fills entire section as background */}
        {isMobile && (
          <>
            <img
              src={img}
              alt="Fabio on stage"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
                display: "block",
              }}
            />
            {/* Heavy overlay so text is always readable on mobile */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to bottom, rgba(10,10,10,0.82) 0%, rgba(10,10,10,0.65) 50%, rgba(10,10,10,0.9) 100%)",
              }}
            />
          </>
        )}
      </div>

      {/* ── CONTENT ── */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: isMobile ? "110px 24px 64px" : "100px 72px 80px",
          width: "100%",
          // On desktop constrain text to left half so it doesn't overlap photo
          maxWidth: isMobile ? "100%" : "52%",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            ...fade(0.1),
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 28,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: colors.gold,
              display: "block",
            }}
          />
          <span
            style={{
              fontSize: isMobile ? 10 : 11,
              fontWeight: 500,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(200,169,110,0.85)",
            }}
          >
            Leadership · Mindset · Transformation
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            ...fade(0.25),
            fontFamily: fonts.serif,
            fontSize: isMobile
              ? "clamp(44px, 12vw, 64px)"
              : "clamp(52px, 6vw, 88px)",
            fontWeight: 300,
            lineHeight: 1.02,
            letterSpacing: "-0.01em",
            color: colors.white,
            marginBottom: 24,
          }}
        >
          Unlock the
          <br />
          <em style={{ fontStyle: "italic", color: colors.gold }}>power</em> of
          <br />
          your mind.
        </h1>

        {/* Subtext */}
        <p
          style={{
            ...fade(0.4),
            fontSize: isMobile ? 16 : 18,
            fontWeight: 300,
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.65)",
            maxWidth: 420,
            marginBottom: 40,
          }}
        >
          Fabio helps leaders and organisations break through mental barriers,
          develop unshakeable resilience, and step into their highest potential.
        </p>

        {/* Event meta */}
        <div
          style={{
            ...fade(0.5),
            display: "flex",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: isMobile ? "20px 32px" : "0px 48px",
            marginBottom: 40,
          }}
        >
          {[
            { label: "Next Event", value: "June 20–23, 2025" },
            { label: "Location", value: "Miami, FL" },
            { label: "Format", value: "In-Person" },
          ].map((m) => (
            <div key={m.label}>
              <p
                style={{
                  fontSize: 10,
                  fontWeight: 500,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.38)",
                  marginBottom: 4,
                }}
              >
                {m.label}
              </p>
              <p
                style={{
                  fontSize: isMobile ? 15 : 17,
                  fontWeight: 500,
                  color: colors.white,
                }}
              >
                {m.value}
              </p>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div
          style={{
            ...fade(0.65),
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <HoverButton
            style={{
              padding: isMobile ? "16px 32px" : "18px 48px",
              background: colors.white,
              color: colors.black,
              fontFamily: fonts.sans,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              border: "none",
              cursor: "pointer",
            }}
            hoverStyle={{ background: colors.gold }}
            onClick={() =>
              scroller.scrollTo("booking", {
                smooth: true,
                duration: 700,
                offset: -80,
              })
            }
          >
            Book a Speaking Gig
          </HoverButton>
          <HoverButton
            style={{
              padding: isMobile ? "16px 24px" : "18px 36px",
              background: "transparent",
              color: "rgba(255,255,255,0.65)",
              fontFamily: fonts.sans,
              fontSize: 13,
              fontWeight: 400,
              border: "1px solid rgba(255,255,255,0.22)",
              cursor: "pointer",
              letterSpacing: "0.08em",
            }}
            hoverStyle={{
              border: "1px solid rgba(255,255,255,0.55)",
              color: colors.white,
            }}
            onClick={() =>
              scroller.scrollTo("split", {
                smooth: true,
                duration: 700,
                offset: -80,
              })
            }
          >
            Watch Fabio Speak ↓
          </HoverButton>
        </div>
      </div>

      {/* ── GOLD BADGE (desktop only) ── */}
      {!isMobile && (
        <div
          style={{
            position: "absolute",
            bottom: 48,
            right: 72,
            zIndex: 3,
            background: colors.gold,
            padding: "28px 36px",
            display: "flex",
            flexDirection: "column",
            gap: 4,
            minWidth: 180,
          }}
        >
          <p
            style={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.2em",
              color: "rgba(10,10,10,0.65)",
              textTransform: "uppercase",
            }}
          >
            Fabio
          </p>
          <p
            style={{
              fontSize: 26,
              fontWeight: 900,
              color: colors.black,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            UNLOCK
            <br />
            YOUR
            <br />
            MIND
          </p>
        </div>
      )}
    </section>
  );
}
