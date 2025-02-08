import { useContext, useEffect, useId, useRef, useState } from 'react';
import { OverlayContext } from './provider';

export function useOverlay({ id: explicitId }: { id?: string } = {}) {
  const ctx = useContext(OverlayContext);
  if (!ctx) throw new Error('useOverlay must be used inside <OverlayProvider>');

  const generatedId = useId();
  const id = explicitId ?? generatedId;
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = () => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
    ctx.push({ id, close: () => setIsOpen(false) });
  };

  const close = () => {
    setIsOpen(false);
    ctx.pop(id);
    triggerRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && ctx.topmost()?.id === id) {
        e.stopPropagation();
        close();
      }
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [isOpen, id]);

  return {
    isOpen,
    open,
    close,
    dialogProps: {
      'aria-modal': true as const,
      role: 'dialog' as const,
    },
  };
}


export function isTopmostOverlay(stack: { id: string }[], id: string): boolean {
  return stack[stack.length - 1]?.id === id;
}
