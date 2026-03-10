import { useState } from "react";
import Lightbox from "./Lightbox";
import styles from "./galleryGrid.module.scss";

export default function GalleryGrid({ images }) {
  const [index, setIndex] = useState(null);

  return (
    <>
      <div className={styles.galleryGrid}>
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt=""
            onClick={() => setIndex(i)}
          />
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