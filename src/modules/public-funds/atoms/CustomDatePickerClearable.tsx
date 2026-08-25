"use client";

import { CircularProgress, styled, Typography } from "@mui/material";
import {
  DatePicker,
  LocalizationProvider,
  PickersDay,
  PickersLayout,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/es";
import { CalendarInputIcon } from "modules/global/icons/CalendarInputIcon";
import { cn } from "@global/utils/mergeClasses";

dayjs.locale("es");

type DatePickerView = "day" | "month" | "year" | "full" | "monthYear";

interface Props<T extends FieldValues> {
  //hasMaxDate?: boolean;
  width?: string;
  height?: string;
  label: string;
  name: Path<T>;
  control: Control<T>;
  floatingLabelText?: boolean;
  minDate?: boolean | string | Date;
  maxDate?: boolean | string | Date;
  labelClassName?: string;
  view?: DatePickerView;
  hasValidation?: boolean;
  errorMessage?: string | undefined;
  disabled?: boolean;
  isLoading?: boolean;
  disableWeekends?: boolean;
  clearable?: boolean;
  highlightDates?: string[];
  errorMessageVariant?: "absolute" | "stacked";
}

const StyledPickersLayout = styled(PickersLayout)<{
  error: string | undefined;
}>(({ error }) => ({
  ".MuiDateCalendar-root": {
    color: "#282929",
    fontSize: "14px",
    borderRadius: "8px",
    borderWidth: "1px",
    borderColor: error ? "#FFC107" : "#1164E7",
    borderStyle: "solid",
    maxHeight: "300px",
  },
  ".MuiPickersDay-root": {
    fontSize: "16px",
  },
  ".MuiDayCalendar-weekContainer .MuiTypography-root": {
    fontSize: "16px",
  },
  ".MuiPickersDay-root.Mui-selected": {
    backgroundColor: "#1164E7 !important",
    borderRadius: "4px !important",
    color: "#FFFFFF !important",
  },
  ".MuiPickersDay-root.Mui-selected:hover": {
    backgroundColor: "#0F52C6 !important",
  },
  ".MuiPickersDay-root.MuiPickersDay-today": {
    border: "2px solid #1164E7 !important",
    borderRadius: "4px !important",
  },
  ".MuiPickersSlideTransition-root.MuiDayCalendar-slideTransition": {
    minHeight: "192px !important",
  },
}));

export const CustomDatePickerClearable = <T extends FieldValues>({
  width = "200px",
  height = "50px",
  label,
  name,
  control,
  minDate = false,
  maxDate = false,
  floatingLabelText = true,
  labelClassName,
  view = "full",
  hasValidation = false,
  errorMessage,
  disabled = false,
  isLoading = false,
  disableWeekends,
  clearable = false,
  highlightDates,
  errorMessageVariant = "absolute",
}: Props<T>) => {
  const shouldShowErrorBorder = Boolean(hasValidation && errorMessage);
  const isStackedErrorMessage = errorMessageVariant === "stacked";
  const fechaMinima =
    typeof minDate === "string" || minDate instanceof Date
      ? dayjs(minDate).startOf("day")
      : null;
  const fechaMaxima =
    typeof maxDate === "string" || maxDate instanceof Date
      ? dayjs(maxDate).endOf("day")
      : null;

  const getSlotProps = () => ({
    textField: {
      placeholder:
        view === "day"
          ? "DD"
          : view === "month"
            ? "MM"
            : view === "year"
              ? "YYYY"
              : view === "monthYear"
                ? "MM/YYYY"
                : "DD/MM/YYYY",
      sx: floatingLabelText
        ? {
            backgroundColor: disabled ? "#F5F5F5" : "white",
            color: disabled ? "#A0A0A0" : "inherit",
            height,
            width,
            "&.MuiFormControl-root": {
              minWidth: "auto",
              background: "transparent",
            },
            "& .MuiSelect-select": {
              width: `${width} !important`,
              minWidth: "none",
              height,
              paddingTop: "18px",
              paddingBottom: "4px",
              paddingLeft: "15px",
              fontSize: "14px",
              fontWeight: "400",
              color: disabled ? "#A0A0A0" : "inherit",
            },
            "& .MuiInputBase-input": {
              paddingTop: "18px",
              paddingBottom: "4px",
              paddingLeft: "15px",
              fontSize: "14px",
              fontWeight: "400",
              color: disabled ? "#A0A0A0" : "inherit",
            },
            "& .MuiInputBase-adornedEnd": {
              height: "100%",
              borderRadius: "10px",
              background: "white",
            },
            "& .MuiOutlinedInput-root": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: disabled
                  ? "#A0A0A0"
                  : shouldShowErrorBorder
                    ? "#ef4444"
                    : "#000",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: disabled
                  ? "#A0A0A0"
                  : shouldShowErrorBorder
                    ? "#ef4444"
                    : "#000",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: disabled
                  ? "#A0A0A0"
                  : shouldShowErrorBorder
                    ? "#ef4444"
                    : "#000",
              },
            },
          }
        : {
            height: 48,
            width: "100%",
            color: disabled ? "#A0A0A0" : "inherit",
            borderRadius: "10px",
            "& .MuiInputBase-root": {
              height: 48,
              backgroundColor: "white",
              borderRadius: "10px",
            },
            "& .MuiOutlinedInput-root": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: disabled
                  ? "#A0A0A0"
                  : shouldShowErrorBorder
                    ? "#ef4444"
                    : "#000",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: disabled
                  ? "#A0A0A0"
                  : shouldShowErrorBorder
                    ? "#ef4444"
                    : "#000",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: disabled
                  ? "#A0A0A0"
                  : shouldShowErrorBorder
                    ? "#ef4444"
                    : "#000",
              },
            },
          },
    },
  });

  const renderDatePicker = (field: any) => {
    const commonProps = {
      value: field.value && !isLoading ? dayjs(field.value) : null,
      disabled: disabled || isLoading,
      minDate: fechaMinima,
      maxDate: fechaMaxima,
      shouldDisableDate: (date: Dayjs) =>
        (fechaMinima?.isValid() === true &&
          date.startOf("day").isBefore(fechaMinima, "day")) ||
        (fechaMaxima?.isValid() === true &&
          date.startOf("day").isAfter(fechaMaxima, "day")) ||
        (disableWeekends ? [0, 6].includes(date.day()) : false),
      slots: {
        layout: (props: any) => (
          <StyledPickersLayout {...props} error={errorMessage} />
        ),
        openPickerIcon: (props: any) =>
          !isLoading ? (
            <CalendarInputIcon
              {...props}
              fill={disabled ? "#A0A0A0" : "#14205B"}
            />
          ) : (
            <CircularProgress size="24px" />
          ),
        day: (dayProps: any) => {
          const isHighlighted = highlightDates?.includes(
            dayjs(dayProps.day).format("YYYY-MM-DD"),
          );
          return (
            <PickersDay
              {...dayProps}
              sx={{
                ...(dayProps.sx ?? {}),
                ...(isHighlighted && !dayProps.disabled
                  ? {
                      color: "#D32F2F",
                      fontWeight: "600",
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        bottom: "4px",
                        width: "4px",
                        height: "4px",
                        borderRadius: "50%",
                        backgroundColor: "#D32F2F",
                      },
                    }
                  : {}),
              }}
            />
          );
        },
      },
      slotProps: {
        ...getSlotProps(),
        field: {
          clearable,
        },
      },
    };

    switch (view) {
      case "day":
        return (
          <DatePicker
            {...commonProps}
            onChange={(newValue) => {
              field.onChange(newValue ? newValue.format("YYYY-MM-DD") : null);
            }}
            openTo="day"
            views={["day"]}
            closeOnSelect={true}
          />
        );
      case "month":
        return (
          <DatePicker
            {...commonProps}
            onChange={(newValue) => {
              field.onChange(newValue ? newValue.format("YYYY-MM") : null);
            }}
            openTo="month"
            views={["month"]}
            closeOnSelect={true}
          />
        );
      case "year":
        return (
          <DatePicker
            {...commonProps}
            onChange={(newValue) => {
              field.onChange(newValue ? newValue.format("YYYY") : null);
            }}
            openTo="year"
            views={["year"]}
            closeOnSelect={true}
          />
        );
      case "monthYear":
        return (
          <DatePicker
            {...commonProps}
            format="MM/YYYY"
            value={field.value ? dayjs(field.value, "MM/YYYY") : null}
            onChange={(newValue) => {
              field.onChange(newValue ? newValue.format("MM/YYYY") : null);
            }}
            views={["month", "year"]}
            closeOnSelect
          />
        );
      default:
        return (
          <DatePicker
            {...commonProps}
            onChange={(newValue) => {
              field.onChange(newValue ? newValue.format("YYYY-MM-DD") : null);
            }}
            closeOnSelect={true}
          />
        );
    }
  };

  return (
    <div
      className={cn(
        isStackedErrorMessage ? "flex flex-col gap-1 h-fit" : "relative h-fit",
        {
          "pb-[0px]": hasValidation && !isStackedErrorMessage,
        },
      )}
    >
      <Typography
        component="label"
        variant={floatingLabelText ? "primaryLabel" : "secondaryLabel"}
        className={cn(labelClassName)}
      >
        {label}
      </Typography>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="es">
            {renderDatePicker(field)}
          </LocalizationProvider>
        )}
      />
      <span
        className={cn(
          "text-red-500 text-xs font-normal",
          isStackedErrorMessage ? "leading-tight" : "absolute -bottom-4 left-0",
        )}
      >
        {errorMessage && errorMessage}
      </span>
    </div>
  );
};