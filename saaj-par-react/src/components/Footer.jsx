import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <>
      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/collections">Collections</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
              <a href="#" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>NT Road, Near TVS Bike Dealer, Ketekibari,<br />Tezpur, Assam – 784154</p>
            <p>📞 7002157236</p>
          </div>
        </div>
        <p>&copy; 2024 Saaj Par. All rights reserved.</p>
      </footer>

      <a href="https://wa.me/917002157236" className="whatsapp-float" aria-label="Contact on WhatsApp">
        <i className="fab fa-whatsapp"></i>
      </a>
    </>
  );
};

export default Footer;
