import { Link } from 'react-router-dom';

const Collections = () => {
  return (
    <main>
      <section className="collections-hero">
        <h2>Our Collections</h2>
        <p>Timeless pieces crafted with love and tradition</p>
      </section>

      <section className="collections-grid">
        <div className="container">
          <div className="collection-category">
            <h3>Mekhela Sador (Designer)</h3>
            <p>Elegant and intricate designs that blend tradition with contemporary style</p>
            <div className="products">
              <div className="product-card">
                <img src="images/mekhela-1.jpg" alt="Designer Mekhela Sador - Silk" />
                <h4>Silk Mekhela Sador</h4>
                <p>Premium silk with handwoven patterns, perfect for special occasions.</p>
                <Link to="/contact" className="btn primary">Inquire</Link>
              </div>
              <div className="product-card">
                <img src="images/mekhela-2.jpg" alt="Designer Mekhela Sador - Cotton" />
                <h4>Cotton Mekhela Sador</h4>
                <p>Comfortable cotton blend with elegant embroidery and traditional motifs.</p>
                <Link to="/contact" className="btn primary">Inquire</Link>
              </div>
              <div className="product-card">
                <img src="images/mekhela-3.jpg" alt="Designer Mekhela Sador - Festive" />
                <h4>Festive Mekhela Sador</h4>
                <p>Vibrant colors and intricate designs for celebrations and festivals.</p>
                <Link to="/contact" className="btn primary">Inquire</Link>
              </div>
            </div>
          </div>

          <div className="collection-category">
            <h3>Traditional Assamese Dresses</h3>
            <p>Authentic garments that celebrate Assam's diverse cultural heritage</p>
            <div className="products">
              <div className="product-card">
                <img src="images/dress-1.jpg" alt="Traditional Assamese Dress - Bihu" />
                <h4>Bihu Ensemble</h4>
                <p>Colorful traditional attire perfect for Assam's harvest festival.</p>
                <Link to="/contact" className="btn primary">Inquire</Link>
              </div>
              <div className="product-card">
                <img src="images/dress-2.jpg" alt="Traditional Assamese Dress - Wedding" />
                <h4>Wedding Attire</h4>
                <p>Elegant traditional dresses with intricate gold work and embroidery.</p>
                <Link to="/contact" className="btn primary">Inquire</Link>
              </div>
              <div className="product-card">
                <img src="images/dress-3.jpg" alt="Traditional Assamese Dress - Daily" />
                <h4>Daily Wear</h4>
                <p>Comfortable and stylish traditional pieces for everyday elegance.</p>
                <Link to="/contact" className="btn primary">Inquire</Link>
              </div>
            </div>
          </div>

          <div className="collection-category">
            <h3>Handloom Collections</h3>
            <p>Exquisite handwoven fabrics showcasing the artistry of Assamese craftsmen</p>
            <div className="products">
              <div className="product-card">
                <img src="images/handloom-1.jpg" alt="Handloom Scarf" />
                <h4>Muga Silk Scarf</h4>
                <p>Premium golden silk scarf with traditional weave patterns.</p>
                <Link to="/contact" className="btn primary">Inquire</Link>
              </div>
              <div className="product-card">
                <img src="images/handloom-2.jpg" alt="Handloom Shawl" />
                <h4>Pat Silk Shawl</h4>
                <p>Lightweight and luxurious shawl perfect for all seasons.</p>
                <Link to="/contact" className="btn primary">Inquire</Link>
              </div>
              <div className="product-card">
                <img src="images/handloom-3.jpg" alt="Handloom Stoles" />
                <h4>Designer Stoles</h4>
                <p>Contemporary designs with traditional handloom techniques.</p>
                <Link to="/contact" className="btn primary">Inquire</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <h3>What Our Customers Say</h3>
          <div className="testimonial-grid">
            <div className="testimonial">
              <p>"The Mekhela Sador I bought from Saaj Par was absolutely stunning. The craftsmanship is impeccable, and it made my wedding day perfect."</p>
              <cite>- Priya Sharma, Guwahati</cite>
            </div>
            <div className="testimonial">
              <p>"As someone who loves Assamese culture, I'm thrilled to find authentic handloom pieces. Pranalika's designs are truly one-of-a-kind."</p>
              <cite>- Anjali Das, Tezpur</cite>
            </div>
            <div className="testimonial">
              <p>"The attention to detail and the quality of fabrics is outstanding. Saaj Par represents Assam's heritage beautifully."</p>
              <cite>- Rina Bora, Jorhat</cite>
            </div>
          </div>
        </div>
      </section>

      <section className="instagram-section">
        <div className="container">
          <h3>Follow Us on Instagram</h3>
          <p>Stay updated with our latest designs and behind-the-scenes glimpses</p>
          <div className="instagram-grid">
            <div className="instagram-item">
              <img src="images/insta-1.jpg" alt="Instagram Post 1" />
            </div>
            <div className="instagram-item">
              <img src="images/insta-2.jpg" alt="Instagram Post 2" />
            </div>
            <div className="instagram-item">
              <img src="images/insta-3.jpg" alt="Instagram Post 3" />
            </div>
            <div className="instagram-item">
              <img src="images/insta-4.jpg" alt="Instagram Post 4" />
            </div>
          </div>
          <a href="#" className="btn secondary">Follow @saajpar_official</a>
        </div>
      </section>
    </main>
  );
};

export default Collections;
