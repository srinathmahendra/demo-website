import React, { useEffect, useRef, useState } from "react";
import "./StatsSection.css";

const StatsSection = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    {
      title: "Lorem ipsum",
      number: 123,
      subtitle: "Lorem ipsum",
      desc: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat",
    },
    {
      title: "Lorem ipsum",
      number: 12,
      subtitle: "Lorem ipsum",
      desc: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.",
    },
    {
      title: "Lorem ipsum",
      number: 12,
      subtitle: "Lorem ipsum",
      desc: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et",
    },
    {
      title: "Lorem ipsum",
      number: 123,
      subtitle: "Lorem ipsum",
      desc: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="stats-section">
      <div className="stats-container">
        {stats.map((item, index) => (
          <div key={index} className="stat-card">
            <h4 className="stat-title">{item.title}</h4>
            <AnimatedNumber value={item.number} visible={visible} />
            <h5 className="stat-subtitle">{item.subtitle}</h5>
            <p className="stat-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const AnimatedNumber = ({ value, visible }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const duration = 1500; // 1.5 seconds
    const stepTime = 20;
    const increment = value / (duration / stepTime);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        start = value;
        clearInterval(timer);
      }
      setCount(Math.floor(start));
    }, stepTime);

    return () => clearInterval(timer);
  }, [visible, value]);

  return (
    <h2 className="stat-number">
      {count}
      {value >= 10 && <span>+</span>}
    </h2>
  );
};

export default StatsSection;
