# react-overlay-stack

> Headless modal/drawer/popover stack manager for React. ESC key handling done right.

I got tired of every project re-inventing the same overlay logic — focus trapping, ESC-to-close, scroll lock, z-index sanity — so I extracted it into a small headless library.

No styles. No portal opinions. You bring the UI, this handles the state machine.

## Install

```bash
pnpm add react-overlay-stack
```

## Use

```tsx
import { useOverlay, OverlayProvider } from 'react-overlay-stack';

function App() {
  return (
    <OverlayProvider>
      <Page />
    </OverlayProvider>
  );
}

function Page() {
  const overlay = useOverlay({ id: 'settings-modal' });

  return (
    <>
      <button onClick={overlay.open}>Settings</button>

      {overlay.isOpen && (
        <div role="dialog" {...overlay.dialogProps}>
          <h2>Settings</h2>
          <button onClick={overlay.close}>Close</button>
        </div>
      )}
    </>
  );
}
```

## What it gives you

- **Focus trap** — Tab cycles within the topmost overlay. Shift+Tab does the right thing.
- **ESC handling** — Only the topmost overlay closes on ESC. Nested overlays don't all collapse.
- **Body scroll lock** — Prevents background scroll when an overlay is open. Reverses cleanly when last overlay closes.
- **Restore focus** — When an overlay closes, focus returns to the element that opened it.
- **Stack-aware** — Open overlays from inside overlays. Z-index is computed automatically based on stack depth.

## What it doesn't do

- No animations. Use `framer-motion` or your CSS framework of choice.
- No portals. Render where you want.
- No dimming/backdrop. Style your own.

## Browser support

Anything that supports `inert` attribute polyfill or native — Chrome 102+, Safari 15.5+, Firefox 112+. There's a fallback path for older browsers using focus trapping.

## License

MIT.
