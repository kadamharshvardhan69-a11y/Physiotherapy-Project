
import { Link } from "react-router-dom";
import {
  HeartPulse,
  Target,
  Eye,
  ShieldCheck,
  Users,
  Activity,
  ArrowRight,
  CheckCircle
} from "lucide-react";

import "../styles/About.css";

const values = [
  {
    icon: HeartPulse,
    title: "Patient First",
    description:
      "We put every patient's comfort, health and recovery at the center of our care."
  },
  {
    icon: ShieldCheck,
    title: "Quality Care",
    description:
      "We focus on responsible, professional and personalized physiotherapy services."
  },
  {
    icon: Users,
    title: "Supportive Team",
    description:
      "We create a friendly and encouraging environment throughout your recovery."
  },
  {
    icon: Activity,
    title: "Active Recovery",
    description:
      "We encourage safe movement and healthy habits for long-term well-being."
  }
];

function About() {
  return (
    <main className="about-page">

      {/* About Hero */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span>ABOUT OUR CLINIC</span>
          <h1>
            Helping You Move
            <br />
            <strong>Better Every Day.</strong>
          </h1>
          <p>
            We believe everyone deserves to live an active,
            comfortable and healthy life. Our approach combines
            personalized physiotherapy with compassionate care.
          </p>
          <Link to="/contact" className="about-hero-btn">
            Get In Touch <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* Our Story */}
      <section className="about-story">
        <div className="about-story-image">
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85"
            alt="Healthcare professional providing patient care"
          />
          <div className="story-image-label">
            <HeartPulse size={25} />
            <div>
              <h4>Your Health Matters</h4>
              <p>Care with compassion</p>
            </div>
          </div>
        </div>

        <div className="about-story-content">
          <span className="about-section-label">OUR STORY</span>
          <h2>
            Dedicated to Your
            <span> Health and Recovery</span>
          </h2>

          <p>
            Our physiotherapy center is focused on helping people
            improve movement, manage pain and recover from physical
            challenges.
          </p>

          <p>
            We understand that every patient has different needs.
            That is why we believe in personalized treatment,
            supportive guidance and a positive recovery experience.
          </p>

          <div className="about-check-list">
            <div><CheckCircle size={19} /> Individual treatment approach</div>
            <div><CheckCircle size={19} /> Focus on mobility and flexibility</div>
            <div><CheckCircle size={19} /> Support throughout your recovery</div>
          </div>

          <Link to="/contact" className="about-text-link">
            Contact Our Team <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-purpose">
        <div className="purpose-card">
          <div className="purpose-icon"><Target size={30} /></div>
          <span>OUR MISSION</span>
          <h2>Making Better Movement Possible</h2>
          <p>
            To provide personalized and supportive physiotherapy
            services that help people improve mobility, build
            confidence and enjoy a healthier lifestyle.
          </p>
        </div>

        <div className="purpose-card">
          <div className="purpose-icon"><Eye size={30} /></div>
          <span>OUR VISION</span>
          <h2>A Healthier and More Active Community</h2>
          <p>
            To create a trusted healthcare environment where
            people feel supported and motivated throughout
            their journey towards better physical well-being.
          </p>
        </div>
      </section>

      {/* Our Values */}
      <section className="about-values">
        <div className="about-values-heading">
          <span className="about-section-label">WHAT MAKES US DIFFERENT</span>
          <h2>Our Core Values</h2>
          <p>
            The principles that guide the way we care for our patients.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <article className="about-value-card" key={index}>
                <div className="about-value-icon">
                  <Icon size={29} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div>
          <span>START YOUR RECOVERY JOURNEY</span>
          <h2>Take the First Step Towards Better Health.</h2>
          <p>Our team is ready to help you move towards a healthier life.</p>
        </div>
        <Link to="/contact">
          Book an Appointment <ArrowRight size={19} />
        </Link>
      </section>

    </main>
  );
}

export default About;
