import React from "react";
import { colors, fonts, useIsMobile } from "./LandingShared.jsx";

export default function Footer() {
  const isMobile = useIsMobile();

  return (
    <footer
      style={{
        padding: isMobile ? "40px 24px" : "52px 72px",
        borderTop: `1px solid ${colors.border}`,
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        justifyContent: "space-between",
        alignItems: isMobile ? "flex-start" : "center",
        gap: isMobile ? 20 : 0,
        background: colors.warmWhite,
        fontFamily: fonts.sans,
      }}
    >
      <div
        style={{
          fontFamily: fonts.serif,
          fontSize: 20,
          fontWeight: 400,
          letterSpacing: "0.08em",
        }}
      >
        Fabio
      </div>
      <p
        style={{
          fontSize: 13,
          color: colors.muted,
          order: isMobile ? 3 : 0,
        }}
      >
        © 2025 Fabio. All rights reserved.
      </p>
      <div style={{ display: "flex", gap: 28 }}>
        {["Instagram", "LinkedIn", "YouTube"].map((p) => (
          <a
            key={p}
            style={{
              fontSize: 12,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: colors.muted,
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            {p}
          </a>
        ))}
      </div>
    </footer>
  );
}

