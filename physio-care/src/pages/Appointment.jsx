
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  User,
  Phone,
  Mail,
  CheckCircle,
  ArrowLeft,
  HeartPulse
} from "lucide-react";

import "../styles/Appointment.css";

const services = [
  "Pain Management",
  "Sports Rehabilitation",
  "Post-Surgery Rehab",
  "Neuro Rehabilitation",
  "Posture Correction",
  "Geriatric Physiotherapy"
];

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM"
];

function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: ""
  });

  const [booking, setBooking] = useState(null);

  const today = new Date().toLocaleDateString("en-CA");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookingDetails = {
      ...formData,
      bookingId: `PHY${Date.now().toString().slice(-7)}`
    };

    setBooking(bookingDetails);

    // Frontend demonstration only.
    // Connect a backend to permanently save bookings.

    setFormData({
      name: "",
      email: "",
      phone: "",
      service: "",
      date: "",
      time: "",
      message: ""
    });
  };

  if (booking) {
    return (
      <main className="appointment-page">
        <div className="booking-success">
          <div className="success-icon">
            <CheckCircle size={55} />
          </div>

          <span>APPOINTMENT REQUEST SUBMITTED</span>
          <h1>Thank You, {booking.name}!</h1>

          <p>
            Your appointment request has been recorded
            in this demo. Please contact the clinic to
            confirm the appointment.
          </p>

          <div className="booking-summary">
            <h3>Appointment Details</h3>

            <p><strong>Booking ID:</strong> {booking.bookingId}</p>
            <p><strong>Service:</strong> {booking.service}</p>
            <p><strong>Date:</strong> {booking.date}</p>
            <p><strong>Time:</strong> {booking.time}</p>
            <p><strong>Phone:</strong> {booking.phone}</p>
          </div>

          <button
            className="appointment-submit"
            onClick={() => setBooking(null)}
          >
            Book Another Appointment
          </button>

          <Link to="/" className="back-home">
            <ArrowLeft size={17} /> Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="appointment-page">

      {/* Hero */}
      <section className="appointment-hero">
        <span>YOUR HEALTH, OUR PRIORITY</span>
        <h1>Book Your Appointment</h1>
        <p>
          Schedule your physiotherapy session and take
          the first step towards better movement.
        </p>
      </section>

      {/* Booking Content */}
      <section className="appointment-container">

        <div className="appointment-info">
          <div className="appointment-brand">
            <HeartPulse size={34} />
            <h2>PhysioCare</h2>
          </div>

          <h2>Start Your Recovery Journey Today</h2>

          <p>
            Choose your preferred service and appointment
            time. Our clinic team can help you with your
            booking.
          </p>

          <div className="appointment-benefit">
            <CalendarDays size={22} />
            <div>
              <h4>Easy Scheduling</h4>
              <p>Choose a convenient appointment date.</p>
            </div>
          </div>

          <div className="appointment-benefit">
            <Clock size={22} />
            <div>
              <h4>Flexible Time Slots</h4>
              <p>Select from available sample time slots.</p>
            </div>
          </div>

          <div className="appointment-benefit">
            <User size={22} />
            <div>
              <h4>Personalized Care</h4>
              <p>Tell us about your physiotherapy needs.</p>
            </div>
          </div>

          <div className="appointment-note">
            <strong>Need help?</strong>
            <p>Call our clinic at +91 98765 43210</p>
          </div>
        </div>

        {/* Form */}
        <div className="appointment-form-card">
          <div className="appointment-form-heading">
            <h2>Appointment Details</h2>
            <p>Please complete all required fields.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="appointment-field">
              <label htmlFor="booking-name">Full Name *</label>
              <div className="appointment-input">
                <User size={19} />
                <input
                  id="booking-name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  minLength={2}
                  required
                />
              </div>
            </div>

            <div className="appointment-row">
              <div className="appointment-field">
                <label htmlFor="booking-email">Email Address *</label>
                <div className="appointment-input">
                  <Mail size={18} />
                  <input
                    id="booking-email"
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="appointment-field">
                <label htmlFor="booking-phone">Phone Number *</label>
                <div className="appointment-input">
                  <Phone size={18} />
                  <input
                    id="booking-phone"
                    type="tel"
                    name="phone"
                    placeholder="10-digit number"
                    value={formData.phone}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    maxLength={10}
                    title="Enter a valid 10-digit mobile number"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="appointment-field">
              <label htmlFor="booking-service">Select Service *</label>
              <select
                id="booking-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Choose physiotherapy service</option>
                {services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className="appointment-row">
              <div className="appointment-field">
                <label htmlFor="booking-date">Appointment Date *</label>
                <div className="appointment-input">
                  <CalendarDays size={18} />
                  <input
                    id="booking-date"
                    type="date"
                    name="date"
                    min={today}
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="appointment-field">
                <label htmlFor="booking-time">Preferred Time *</label>
                <div className="appointment-input">
                  <Clock size={18} />
                  <select
                    id="booking-time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="appointment-field">
              <label htmlFor="booking-message">Additional Message</label>
              <textarea
                id="booking-message"
                name="message"
                rows="4"
                placeholder="Enter an optional message..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="appointment-submit">
              Confirm Appointment Request
              <CalendarDays size={19} />
            </button>

            <p className="appointment-disclaimer">
              This is a demo booking form. Your appointment
              is not confirmed until the clinic contacts you.
            </p>

          </form>
        </div>

      </section>
    </main>
  );
}

export default Appointment;
