const About = () => {
  return (
    <main>
      <section className="about-hero">
        <h2>About Saaj Par</h2>
        <p>Celebrating Assam's rich cultural heritage through timeless traditional fashion</p>
      </section>

      <section className="story">
        <div className="container">
          <h3>Our Story</h3>
          <p>Saaj Par was born from a deep passion for Assam's vibrant cultural tapestry. Founded by Pranalika, a visionary designer with roots in the heart of Assam, our brand is dedicated to preserving and promoting the exquisite art of handloom weaving and traditional craftsmanship.</p>
          <p>Pranalika's journey began with a childhood fascination with the intricate patterns and vibrant colors of Assamese textiles. Trained in the nuances of traditional weaving techniques, she has evolved into a master artisan who seamlessly blends age-old methods with contemporary design sensibilities.</p>
        </div>
      </section>

      <section className="philosophy">
        <div className="container">
          <div className="philosophy-content">
            <div className="philosophy-text">
              <h3>Our Design Philosophy</h3>
              <p>At Saaj Par, we believe that true elegance lies in authenticity. Each piece in our collection is a testament to Assam's rich cultural heritage, crafted with meticulous attention to detail and a commitment to preserving traditional techniques.</p>
              <ul>
                <li><strong>Authentic Handloom:</strong> We source our fabrics from skilled artisans using time-honored weaving methods passed down through generations.</li>
                <li><strong>Cultural Integrity:</strong> Our designs draw inspiration from Assam's diverse ethnic groups, festivals, and folklore, ensuring cultural accuracy and respect.</li>
                <li><strong>Modern Elegance:</strong> We combine traditional motifs with contemporary silhouettes, creating pieces that are both culturally rich and fashion-forward.</li>
                <li><strong>Sustainable Craftsmanship:</strong> We prioritize ethical sourcing and fair trade practices, supporting local communities and preserving traditional skills.</li>
              </ul>
            </div>
            <div className="philosophy-image">
              {/* Placeholder for Pranalika or craft image */}
              <img src="images/pranalika.jpg" alt="Pranalika, Founder and Designer" />
            </div>
          </div>
        </div>
      </section>

      <section className="craftsmanship">
        <div className="container">
          <h3>The Art of Handloom</h3>
          <p>Assam's handloom tradition is a UNESCO-recognized intangible cultural heritage. Our Mekhela Sador and other garments are woven on traditional looms, each thread telling a story of dedication, skill, and cultural pride.</p>
          <div className="craft-features">
            <div className="craft-feature">
              <h4>Traditional Techniques</h4>
              <p>Preserving ancient weaving methods that have been perfected over centuries.</p>
            </div>
            <div className="craft-feature">
              <h4>Quality Materials</h4>
              <p>Using the finest silk, cotton, and natural dyes sourced from Assam's rich landscape.</p>
            </div>
            <div className="craft-feature">
              <h4>Artisan Collaboration</h4>
              <p>Working closely with master weavers to create unique, one-of-a-kind pieces.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
