import { FaWhatsapp } from "react-icons/fa";
import styles from "./WhatsAppFloat.module.css";

const WHATSAPP_NUMBER = "918219148539";
const PRESET_MESSAGE =
  "Hi Treki Nik! I'd like to know more about your Himachal treks. Please share upcoming dates and availability.";

const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  PRESET_MESSAGE,
)}`;

const WhatsAppFloat = () => {
  return (
    <a
      href={whatsappHref}
      className={styles.float}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <FaWhatsapp className={styles.icon} aria-hidden="true" />
      <span className={styles.pulse} aria-hidden="true" />
    </a>
  );
};

export default WhatsAppFloat;
