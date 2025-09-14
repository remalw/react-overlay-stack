const supportsInert = 'inert' in HTMLElement.prototype;

export function applyInert(element: HTMLElement): () => void {
  if (supportsInert) {
    element.setAttribute('inert', '');
    return () => element.removeAttribute('inert');
  }

  const focusable = element.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  );
  const previous = new Map<HTMLElement, string | null>();
  focusable.forEach((el) => {
    previous.set(el, el.getAttribute('tabindex'));
    el.setAttribute('tabindex', '-1');
  });

  return () => {
    focusable.forEach((el) => {
      const prev = previous.get(el);
      if (prev === null) {
        el.removeAttribute('tabindex');
      } else if (prev !== undefined) {
        el.setAttribute('tabindex', prev);
      }
    });
  };
}
