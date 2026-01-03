import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main id="home">
      <section className="hero">
        <div className="hero-content">
          <h2>Celebrating Assam's Heritage Through Timeless Design</h2>
          <p>Premium handloom and designer traditional wear</p>
          <div className="cta-buttons">
            <Link to="/collections" className="btn primary">Explore Collection</Link>
            <Link to="/contact" className="btn secondary">Visit Our Store</Link>
          </div>
        </div>
        <div className="hero-image">
          {/* Placeholder for elegant Assamese traditional attire image */}
          <img src="images/hero-banner.jpg" alt="Elegant Assamese Traditional Attire" />
        </div>
      </section>

      <section className="highlights">
        <div className="highlight">
          <h3>Handloom</h3>
          <p>Authentic craftsmanship</p>
        </div>
        <div className="highlight">
          <h3>Designer Mekhela Sador</h3>
          <p>Elegant and traditional</p>
        </div>
        <div className="highlight">
          <h3>Authentic Assamese Craft</h3>
          <p>Cultural heritage preserved</p>
        </div>
      </section>

      <section className="wedding-highlight">
        <h3>Perfect for Weddings & Festivals</h3>
        <p>Celebrate special occasions with our exquisite traditional wear</p>
      </section>
    </main>
  );
};

export default Home;
