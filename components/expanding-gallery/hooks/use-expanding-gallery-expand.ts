import { useCallback, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { GalleryItem } from "../types";

export function useExpandingGalleryExpand() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const onColumnClick = useCallback(
    (index: number, item: GalleryItem, e: MouseEvent) => {
      if (expandedIndex === index) {
        setExpandedIndex(null);
        return;
      }
      if (item.href) e.preventDefault();
      setExpandedIndex(index);
    },
    [expandedIndex],
  );

  const onColumnKeyDown = useCallback(
    (e: KeyboardEvent, index: number) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      setExpandedIndex((prev) => (prev === index ? null : index));
    },
    [],
  );

  return { expandedIndex, onColumnClick, onColumnKeyDown };
}
