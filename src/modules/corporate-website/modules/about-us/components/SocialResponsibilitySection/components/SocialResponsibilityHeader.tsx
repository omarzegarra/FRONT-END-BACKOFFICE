import { Box, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { ArrowDownIcon } from "@global/icons";
import { SocialResponsibilityHeaderProps } from "../interfaces/SocialResponsibilityHeaderProps";
import { CustomSwitch } from "modules/corporate-website/shared/CustomSwitch";

const SocialResponsibilityHeader = ({
  control,
  visibleName,
  isExpanded,
  onToggle,
  onVisibilityChange,
}: SocialResponsibilityHeaderProps) => {
  return (
    <Box
      onClick={onToggle}
      sx={{
        px: "24px",
        py: "16px",
        bgcolor: "#F3F7FC",
        borderBottom: "1px solid #e2e8f0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        cursor: "pointer",
      }}
    >
      <Typography sx={{ fontWeight: 450, color: "#1e293b", fontSize: "16px" }}>
        Responsabilidad Social
      </Typography>
      <Box display="flex" alignItems="center" gap={2}>
        <Controller
          name={visibleName}
          control={control}
          render={({ field }) => (
            <Box
              display="flex"
              alignItems="center"
              gap={1}
              onClick={(e) => e.stopPropagation()}
            >
              <CustomSwitch
                checked={!!field.value}
                onChange={(e) => {
                  field.onChange(e.target.checked);
                  onVisibilityChange?.();
                }}
                color="primary"
                size="small"
              />
              <Typography
                sx={{ fontSize: "0.875rem", fontWeight: 500, color: "#64748b" }}
              >
                Visible
              </Typography>
            </Box>
          )}
        />
        <ArrowDownIcon
          sx={{
            transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
            color: "#64748b",
            fontSize: 22,
            transition: "transform 0.3s ease-in-out",
            ml: 2,
          }}
        />
      </Box>
    </Box>
  );
};

export default SocialResponsibilityHeader;
