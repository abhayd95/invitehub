"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Design } from "@/data/designs";
import { DESIGNS } from "@/data/designs";

interface PreviewContextValue {
  isOpen: boolean;
  design: Design | null;
  list: Design[];
  openPreview: (design: Design, list?: Design[]) => void;
  closePreview: () => void;
  goNext: () => void;
  goPrev: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}

const PreviewContext = createContext<PreviewContextValue | null>(null);

export function PreviewProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [design, setDesign] = useState<Design | null>(null);
  const [list, setList] = useState<Design[]>(DESIGNS);

  const index = useMemo(
    () => (design ? list.findIndex((d) => d.id === design.id) : -1),
    [design, list]
  );

  const openPreview = useCallback((d: Design, sourceList?: Design[]) => {
    setList(sourceList && sourceList.length ? sourceList : DESIGNS);
    setDesign(d);
    setOpen(true);
  }, []);

  const closePreview = useCallback(() => {
    setOpen(false);
    setDesign(null);
  }, []);

  const goNext = useCallback(() => {
    if (index < 0 || index >= list.length - 1) return;
    setDesign(list[index + 1]);
  }, [index, list]);

  const goPrev = useCallback(() => {
    if (index <= 0) return;
    setDesign(list[index - 1]);
  }, [index, list]);

  return (
    <PreviewContext.Provider
      value={{
        isOpen,
        design,
        list,
        openPreview,
        closePreview,
        goNext,
        goPrev,
        hasNext: index >= 0 && index < list.length - 1,
        hasPrev: index > 0,
      }}
    >
      {children}
    </PreviewContext.Provider>
  );
}

export function usePreview() {
  const ctx = useContext(PreviewContext);
  if (!ctx) throw new Error("usePreview must be used within PreviewProvider");
  return ctx;
}
