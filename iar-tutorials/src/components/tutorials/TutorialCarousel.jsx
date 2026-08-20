import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import TutorialCard from "./TutorialCard";
import "./tutorial-carousel.css";

export default function TutorialCarousel({ tutorials }) {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef(new Map());
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  function setCardRef(tutorialId, el) {
    if (el) cardRefs.current.set(tutorialId, el);
    else cardRefs.current.delete(tutorialId);
  }

  function scrollToCard(index) {
    const tutorial = tutorials[index];
    cardRefs.current.get(tutorial?.id)?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || tutorials.length === 0) return;

    let ticking = false;
    function updateActiveCard() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const containerRect = wrapper.getBoundingClientRect();
        const centerX = containerRect.left + containerRect.width / 2;

        let closestIndex = 0;
        let minDistance = Infinity;

        tutorials.forEach((tutorial, index) => {
          const card = cardRefs.current.get(tutorial.id);
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const cardCenterX = rect.left + rect.width / 2;
          const distance = Math.abs(centerX - cardCenterX);
          if (distance < minDistance) {
            minDistance = distance;
            closestIndex = index;
          }
        });

        setActiveIndex(closestIndex);
        ticking = false;
      });
    }

    wrapper.addEventListener("scroll", updateActiveCard);
    window.addEventListener("resize", updateActiveCard);

    const raf = requestAnimationFrame(() => {
      setTimeout(() => {
        scrollToCard(0);
        updateActiveCard();
      }, 50);
    });

    return () => {
      wrapper.removeEventListener("scroll", updateActiveCard);
      window.removeEventListener("resize", updateActiveCard);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tutorials.length]);

  if (tutorials.length === 0) {
    return (
      <main className="home-main">
        <div className="empty-carousel">No tutorials published yet.</div>
      </main>
    );
  }

  return (
    <main className="home-main">
      <div className="carousel-track-wrapper" ref={wrapperRef}>
        <div className="carousel-track" ref={trackRef}>
          {tutorials.map((tutorial, index) => (
            <TutorialCard
              key={tutorial.id}
              tutorial={tutorial}
              active={index === activeIndex}
              cardRef={(el) => setCardRef(tutorial.id, el)}
              onClick={() => navigate(`/tutorial/${tutorial.id}`)}
            />
          ))}
        </div>
      </div>

      <div className="pagination">
        {tutorials.map((tutorial, index) => (
          <button
            key={tutorial.id}
            className={`dot ${index === activeIndex ? "active" : ""}`}
            aria-label={`Go to ${tutorial.title} tutorial`}
            onClick={() => scrollToCard(index)}
          />
        ))}
      </div>
    </main>
  );
}
