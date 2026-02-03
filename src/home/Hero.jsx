import React, { useEffect, useState } from "react";
import styles from "./Hero.module.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const slides = [
  {
    headline: "We Help Businesses Grow with Smart Consulting",
    sub: "Strategy | Growth | Results",
    button: "Book Free Consultation",
    bg: "https://img.freepik.com/free-vector/half-tone-blue-abstract-background-with-text-space_1017-41428.jpg",
  },
  {
    headline: "Turn Your Ideas into Scalable Business Models",
    sub: "Planning | Execution | Success",
    button: "Get Started",
    bg: "https://img.freepik.com/premium-vector/modern-abstract-blue-orange-pink-purple-background-with-glowing-geometric-lines-blue-gradient-design-futuristic-technology-concept-suit-brochure-science-website-banner-flyer-presentation_249611-30681.jpg?semt=ais_hybrid",
  },
  {
    headline: "Expert Guidance for Sustainable Growth",
    sub: "Insights | Innovation | Impact",
    button: "Talk to an Expert",
    bg: "https://img.freepik.com/premium-vector/abstract-modern-background-with-vibrant-color-gradient-memphis-element_8221-1277.jpg",
  },
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className={styles.hero}>
      <div
        className={styles.slider}
        style={{ transform: `translateX(-${index * 100}vw)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className={styles.slide}
            style={{ backgroundImage: `url(${slide.bg})` }}
          >
            <div className={styles.content}>
              <h1>{slide.headline}</h1>
              <p>{slide.sub}</p>
              <button>{slide.button}</button>
            </div>
          </div>
        ))}
      </div>

      <button
        className={`${styles.arrow} ${styles.left}`}
        onClick={() =>
          setIndex(index === 0 ? slides.length - 1 : index - 1)
        }
      >
        <FaArrowLeft />
      </button>

      <button
        className={`${styles.arrow} ${styles.right}`}
        onClick={() => setIndex((index + 1) % slides.length)}
      >
        <FaArrowRight />
      </button>
    </section>
  );
};

export default Hero;



// import React, { useEffect, useState } from "react";
// import styles from "./Hero.module.css";
// import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

// const slides = [
//   {
//     headline: "We Help Businesses Grow with Smart Consulting",
//     sub: "Strategy | Growth | Results",
//     button: "Book Free Consultation",
//     bg: "https://img.freepik.com/free-vector/half-tone-blue-abstract-background-with-text-space_1017-41428.jpg",
//   },
//   {
//     headline: "Turn Your Ideas into Scalable Business Models",
//     sub: "Planning | Execution | Success",
//     button: "Get Started",
//     bg: "https://img.freepik.com/premium-vector/modern-abstract-blue-orange-pink-purple-background-with-glowing-geometric-lines-blue-gradient-design-futuristic-technology-concept-suit-brochure-science-website-banner-flyer-presentation_249611-30681.jpg?semt=ais_hybrid",
//   },
//   {
//     headline: "Expert Guidance for Sustainable Growth",
//     sub: "Insights | Innovation | Impact",
//     button: "Talk to an Expert",
//     bg: "https://img.freepik.com/premium-vector/abstract-modern-background-with-vibrant-color-gradient-memphis-element_8221-1277.jpg",
//   },
// ];

// const Hero = () => {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setIndex((prev) => (prev + 1) % slides.length);
//     }, 5000);

//     return () => clearInterval(timer);
//   }, []);

//   const prevSlide = () => {
//     setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
//   };

//   const nextSlide = () => {
//     setIndex((prev) => (prev + 1) % slides.length);
//   };

//   return (
//     <section className={styles.hero}>
//       <div
//         className={styles.slider}
//         style={{ transform: `translateX(-${index * 100}%)` }}
//       >
//         {slides.map((slide, i) => (
//           <div
//             key={i}
//             className={styles.slide}
//             style={{ backgroundImage: `url(${slide.bg})` }}
//           >
//             <div className={styles.overlay} />
//             <div className={styles.content}>
//               <h1>{slide.headline}</h1>
//               <p>{slide.sub}</p>
//               <button>{slide.button}</button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Controls */}
//       <button className={`${styles.arrow} ${styles.left}`} onClick={prevSlide}>
//         <FaArrowLeft />
//       </button>
//       <button className={`${styles.arrow} ${styles.right}`} onClick={nextSlide}>
//         <FaArrowRight />
//       </button>
//     </section>
//   );
// };

// export default Hero;
