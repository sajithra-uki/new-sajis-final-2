import { Link } from 'react-router-dom';

let logo = null;
try { logo = require('../assets/loogoo.png'); } catch (e) { logo = null; }

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            {logo
              ? <img src={logo} alt="SAJIS" />
              : <span className="footer-logo-text">SAJ<span>IS</span></span>
            }
          </div>
          <p className="footer-desc">
            Natural, organic, and wholesome nutrition products delivered to your door.
            Eat better. Live better.
          </p>
        </div>

        {/* Shop */}
        <div className="footer-col">
          <h4>Shop</h4>
          <Link to="/products">All Products</Link>
          <Link to="/products?category=vegetables">Vegetables</Link>
          <Link to="/products?category=proteins">Proteins</Link>
          <Link to="/products?category=fruits">Fruits</Link>
          <Link to="/products?category=grains">Grains</Link>
        </div>

        {/* Info */}
        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/bodycare">Body Care Tips</Link>
          <Link to="/dashboard">My Account</Link>
          <Link to="/orders">My Orders</Link>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4>Contact</h4>
          <p>sajis@food.com</p>
          <p> 071-3567892</p>
          <p> urani, batticoloa </p>
          <p style={{ marginTop: '.8rem', fontSize: '.8rem' }}>
            Mon – Sat: 8am – 6pm
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span> {new Date().getFullYear()} SAJIS Nutrition food. All rights reserved.</span>
        <span>Built with for healthy living</span>
      </div>
    </footer>
  );
}
