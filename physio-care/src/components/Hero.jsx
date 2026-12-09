
import { Link } from "react-router-dom";
<Link to="./appointment" className="hero-primary-btn">
 Book Appointment
</Link>
import {
  ArrowRight,
  CheckCircle,
  Play,
  HeartPulse
} from "lucide-react";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-container">

        {/* Left Content */}

        <div className="hero-content">

          <div className="hero-tag">
            <HeartPulse size={18} />
            <span>YOUR HEALTH, OUR PRIORITY</span>
          </div>

          <h1>
            Move Better.
            <br />
            <span>Live Better.</span>
          </h1>

          <p className="hero-description">
            Get back to doing what you love with personalized
            physiotherapy and expert rehabilitation care.
            Your journey to a healthier, pain-free life starts here.
          </p>

          <div className="hero-buttons">

            <Link to="/contact" className="hero-primary-btn">
              Book Appointment
              <ArrowRight size={19} />
            </Link>

            <a href="#services" className="hero-secondary-btn">
              <Play size={17} />
              Explore Services
            </a>

          </div>

          <div className="hero-features">

            <div>
              <CheckCircle size={18} />
              <span>Expert Care</span>
            </div>

            <div>
              <CheckCircle size={18} />
              <span>Personalized Treatment</span>
            </div>

          </div>

        </div>

        {/* Right Image */}

        <div className="hero-image-wrapper">

          <div className="hero-image"></div>

          <div className="hero-floating-card">
            <div className="floating-icon">
              <HeartPulse size={25} />
            </div>

            <div>
              <h4>Care That Moves You</h4>
              <p>Every step towards recovery matters.</p>
            </div>
          </div>

          <div className="hero-experience">
            <h2>100%</h2>
            <p>Patient-focused care</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
