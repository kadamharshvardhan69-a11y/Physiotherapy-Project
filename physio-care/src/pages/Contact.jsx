
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CalendarDays,
  CheckCircle
} from "lucide-react";

import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: ""
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(
      "Thank you! Your appointment request has been submitted successfully."
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      date: "",
      message: ""
    });
  };

  const contactDetails = [
    {
      icon: Phone,
      title: "Call Us",
      detail: "+91 98765 43210",
      description: "Speak with our clinic team"
    },
    {
      icon: Mail,
      title: "Email Us",
      detail: "info@yourclinic.com",
      description: "Send us your questions"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      detail: "Your Clinic Address, Pune",
      description: "We would love to welcome you"
    },
    {
      icon: Clock,
      title: "Working Hours",
      detail: "Monday – Saturday",
      description: "9:00 AM – 7:00 PM"
    }
  ];

  return (
    <main className="contact-page">

      {/* Contact Hero */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span>WE ARE HERE TO HELP</span>
          <h1>Let's Start Your Journey Towards Better Health.</h1>
          <p>
            Have questions or need an appointment?
            Get in touch with our team. We are happy to help you.
          </p>
        </div>
      </section>

      {/* Contact Details */}
      <section className="contact-details-section">
        <div className="contact-details-grid">
          {contactDetails.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="contact-detail-card" key={index}>
                <div className="contact-detail-icon">
                  <Icon size={25} />
                </div>

                <h3>{item.title}</h3>
                <strong>{item.detail}</strong>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-main">
        <div className="contact-form-info">
          <span className="contact-label">BOOK AN APPOINTMENT</span>

          <h2>
            Take the First Step
            <span> Towards Recovery</span>
          </h2>

          <p>
            Complete the form and share your requirements.
            Our clinic team can follow up with you about your
            appointment request.
          </p>

          <div className="contact-info-point">
            <CheckCircle size={20} />
            Personalized appointment assistance
          </div>

          <div className="contact-info-point">
            <CheckCircle size={20} />
            Friendly and supportive communication
          </div>

          <div className="contact-info-point">
            <CheckCircle size={20} />
            Guidance about available services
          </div>

          <div className="contact-side-image">
            <img
              src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=85"
              alt="Modern healthcare facility"
            />
          </div>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <CalendarDays size={28} />
            <div>
              <h3>Request an Appointment</h3>
              <p>Fill in your details below.</p>
            </div>
          </div>

          {success && (
            <div className="contact-success">
              <CheckCircle size={20} />
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="contact-input-row">
              <div className="contact-field">
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  minLength={2}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-input-row">
              <div className="contact-field">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  title="Please enter a 10-digit mobile number"
                  maxLength={10}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="service">Select Service *</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a service</option>
                  <option value="Pain Management">Pain Management</option>
                  <option value="Sports Rehabilitation">Sports Rehabilitation</option>
                  <option value="Post-Surgery Rehab">Post-Surgery Rehab</option>
                  <option value="Neuro Rehabilitation">Neuro Rehabilitation</option>
                  <option value="Posture Correction">Posture Correction</option>
                  <option value="Geriatric Physiotherapy">Geriatric Physiotherapy</option>
                </select>
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="date">Preferred Appointment Date *</label>
              <input
                id="date"
                type="date"
                name="date"
                min={new Date().toISOString().split("T")[0]}
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell us how we can help you..."
                rows="4"
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Submit Appointment Request
              <Send size={18} />
            </button>

            <p className="contact-form-note">
              * Required fields. Please do not include sensitive medical information.
            </p>
          </form>
        </div>
      </section>

      {/* Location */}
      <section className="contact-location">
        <div>
          <span className="contact-label">FIND OUR CLINIC</span>
          <h2>We Are Here for You</h2>
          <p>
            Visit our physiotherapy center for more information
            about our services and appointment availability.
          </p>
        </div>

        <div className="contact-map-container">
  <iframe
    title="Physiotherapy Clinic Location"
    src="https://www.google.com/maps?q=Pune,Maharashtra&output=embed"
    width="100%"
    height="400"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
      </section>

    </main>
  );
}

export default Contact;
