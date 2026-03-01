import { useState, useEffect } from "react";

const SPLASH_DURATION_MS = 3000;
const FADEOUT_MS = 600;

export const SplashScreen = () => {
  const [phase, setPhase] = useState<"show" | "fadeout" | "done">("show");

  useEffect(() => {
    const showTimer = setTimeout(() => setPhase("fadeout"), SPLASH_DURATION_MS);
    return () => clearTimeout(showTimer);
  }, []);

  useEffect(() => {
    if (phase !== "fadeout") return;
    const doneTimer = setTimeout(() => setPhase("done"), FADEOUT_MS);
    return () => clearTimeout(doneTimer);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className="splash-screen"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        padding: "2rem",
        background:
          "linear-gradient(160deg, #f0f7f8 0%, #e8f0f1 28%, #f5f3f0 55%, #fafbfc 100%)",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        transition: "opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
        opacity: phase === "fadeout" ? 0 : 1,
        overflow: "hidden",
      }}
      aria-live="polite"
      aria-label="Loading PaaxonAI Technologies"
    >
      {/* Subtle background accent */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "-10%",
          width: "50%",
          height: "60%",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(14, 124, 134, 0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-15%",
          right: "-10%",
          width: "45%",
          height: "50%",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(14, 124, 134, 0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Spinner container with subtle pulse */}
      <div
        style={{
          position: "relative",
          flexShrink: 0,
          animation: "splash-pulse 2s ease-in-out infinite",
        }}
      >
        <div
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "50%",
            border: "3px solid rgba(14, 124, 134, 0.18)",
            borderTopColor: "#0e7c86",
            borderRightColor: "#0e7c86",
            animation: "splash-spin 0.85s cubic-bezier(0.5, 0.15, 0.5, 0.85) infinite",
          }}
        />
      </div>

      {/* Text block with staggered entrance */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.625rem",
          textAlign: "center",
          maxWidth: "min(360px, 90vw)",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(1.625rem, 4.5vw, 2.25rem)",
            fontWeight: 700,
            color: "#0f172a",
            margin: 0,
            letterSpacing: "-0.03em",
            lineHeight: 1.2,
            animation: "splash-text-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both",
          }}
        >
          Welcome to PaaxonAI Technologies
        </h1>
        <p
          style={{
            fontSize: "clamp(1rem, 2.5vw, 1.1875rem)",
            color: "#475569",
            margin: 0,
            fontWeight: 500,
            letterSpacing: "0.01em",
            lineHeight: 1.45,
            animation: "splash-text-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.45s both",
          }}
        >
          Become a pro in AI
        </p>
      </div>

      {/* Loading dots */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "6px",
          marginTop: "0.25rem",
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: "#0e7c86",
              animation: `splash-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
              opacity: 0.7,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes splash-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes splash-pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.03); opacity: 0.95; }
        }
        @keyframes splash-text-in {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes splash-dot {
          0%, 80%, 100% { transform: scale(0.85); opacity: 0.5; }
          40% { transform: scale(1.15); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .splash-screen *,
          .splash-screen *::before,
          .splash-screen *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};
