import ContactSection from "../sections/ContactSection";
import useSEO from "../hooks/useSEO";

export default function Contact() {
  useSEO("contact");
  return <ContactSection />;
}
