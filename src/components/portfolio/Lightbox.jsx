import styles from "./Lightbox.module.scss";
import { useEffect, useState } from "react";

export default function Lightbox({ images, index, setIndex }) {
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState("next");
  const [currentImage, setCurrentImage] = useState(images[index]);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);

  useEffect(() => {
    if (!animating) {
      setCurrentImage(images[index]);
    }
  }, [index, images, animating]);

  
  function next() {
    setDirection("next");
    setAnimating(true);

    setTimeout(() => {
      setIndex((i) => (i + 1) % images.length);
      setAnimating(false);
    }, 600);
  }

  function prev() {
    setDirection("prev");
    setAnimating(true);

    setTimeout(() => {
      setIndex((i) => (i - 1 + images.length) % images.length);
      setAnimating(false);
    }, 600);
  }

  useEffect(() => {
  const original = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = original;
    };
  }, []);

  useEffect(() => {
    const nextIndex = (index + 1) % images.length;
    const prevIndex = (index - 1 + images.length) % images.length;

    const nextImg = new Image();
    nextImg.src = images[nextIndex];

    const prevImg = new Image();
    prevImg.src = images[prevIndex];
  }, [index, images]);

  useEffect(() => {
    function handleKey(e) {
      if(e.key === "Escape") {
        setIndex(null);
      }

      if (e.key === "ArrowRight") {
        setIndex((i) => (i + 1) % images.length);
      }

      if (e.key === "ArrowLeft") {
        setIndex((i) => (i - 1 + images.length) % images.length);
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [images.length, setIndex]);

function handleDragStart(e) {
  if (!e.touches) return;
  setDragStart(e.touches[0].clientX);
}

function handleDragMove(e) {
  if (!e.touches) return;

  const current = e.touches[0].clientX;
  const diff = current - dragStart;

  setDragOffset(diff * 0.9);
}

function handleDragEnd() {
  const swipeThreshold = 80;

  if (dragOffset > swipeThreshold) {
    prev();
  }

  if (dragOffset < -swipeThreshold) {
    next();
  }

  setDragOffset(0);
  setDragStart(0);
}

  return (
    <div
      className={styles.lightbox } 
      role="dialog" 
      aria-modal="true"
      aria-label="Image viewer"
      onClick={() => setIndex(null)}
    >
      <div
        className={styles.content}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >
        <div className={styles.counter}>
          {index + 1} / {images.length}
        </div>

        <button
          className={styles.close}
          onClick={() => setIndex(null)}
        >
          ✕
        </button>

        <button
          className={styles.prev}
          onClick={prev}
        >
          ‹
        </button>

        <img
          src={currentImage}
          alt={`Project ${index + 1}`}
          className={`
            ${styles.image}
            ${animating ? (direction === "next" ? styles.fadeNext : styles.fadePrev) : ""}
          `}        
          draggable={false}
        />

        <button
          className={styles.next}
          onClick={next}
        >
          ›
        </button>
      </div>
    </div>
  );
}