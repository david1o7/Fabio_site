import React from "react";
import { colors, fonts, useFadeIn, useIsMobile, icons } from "./LandingShared.jsx";

function FeatureCard({ feat, index }) {
  const [ref, visible] = useFadeIn();

  return (
    <div
      ref={ref}
      style={{
        padding: "40px 36px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ${index * 0.08}s, transform 0.6s ${
          index * 0.08
        }s`,
      }}
    >
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: 10,
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 20,
        }}
      >
        {feat.icon}
      </div>
      <h3
        style={{
          fontSize: 18,
          fontWeight: 700,
          color: colors.white,
          marginBottom: 10,
          lineHeight: 1.3,
          fontFamily: fonts.sans,
        }}
      >
        {feat.title}
      </h3>
      <p
        style={{
          fontSize: 14,
          lineHeight: 1.7,
          color: "rgba(255,255,255,0.62)",
          fontWeight: 300,
          fontFamily: fonts.sans,
        }}
      >
        {feat.desc}
      </p>
    </div>
  );
}

export default function FeaturesGrid() {
  const isMobile = useIsMobile();
  const features = [
    {
      icon: icons.lightning,
      title: "Break Limiting Beliefs",
      desc: "Destroy the destructive patterns that stop you from living life on your terms.",
    },
    {
      icon: icons.trendingUp,
      title: "The Formula for Success",
      desc: "Learn the proven way to achieve any goal — from closing a deal to peak performance.",
    },
    {
      icon: icons.sun,
      title: "Free Yourself from Stress",
      desc: "Create a clear vision and align your daily actions toward the results you desire.",
    },
    {
      icon: icons.flame,
      title: "Ignite Your Drive",
      desc: "Reignite your passion and energy so you show up fully — every single day.",
    },
    {
      icon: icons.brain,
      title: "Master Your Mindset",
      desc: "Rewire your mental patterns using proven neuroscience-backed techniques.",
    },
    {
      icon: icons.target,
      title: "Lead with Certainty",
      desc: "Command any room with conviction, clarity, and unshakeable confidence.",
    },
  ];

  return (
    <section
      style={{
        position: "relative",
        padding: isMobile ? "80px 24px" : "120px 72px",
        fontFamily: fonts.sans,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            'url("https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1800&q=80")',
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, rgba(5,10,40,0.93) 0%, rgba(10,20,80,0.87) 50%, rgba(5,10,40,0.96) 100%)",
        }}
      />

      <div style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: 16,
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "rgba(150,180,255,0.7)",
            }}
          >
            What Fabio Teaches
          </span>
        </div>
        <h2
          style={{
            fontSize: isMobile
              ? "clamp(30px, 8vw, 44px)"
              : "clamp(36px, 5vw, 64px)",
            fontWeight: 800,
            color: colors.white,
            textAlign: "center",
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            maxWidth: 680,
            margin: "0 auto 16px",
          }}
        >
          Everything you need
          <br />
          for lasting change.
        </h2>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: isMobile ? 48 : 72,
          }}
        >
          <div
            style={{
              width: 48,
              height: 2,
              background: "rgba(100,140,255,0.6)",
              borderRadius: 2,
            }}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
            gap: 1,
            maxWidth: 1100,
            margin: "0 auto",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {features.map((feat, i) => (
            <FeatureCard key={i} feat={feat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

