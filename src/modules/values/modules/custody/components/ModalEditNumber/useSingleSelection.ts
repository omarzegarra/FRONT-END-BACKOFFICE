import { useState } from "react";

export const useSingleSelection = <T,>() => {
  const [selectedItem, setSelectedItem] = useState<T | null>(null);

  const handleSelect = (item: T) => {
    setSelectedItem((prev) => (prev === item ? null : item));
  };

  return {
    selectedItem,
    handleSelect,
  };
};
