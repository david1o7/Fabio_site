import React, { useState } from "react";
import { colors, fonts, useFadeIn, useIsMobile, HoverButton } from "./LandingShared.jsx";

export default function Booking() {
  const [ref, visible] = useFadeIn();
  const isMobile = useIsMobile();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    organisation: "",
    eventType: "Conference Keynote",
    date: "",
    message: "",
  });

  const handle = (e) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: colors.offWhite,
    padding: "14px 18px",
    fontFamily: fonts.sans,
    fontSize: 14,
    fontWeight: 300,
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <section
      style={{
        padding: isMobile ? "72px 24px" : "160px 72px",
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: isMobile ? 48 : 80,
        alignItems: "center",
        borderTop: `1px solid ${colors.border}`,
        background: colors.warmWhite,
        fontFamily: fonts.sans,
      }}
    >
      <div>
        <span
          style={{
            fontSize: 11,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: colors.gold,
            marginBottom: 24,
            display: "block",
          }}
        >
          Book Fabio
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
              ? "clamp(34px, 9vw, 52px)"
              : "clamp(40px, 5vw, 64px)",
            fontWeight: 300,
            lineHeight: 1.1,
            marginBottom: 24,
            color: colors.black,
          }}
        >
          Ready to
          <br />
          elevate your
          <br />
          <em style={{ fontStyle: "italic", color: colors.gold }}>
            next event?
          </em>
        </h2>
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.75,
            color: colors.muted,
            fontWeight: 300,
          }}
        >
          Whether it&apos;s a corporate conference, leadership retreat, or
          private event, Fabio brings the energy, insight, and preparation to
          make it unforgettable. His team will be in touch within 48 hours.
        </p>
      </div>

      <div
        ref={ref}
        style={{
          background: colors.black,
          padding: isMobile ? "40px 24px" : 60,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 0.7s 0.2s, transform 0.7s 0.2s",
        }}
      >
        <h3
          style={{
            fontFamily: fonts.serif,
            fontSize: 26,
            fontWeight: 300,
            marginBottom: 32,
            color: "rgba(255,255,255,0.9)",
          }}
        >
          Send a Booking Enquiry
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: 14,
            marginBottom: 16,
          }}
        >
          {[
            ["firstName", "First Name", "John"],
            ["lastName", "Last Name", "Smith"],
          ].map(([name, label, ph]) => (
            <div key={name}>
              <label
                style={{
                  display: "block",
                  fontSize: 10,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.38)",
                  marginBottom: 8,
                }}
              >
                {label}
              </label>
              <input
                name={name}
                value={form[name]}
                onChange={handle}
                style={inputStyle}
                placeholder={ph}
              />
            </div>
          ))}
        </div>
        {[
          ["email", "Email", "john@company.com"],
          ["organisation", "Organisation", "Company or Event Name"],
        ].map(([name, label, ph]) => (
          <div key={name} style={{ marginBottom: 16 }}>
            <label
              style={{
                display: "block",
                fontSize: 10,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.38)",
                marginBottom: 8,
              }}
            >
              {label}
            </label>
            <input
              name={name}
              value={form[name]}
              onChange={handle}
              style={inputStyle}
              placeholder={ph}
            />
          </div>
        ))}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: 14,
            marginBottom: 16,
          }}
        >
          <div>
            <label
              style={{
                display: "block",
                fontSize: 10,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.38)",
                marginBottom: 8,
              }}
            >
              Event Type
            </label>
            <select
              name="eventType"
              value={form.eventType}
              onChange={handle}
              style={{ ...inputStyle, appearance: "none" }}
            >
              {[
                "Conference Keynote",
                "Corporate Workshop",
                "Leadership Retreat",
                "Private Event",
                "Other",
              ].map((o) => (
                <option key={o} style={{ background: "#1a1814" }}>
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              style={{
                display: "block",
                fontSize: 10,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.38)",
                marginBottom: 8,
              }}
            >
              Estimated Date
            </label>
            <input
              name="date"
              value={form.date}
              onChange={handle}
              style={inputStyle}
              placeholder="Month / Year"
            />
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label
            style={{
              display: "block",
              fontSize: 10,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.38)",
              marginBottom: 8,
            }}
          >
            Tell us about your event
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handle}
            style={{ ...inputStyle, resize: "vertical", minHeight: 90 }}
            placeholder="Audience size, goals, any details..."
          />
        </div>
        <HoverButton
          style={{
            width: "100%",
            padding: "17px",
            background: colors.gold,
            color: colors.black,
            fontFamily: fonts.sans,
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            border: "none",
            cursor: "pointer",
            marginTop: 4,
            boxSizing: "border-box",
          }}
          hoverStyle={{ background: colors.goldLight }}
        >
          Submit Enquiry →
        </HoverButton>
      </div>
    </section>
  );
}

