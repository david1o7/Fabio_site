import React from "react";
import { colors, fonts, useFadeIn, useIsMobile } from "./LandingShared.jsx";

function StatItem({ stat, index, total }) {
  const [ref, visible] = useFadeIn();
  const isMobile = useIsMobile();
  const isLast = index === total - 1;

  return (
    <div
      ref={ref}
      style={{
        padding: isMobile ? "36px 24px" : "52px 60px",
        borderRight:
          !isMobile && !isLast ? `1px solid ${colors.border}` : "none",
        borderBottom:
          isMobile && !isLast ? `1px solid ${colors.border}` : "none",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.6s ${index * 0.12}s, transform 0.6s ${
          index * 0.12
        }s`,
      }}
    >
      <div
        style={{
          fontFamily: fonts.serif,
          fontSize: isMobile ? 48 : 60,
          fontWeight: 300,
          color: colors.black,
          lineHeight: 1,
          marginBottom: 8,
        }}
      >
        {stat.number}
      </div>
      <div
        style={{
          fontSize: 12,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: colors.muted,
          fontFamily: fonts.sans,
        }}
      >
        {stat.label}
      </div>
    </div>
  );
}

export default function StatsBar() {
  const isMobile = useIsMobile();
  const stats = [
    { number: "200+", label: "Stages Worldwide" },
    { number: "50k", label: "Lives Impacted" },
    { number: "15+", label: "Years of Experience" },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
        borderTop: `1px solid ${colors.border}`,
        borderBottom: `1px solid ${colors.border}`,
        background: colors.warmWhite,
      }}
    >
      {stats.map((stat, i) => (
        <StatItem key={i} stat={stat} index={i} total={stats.length} />
      ))}
    </div>
  );
}

