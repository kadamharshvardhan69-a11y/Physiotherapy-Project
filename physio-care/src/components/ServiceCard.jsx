
import {
  Activity,
  Dumbbell,
  HeartPulse,
  Brain,
  Accessibility,
  PersonStanding,
  ArrowUpRight
} from "lucide-react";

const services = [
  {
    icon: Activity,
    number: "01",
    title: "Pain Management",
    description:
      "Personalized care for back pain, neck pain, joint pain and muscle discomfort."
  },
  {
    icon: Dumbbell,
    number: "02",
    title: "Sports Rehabilitation",
    description:
      "Structured rehabilitation to help athletes recover and return to activity."
  },
  {
    icon: HeartPulse,
    number: "03",
    title: "Post-Surgery Rehab",
    description:
      "Guided exercises and rehabilitation to support recovery after surgery."
  },
  {
    icon: Brain,
    number: "04",
    title: "Neuro Rehabilitation",
    description:
      "Therapy focused on improving balance, coordination and movement."
  },
  {
    icon: Accessibility,
    number: "05",
    title: "Posture Correction",
    description:
      "Improve posture, flexibility and movement through personalized exercises."
  },
  {
    icon: PersonStanding,
    number: "06",
    title: "Geriatric Physiotherapy",
    description:
      "Support mobility, strength and independence for older adults."
  }
];

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="service-card">
      <div className="service-card-top">
        <div className="service-icon">
          <Icon size={28} />
        </div>
        <span className="service-number">{service.number}</span>
      </div>

      <h3>{service.title}</h3>

      <p>{service.description}</p>

      <a href="/contact" className="service-link">
        Learn More
        <ArrowUpRight size={18} />
      </a>
    </article>
  );
}

export { ServiceCard, services };
