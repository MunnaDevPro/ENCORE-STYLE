export default function ContactPage() {
  return (
    <div className="info-page">
      <h2 className="section-title">Contact Us</h2>
      <p>We&apos;d love to hear from you. Reach out anytime!</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '2.5rem', alignItems: 'center' }}>
        <div className="contact-item">
          <div className="contact-icon">✉️</div>
          <div>
            <strong>Email</strong><br />
            <a href="mailto:encorestyle69@gmail.com" style={{ color: '#E31E24', textDecoration: 'none' }}>
              encorestyle69@gmail.com
            </a>
          </div>
        </div>
        <div className="contact-item">
          <div className="contact-icon">📞</div>
          <div>
            <strong>Phone</strong><br />
            <a href="tel:+8801234567890" style={{ color: '#E31E24', textDecoration: 'none' }}>
              +880 1234 567890
            </a>
          </div>
        </div>
        <div className="contact-item">
          <div className="contact-icon">📍</div>
          <div>
            <strong>Location</strong><br />
            Dhaka, Bangladesh
          </div>
        </div>
      </div>
    </div>
  );
}
