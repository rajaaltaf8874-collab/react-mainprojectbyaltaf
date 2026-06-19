import { useEffect, useRef, useState } from "react";

const slideImages = [
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1600&auto=format&fit=crop",
];

export default function Slideshow() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  // Restart the autoplay timer whenever `index` changes — covers both
  // auto-advance and manual nav, replacing the old plusSlides/goToSlide
  // duplicated "clearTimeout then start again" logic.
  useEffect(() => {
    timerRef.current = setTimeout(() => {
      setIndex((i) => (i + 1) % slideImages.length);
    }, 5000);
    return () => clearTimeout(timerRef.current);
  }, [index]);

  const goTo = (i) => setIndex((i + slideImages.length) % slideImages.length);

  return (
    <div className="slideshow-container">
      {slideImages.map((src, i) => (
        <div className={`slide ${i === index ? "active" : ""}`} key={src}>
          <img src={src} alt={`Slide ${i + 1}`} />
        </div>
      ))}

      <a className="prev" onClick={() => goTo(index - 1)}>&#10094;</a>
      <a className="next" onClick={() => goTo(index + 1)}>&#10095;</a>

      <div className="slide-dots">
        {slideImages.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
