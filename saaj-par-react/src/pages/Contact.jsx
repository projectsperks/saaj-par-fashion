const Contact = () => {
  return (
    <main>
      <section className="contact-hero">
        <h2>Contact Us</h2>
        <p>Visit our store or get in touch for personalized traditional fashion</p>
      </section>

      <section className="store-details">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h3>Store Location</h3>
              <div className="address">
                <h4>📍 Address</h4>
                <p>NT Road, Near TVS Bike Dealer,<br />Ketekibari, Tezpur,<br />Assam – 784154</p>
              </div>
              <div className="contact-methods">
                <h4>📞 Contact</h4>
                <p>Phone: 7002157236</p>
                <p>Email: info@saajpar.com</p>
              </div>
              <div className="hours">
                <h4>🕒 Store Hours</h4>
                <p>Monday - Saturday: 10:00 AM - 8:00 PM</p>
                <p>Sunday: 11:00 AM - 6:00 PM</p>
              </div>
              <div className="inquiry">
                <a href="https://wa.me/917002157236?text=Hi%20Saaj%20Par,%20I'm%20interested%20in%20your%20traditional%20clothing%20collections." className="btn primary whatsapp-btn">
                  <i className="fab fa-whatsapp"></i> Inquire on WhatsApp
                </a>
              </div>
            </div>
            <div className="map-container">
              <h3>Find Us</h3>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3744f1b1b1b1b1b1%3A0x123456789abcdef!2sNT%20Road%2C%20Near%20TVS%20Bike%20Dealer%2C%20Ketekibari%2C%20Tezpur%2C%20Assam%20784154!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
              <p className="map-note">* Approximate location for reference. Please call for exact directions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="visit-us">
        <div className="container">
          <h3>Why Visit Saaj Par?</h3>
          <div className="visit-features">
            <div className="visit-feature">
              <h4>Authentic Craftsmanship</h4>
              <p>Experience the beauty of handloom weaving and traditional techniques firsthand.</p>
            </div>
            <div className="visit-feature">
              <h4>Personalized Service</h4>
              <p>Our expert team will help you find the perfect piece for any occasion.</p>
            </div>
            <div className="visit-feature">
              <h4>Cultural Experience</h4>
              <p>Learn about Assam's rich textile heritage while shopping.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
