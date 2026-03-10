import useSEO from "../../hooks/useSEO";
import PortfolioSplit from "../../sections/portfolio/PortfolioSplit";

export default function PortfolioLanding() {
  useSEO("portfolio");
  
  
  return <>
    <PortfolioSplit />
  </>
}
