import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";

interface VirtualizedRowsProps<T> {
  items: T[];
  estimateSize?: number;
  overscan?: number;
}

export const useVirtualizedRows = <T>({ items, estimateSize, overscan=5 }: VirtualizedRowsProps<T>) => {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer<HTMLDivElement, HTMLTableRowElement>({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => estimateSize,
    overscan,
  });

  return {
    virtualizer,
    parentRef,
  };
};
