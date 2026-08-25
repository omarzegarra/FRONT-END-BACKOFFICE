"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Select, { components } from "react-select";
import { getBankLogo } from "modules/bookkeeping/modules/provisiones/const/bankLogoMap";

export interface AccountOption {
  value: string;
  cuenta: string;
  banco: string | number;
  moneda: string;
  key?: string;
}

interface AccountSelectProps {
  options: AccountOption[];
  value: string;
  onChange: (value: string) => void;
  isLoading?: boolean;
  isDisabled?: boolean;
  placeholder?: string;
}

const selectStyles = {
  control: (base: any) => ({
    ...base,
    minHeight: 54,
    borderRadius: 12,
    borderColor: "#D0D5DD",
    boxShadow: "none",
    backgroundColor: "#FFFFFF",
    fontSize: 15,
    padding: "0 4px",
    cursor: "pointer",
    ":hover": { borderColor: "#1164E7" },
  }),
  menu: (base: any) => ({
    ...base,
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 12px 32px rgba(16, 24, 40, 0.16)",
  }),
  menuPortal: (base: any) => ({ ...base, zIndex: 1400 }),
  option: (base: any) => ({
    ...base,
    padding: "10px 12px",
    cursor: "pointer",
  }),
};

interface AccountIdentityProps {
  option: AccountOption;
  showCurrency?: boolean;
  compact?: boolean;
}

export const AccountIdentity = ({
  option,
  showCurrency = false,
  compact = false,
}: AccountIdentityProps) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      minWidth: 0,
      gap: "12px",
    }}
  >
    <Box
      sx={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}
    >
      <Box
        sx={{
          width: compact ? 28 : 34,
          height: compact ? 28 : 34,
          border: "1px solid #EAECF0",
          borderRadius: "8px",
          backgroundColor: "#FFFFFF",
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
        }}
      >
        <Image
          src={getBankLogo(option.banco)}
          alt={`Banco ${option.banco}`}
          width={28}
          height={28}
          style={{ width: "78%", height: "78%", objectFit: "contain" }}
        />
      </Box>
      <Typography
        component="span"
        sx={{
          color: "#344054",
          fontSize: compact ? "14px" : "15px",
          fontWeight: 600,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {option.cuenta}
      </Typography>
    </Box>
    {showCurrency ? (
      <Typography
        component="span"
        sx={{
          px: "8px",
          py: "3px",
          borderRadius: "999px",
          backgroundColor: "#EFF6FF",
          color: "#175CD3",
          fontSize: "11px",
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {option.moneda}
      </Typography>
    ) : null}
  </Box>
);

const AccountOptionView = (props: any) => (
  <components.Option {...props}>
    <AccountIdentity option={props.data} showCurrency />
  </components.Option>
);

const AccountSingleValue = (props: any) => (
  <components.SingleValue {...props}>
    <AccountIdentity option={props.data} compact />
  </components.SingleValue>
);

export const AccountSelect = ({
  options,
  value,
  onChange,
  isLoading,
  isDisabled,
  placeholder = "Seleccione cuenta",
}: AccountSelectProps) => {
  const noAccountsFound = !isLoading && options.length === 0;
  const effectivePlaceholder = noAccountsFound
    ? "Cuenta no encontrada"
    : placeholder;

  return (
    <Select
      options={options}
      value={options.find((option) => option.value === value) ?? null}
      onChange={(option) => onChange(option?.value ?? "")}
      isLoading={isLoading}
      isDisabled={isDisabled ?? noAccountsFound}
      placeholder={effectivePlaceholder}
      noOptionsMessage={() => "Cuenta no encontrada"}
      components={{
        Option: AccountOptionView,
        SingleValue: AccountSingleValue,
      }}
      styles={selectStyles}
      menuPortalTarget={
        typeof document !== "undefined" ? document.body : undefined
      }
      menuPosition="fixed"
      menuPlacement="auto"
      maxMenuHeight={280}
    />
  );
};
