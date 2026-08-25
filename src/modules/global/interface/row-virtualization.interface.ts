import { VirtualItem, Virtualizer } from "@tanstack/react-virtual";

export interface IRowVirtualizer {
  virtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
  virtualRow: VirtualItem;
}