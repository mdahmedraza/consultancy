import React from "react";
import styles from "./Services.module.css";
import {
  FaChartLine,
  FaLaptopCode,
  FaBullhorn,
  FaBalanceScale,
  FaRocket,
} from "react-icons/fa";

const services = [
  {
    icon: <FaChartLine />,
    title: "Business Consulting",
    problem: "Lack of clarity, slow growth, and poor decision-making.",
    solution:
      "We analyze your business model, operations, and finances to build a clear growth roadmap.",
    benefits: [
      "Better strategic decisions",
      "Optimized operations",
      "Sustainable growth",
    ],
  },
  {
    icon: <FaLaptopCode />,
    title: "IT Consulting",
    problem: "Outdated systems and inefficient technology usage.",
    solution:
      "We help you adopt scalable, secure, and modern tech solutions aligned with your goals.",
    benefits: [
      "Improved efficiency",
      "Scalable systems",
      "Lower tech risks",
    ],
  },
  {
    icon: <FaBullhorn />,
    title: "Marketing Consulting",
    problem: "Low leads, weak branding, and poor ROI on ads.",
    solution:
      "We create data-driven marketing strategies focused on visibility and conversions.",
    benefits: ["Higher lead quality", "Stronger brand", "Better ROI"],
  },
  {
    icon: <FaBalanceScale />,
    title: "Legal & Finance Consulting",
    problem: "Compliance issues and poor financial planning.",
    solution:
      "We provide expert guidance to keep your business legally safe and financially strong.",
    benefits: ["Regulatory compliance", "Risk reduction", "Financial clarity"],
  },
  {
    icon: <FaRocket />,
    title: "Startup Consulting",
    problem: "Unclear idea validation and scaling challenges.",
    solution:
      "From idea to execution, we help startups build, launch, and scale confidently.",
    benefits: ["Faster launch", "Reduced failure risk", "Investor-ready plans"],
  },
];

const Services = () => {
  return (
    <section className={styles.services}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.tag}>Our Services</span>
          <h1>Consulting Solutions That Drive Real Results</h1>
          <p>
            We don’t offer generic advice. Our services are tailored to solve
            real business problems and deliver measurable outcomes.
          </p>
        </div>

        {/* Services */}
        <div className={styles.grid}>
          {services.map((service, index) => (
            <div className={styles.card} key={index}>
              <div className={styles.icon}>{service.icon}</div>

              <h3>{service.title}</h3>

              <div className={styles.block}>
                <strong>Problem</strong>
                <p>{service.problem}</p>
              </div>

              <div className={styles.block}>
                <strong>Our Solution</strong>
                <p>{service.solution}</p>
              </div>

              <ul className={styles.benefits}>
                {service.benefits.map((benefit, i) => (
                  <li key={i}>✓ {benefit}</li>
                ))}
              </ul>

              <button className={styles.cta}>Enquire Now</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
