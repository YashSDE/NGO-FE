 import { FaWhatsapp } from "react-icons/fa";
 const WhatsAppFloating: React.FC = () => {
  const phoneNumber = "919999999999"; // replace
  const message = "Hello! I would like to know more about your services.";

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="wa-float"
    >
      <FaWhatsapp className="wa-icon" />
    </a>
  );
};

 export default WhatsAppFloating;

