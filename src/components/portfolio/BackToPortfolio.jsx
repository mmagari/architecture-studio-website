import { useNavigate } from "react-router-dom";
import styles from "./backToPortfolio.module.scss";

export default function BackToPortfolio() {
  const navigate = useNavigate();

  function handleBack() {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/pl/portfolio");
    }
  }

  return (
    <button onClick={handleBack} className={styles.back} aria-label="Powrót do portfolio">
      <svg
        className={styles.icon}
        width="100"
        height="12"
        viewBox="0 0 120 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line
          x1="90"
          y1="6"
          x2="0"
          y2="6"
          stroke="currentColor"
          strokeWidth="1"
        /> 
        <polyline
          points="6,1 0,6 6,11"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    </button>
  );
}