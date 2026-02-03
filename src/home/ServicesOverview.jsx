import React from "react";
import styles from "./ServicesOverview.module.css";
import {
  FaChartLine,
  FaLaptopCode,
  FaBullhorn,
  FaHandshake,
  FaLightbulb,
  FaBalanceScale,
} from "react-icons/fa";

const services = [
  {
    icon: <FaChartLine />,
    title: "Business Consulting",
    desc: "Strategic planning and growth solutions tailored to your business goals.",
  },
  {
    icon: <FaLaptopCode />,
    title: "IT & Digital Consulting",
    desc: "Technology-driven solutions to streamline operations and scale faster.",
  },
  {
    icon: <FaBullhorn />,
    title: "Marketing Consulting",
    desc: "Data-backed marketing strategies that drive visibility and conversions.",
  },
  {
    icon: <FaHandshake />,
    title: "Startup Consulting",
    desc: "From idea validation to launch — expert guidance at every stage.",
  },
  {
    icon: <FaLightbulb />,
    title: "Strategy & Innovation",
    desc: "Innovative frameworks to stay ahead in competitive markets.",
  },
  {
    icon: <FaBalanceScale />,
    title: "Finance & Legal Advisory",
    desc: "Compliance, financial planning, and risk management simplified.",
  },
];

const ServicesOverview = () => {
  return (
    <section className={styles.services}>
      <div className={styles.header}>
        <h2>Our Consulting Services</h2>
        <p>
          We provide expert consulting solutions designed to help businesses
          grow, adapt, and succeed in a rapidly changing world.
        </p>
      </div>

      <div className={styles.grid}>
        {services.map((service, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.icon}>{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <span className={styles.link}>Learn More →</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesOverview;
