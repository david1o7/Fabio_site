import React from "react";
import { colors, fonts, useFadeIn, useIsMobile } from "./LandingShared.jsx";

export default function About() {
  const [ref, visible] = useFadeIn();
  const isMobile = useIsMobile();
  const topics = [
    {
      num: "01",
      title: "The Psychology of Leadership",
      desc: "How elite leaders think, decide, and command a room.",
    },
    {
      num: "02",
      title: "Rewiring the Mind for Success",
      desc: "Practical neuroscience for breaking limiting beliefs.",
    },
    {
      num: "03",
      title: "Resilience Under Pressure",
      desc: "Staying grounded and effective when stakes are highest.",
    },
    {
      num: "04",
      title: "The Power of Focused Intent",
      desc: "Aligning your mind, energy, and action toward a single vision.",
    },
  ];

  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        background: colors.warmWhite,
      }}
    >
      <div
        ref={ref}
        style={{
          padding: isMobile ? "72px 24px" : "120px 80px 120px 72px",
          borderRight: !isMobile ? `1px solid ${colors.border}` : "none",
          borderBottom: isMobile ? `1px solid ${colors.border}` : "none",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 0.7s, transform 0.7s",
        }}
      >
        <span
          style={{
            fontSize: 11,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: colors.gold,
            marginBottom: 24,
            display: "block",
            fontFamily: fonts.sans,
          }}
        >
          About Fabio
        </span>
        <div
          style={{
            width: 40,
            height: 1,
            background: colors.gold,
            marginBottom: 40,
          }}
        />
        <h2
          style={{
            fontFamily: fonts.serif,
            fontSize: isMobile
              ? "clamp(30px, 8vw, 44px)"
              : "clamp(36px, 4vw, 52px)",
            fontWeight: 300,
            lineHeight: 1.15,
            marginBottom: 28,
            color: colors.black,
          }}
        >
          Where leadership
          <br />
          meets{" "}
          <em style={{ fontStyle: "italic", color: colors.gold }}>
            inner mastery.
          </em>
        </h2>
        <div
          style={{
            fontSize: 16,
            lineHeight: 1.85,
            color: colors.muted,
            fontFamily: fonts.sans,
            fontWeight: 300,
          }}
        >
          <p>
            Fabio is a world-class speaker and leadership coach whose work sits
            at the intersection of neuroscience, peak performance, and human
            potential. He has spent over a decade studying the mental
            frameworks that separate extraordinary leaders from the rest.
          </p>
          <p style={{ marginTop: 20 }}>
            His talks are known for being equal parts practical and
            transformational — audiences leave not just inspired, but equipped
            with tools they can use immediately to change how they think, lead,
            and perform.
          </p>
        </div>
      </div>
      <div
        style={{
          padding: isMobile ? "72px 24px" : "120px 72px 120px 80px",
        }}
      >
        <span
          style={{
            fontSize: 11,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: colors.gold,
            marginBottom: 24,
            display: "block",
            fontFamily: fonts.sans,
          }}
        >
          Core Topics
        </span>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {topics.map((t, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                gap: 24,
                padding: "24px 0",
                borderTop:
                  i === 0 ? `1px solid ${colors.border}` : "none",
                borderBottom: `1px solid ${colors.border}`,
              }}
            >
              <span
                style={{
                  fontFamily: fonts.serif,
                  fontSize: 14,
                  color: colors.gold,
                  paddingTop: 3,
                  minWidth: 24,
                }}
              >
                {t.num}
              </span>
              <div>
                <h3
                  style={{
                    fontFamily: fonts.serif,
                    fontSize: 20,
                    fontWeight: 400,
                    marginBottom: 6,
                    color: colors.black,
                  }}
                >
                  {t.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: colors.muted,
                    lineHeight: 1.6,
                    fontFamily: fonts.sans,
                  }}
                >
                  {t.desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

