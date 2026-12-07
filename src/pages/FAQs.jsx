import AnimatedPage from "../components/AnimatedPage";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Typewriter from "../components/Typewriter";

const faqs = [
  {
    q: "What types of doors does JK Group manufacture?",
    a: "We manufacture a complete range of doors including Solid Teak Wood Doors, Vastu-compliant Carved Pooja Doors, Natural Veneer Doors, 3core Laminate Doors, Micro-Coated Doors, Factory Primer Doors, PVC Membrane Doors, and 100% Waterproof WPC Doors & Frames. We also supply Mahogany, Salwood & Teakwood Door Frames, IS-certified Plywood, Block Boards, Phenolic Base Laminates, and Architectural Hardware.",
  },
  {
    q: "Do you offer custom sizes, thicknesses, and designs?",
    a: "Yes. Custom manufacturing is one of our core strengths. We build doors in standard and non-standard opening sizes, custom shutter thicknesses (30mm, 32mm, 35mm, 38mm, 40mm, 45mm), bespoke wall-thickness wooden frames, CNC-grooved patterns, and custom polish shades.",
  },
  {
    q: "Do you craft custom Pooja / Mandir doors as per Vastu?",
    a: "Yes. Our Pooja Doors are manufactured from seasoned teak wood with traditional Om and Lotus carvings, warm ambient light slits, acoustic pure brass temple bells, and Vastu-aligned single-leaf or double-leaf shutter proportions.",
  },
  {
    q: "How long has JK Group been in business?",
    a: "JK Group was established in 2006 in Bengaluru. With over 18 years of dedicated door and frame manufacturing experience under our brands JK Doors, Rudra Doors, and Isha Doors, we have served over 5,000 residential and commercial clients.",
  },
  {
    q: "Are your products termite and moisture resistant?",
    a: "Our WPC doors and frames are 100% waterproof, termite-proof, and borer-proof—making them ideal for bathrooms, balconies, and wet areas. Our solid teak doors resist moisture and termites naturally due to rich teak oleoresins, and all engineered wood cores undergo kiln seasoning and anti-termite treatment.",
  },
  {
    q: "What warranty do your products carry?",
    a: "Warranty varies by product: Teak Wood Doors, Pooja Doors, and WPC Doors carry a 10-year warranty; Veneer Doors and Wooden Frames carry 7 years; Laminate Doors and Architectural Hardware carry 5 years. All warranties cover manufacturing defects.",
  },
  {
    q: "Which door should I choose for main entrances vs. bedrooms vs. bathrooms?",
    a: "For main entrances and Pooja rooms, we recommend Solid A-Grade Teak Wood Doors (35mm–45mm). For bedrooms and interior rooms, Veneer Doors, Laminate Doors, Micro-Coated Doors, or Membrane Doors offer great aesthetics and value. For bathrooms, utility rooms, and balconies, WPC Doors & Frames provide 100% waterproof longevity.",
  },
  {
    q: "Can you supply doors pre-mortised for locks and hinges?",
    a: "Yes. Upon receiving your door swing direction (left/right) and lock specifications, we can pre-drill and mortise doors and wooden frames for hinges, mortise locks, and tower bolts—reducing site carpentry time and ensuring a clean fit.",
  },
  {
    q: "What is the typical production and delivery timeline?",
    a: "Standard laminate, primer, and WPC orders typically ship within 7–14 working days depending on quantity. Custom solid teak, carved Pooja doors, and bespoke PU-polished veneer orders usually take 2–4 weeks for seasoning, carving, pressing, and multi-coat curing.",
  },
  {
    q: "Do you supply doors, frames, and materials to PGs, hotels, and commercial properties?",
    a: "Yes — bulk supply for PGs, co-living hostels, hotels, offices, and commercial properties is one of our core specialties. We provide complete packages of doors, wooden & WPC door frames, BWR/BWP plywood, block boards, phenolic base laminates, and architectural hardware with floor-wise delivery and trade pricing.",
  },
  {
    q: "Where is JK Group's showroom and manufacturing facility located?",
    a: "Our manufacturing facility and showroom are located at Sy # 62/3, Near Paramount Sankriti Public School, Aduru Village, Bidarahalli, Bileshivale Main Road, Bengaluru, Karnataka 560049. We deliver across Bengaluru and to project sites throughout South India.",
  },
  {
    q: "How can I get a quotation or visit your showroom?",
    a: "You can request a quote via our Contact page, call us at 89717 94949, or message us directly on WhatsApp. You can also visit our Aduru, Bidarahalli showroom Monday through Saturday (9:30 AM – 7:00 PM) or follow us on Instagram (@jkdoor.in).",
  },
];

const FAQItem = ({ faq, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        borderBottom: "1px solid #e2e8f0",
        overflow: "hidden",
      }}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          padding: "1.5rem 0",
          background: "none",
          border: "none",
          textAlign: "left",
          cursor: "pointer",
        }}
      >
        <span
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
            fontSize: "1rem",
            color: open ? "var(--primary-orange)" : "var(--text-dark)",
            transition: "color 0.25s ease",
            lineHeight: 1.4,
          }}
        >
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{
            flexShrink: 0,
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            border: "1.5px solid",
            borderColor: open ? "var(--primary-orange)" : "#cbd5e1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.2rem",
            lineHeight: 1,
            color: open ? "var(--primary-orange)" : "var(--text-light)",
            transition: "border-color 0.25s, color 0.25s",
          }}
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p
              style={{
                color: "#000000",
                lineHeight: "1.8",
                fontSize: "1rem",
                fontWeight: "500",
                paddingBottom: "1.5rem",
                margin: 0,
              }}
            >
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQs = () => (
  <AnimatedPage>
    {/* Banner */}
    <div
      style={{
        background: `linear-gradient(to right, rgba(0,31,63,0.92), rgba(0,51,102,0.7)),
        url(https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1600&q=80)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "5rem var(--px-main)",
        color: "white",
      }}
    >
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          fontSize: "0.8rem",
          textTransform: "uppercase",
          letterSpacing: "3px",
          color: "var(--primary-orange)",
          marginBottom: "1rem",
          fontWeight: 600,
        }}
      >
        Got Questions?
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        style={{
          color: "#ffffff",
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2rem, 5vw, 3.2rem)",
          marginBottom: "1rem",
          lineHeight: 1.15,
        }}
      >
        <Typewriter text="Frequently Asked Questions" delay={300} />
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        style={{
          fontSize: "1.05rem",
          color: "#e2e8f0",
          fontFamily: "'Playfair Display', serif",
          fontStyle: "italic",
          maxWidth: "560px",
        }}
      >
        Everything you need to know about JK Group products and services.
      </motion.p>
    </div>

    {/* FAQ Accordion */}
    <section
      style={{
        padding: "5rem var(--px-main)",
        backgroundColor: "var(--bg-light)",
      }}
    >
      <div style={{ maxWidth: "780px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: "3rem", textAlign: "center" }}
        >
          <h2
            className="section-title"
            style={{ color: "var(--primary-blue)" }}
          >
            Common Questions
          </h2>
          <p className="section-subtitle">
            Can't find your answer?{" "}
            <a
              href="/contact"
              style={{
                color: "var(--primary-orange)",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Contact us directly.
            </a>
          </p>
        </motion.div>

        {faqs.map((faq, i) => (
          <FAQItem key={i} faq={faq} index={i} />
        ))}

        {/* Quick Support CTA */}
        <div style={{
          marginTop: "3.5rem",
          padding: "2rem",
          background: "#fff",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          textAlign: "center",
        }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", color: "var(--primary-blue)", fontSize: "1.35rem", marginBottom: "0.5rem" }}>
            Still Have Questions About Your Project?
          </h3>
          <p style={{ color: "var(--text-light)", fontSize: "0.92rem", lineHeight: 1.7, maxWidth: "520px", margin: "0 auto 1.5rem" }}>
            Speak directly with our Bengaluru manufacturing team for sizing guidance, timber samples, and instant WhatsApp quotations.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/contact" className="btn btn-orange" style={{ textDecoration: "none" }}>
              Request a Quote →
            </a>
            <a href="https://wa.me/918971794949" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ textDecoration: "none" }}>
              WhatsApp: 89717 94949
            </a>
          </div>
        </div>
      </div>
    </section>
  </AnimatedPage>
);

export default FAQs;
