"use client";

import dynamic from "next/dynamic";
import {
  useState,
  useEffect,
  useRef,
  useCallback,
  type RefObject,
} from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import { Box, CircularProgress } from "@mui/material";
import { cn } from "@global/utils/mergeClasses";
import "react-quill-new/dist/quill.snow.css";
import "./RichTextEditor.css";

export const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center">
      <CircularProgress />
    </div>
  ),
});

const TOOLBARS = {
  default: [
    ["bold", "italic", "underline", "strike"],
    [{ header: [1, 2, 3, false] }],
    [{ color: [] }],
    [{ align: [] }],
    [{ list: "ordered" }, { list: "bullet" }],
    ["link", "image"],
    ["clean"],
  ],
  newsArticle: [
    ["bold", "italic", "underline"],
    [{ header: 1 }, { header: 2 }, { header: 3 }, { header: 4 }],
    [{ align: "" }, { align: "center" }, { align: "right" }],
    [{ list: "bullet" }, { list: "ordered" }],
    ["link"],
    ["clean"],
  ],
  linkOnly: [["link"]],
} as const;

type ToolbarPreset = keyof typeof TOOLBARS;

const buildContainerSx = (maxHeight?: string | number) => ({
  maxHeight: maxHeight ?? "none",
  height: maxHeight ? "100%" : "auto",
  display: "flex",
  flexDirection: "column" as const,
  "& .quill": {
    display: "flex",
    flexDirection: "column",
    height: maxHeight
      ? typeof maxHeight === "number"
        ? `${maxHeight}px`
        : maxHeight
      : "auto",
    ...(maxHeight ? { overflow: "hidden" } : {}),
  },
  "& .ql-container": {
    flex: 1,
    ...(maxHeight ? { overflowY: "auto" } : {}),
    "&::-webkit-scrollbar": { width: "8px" },
    "&::-webkit-scrollbar-track": { background: "#f1f1f1" },
    "&::-webkit-scrollbar-thumb": {
      background: "#cbd5e1",
      borderRadius: "10px",
    },
    "&::-webkit-scrollbar-thumb:hover": { background: "#94a3b8" },
  },
});

const resolveClassName = (preset: ToolbarPreset, className?: string) =>
  cn(
    "text-[#14205B]",
    preset === "newsArticle" && "rich-text-editor-news",
    preset === "linkOnly" && "rich-text-editor-link-only",
    className,
  );

const useQuillTooltipEnhance = (ref: RefObject<HTMLDivElement | null>) => {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const resetPosition = (tooltip: HTMLElement) => {
      tooltip.style.left = "";
      tooltip.style.top = "";
      delete tooltip.dataset.qlPositioned;
    };

    const positionNextToLink = (tooltip: HTMLElement) => {
      const qlContainer = root.querySelector<HTMLElement>(".ql-container");
      if (!qlContainer) return;
      const containerRect = qlContainer.getBoundingClientRect();
      const rootRect = root.getBoundingClientRect();
      const toolbarH = Math.round(containerRect.top - rootRect.top);
      tooltip.style.setProperty("position", "absolute", "important");
      tooltip.style.setProperty("top", `-${toolbarH}px`, "important");
      tooltip.style.setProperty("height", `${toolbarH}px`, "important");
      tooltip.style.setProperty("left", "auto", "important");
      tooltip.style.setProperty("right", "12px", "important");
      tooltip.style.setProperty("transform", "none", "important");
    };

    const hideTooltip = (tooltip: HTMLElement) => {
      resetPosition(tooltip);
      const input = tooltip.querySelector<HTMLInputElement>("input[type=text]");
      if (input) input.value = "";
      tooltip.classList.add("ql-hidden");
      tooltip.style.display = "";
      const linkBtn = root.querySelector<HTMLElement>(".ql-link");
      if (linkBtn) linkBtn.classList.remove("ql-active");
    };

    const injectCloseButton = (tooltip: HTMLElement) => {
      if (tooltip.querySelector(".ql-close-btn")) return;
      const btn = document.createElement("button");
      btn.className = "ql-close-btn";
      btn.type = "button";
      btn.innerHTML = "&#x2715;";
      btn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        hideTooltip(tooltip);
      });
      tooltip.appendChild(btn);
    };

    const observer = new MutationObserver(() => {
      const tooltip = root.querySelector<HTMLElement>(".ql-tooltip");
      if (!tooltip) return;
      const isHidden =
        tooltip.style.display === "none" ||
        tooltip.classList.contains("ql-hidden");
      if (isHidden) {
        resetPosition(tooltip);
        return;
      }
      injectCloseButton(tooltip);
      if (!tooltip.dataset.qlPositioned) {
        tooltip.dataset.qlPositioned = "1";
        positionNextToLink(tooltip);
      }
    });

    observer.observe(root, { attributes: true, subtree: true, attributeFilter: ["style", "class"] });

    return () => observer.disconnect();
  }, [ref]);
};

const useQuillTooltipClamp = (ref: RefObject<HTMLDivElement | null>) => {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const clamp = () => {
      const tooltip = root.querySelector<HTMLElement>(".ql-tooltip");
      if (!tooltip) return;

      const rawLeft = parseFloat(tooltip.style.left);
      if (!isNaN(rawLeft)) {
        const boundedLeft = Math.max(
          5,
          Math.min(rawLeft, root.offsetWidth - tooltip.offsetWidth - 5),
        );
        if (boundedLeft !== rawLeft) tooltip.style.left = `${boundedLeft}px`;
      }

      const rawTop = parseFloat(tooltip.style.top);
      if (!isNaN(rawTop)) {
        const isNearBottom =
          rawTop + tooltip.offsetHeight > root.offsetHeight - 10;
        if (isNearBottom) {
          tooltip.classList.add("ql-tooltip-flip");
        } else {
          const isSafe = rawTop + tooltip.offsetHeight < root.offsetHeight - 40;
          if (isSafe) {
            tooltip.classList.remove("ql-tooltip-flip");
          }
        }
      }
    };

    const observer = new MutationObserver(clamp);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["style"],
      subtree: true,
    });
    return () => observer.disconnect();
  }, [ref]);
};

interface ControlledProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  className?: string;
  toolbarPreset?: ToolbarPreset;
  maxHeight?: string | number;
}

interface UncontrolledProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  toolbarPreset?: ToolbarPreset;
  maxHeight?: string | number;
}

export function RichTextEditorUncontrolled({
  value,
  onChange,
  placeholder = "Escriba aquí...",
  className,
  toolbarPreset = "linkOnly",
  maxHeight,
}: UncontrolledProps) {
  const [localValue, setLocalValue] = useState<string>(value ?? "");
  const lastEmitted = useRef<string>(value ?? "");
  const containerRef = useRef<HTMLDivElement>(null);

  useQuillTooltipClamp(containerRef);
  useQuillTooltipEnhance(containerRef);

  useEffect(() => {
    if (value !== lastEmitted.current) {
      lastEmitted.current = value ?? "";
      setLocalValue(value ?? "");
    }
  }, [value]);

  const handleChange = useCallback(
    (newVal: string) => {
      lastEmitted.current = newVal;
      setLocalValue(newVal);
      onChange(newVal);
    },
    [onChange],
  );

  return (
    <Box ref={containerRef} sx={buildContainerSx(maxHeight)}>
      <ReactQuill
        theme="snow"
        value={localValue}
        onChange={handleChange}
        modules={{ toolbar: { container: TOOLBARS[toolbarPreset] } }}
        placeholder={placeholder}
        className={resolveClassName(toolbarPreset, className)}
      />
    </Box>
  );
}

export function RichTextEditor<T extends FieldValues>({
  control,
  name,
  className,
  toolbarPreset = "default",
  maxHeight,
}: ControlledProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);

  useQuillTooltipClamp(containerRef);
  useQuillTooltipEnhance(containerRef);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Box ref={containerRef} sx={buildContainerSx(maxHeight)}>
          <ReactQuill
            theme="snow"
            value={field.value}
            onChange={field.onChange}
            modules={{ toolbar: { container: TOOLBARS[toolbarPreset] } }}
            placeholder="Escriba aquí..."
            className={resolveClassName(toolbarPreset, className)}
          />
        </Box>
      )}
    />
  );
}
