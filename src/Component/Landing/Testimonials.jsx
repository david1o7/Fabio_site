import React from "react";
import { colors, fonts, useFadeIn, useIsMobile } from "./LandingShared.jsx";

export default function Testimonials() {
  const [ref, visible] = useFadeIn();
  const isMobile = useIsMobile();
  const testis = [
    {
      text: "Fabio's keynote was the highlight of our entire summit. The room was completely silent — and then completely alive. That's a rare gift.",
      author: "CEO, Fortune 500 Company",
    },
    {
      text: "I've hired dozens of speakers over my career. Fabio is the only one my team still quotes a year later.",
      author: "Head of Talent, Global Tech Firm",
    },
    {
      text: "He doesn't just speak — he shifts something. Three months after the workshop, our leadership team is fundamentally different.",
      author: "VP Operations, Financial Services",
    },
  ];

  return (
    <section
      style={{
        padding: isMobile ? "72px 24px" : "120px 72px",
        background: colors.offWhite,
        fontFamily: fonts.sans,
      }}
    >
      <div style={{ textAlign: "center", marginBottom: 56 }}>
        <span
          style={{
            fontSize: 11,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: colors.gold,
            marginBottom: 16,
            display: "block",
          }}
        >
          What People Say
        </span>
        <h2
          style={{
            fontFamily: fonts.serif,
            fontSize: isMobile
              ? "clamp(28px, 8vw, 44px)"
              : "clamp(36px, 4vw, 52px)",
            fontWeight: 300,
            color: colors.black,
          }}
        >
          The{" "}
          <em style={{ fontStyle: "italic", color: colors.gold }}>impact</em>{" "}
          speaks for itself.
        </h2>
      </div>
      <div
        ref={ref}
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
          gap: 24,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 0.7s, transform 0.7s",
        }}
      >
        {testis.map((t, i) => (
          <div
            key={i}
            style={{
              padding: isMobile ? "40px 28px" : "48px 40px",
              background: colors.warmWhite,
              border: `1px solid ${colors.border}`,
              position: "relative",
            }}
          >
            <span
              style={{
                fontFamily: fonts.serif,
                fontSize: 72,
                color: colors.goldLight,
                position: "absolute",
                top: 12,
                left: 28,
                lineHeight: 1,
                userSelect: "none",
              }}
            >
              "
            </span>
            <p
              style={{
                fontFamily: fonts.serif,
                fontSize: 18,
                fontWeight: 300,
                fontStyle: "italic",
                lineHeight: 1.65,
                color: colors.black,
                marginBottom: 24,
                paddingTop: 40,
              }}
            >
              {t.text}
            </p>
            <p
              style={{
                fontSize: 11,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: colors.muted,
                fontFamily: fonts.sans,
              }}
            >
              — {t.author}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

