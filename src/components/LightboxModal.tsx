import { useEffect } from 'react';
import { X } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

export interface LightboxPayload {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  description: string;
}

interface LightboxModalProps {
  item: LightboxPayload | null;
  closeLabel: string;
  onClose: () => void;
}

export function LightboxModal({ item, closeLabel, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/92 p-4 backdrop-blur-sm md:p-10"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl border border-[#B49A67]/40 bg-[#101010] text-[#F3EFE4]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#F3EFE4]/15 px-6 py-4">
          <p className="text-xs font-medium tracking-[0.2em] text-[#B49A67] uppercase">
            {item.subtitle}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#F3EFE4]/20 text-[#F3EFE4] transition-colors hover:border-[#B49A67] hover:text-[#B49A67] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B49A67]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex max-h-[65vh] items-center justify-center overflow-hidden bg-[#0B0B0B]">
          <EditorialImage
            src={item.image}
            alt={item.imageAlt}
            className="max-h-[65vh] w-full object-contain"
          />
        </div>

        <div className="border-t border-[#F3EFE4]/15 px-6 py-6 md:px-8">
          <h3
            id="lightbox-title"
            className="font-serif text-2xl font-medium text-[#F3EFE4] sm:text-3xl"
          >
            {item.title}
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#D8D0BF]">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}
