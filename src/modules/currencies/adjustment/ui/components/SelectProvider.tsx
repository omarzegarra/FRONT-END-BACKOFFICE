import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { MenuItem, Select, Typography } from "@mui/material";
import clsx from "clsx";

interface ISelectProvider {
  options: ISelectOptionGlobal[];
  label: string;
  clasNameContainer?: React.HTMLAttributes<HTMLDivElement>["className"];
}

export const SelectProvider = ({
  options,
  label,
  clasNameContainer,
}: ISelectProvider) => {
  return (
    <div className={clsx("flex flex-col", clasNameContainer)}>
      <Typography component="label" variant="secondaryLabel">
        {label}
      </Typography>
      <Select
        defaultValue=""
        displayEmpty
        MenuProps={{
          PaperProps: {
            sx: {
              mt: 1,
              border: "1px solid",
              borderColor: "blue.200",
              borderRadius: "10px",
            },
          },
          MenuListProps: {
            sx: {
              padding: "0px",
              maxHeight: "180px",
            },
          },
        }}
        sx={{
          // height,
          // width,
          backgroundColor: "white",
          borderRadius: "10px",
          "& .MuiSelect-select": {
            fontSize: "14px",
            fontWeight: "400",
            paddingY: "11px"
          },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "blue.400",
            borderWidth: "1px",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            border: "1px solid",
            borderColor: "blue.200",
          },
        }}
      >
        <MenuItem
          value=""
          disabled
          sx={{
            color: "blue.400",
            "&:hover": {
              backgroundColor: "skyblue.400",
            },
            fontWeight: "400",
            fontSize: "14px",
            paddingY: "12px",
          }}
        >
          -- Seleccione --
        </MenuItem>
        {options
          ? options.map((op) => (
              <MenuItem
                key={op.value}
                value={op.value}
                sx={{
                  color: "blue.400",
                  "&:hover": {
                    backgroundColor: "skyblue.400",
                  },
                  fontWeight: "400",
                  fontSize: "14px",
                  paddingY: "12px",
                }}
              >
                {op.label}
              </MenuItem>
            ))
          : []}
      </Select>
    </div>
  );
};
