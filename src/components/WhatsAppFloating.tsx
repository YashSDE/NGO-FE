//  import { FaWhatsapp } from "react-icons/fa";
//  const WhatsAppFloating: React.FC = () => {
//   const phoneNumber = "919999999999"; // replace
//   const message = "Hello! I would like to know more about your services.";

//   const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

//   return (
//     <a
//       href={url}
//       target="_blank"
//       rel="noopener noreferrer"
//       aria-label="Chat on WhatsApp"
//       className="wa-float"
//     >
//       <FaWhatsapp className="wa-icon" />
//     </a>
//   );
// };

//  export default WhatsAppFloating;


 import { FaWhatsapp } from "react-icons/fa";


type Props = {
  phone?: string;               // "919876543210" (no +, no spaces)
  message?: string;            // prefilled message
};

const buildLink = (phone: string, message?: string) => {
  const clean = phone.replace(/[^\d]/g, "");
  const base = `https://wa.me/${clean}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export default function WhatsappFloating({
  phone,
  message = "Hi! I want to know more.",
}: Props) {
  const href = buildLink(phone, message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="
        fixed bottom-6 right-6 z-[9999]

        grid place-items-center
        h-14 w-14 rounded-full
        shadow-[0_18px_55px_rgba(0,0,0,0.45)]
        transition-transform duration-300
        hover:scale-110 active:scale-95
        focus:outline-none focus:ring-2 focus:ring-[#25D366]/40
      "
      style={{ backgroundColor: "#25D366" }} // ✅ real WhatsApp green
    >
      {/* subtle glow */}
      <span
        className="pointer-events-none absolute -inset-2 rounded-full blur-xl opacity-60"
        style={{ backgroundColor: "rgba(37, 211, 102, 0.35)" }}
      />

      {/* official-style WhatsApp mark (white) */}
      <svg
  viewBox="0 0 32 32"
  className="relative z-10 h-8 w-8 translate-y-[2px]"
  fill="#FFFFFF"
  aria-hidden="true"
>
  <path d="M19.11 17.33c-.28-.14-1.64-.81-1.9-.9-.25-.09-.44-.14-.62.14-.19.28-.72.9-.88 1.08-.16.19-.32.21-.6.07-.28-.14-1.18-.43-2.25-1.38-.83-.74-1.39-1.66-1.55-1.94-.16-.28-.02-.43.12-.57.12-.12.28-.32.42-.48.14-.16.19-.28.28-.46.09-.19.05-.35-.02-.5-.07-.14-.62-1.5-.85-2.06-.23-.55-.46-.48-.62-.49l-.53-.01c-.19 0-.5.07-.76.35-.26.28-1 1-1 2.44s1.03 2.83 1.17 3.03c.14.19 2.02 3.08 4.9 4.32.69.3 1.22.48 1.64.61.69.22 1.32.19 1.82.12.56-.08 1.64-.67 1.87-1.32.23-.65.23-1.21.16-1.32-.07-.12-.25-.19-.53-.33z" />
  <path d="M26.67 5.33C23.97 2.63 20.39 1.14 16.57 1.14 8.93 1.14 2.75 7.32 2.75 14.96c0 2.43.63 4.81 1.84 6.92L2.64 30.86l9.17-1.9c2.04 1.11 4.33 1.7 6.68 1.7h.01c7.64 0 13.82-6.18 13.82-13.82 0-3.82-1.49-7.4-4.19-10.1zM16.58 28.1h-.01c-2.06 0-4.07-.55-5.83-1.6l-.42-.25-5.44 1.13 1.16-5.31-.27-.43c-1.17-1.85-1.79-4-1.79-6.22C3.98 8.7 9.31 3.37 16.57 3.37c3.52 0 6.82 1.37 9.31 3.86 2.49 2.49 3.86 5.8 3.86 9.32 0 7.26-5.9 13.55-13.16 13.55z" />
</svg>
    </a>
  );
}
