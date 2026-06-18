import type { CSSProperties } from "react";
import { C, mono } from "../lib/theme";
import { MODES, type Mode } from "../content";
import { SectionHead } from "./ui";

export function Modes() {
  const rowStyle = (m: Mode): CSSProperties => ({
    padding: "32px 32px",
    borderBottom: m.id === 3 ? undefined : `1px solid ${C.faint}`,
    borderLeft: `3px solid ${C.brand}`,
  });

  return (
    <section id="modes" style={{ background: C.bg, borderTop: `1px solid ${C.faint}` }}>
      <SectionHead eyebrow="◇ How it works" title="Three ways it shows up." />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
        {/* left: the three modes — always shown, constant */}
        <div style={{ borderRight: `1px solid ${C.faint}` }}>
          {MODES.map((m) => (
            <div key={m.id} style={rowStyle(m)}>
              <div
                style={{
                  fontFamily: mono,
                  fontSize: 10,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                  color: C.brandSoft,
                }}
              >
                {m.kicker}
              </div>
              <h3
                style={{
                  fontWeight: 500,
                  fontSize: "clamp(19px,2.2vw,26px)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.015em",
                  margin: "12px 0 0",
                }}
              >
                {m.title}
              </h3>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: C.muted2, margin: "14px 0 0", maxWidth: "42ch" }}>
                {m.body}
              </p>
            </div>
          ))}
        </div>

        {/* right: the live notch animation (loops) — fills the full section height */}
        <div style={{ display: "flex", padding: 26 }}>
          <div
            style={{
              position: "relative",
              flex: 1,
              minHeight: 520,
              borderRadius: 16,
              overflow: "hidden",
              background: "#faf8f3",
              boxShadow: "0 26px 60px -28px rgba(26,23,20,0.45)",
            }}
          >
            <iframe
              src="/notch-demo.html"
              title="Tine in action"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: "none",
                display: "block",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
