import { useState } from "react";
import { Info, Menu } from "lucide-react";
import "./App.css";

function App() {
  const [showInfo, setShowInfo] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      {/* Navbar */}
      <header className="navbar">
        {/* Left - Hamburger for mobile */}
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={24} />
        </button>

        {/* Center - Logo */}
        <div className="logo">NEW ZEALAND HONEY CO.</div>

        {/* Right - Icons */}
        <div className="icons">
          <button>🔍</button>
          <button>👤</button>
          <button>🛒</button>
        </div>

        {/* Nav Links (Desktop only, toggle for mobile) */}
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#">Shop</a>
          <a href="#">Explore</a>
          <a href="#">About</a>
          <a href="#">Rewards</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      {/* Main Section */}
      <div className="main">
        {/* Product Image */}
        <div className="product-image">
          <img src="/mainpic.png" alt="Manuka Honey" />
        </div>

        {/* Product Info */}
        <div className="product-info">
          <h1>Manuka Honey</h1>
          <p className="umf">UMF™ 24+ | MGO 1122+</p>

          {/* Reviews + Info beside it */}
          <div className="reviews-info">
            <p className="reviews">★★★★★ 825 Reviews</p>
            <button
              className="info-button"
              onClick={() => setShowInfo(!showInfo)}
            >
              <Info size={18} /> More Info
            </button>
          </div>

          {showInfo && (
            <div className="info-box">
              <img src="/info.png" alt="Certifications" />
              <button className="close-info" onClick={() => setShowInfo(false)}>
                ✖ Close
              </button>
            </div>
          )}

          {/* Dummy paragraph under reviews */}
          <p className="review-text">
           

For those times in life when quality comes first. This pure UMF™ 24+ Manuka
Honey is powerfully active, sourced from wild and rugged locations around
Aotearoa New Zealand and great for almost all uses. It has a full, delicious
flavour and your body will love you for it.
          </p>

          {/* Certifications Image */}
          <div className="certifications">
            <img src="/certifications.png" alt="Certifications" />
          </div>

          {/* Size Options */}
          <div className="sizes">
            <h2>Size</h2>
            <div className="size-buttons">
              <button className="active">125g | 4.4oz</button>
              <button>250g</button>
              <button>500g</button>
            </div>
            <img src="/list.png" alt="Certifications" />
          </div>

          {/* Price + Subscription */}
          <div className="pricing">
            <button className="buy-now">One-time Purchase - $55.88</button>
            <button className="subscribe">Subscribe & Save - $44.70</button>
          </div>

          {/* Quantity */}
          <div className="quantity">
            <button>-</button>
            <span>1</span>
            <button>+</button>
          </div>

          {/* Add to Cart */}
          <button className="add-to-cart">Add to Cart</button>

          {/* Bundle */}
          <div className="bundle">
            <h2>Beauty Bundle</h2>
            <p>UMF 20+ + UMF 24+ + Wooden Spoon</p>
            <p className="bundle-price">$430.88 (Save 10%)</p>
            <button className="bundle-button">Add Bundle to Cart</button>
             <p className="delivery-time">Estimated delivery: 3-5 business days</p>
             <p className="delivery-time">Free Delivery on orders above 30$</p>
          </div>
        </div>
      </div>
      
      {/* UMF Scale + Taste */}
      <div className="scale">
        <h2>UMF™ Scale</h2>
        <div className="umf-scale">
          <span>UMF 10+</span>
          <span>UMF 15+</span>
          <span>UMF 20+</span>
          <span className="highlight">UMF 24+</span>
          <span>UMF 26+</span>
          <span>UMF 28+</span>
          <span>UMF 30+</span>
        </div>

        <h2>Taste Profile</h2>
        <div className="taste-bar">
          <div className="indicator"></div>
        </div>
        <div className="taste-labels">
          <span>Clean & Intense</span>
          <span>Bold & Intense</span>
        </div>
      </div>
    </div>
  );
}

export default App;
