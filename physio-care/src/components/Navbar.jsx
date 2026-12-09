
import { Link } from "react-router-dom";
import { HeartPulse, Menu, X } from "lucide-react";
import { useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <HeartPulse size={30} />
        <span>PhysioCare</span>
      </Link>

      <div id="primary-navigation" className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>

        <Link to="/about" onClick={() => setMenuOpen(false)}>
          About Us
        </Link>

        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          Contact
        </Link>
      </div>

      <Link to="/contact" className="appointment-btn">
        Book Appointment
      </Link>

      { <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button> }
    </nav>
  );
}

export default Navbar;
