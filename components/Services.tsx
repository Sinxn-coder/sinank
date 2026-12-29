import { FaCode, FaDesktop, FaMobileAlt, FaPaintBrush, FaRobot, FaShoppingCart } from "react-icons/fa";

const services = [
  {
    title: "Custom Software",
    icon: FaDesktop,
    description: "Internal tools, dashboards, and management systems built around your workflows, with the APIs and databases to support them.",
  },
  {
    title: "Web Development",
    icon: FaCode,
    description: "Responsive websites and full-stack web applications, from a business site to a product with accounts and an admin dashboard.",
  },
  {
    title: "UI/UX Design",
    icon: FaPaintBrush,
    description: "User flows, wireframes, and interactive Figma prototypes for web and mobile products, with reusable components for development.",
  },
  {
    title: "Mobile & Desktop Apps",
    icon: FaMobileAlt,
    description: "Cross-platform apps for customers and teams, from mobile management tools to desktop utilities.",
  },
  {
    title: "E-commerce & Online Ordering",
    icon: FaShoppingCart,
    description: "Online storefronts with product catalogs and ordering, plus admin tools to manage products and orders.",
  },
  {
    title: "AI & Workflow Automation",
    icon: FaRobot,
    description: "Automation for repetitive tasks, including tools for testing voice agents and reviewing transcripts and evaluation results.",
  },
];

export function Services() {
  return (
    <section id="services" className="services-section" aria-labelledby="services-title">
      <h2 id="services-title" className="section-title">My <span>Services</span></h2>
      <div className="services-grid">
        {services.map(({ title, icon: Icon, description }) => (
          <article key={title} className="service-card">
            <Icon className="service-icon" aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <div className="services-action">
        <a href="#contact" className="contact-btn">Discuss your project</a>
      </div>
    </section>
  );
}
