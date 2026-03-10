import { useState } from "react";
import Lightbox from "./Lightbox";
import styles from "./masonryGallery.module.scss";

export default function MasonryGallery({ images }) {
  const [index, setIndex] = useState(null);

  return (
    <>
      <div className={styles.gallery}>
        {images.map((img, i) => (
          <div
            key={i}
            className={styles.item}
            onClick={() => setIndex(i)}
          >
            <img
              key={i}
              src={img}
              alt={`Project ${i + 1}`}
              loading="lazy"
              onClick={() => setIndex(i)}
              className={styles.image}
            />
          </div>
        ))}
      </div>

      {index !== null && (
        <Lightbox
          images={images}
          index={index}
          setIndex={setIndex}
        />
      )}
    </>
  );
}