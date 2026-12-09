
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { ServiceCard, services } from "./ServiceCard";
import "../styles/Services.css";


function ServicesSection() {
  return (
    <section className="services-section" id="services">

      <div className="services-container">

        <div className="services-heading">
          <span className="services-label">
            OUR SERVICES
          </span>

          <h2>
            Comprehensive Care for
            <span> Better Movement</span>
          </h2>

          <p>
            We provide personalized physiotherapy and rehabilitation
            services to help you improve mobility, recover from injuries
            and enjoy a healthier lifestyle.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.number}
              service={service}
            />
          ))}
        </div>

        <div className="services-bottom">
          <Link to="/contact" className="services-btn">
            Book Your Appointment
            <ArrowRight size={19} />
          </Link>
        </div>

      </div>

    </section>
  );
}

export default ServicesSection;
