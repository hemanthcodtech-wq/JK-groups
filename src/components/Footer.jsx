import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="nav-brand" style={{ color: 'white', marginBottom: '1rem' }}>
            <span style={{ color: '#cc0000' }}>jk</span> JK GROUP
          </div>
          <p>
            The leading manufacturing hub for premium luxury wooden doors, frames, and custom interior solutions since 2006.
          </p>
          <div className="footer-social-links" aria-label="Social media links">
            <a
              href="https://www.instagram.com/jkdoor.in?utm_source=qr&jplx=MXQwd29sanJwZTdlZA%3D%3D"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram (@jkdoor.in)"
              className="footer-social-btn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/share/1NNjTCjFZ5/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="footer-social-btn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="https://t.me/Nageshjkgroup"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              title="Telegram (@Nageshjkgroup)"
              className="footer-social-btn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" />
              </svg>
            </a>
            <a
              href="https://wa.me/918971794949"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="footer-social-btn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Catalogues</h3>
          <ul>
            <li><Link to="/catalogue">Doors & Frames Catalog</Link></li>
            <li><Link to="/catalogue">Lather Catalog</Link></li>
            <li><Link to="/catalogue">Laminates Catalog</Link></li>
            <li><Link to="/catalogue">Premium Doors & Frames</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Contact Us</h3>
          <ul style={{ lineHeight: '1.6' }}>
            <li style={{ marginBottom: '1rem' }}>
              <strong style={{ color: 'white', display: 'block', marginBottom: '0.2rem' }}>Visit Us</strong>
              Sy #63/3, Near Paramount Sanskruti Public School, Aduru Village, Bidarahalli, Bengaluru - 560049
              <div>
                <a
                  href="https://maps.app.goo.gl/DjEtuXbZuEy96xuk7?g_st=awb"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-map-link"
                >
                  View on Google Maps →
                </a>
              </div>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <strong style={{ color: 'white', display: 'block', marginBottom: '0.2rem' }}>Call Us</strong>
              <a href="tel:+918971794949">89717 94949</a>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <strong style={{ color: 'white', display: 'block', marginBottom: '0.2rem' }}>WhatsApp</strong>
              <a href="https://wa.me/918971794949" target="_blank" rel="noreferrer">89717 94949</a>
            </li>
            <li>
              <strong style={{ color: 'white', display: 'block', marginBottom: '0.2rem' }}>Email</strong>
              <a href="mailto:jkgroupsince2006@gmail.com">jkgroupsince2006@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} JK Group. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
