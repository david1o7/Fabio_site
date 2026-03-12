import React, { useState } from "react";
import { Link } from "react-scroll";
import { colors, fonts, useIsMobile, HoverButton } from "./LandingShared.jsx";

export default function Nav({ scrolled }) {
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "About", to: "about" },
    { label: "Topics", to: "topics" },
    { label: "Events", to: "events" },
    { label: "Speaking", to: "speaking" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        fontFamily: fonts.sans,
        background: "rgba(250,248,245,0.96)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled
          ? `1px solid ${colors.border}`
          : "1px solid transparent",
        transition: "border-color 0.3s",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: isMobile ? "20px 24px" : "24px 60px",
        }}
      >
        <a
          style={{
            fontFamily: fonts.serif,
            fontSize: 22,
            fontWeight: 400,
            letterSpacing: "0.08em",
            color: colors.black,
            textDecoration: "none",
            cursor: "pointer",
          }}
        >
          Fabio
        </a>

        {isMobile ? (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 4,
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke={colors.black}
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        ) : (
          <ul
            style={{
              display: "flex",
              gap: 40,
              listStyle: "none",
              margin: 0,
              padding: 0,
            }}
          >
            {navItems.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  smooth
                  duration={600}
                  offset={-80}
                  spy={true}
                  style={{
                    fontSize: 13,
                    fontWeight: 400,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: colors.muted,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {!isMobile && (
          <Link
            to="booking"
            smooth
            duration={700}
            offset={-80}
            spy={true}
          >
            <HoverButton
              style={{
                padding: "12px 28px",
                background: colors.black,
                color: colors.offWhite,
                fontFamily: fonts.sans,
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                border: "none",
                cursor: "pointer",
              }}
              hoverStyle={{ background: colors.blue }}
            >
              Book Fabio
            </HoverButton>
          </Link>
        )}
      </div>

      {/* Mobile dropdown */}
      {isMobile && menuOpen && (
        <div
          style={{
            background: colors.warmWhite,
            borderTop: `1px solid ${colors.border}`,
            padding: "20px 24px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {navItems.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              smooth
              duration={600}
              offset={-80}
              spy={true}
              onClick={() => setMenuOpen(false)}
              style={{
                fontSize: 14,
                fontWeight: 400,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: colors.black,
                textDecoration: "none",
                cursor: "pointer",
              }}
            >
              {label}
            </Link>
          ))}
          <Link
            to="booking"
            smooth
            duration={700}
            offset={-80}
            spy={true}
            onClick={() => setMenuOpen(false)}
          >
            <HoverButton
              style={{
                padding: "14px 28px",
                background: colors.black,
                color: colors.offWhite,
                fontFamily: fonts.sans,
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                border: "none",
                cursor: "pointer",
                marginTop: 4,
              }}
              hoverStyle={{ background: colors.blue }}
            >
              Book Fabio
            </HoverButton>
          </Link>
        </div>
      )}
    </nav>
  );
}

