import { whatsLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

type Props = {
  message?: string;
  children?: React.ReactNode;
  className?: string;
  /** Identifica a origem do clique (útil para Analytics / GTM). */
  source?: string;
};

export default function WhatsAppButton({
  message,
  children = "Falar no WhatsApp",
  className = "",
  source,
}: Props) {
  return (
    <a
      href={whatsLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="whatsapp"
      data-cta-source={source}
      className={`btn-whats ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {children}
    </a>
  );
}
