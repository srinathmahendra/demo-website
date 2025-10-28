import React, { useEffect, useRef } from "react";
import "./CardCarousel.css";

const CardCarousel = () => {
  const carouselRef = useRef(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    let index = 0;
    const visiblePercent = 28.6; // width percentage used by each card in CSS
    const cardsCount = 4; // original cards count
    const totalSlides = cardsCount * 2; // since we duplicate

    const interval = setInterval(() => {
      index += 1;
      // move to next slide
      carousel.style.transition = "transform 0.7s ease-in-out";
      carousel.style.transform = `translateX(-${index * (visiblePercent + 2)}%)`;

      // When we've moved past the original set, instantly reset back to start
      // after the transition completes
      if (index >= cardsCount) {
        // schedule reset just after the transition ends
        setTimeout(() => {
          carousel.style.transition = "none";
          index = 0;
          carousel.style.transform = `translateX(-${index * (visiblePercent + 2)}%)`;
          // force reflow so next transition works
          // eslint-disable-next-line no-unused-expressions
          carousel.offsetHeight;
          carousel.style.transition = "transform 0.7s ease-in-out";
        }, 750); // slightly more than transition duration
      }
      // wrap index so it doesn't grow unbounded
      if (index >= totalSlides) index = index % cardsCount;
    }, 3000); // Auto slide every 3s

    return () => clearInterval(interval);
  }, []);

  const cards = [
    {
      title: "Lorem ipsum 1",
      desc: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod",
    },
    {
      title: "Lorem ipsum 2",
      desc: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod",
    },
    {
      title: "Lorem ipsum 3",
      desc: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod",
    },
    {
      title: "Lorem ipsum 4",
      desc: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod",
    },
  ];

  return (
    <section className="card-carousel-section">
      <div className="carousel-container">
        <div className="carousel-track" ref={carouselRef}>
          {cards.concat(cards).map((card, i) => (
            <div key={i} className="carousel-card">
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <button className="know-more">
                Know More <span>➜</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardCarousel;
