import { FieldValues, Path, Controller, Control } from "react-hook-form";
import { ChangeEvent, useRef, useState, useEffect, useMemo } from "react";
import { ArrowSelectIcon, CloseTransparentIcon } from "@global/icons";
import { useVirtualizer } from "@tanstack/react-virtual";
import { VirtualizedList } from "./VirtualizedList";
import { createPortal } from "react-dom";
import { CircularProgress, Typography } from "@mui/material";
import { cn } from "@global/utils/mergeClasses";

interface Value {
  value: string;
  label: string;
}

interface Props<T extends FieldValues> {
  items: Value[];
  control: Control<T>;
  name: Path<T>;
  placeholder?: string;
  height?: string;
  isMultiSelect?: boolean;
  label?: string;
  isLoading?: boolean;
  disabled?: boolean;
  hasSelectAll?: boolean;
  classNameContainer?: string;
  selectAllByDefault?: boolean;
  handleFetchDelete?: (value: string, values: string[]) => Promise<void>;
}

export const CustomMultipleSelect = <T extends FieldValues>({
  items,
  control,
  name,
  placeholder,
  height,
  isMultiSelect = true,
  label,
  disabled,
  isLoading = false,
  hasSelectAll = false,
  selectAllByDefault = false,
  classNameContainer,
  handleFetchDelete,
}: Props<T>) => {
  const [showMenu, setShowMenu] = useState(false);
  const [valueSearch, setValueSearch] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef<(value: any) => void>(undefined);
  const valueRef = useRef<any>(undefined);

  const handleClickOutside = (event: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      setShowMenu(false);
    }
  };

  const searchValue = (e: ChangeEvent<HTMLInputElement>) => {
    setValueSearch(e.target.value);
  };

  const filteredItems = useMemo(() => {
    return valueSearch === ""
      ? items
      : items.filter((item) =>
          item.label.toLowerCase().includes(valueSearch.toLowerCase())
        );
  }, [items, valueSearch]);

  const filteredItemsWithSelectAll = useMemo(() => {
    if (!hasSelectAll) return filteredItems;

    const selectAllItem = { value: "all", label: "Seleccionar todo" };
    return [selectAllItem, ...filteredItems];
  }, [filteredItems, hasSelectAll]);

  const parentRef = useRef<HTMLDivElement>(null);
  const rowVirtualizer = useVirtualizer({
    count: filteredItemsWithSelectAll.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 40,
    overscan: 5,
  });

  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = document.getElementById("container-section");
    if (!container) return;

    if (!showMenu) {
      setValueSearch("");
      container.classList.remove("scroll-locked");
    } else {
      container.classList.add("scroll-locked");
    }

    return () => {
      container.classList.remove("scroll-locked");
    };
  }, [showMenu]);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (
      selectAllByDefault &&
      items.length > 0 &&
      valueRef.current &&
      Array.isArray(valueRef.current) &&
      valueRef.current.length === 0
    ) {
      const allValues = items.map((item) => item.value);
      onChangeRef.current?.(allValues);
    }
  }, [selectAllByDefault, items]);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value } }) => {
        onChangeRef.current = onChange;
        valueRef.current = value;
        const selectedValues = value || [];

        const handleChangeValue = async (item: Value) => {
          let newValues: string[] = [];

          if (item.value === "all") {
            const allValues = items.map((i) => i.value);
            const isAllSelected = selectedValues.length === allValues.length;

            newValues = isAllSelected ? [] : allValues;
            handleFetchDelete &&
              (await handleFetchDelete(item.value, newValues));
            onChange(newValues);
            return;
          }

          if (isMultiSelect) {
            newValues = selectedValues.includes(item.value)
              ? selectedValues.filter((v: string) => v !== item.value)
              : [...selectedValues, item.value];
            handleFetchDelete &&
              (await handleFetchDelete(item.value, newValues));
            onChange(newValues);
          } else {
            newValues = [item.value];
            onChange(newValues[0]);
          }
        };

        const removeValue = (item: Value) => {
          if (!isMultiSelect) return;
          const newValues = selectedValues.filter(
            (v: string) => v !== item.value
          );
          onChange(newValues);
        };


        return (
          <div
            className={cn(
              "w-full relative bg-white cursor-pointer",
              classNameContainer
            )}
          >
            {!isMultiSelect && (
              <Typography component="label" variant="secondaryLabel">
                {label}
              </Typography>
            )}

            <div
              className={cn(
                `relative bg-white border ${
                  disabled || isLoading
                    ? "border-gray-200/40 bg-gray-100/20"
                    : "border-blue-400"
                } rounded-[10px] px-[15px] py-[7px]`,
                height
              )}
              onClick={() => !disabled && !isLoading && setShowMenu(!showMenu)}
              ref={triggerRef}
            >
              <span
                className={`block w-6 h-6 absolute right-[7px] top-1/2 translate-y-[-50%] ${
                  showMenu ? "rotate-180" : ""
                }`}
              >
                <ArrowSelectIcon className="fill-[#00000089]" />
              </span>
              <div
                className="w-full max-h-[86px] overflow-y-auto flex flex-wrap gap-1 h-full"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                }}
              >
                {selectedValues.length === 0 || !selectedValues || isLoading ? (
                  <span
                    className={`${
                      !isMultiSelect ? "text-black" : "text-[#BFBFBF]"
                    } text-sm font-normal flex items-center ${
                      disabled && "text-gray-200"
                    }`}
                  >
                    {!isLoading && placeholder}

                    {isLoading && (
                      <div className="absolute right-3 translate-y-[15%]">
                        <CircularProgress size="24px" />
                      </div>
                    )}
                  </span>
                ) : (
                  (Array.isArray(selectedValues)
                    ? selectedValues
                    : [selectedValues]
                  ).map((value: string) => {
                    const item = items.find((i) => i.value === value);
                    return item ? (
                      <div
                        className={`${
                          isMultiSelect
                            ? "bg-[#E5E7EB] px-2 text-xs"
                            : "p-0 text-sm"
                        } text-blue-400 py-0.5 rounded-[4px] flex items-center gap-x-1`}
                        key={item.value}
                      >
                        {isMultiSelect && (
                          <CloseTransparentIcon
                            onClick={() => removeValue(item)}
                            className="text-white !text-[14px] cursor-pointer"
                          />
                        )}
                        <span>{item.label}</span>
                      </div>
                    ) : null;
                  })
                )}
              </div>
            </div>
            {showMenu &&
              triggerRef.current &&
              createPortal(
                <div
                  className="bg-white border border-blue-200 rounded-[10px] p-[10px] max-h-[200px] flex flex-col"
                  ref={menuRef}
                  style={{
                    position: "absolute",
                    top:
                      triggerRef.current.getBoundingClientRect().bottom +
                      window.scrollY +
                      10,
                    left:
                      triggerRef.current.getBoundingClientRect().left +
                      window.scrollX,
                    width: !isMultiSelect
                      ? triggerRef.current.getBoundingClientRect().width
                      : triggerRef.current.getBoundingClientRect().width + 100,
                    zIndex: 9999,
                  }}
                >
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full p-3 rounded-[5px] bg-[#E4EDFF] h-[42px] text-blue-400"
                      placeholder="Buscar"
                      onChange={searchValue}
                    />
                  </div>
                  <VirtualizedList
                    items={filteredItemsWithSelectAll}
                    rawItems={filteredItems}
                    selectedValues={selectedValues}
                    handleChangeValue={handleChangeValue}
                    parentRef={parentRef}
                    rowVirtualizer={rowVirtualizer}
                    isMultiSelect={isMultiSelect}
                    showMenu={setShowMenu}
                    selectedValue={selectedValues}
                  />
                </div>,
                document.body
              )}
          </div>
        );
      }}
    />
  );
};
