import React from "react";
import { colors, fonts, useFadeIn, useIsMobile } from "./LandingShared.jsx";

import img1 from "../../assets/image1.png";
import img2 from "../../assets/image3.png";
import img3 from "../../assets/image5.png";

const images = [img1, img2, img3];

function AgendaRow({ item, index, isLast }) {
  const [ref, visible] = useFadeIn();
  const [isHovered, setIsHovered] = React.useState(false);
  const isMobile = useIsMobile();

  return (
    <div
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "120px 1fr 300px",
        gap: isMobile ? 16 : 40,
        padding: isMobile ? "36px 0" : "48px 0",
        borderTop: `1px solid ${colors.border}`,
        borderBottom: isLast ? `1px solid ${colors.border}` : "none",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.6s ${index * 0.12}s, transform 0.6s ${index * 0.12}s`,
        cursor: "default",
      }}
    >
      {/* Day label */}
      <p
        style={{
          fontSize: 14,
          fontWeight: 400,
          color: colors.muted,
          paddingTop: isMobile ? 0 : 4,
          fontFamily: fonts.sans,
        }}
      >
        {item.day}
      </p>

      {/* Text content */}
      <div>
        <h3
          style={{
            fontFamily: fonts.sans,
            fontSize: isMobile ? "clamp(18px, 5vw, 24px)" : "clamp(20px, 2.5vw, 30px)",
            fontWeight: 700,
            color: isHovered ? colors.blue : colors.black,
            marginBottom: 12,
            lineHeight: 1.2,
            letterSpacing: "-0.01em",
            transition: "color 0.2s",
          }}
        >
          {item.title}
        </h3>
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.75,
            color: colors.muted,
            fontFamily: fonts.sans,
            fontWeight: 300,
          }}
        >
          {item.desc}
        </p>

        {/* On mobile, show image inline below the text */}
        {isMobile && (
          <div
            style={{
              marginTop: 20,
              borderRadius: 4,
              overflow: "hidden",
              height: 200,
            }}
          >
            <img
              src={images[index]}
              alt={item.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                opacity: 0.92,
                transition: "transform 0.4s ease",
                transform: isHovered ? "scale(1.03)" : "scale(1)",
              }}
            />
          </div>
        )}
      </div>

      {/* Desktop image column */}
      {!isMobile && (
        <div
          style={{
            borderRadius: 4,
            overflow: "hidden",
            minHeight: 180,
            position: "relative",
          }}
        >
          <img
            src={images[index]}
            alt={item.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              position: "absolute",
              inset: 0,
              opacity: isHovered ? 1 : 0.82,
              transform: isHovered ? "scale(1.04)" : "scale(1)",
              transition: "opacity 0.4s ease, transform 0.4s ease",
            }}
          />
          {/* Subtle dark overlay that lifts on hover */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: isHovered ? "rgba(0,0,0,0)" : "rgba(0,0,0,0.18)",
              transition: "background 0.4s ease",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default function Agenda() {
  const isMobile = useIsMobile();

  const days = [
    {
      day: "Day 1",
      title: "Discover Your True Identity",
      desc: "Turn fear into power, confront and destroy your limiting beliefs, and acquire the crucial skills to design an extraordinary quality of life.",
    },
    {
      day: "Day 2",
      title: "Rewire Your Mind for Success",
      desc: "Dive deep into the neuroscience of peak performance. Install empowering beliefs that stick and create unstoppable momentum toward your goals.",
    },
    {
      day: "Day 3",
      title: "Lead with Power and Certainty",
      desc: "Master the psychology of influence and leadership. Walk away with a clear personal strategy and the confidence to execute it.",
    },
  ];

  return (
    <section
      style={{
        padding: isMobile ? "72px 24px" : "100px 72px",
        background: colors.warmWhite,
        fontFamily: fonts.sans,
      }}
    >
      <div style={{ marginBottom: 56 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <span
            style={{
              width: 7, height: 7, borderRadius: "50%",
              background: colors.gold, display: "block",
            }}
          />
          <span
            style={{
              fontSize: 11, fontWeight: 600, letterSpacing: "0.22em",
              textTransform: "uppercase", color: colors.muted,
            }}
          >
            Event Agenda
          </span>
        </div>
        <h2
          style={{
            fontFamily: fonts.serif,
            fontSize: isMobile ? "clamp(30px, 9vw, 48px)" : "clamp(36px, 5vw, 64px)",
            fontWeight: 300,
            color: colors.black,
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            maxWidth: 640,
          }}
        >
          Growth in days,<br />
          <em style={{ fontStyle: "italic", color: colors.gold }}>not decades.</em>
        </h2>
      </div>

      <div>
        {days.map((item, i) => (
          <AgendaRow
            key={i}
            item={item}
            index={i}
            isLast={i === days.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
