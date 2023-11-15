import { createContext, useCallback, useState, type ReactNode } from 'react';

type StackEntry = { id: string; close: () => void };

type Ctx = {
  stack: StackEntry[];
  push: (entry: StackEntry) => void;
  pop: (id: string) => void;
  topmost: () => StackEntry | undefined;
};

export const OverlayContext = createContext<Ctx | null>(null);

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<StackEntry[]>([]);

  const push = useCallback((entry: StackEntry) => {
    setStack((s) => [...s, entry]);
  }, []);

  const pop = useCallback((id: string) => {
    setStack((s) => s.filter((e) => e.id !== id));
  }, []);

  const topmost = useCallback(() => stack[stack.length - 1], [stack]);

  return (
    <OverlayContext.Provider value={{ stack, push, pop, topmost }}>
      {children}
    </OverlayContext.Provider>
  );
}
