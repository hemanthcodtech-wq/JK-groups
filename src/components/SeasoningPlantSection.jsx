import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import seasonInsideImg from '../assets/season/image.png';
import seasonKilnImg from '../assets/season/image copy.png';

const benefits = [
  {
    title: 'Controlled Moisture Reduction',
    desc: 'Scientific hot-air kiln cycles bring Teakwood, Mahogany, Salwood, and core timber down to optimal equilibrium moisture levels.',
  },
  {
    title: 'Zero Warping, Shrinking & Cracking',
    desc: 'Properly seasoned timber remains dimensionally stable across monsoon humidity and dry summer heat.',
  },
  {
    title: 'Termite, Borer & Fungal Resistance',
    desc: 'High-temperature kiln seasoning eliminates wood-boring larvae and reduces sap moisture that attracts pests.',
  },
  {
    title: 'Smooth Finish & Stronger Joinery',
    desc: 'Kiln-dried frames and shutters hold polish, PU coatings, mortise locks, and hinges cleanly for decades.',
  },
];

const SeasoningPlantSection = ({ dark = false }) => {
  const bg = dark ? '#110d09' : '#f7f9fc';
  const cardBg = dark ? 'rgba(255,255,255,0.05)' : '#ffffff';
  const cardBorder = dark ? 'rgba(200,169,110,0.22)' : '#e2e8f0';
  const headingColor = dark ? '#ffffff' : 'var(--primary-blue)';
  const subColor = dark ? 'rgba(255,255,255,0.72)' : 'var(--text-light)';
  const accentColor = dark ? '#c8a96e' : 'var(--primary-orange)';

  return (
    <section
      style={{
        padding: 'var(--py-section) var(--px-main)',
        background: bg,
        borderTop: dark ? '1px solid rgba(255,255,255,0.06)' : '1px solid #e2e8f0',
        borderBottom: dark ? '1px solid rgba(255,255,255,0.06)' : '1px solid #e2e8f0',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <p
            style={{
              fontSize: '0.75rem',
              letterSpacing: '3.5px',
              textTransform: 'uppercase',
              color: accentColor,
              fontWeight: 700,
              marginBottom: '0.6rem',
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            Aduru, Bidarahalli Facility · Bengaluru
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(1.8rem, 4vw, 2.7rem)',
              color: headingColor,
              margin: '0 0 0.85rem',
            }}
          >
            In-House Wood Seasoning Plant
          </h2>
          <p
            style={{
              color: subColor,
              maxWidth: '680px',
              margin: '0 auto',
              fontSize: '0.96rem',
              lineHeight: 1.75,
            }}
          >
            Every door and wooden frame begins inside our dedicated thermal kiln seasoning chamber. By conditioning raw timber in-house before milling, JK Group guarantees long-term structural stability and superior finish retention.
          </p>
        </motion.div>

        {/* Two Photos Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '2rem',
            marginBottom: '3rem',
          }}
        >
          {[
            {
              src: seasonInsideImg,
              alt: 'Timber stacked inside JK Group Wood Seasoning Plant chamber at Aduru, Bidarahalli',
              label: 'Inside the Seasoning Chamber',
              caption: 'Sticker-stacked timber battens arranged for uniform hot-air circulation and balanced moisture extraction.',
            },
            {
              src: seasonKilnImg,
              alt: 'JK Group thermal kiln unit and hot-air blower system',
              label: 'Thermal Kiln & Blower Unit',
              caption: 'Insulated aluminum kiln enclosure with industrial forced-air circulation for controlled temperature and humidity.',
            },
          ].map((photo, idx) => (
            <motion.div
              key={photo.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.12 }}
              style={{
                background: cardBg,
                border: `1px solid ${cardBorder}`,
                borderRadius: '14px',
                overflow: 'hidden',
                boxShadow: dark ? '0 20px 45px rgba(0,0,0,0.35)' : '0 10px 30px rgba(0,0,0,0.06)',
              }}
            >
              <div style={{ height: 'clamp(260px, 34vw, 380px)', overflow: 'hidden', background: '#0e0a07' }}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
              <div style={{ padding: '1.35rem 1.5rem' }}>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: '1.15rem',
                    color: headingColor,
                    margin: '0 0 0.4rem',
                  }}
                >
                  {photo.label}
                </h3>
                <p style={{ color: subColor, fontSize: '0.88rem', lineHeight: 1.65, margin: 0 }}>
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4 Key Benefits */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '1.25rem',
          }}
        >
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              style={{
                background: cardBg,
                border: `1px solid ${cardBorder}`,
                borderRadius: '10px',
                padding: '1.5rem',
              }}
            >
              <span style={{ color: accentColor, fontSize: '0.95rem', display: 'inline-block', marginBottom: '0.45rem' }}>
                ✦
              </span>
              <h4
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '1.05rem',
                  color: headingColor,
                  margin: '0 0 0.45rem',
                }}
              >
                {b.title}
              </h4>
              <p style={{ color: subColor, fontSize: '0.86rem', lineHeight: 1.65, margin: 0 }}>
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <Link to="/contact" className="btn btn-orange" style={{ textDecoration: 'none' }}>
            Visit Our Seasoning Plant &amp; Factory →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SeasoningPlantSection;
