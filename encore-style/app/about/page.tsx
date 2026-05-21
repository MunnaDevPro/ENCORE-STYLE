export default function AboutPage() {
  return (
    <div className="info-page">
      <h2 className="section-title">About Us</h2>
      <p>
        <strong>Encore Style</strong> is a premium fashion brand founded by{' '}
        <strong>MD. Tayful Islam</strong>. We believe that great style should be
        accessible to everyone — offering high-quality fashion products at
        prices that make sense.
      </p>
      <p>
        From contemporary streetwear to elegant essentials, every piece in our
        collection is carefully curated to help you define your signature look.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2.5rem', alignItems: 'center' }}>
        <div className="contact-item">
          <div className="contact-icon">✉️</div>
          <span>encorestyle69@gmail.com</span>
        </div>
        <div className="contact-item">
          <div className="contact-icon">📞</div>
          <span>+880 1234 567890</span>
        </div>
        <div className="contact-item">
          <div className="contact-icon">📍</div>
          <span>Dhaka, Bangladesh</span>
        </div>
      </div>
    </div>
  );
}
