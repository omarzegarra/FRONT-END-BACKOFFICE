"use client";

import { useState } from "react";
import { Box, Collapse, Button, IconButton, Typography } from "@mui/material";
import { TrashIcon } from "@heroicons/react/24/outline";
import { ArrowDownIcon } from "@global/icons";
import { AnnouncementFormContainer } from "../announcement-form";
import type { AnnouncementItem } from "../../../../../interfaces/BusinessProfile";

interface AnnouncementsListProps {
  items: AnnouncementItem[];
  onItemChange: (index: number) => (patch: Partial<AnnouncementItem>) => void;
  onAddItem: () => void;
  onDeleteItem: (index: number) => void;
  onUpload?: (file: File) => Promise<string | null>;
  onDelete?: (fileUrlOrName: string) => Promise<void>;
}

export const AnnouncementsList = ({
  items,
  onItemChange,
  onAddItem,
  onDeleteItem,
  onUpload,
  onDelete,
}: AnnouncementsListProps) => {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({ 0: true });

  const toggle = (index: number) =>
    setExpanded((prev) => ({ ...prev, [index]: !prev[index] }));

  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column", gap: 3 }}>
      <Box display="flex" justifyContent="flex-end">
        <Button
          type="button"
          variant="outlined"
          size="small"
          onClick={onAddItem}
          sx={{
            textTransform: "none",
            fontWeight: 450,
            fontSize: "0.875rem",
            borderRadius: "8px",
            padding: "6px 20px",
            borderColor: "#2563EB",
            color: "#2563EB",
            backgroundColor: "transparent",
            "&:hover": {
              borderColor: "#1d4ed8",
              backgroundColor: "rgba(37, 99, 235, 0.04)",
            },
          }}
        >
          + Agregar comunicado
        </Button>
      </Box>

      {items.map((item, index) => (
        <Box
          key={item.comunicadoId ?? `new-${index}`}
          sx={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow:
              "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
            border: "1px solid rgb(229 231 235)",
          }}
        >
          <Box
            onClick={() => toggle(index)}
            sx={{
              px: "24px",
              py: "16px",
              bgcolor: "#F3F7FC",
              borderBottom: "1px solid #e2e8f0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              cursor: "pointer",
              userSelect: "none",
            }}
          >
            <Typography sx={{ fontWeight: 450, color: "#1e293b", fontSize: "16px" }}>
              {item.title
                ? `Comunicado ${index + 1} · ${item.title}`
                : `Comunicado ${index + 1}`}
            </Typography>
            <Box display="flex" alignItems="center" gap={1}>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteItem(index);
                }}
                sx={{ color: "#EF4444", "&:hover": { backgroundColor: "rgba(239,68,68,0.08)" } }}
              >
                <TrashIcon style={{ width: 18, height: 18 }} />
              </IconButton>
              <ArrowDownIcon
                sx={{
                  transform: expanded[index] ? "rotate(180deg)" : "rotate(0deg)",
                  color: "#64748b",
                  fontSize: 22,
                  transition: "transform 0.3s ease-in-out",
                  ml: 1,
                }}
              />
            </Box>
          </Box>
          <Collapse in={!!expanded[index]}>
            <Box sx={{ p: 3 }}>
              <AnnouncementFormContainer
                data={item}
                onChange={onItemChange(index)}
                onUpload={onUpload}
                onDelete={onDelete}
              />
            </Box>
          </Collapse>
        </Box>
      ))}
    </Box>
  );
};
