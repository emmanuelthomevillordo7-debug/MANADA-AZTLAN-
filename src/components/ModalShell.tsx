import { useEffect } from 'react';
import { Icon } from './Icon';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  maxWidth?: string;
  borderClass?: string;
  children: React.ReactNode;
}

export function ModalShell({
  open,
  onClose,
  maxWidth = 'max-w-2xl',
  borderClass = 'border-light-outline-variant',
  children,
}: ModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-background/45 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-xl bg-light-surface-container-lowest text-light-on-surface border-2 ${borderClass} p-gutter-lg shadow-xl`}
      >
        {children}
      </div>
    </div>
  );
}

interface ModalHeaderProps {
  title: string;
  subtitle?: string;
  leading?: React.ReactNode;
  onClose: () => void;
  closeLabel?: string;
}

export function ModalHeader({ title, subtitle, leading, onClose, closeLabel = 'Cerrar' }: ModalHeaderProps) {
  return (
    <header className="flex items-start justify-between gap-gutter-md mb-gutter-md pb-gutter-sm border-b border-light-outline-variant">
      <div className="flex items-center gap-gutter-sm min-w-0">
        {leading}
        <div className="min-w-0">
          <h2 className="font-headline text-headline-md text-light-on-primary-container leading-tight">{title}</h2>
          {subtitle && (
            <p className="font-body text-body-md text-light-on-surface-variant">{subtitle}</p>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="min-w-[44px] min-h-[44px] shrink-0 inline-flex items-center justify-center rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high transition-colors"
      >
        <Icon name="close" />
      </button>
    </header>
  );
}
