import React, { useState, useEffect } from "react";
import { colors, fonts, HoverButton } from "./LandingShared.jsx";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

function TalkCard({ talk }) {
  const [hovered, setHovered] = useState(false);
  const isMobile = useIsMobile();

  return (
    <div
      style={{
        background: hovered ? "#141210" : colors.black,
        padding: isMobile ? "36px 24px" : "44px 36px",
        transition: "background 0.3s",
        cursor: "pointer",
        // On mobile, separate cards with a visible border instead of 1px gap
        borderBottom: isMobile ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <p
        style={{
          fontSize: 10,
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: colors.gold,
          marginBottom: 16,
          fontFamily: fonts.sans,
        }}
      >
        {talk.tag}
      </p>
      <h3
        style={{
          fontFamily: fonts.serif,
          fontSize: isMobile ? "clamp(20px, 5vw, 26px)" : 24,
          fontWeight: 300,
          lineHeight: 1.3,
          marginBottom: 12,
          color: "rgba(255,255,255,0.9)",
        }}
      >
        {talk.title}
      </h3>
      <p
        style={{
          fontSize: 14,
          lineHeight: 1.75,
          color: "rgba(255,255,255,0.45)",
          fontFamily: fonts.sans,
          maxWidth: isMobile ? "100%" : 320,
        }}
      >
        {talk.desc}
      </p>
    </div>
  );
}

export default function Speaking() {
  const isMobile = useIsMobile();

  const talks = [
    {
      tag: "Keynote",
      title: "Unlocking Human Potential",
      desc: "A powerful opening keynote that sets the tone for transformation. Ideal for conferences, annual retreats, and company kick-offs.",
    },
    {
      tag: "Workshop · Half Day",
      title: "The Mind of a Leader",
      desc: "An immersive, hands-on session that teaches executives and managers the mental habits of extraordinary leadership.",
    },
    {
      tag: "Corporate · Custom",
      title: "Built for Your Audience",
      desc: "Fabio builds bespoke talks tailored to your team's unique challenges, goals, and culture. Every word earns its place.",
    },
  ];

  return (
    <section
      style={{
        background: colors.black,
        padding: isMobile ? "64px 24px" : "120px 72px",
        fontFamily: fonts.sans,
      }}
    >
      {/* Header row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: isMobile ? "flex-start" : "flex-end",
          flexDirection: isMobile ? "column" : "row",
          gap: isMobile ? 28 : 0,
          marginBottom: isMobile ? 40 : 56,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          paddingBottom: isMobile ? 28 : 36,
        }}
      >
        <div>
          <span
            style={{
              fontSize: 11,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: colors.gold,
              marginBottom: 14,
              display: "block",
            }}
          >
            Speaking
          </span>
          <h2
            style={{
              fontFamily: fonts.serif,
              fontSize: isMobile ? "clamp(28px, 8vw, 44px)" : "clamp(36px, 4vw, 52px)",
              fontWeight: 300,
              lineHeight: 1.12,
              color: colors.offWhite,
              margin: 0,
            }}
          >
            Talks that{" "}
            <em style={{ fontStyle: "italic", color: colors.gold }}>move</em>{" "}
            people.
          </h2>
        </div>

        <HoverButton
          style={{
            padding: isMobile ? "14px 28px" : "15px 36px",
            background: colors.gold,
            color: colors.black,
            fontFamily: fonts.sans,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            border: "none",
            cursor: "pointer",
            whiteSpace: "nowrap",
            // On mobile align to start so it doesn't stretch full width
            alignSelf: isMobile ? "flex-start" : "auto",
          }}
          hoverStyle={{ background: colors.goldLight }}
        >
          Book for Your Event
        </HoverButton>
      </div>

      {/* Cards grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
          gap: 1,
          background: "rgba(255,255,255,0.06)",
        }}
      >
        {talks.map((t, i) => (
          <TalkCard key={i} talk={t} />
        ))}
      </div>
    </section>
  );
}
