import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const DEFAULT_MESSAGE = 'Hello NSEP Builders and Developers, I would like to enquire about your services.';

/**
 * variant="floating" – fixed round button shown on every page
 * variant="solid"    – gold inline button
 * variant="outline"  – outlined inline button
 */
export default function WhatsAppButton({ variant = 'solid', message = DEFAULT_MESSAGE, label = 'Chat on WhatsApp', className = '' }) {
  const href = buildWhatsAppUrl(message);

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with NSEP on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle size={28} />
      </a>
    );
  }

  const style = variant === 'outline' ? 'btn-outline' : 'btn-gold';
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${style} ${className}`}>
      <MessageCircle size={18} /> {label}
    </a>
  );
}
