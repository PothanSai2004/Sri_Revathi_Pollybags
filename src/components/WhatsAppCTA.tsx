import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '@/lib/site';

export default function WhatsAppCTA() {
  const url = whatsappUrl('Hi, I would like to inquire about your PP bags and packaging solutions.');
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
    >
      <MessageCircle className="w-7 h-7" aria-hidden="true" />
    </a>
  );
}
