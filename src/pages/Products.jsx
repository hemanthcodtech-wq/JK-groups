import AnimatedPage from "../components/AnimatedPage";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import Typewriter from "../components/Typewriter";
import SeasoningPlantSection from "../components/SeasoningPlantSection";
import { products } from '../productsData';

const filters = [
  "All",
  "Doors",
  "Pooja Doors",
  "Frames",
  "WPC",
  "Materials",
  "Hardware",
];

const Products = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProducts =
    activeFilter === "All"
      ? products
      : activeFilter === "Pooja Doors"
      ? products.filter(
          (p) =>
            p.title.toLowerCase().includes("pooja") ||
            p.category === "Pooja Doors" ||
            p.subCategory === "Pooja Doors"
        )
      : activeFilter === "Doors"
      ? products.filter(
          (p) => p.category === "Doors" || p.subCategory === "Pooja Doors"
        )
      : activeFilter === "Materials"
      ? products.filter(
          (p) =>
            p.category === "Materials" ||
            p.title.toLowerCase().includes("plywood")
        )
      : products.filter((p) => p.category === activeFilter);

  return (
    <AnimatedPage>
      {/* Page Banner */}
      <div
        style={{
          background:
            "linear-gradient(to right, rgba(0, 31, 63, 0.9), rgba(0, 51, 102, 0.75)), url(https://images.unsplash.com/photo-1611117775350-ac3950990985?w=1600&q=80)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "var(--py-hero) var(--px-main)",
          color: "white",
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            fontSize: "0.72rem",
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "#c8a96e",
            marginBottom: "0.75rem",
            fontWeight: 700,
            fontFamily: "'Montserrat', sans-serif",
          }}
        >
          JK Group · Since 2006
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            color: "#ffffff",
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            marginBottom: "0.6rem",
            fontWeight: 600,
          }}
        >
          <Typewriter text="Our Products" delay={300} />
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.15,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          style={{
            fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
            color: "#cbd5e1",
            letterSpacing: "0.3px",
            maxWidth: "660px",
            lineHeight: 1.7,
          }}
        >
          From hand-carved A-grade Teak &amp; Pooja doors to 100% waterproof WPC doors, precision frames, plywood, laminates, and architectural hardware — manufactured at our Bengaluru facility.
        </motion.p>
      </div>

      {/* Manufacturing Highlights Strip */}
      <div
        style={{
          background: "#0d0a07",
          color: "white",
          padding: "1.4rem var(--px-main)",
          borderBottom: "1px solid rgba(200,169,110,0.2)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          {[
            { label: "Custom Sizing", sub: "Made to exact site dimensions" },
            { label: "Kiln-Seasoned Cores", sub: "Zero warping & termite treated" },
            { label: "PGs, Hotels & Commercial", sub: "Bulk doors, frames & materials" },
            { label: "Factory Direct", sub: "Aduru, Bengaluru manufacturing" },
          ].map((item) => (
            <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <span style={{ color: "#c8a96e", fontSize: "1rem" }}>✦</span>
              <div>
                <p style={{ margin: 0, fontSize: "0.82rem", fontWeight: 700, fontFamily: "'Montserrat', sans-serif", color: "#fff" }}>{item.label}</p>
                <p style={{ margin: 0, fontSize: "0.75rem", color: "rgba(255,255,255,0.55)" }}>{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: "var(--py-section) var(--px-main)",
          backgroundColor: "var(--bg-light)",
        }}
      >
        {/* Filters */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "3rem",
          }}
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              style={{
                padding: "0.6rem 1.2rem",
                borderRadius: "20px",
                border: "none",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.85rem",
                letterSpacing: "0.5px",
                backgroundColor:
                  activeFilter === filter ? "var(--primary-orange)" : "#f1f5f9",
                color: activeFilter === filter ? "white" : "var(--text-light)",
                flex: "1 1 auto",
                maxWidth: "max-content",
              }}
            >
              {filter}
            </motion.button>
          ))}
        </div>

        {/* Product Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
            gap: "2rem",
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                style={{
                  backgroundColor: "white",
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                  overflow: "hidden",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Link
                  to={`/products/${product.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    height: 'clamp(280px, 32vw, 360px)',
                    background: '#ffffff',
                    padding: 0,
                    textDecoration: 'none',
                  }}
                >
                  <motion.img
                    src={product.image}
                    alt={product.title}
                    whileHover={{ scale: 1.05 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                    style={{
                      width: "100%",
                      height: "100%",
                      maxHeight: "100%",
                      objectFit: "contain",
                      objectPosition: "center",
                      display: "block",
                    }}
                  />
                </Link>
                <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <p style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "2px", color: "var(--primary-orange)", fontWeight: 700, marginBottom: "0.35rem", fontFamily: "'Montserrat', sans-serif" }}>
                    {product.category}
                  </p>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: "var(--primary-blue)",
                      marginBottom: "0.5rem",
                      fontSize: "1.25rem",
                      fontWeight: 600,
                    }}
                  >
                    {product.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--text-light)",
                      marginBottom: "1.5rem",
                      fontSize: "0.92rem",
                      lineHeight: "1.6",
                      flexGrow: 1,
                    }}
                  >
                    {product.description}
                  </p>
                  <Link
                    to={`/products/${product.id}`}
                    style={{
                      color: "var(--primary-blue)",
                      textDecoration: "none",
                      fontWeight: 600,
                      fontSize: "0.85rem",
                      letterSpacing: "0.5px",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    View Details
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Custom Orders & Trade CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{
            marginTop: "4.5rem",
            padding: "2.5rem",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #001f3f 0%, #003366 100%)",
            color: "white",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1.5rem",
          }}
        >
          <div style={{ maxWidth: "660px" }}>
            <p style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#c8a96e", fontWeight: 700, marginBottom: "0.5rem", fontFamily: "'Montserrat', sans-serif" }}>
              PGs · Hotels · Commercial Properties · Bulk Supply
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.4rem, 3vw, 2rem)", color: "#fff", marginBottom: "0.6rem" }}>
              Supplying Doors, Door Frames &amp; Materials for PGs, Hotels &amp; Commercial Projects
            </h2>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.93rem", lineHeight: 1.7, margin: 0 }}>
              Outfitting a PG building, hotel, office complex, or residential project? Share your door schedule or material list with our Bengaluru team for custom sizes, Mahogany/Salwood/Teakwood &amp; WPC frames, plywood, laminates, and factory-direct bulk pricing.
            </p>
          </div>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link to="/contact" className="btn btn-orange">
              Request a Custom Quote →
            </Link>
            <Link to="/catalogue" className="btn" style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.3)" }}>
              Browse Catalogues
            </Link>
          </div>
        </motion.div>
      </div>

      {/* In-House Wood Seasoning Plant */}
      <SeasoningPlantSection />
    </AnimatedPage>
  );
};

export default Products;
