"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

export const MAX_COMPARE = 3;

type CompareCtx = {
  ids: string[];
  isFull: boolean;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  sheetOpen: boolean;
  setSheetOpen: (open: boolean) => void;
};

const Ctx = createContext<CompareCtx | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [sheetOpen, setSheetOpen] = useState(false);

  const toggle = useCallback((id: string) => {
    setIds((cur) =>
      cur.includes(id)
        ? cur.filter((x) => x !== id)
        : cur.length >= MAX_COMPARE
          ? cur
          : [...cur, id]
    );
  }, []);

  const remove = useCallback(
    (id: string) => setIds((cur) => cur.filter((x) => x !== id)),
    []
  );
  const clear = useCallback(() => setIds([]), []);

  const value = useMemo(
    () => ({
      ids,
      isFull: ids.length >= MAX_COMPARE,
      toggle,
      remove,
      clear,
      sheetOpen,
      setSheetOpen,
    }),
    [ids, toggle, remove, clear, sheetOpen]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCompare() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCompare must be used inside CompareProvider");
  return ctx;
}
