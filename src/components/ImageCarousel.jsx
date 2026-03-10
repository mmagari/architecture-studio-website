import { useState, useEffect } from "react";
import styles from "../sections/hero.module.scss";

import img1 from "../assets/gallery/1.jpg";
import img2 from "../assets/gallery/2.jpg";
import img3 from "../assets/gallery/3.jpg";
import img4 from "../assets/gallery/4.jpg";
import img5 from "../assets/gallery/5.jpg";
import img6 from "../assets/gallery/6.jpg";
import img7 from "../assets/gallery/7.jpg";
import img8 from "../assets/gallery/8.jpg";
import img9 from "../assets/gallery/9.jpg";


const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9];
const AUTOPLAY_DELAY = 5000;

export default function ImageCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, AUTOPLAY_DELAY);

    return () => clearInterval(interval);
  }, []);

  return (
       <div className={styles.carousel}>
        {images.map((img, index) => (
        <img
          key={img}
          src={img}
          alt=""
          className={`${styles.image} ${
            index === current ? styles.active : ""
          }`}
        />
      ))}
    </div>
  );
}



