import React, { useState, useRef } from "react";
import {
  colors,
  fonts,
  useFadeIn,
  useIsMobile,
  HoverButton,
} from "./LandingShared.jsx";
import vid1 from "../../assets/testVid.mp4";
import coverPhoto from "../../assets/image6.png";

export default function SplitSection() {
  const [ref, visible] = useFadeIn();
  const isMobile = useIsMobile();
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <section
      style={{
        fontFamily: fonts.sans,
        padding: isMobile ? "0" : "80px 72px",
        background: colors.warmWhite,
      }}
    >
      <div
        ref={ref}
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1.4fr",
          maxWidth: 1200,
          margin: "0 auto",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 0.7s, transform 0.7s",
        }}
      >
        {/* ── LEFT — blue card ── */}
        <div
          style={{
            background: colors.blue,
            padding: isMobile ? "56px 24px" : "64px 56px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: isMobile ? "auto" : 480,
            gap: isMobile ? 40 : 0,
          }}
        >
          <div>
            <p
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.6)",
                marginBottom: 16,
              }}
            >
              Fabio
            </p>
            <h2
              style={{
                fontSize: isMobile
                  ? "clamp(36px, 10vw, 52px)"
                  : "clamp(32px, 4vw, 52px)",
                fontWeight: 900,
                color: colors.white,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                textTransform: "uppercase",
              }}
            >
              UNLOCK
              <br />
              <span style={{ fontSize: "0.72em", fontWeight: 700 }}>
                THE POWER
              </span>
              <br />
              WITHIN
            </h2>
          </div>
          <div>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.78)",
                marginBottom: 28,
                fontWeight: 300,
              }}
            >
              Join the thousands of people who have used Fabio&apos;s
              science-backed strategies to overcome limitations and create the
              life they deserve.
            </p>
            <HoverButton
              style={{
                padding: "14px 32px",
                background: "rgba(255,255,255,0.12)",
                color: colors.white,
                fontSize: 13,
                fontWeight: 500,
                border: "1px solid rgba(255,255,255,0.28)",
                cursor: "pointer",
                fontFamily: fonts.sans,
                letterSpacing: "0.08em",
              }}
              hoverStyle={{ background: "rgba(255,255,255,0.22)" }}
            >
              Learn More
            </HoverButton>
          </div>
        </div>

        {/* ── RIGHT — title + video ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            border: !isMobile ? `1px solid ${colors.border}` : "none",
            borderLeft: "none",
          }}
        >
          {/* Title row */}
          <div
            style={{
              padding: isMobile ? "40px 24px 28px" : "48px 56px 36px",
              borderBottom: `1px solid ${colors.border}`,
              background: colors.warmWhite,
            }}
          >
            <h2
              style={{
                fontSize: isMobile
                  ? "clamp(24px, 7vw, 36px)"
                  : "clamp(26px, 3.5vw, 44px)",
                fontWeight: 700,
                color: colors.black,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              Your moment is now.
            </h2>
          </div>

          {/* Video player */}
          <div
            style={{
              flex: 1,
              position: "relative",
              minHeight: isMobile ? 260 : 320,
              background: "#0a0a0a",
              overflow: "hidden",
              cursor: playing ? "default" : "pointer",
            }}
            onClick={!playing ? handlePlay : undefined}
          >
            {/* Actual video */}
            <video
              ref={videoRef}
              src={vid1}
              poster={coverPhoto}
              onEnded={() => setPlaying(false)}
              controls={playing}
              playsInline
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />

            {/* Cover photo overlay — shown until user hits play */}
            {!playing && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 2,
                }}
              >
                <img
                  src={coverPhoto}
                  alt="Watch Fabio speak"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    display: "block",
                  }}
                />
                {/* Dark scrim so play button pops */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(0,0,0,0.38)",
                  }}
                />
              </div>
            )}

            {/* Play button — shown until user hits play */}
            {!playing && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 3,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 14,
                }}
              >
                <PlayButtonCustom />
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.75)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    fontFamily: fonts.sans,
                  }}
                >
                  Watch Fabio Speak
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Local play button — keeps the component self-contained
function PlayButtonCustom() {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 68,
        height: 68,
        borderRadius: "50%",
        background: hovered ? colors.white : "rgba(255,255,255,0.92)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background 0.2s, transform 0.2s",
        transform: hovered ? "scale(1.08)" : "scale(1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.45)",
        pointerEvents: "none", // click handled by parent
      }}
    >
      <div
        style={{
          width: 0,
          height: 0,
          borderTop: "11px solid transparent",
          borderBottom: "11px solid transparent",
          borderLeft: `18px solid ${colors.black}`,
          marginLeft: 4,
        }}
      />
    </div>
  );
}
