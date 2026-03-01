import { useRef } from "react";
import { motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";

const CARD_WIDTH = 380;
const GAP = 20;

export const TestimonialsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const step = CARD_WIDTH + GAP;
    scrollRef.current.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="reviews"
      className="py-20 lg:py-32 bg-section"
      style={{
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: "1600px",
          margin: "0 auto",
          padding: "0 clamp(1rem, 4vw, 2rem)",
          width: "100%",
        }}
      >
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            textAlign: "center",
            marginBottom: "2.5rem",
            width: "100%",
          }}
        >
          <p
            style={{
              fontSize: "0.8125rem",
              color: "#0e7c86",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "0.5rem",
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            }}
          >
            What Our Students Say
          </p>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
              fontWeight: 700,
              color: "#111827",
              lineHeight: 1.25,
              letterSpacing: "-0.02em",
              margin: "0 auto",
              maxWidth: "900px",
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            }}
          >
            Why Choose PaaxonAI Technologies
          </h2>
          <p
            style={{
              fontSize: "1.0625rem",
              color: "#4b5563",
              maxWidth: "700px",
              margin: "1rem auto 0",
              lineHeight: 1.65,
              textAlign: "center",
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            }}
          >
            Join thousands of students who have transformed their careers with PaaxonAI Technologies. Read their reviews from Google.
          </p>
        </motion.div>

        {/* Horizontal row with nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            width: "100%",
          }}
        >
          {/* Prev */}
          <button
            type="button"
            aria-label="Previous testimonials"
            onClick={() => scroll("left")}
            style={{
              flexShrink: 0,
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              border: "1px solid #e5e7eb",
              background: "white",
              color: "#0e7c86",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#0e7c86";
              e.currentTarget.style.color = "white";
              e.currentTarget.style.borderColor = "#0e7c86";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(14, 124, 134, 0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "white";
              e.currentTarget.style.color = "#0e7c86";
              e.currentTarget.style.borderColor = "#e5e7eb";
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)";
            }}
          >
            <ChevronLeft size={24} strokeWidth={2.5} />
          </button>

          {/* Scrollable row */}
          <div
            ref={scrollRef}
            style={{
              flex: 1,
              overflowX: "auto",
              overflowY: "hidden",
              scrollSnapType: "x mandatory",
              scrollBehavior: "smooth",
              display: "flex",
              gap: GAP,
              padding: "0.5rem 0",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
            className="hide-scrollbar"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                style={{
                  flexShrink: 0,
                  width: CARD_WIDTH,
                  scrollSnapAlign: "start",
                  background: "#f0f7f8",
                  borderRadius: "10px",
                  padding: "1.5rem 1.75rem 1.5rem 1.5rem",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  border: "1px solid #e0edee",
                  borderLeft: "4px solid #0e7c86",
                  textAlign: "left",
                }}
              >
                {/* Large quote icon - top left */}
                <div style={{ marginBottom: "0.25rem" }}>
                  <Quote size={36} color="#0e7c86" style={{ opacity: 0.95 }} strokeWidth={1.5} />
                </div>
                {/* Review text - left aligned, paragraph size */}
                <p
                  style={{
                    fontSize: "0.9375rem",
                    color: "#1f2937",
                    lineHeight: 1.72,
                    flex: 1,
                    fontWeight: 400,
                    margin: 0,
                    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  "{t.review}"
                </p>
                {/* Reviewer name - bottom left, bold, slightly larger */}
                <div style={{ marginTop: "auto", paddingTop: "0.5rem" }}>
                  <div
                    style={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: "#111827",
                      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    }}
                  >
                    {t.name}
                  </div>
                  {t.role && (
                    <div
                      style={{
                        fontSize: "0.8125rem",
                        color: "#6b7280",
                        marginTop: "0.2rem",
                        fontWeight: 500,
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      {t.role}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Next */}
          <button
            type="button"
            aria-label="Next testimonials"
            onClick={() => scroll("right")}
            style={{
              flexShrink: 0,
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              border: "1px solid #e5e7eb",
              background: "white",
              color: "#0e7c86",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#0e7c86";
              e.currentTarget.style.color = "white";
              e.currentTarget.style.borderColor = "#0e7c86";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(14, 124, 134, 0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "white";
              e.currentTarget.style.color = "#0e7c86";
              e.currentTarget.style.borderColor = "#e5e7eb";
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)";
            }}
          >
            <ChevronRight size={24} strokeWidth={2.5} />
          </button>
        </div>

        {/* Hide scrollbar for cleaner look - global or inline */}
        <style>{`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
        `}</style>
      </div>
    </section>
  );
};
