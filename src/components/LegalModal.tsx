import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { LegalDocument } from '../data/brandData';

interface LegalModalProps {
  document: LegalDocument | null;
  closeLabel: string;
  onClose: () => void;
}

export function LegalModal({
  document,
  closeLabel,
  onClose,
}: LegalModalProps) {
  useEffect(() => {
    if (!document) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [document, onClose]);

  if (!document) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/88 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl border border-[#B49A67]/40 bg-[#F3EFE4] p-8 text-[#101010] md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#10291D]/15 pb-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#263D30] uppercase">
              {document.updated}
            </p>
            <h3
              id="legal-modal-title"
              className="mt-2 font-serif text-3xl font-semibold text-[#10291D]"
            >
              {document.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`${closeLabel} ${document.title}`}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#10291D]/25 text-[#10291D] transition-colors hover:bg-[#10291D] hover:text-[#F3EFE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10291D]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-4 text-sm leading-[1.8] text-[#101010]/85">
          {document.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 border-t border-[#10291D]/15 pt-5 text-right">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] border border-[#10291D] bg-[#10291D] px-6 py-2 text-xs font-medium tracking-[0.18em] text-[#F3EFE4] uppercase transition-colors hover:bg-[#263D30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10291D]"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
