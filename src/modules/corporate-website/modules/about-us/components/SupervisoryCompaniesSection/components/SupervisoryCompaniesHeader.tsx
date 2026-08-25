import { Box, Typography } from "@mui/material";
import { ArrowDownIcon } from "@global/icons";
import { SupervisoryCompaniesHeaderProps } from "../interfaces/SupervisoryCompaniesHeaderProps";

const SupervisoryCompaniesHeader = ({
  isExpanded,
  onToggle,
}: SupervisoryCompaniesHeaderProps) => {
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
        Empresas Supervisoras y Reguladoras
      </Typography>
      <ArrowDownIcon
        sx={{
          transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
          color: "#64748b",
          fontSize: 22,
          transition: "transform 0.3s ease-in-out",
        }}
      />
    </Box>
  );
};

export default SupervisoryCompaniesHeader;
