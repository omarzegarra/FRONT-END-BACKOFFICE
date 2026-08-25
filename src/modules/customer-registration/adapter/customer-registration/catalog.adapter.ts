import type { JSX } from "react";
import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import {
  AccountSupervisorIcon,
  ProfileUserOutlineIcon,
  UserGroupIcon,
} from "@global/icons";
import { AnalyticsIcon } from "@global/icons/AnalyticsIcon";
import { BarChartIcon } from "@global/icons/BarChartIcon";
import { SyncCardsIcon } from "@global/icons/SyncCardsIcon";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { SvgIconProps } from "@mui/material";
import {
  ICatalogData,
  ICatalogFormatData,
  ICatalogProfileData,
  ITypesNaturalSocity,
  ITypesNaturalSocityResponse,
  PersonType,
} from "../../interface/response-customer-registration";
import { CustomerParticipant } from "../../registration-card/percentege-participation/schema/pooled-customers.schema";

type IconMap = {
  [key: string]: (props: SvgIconProps) => JSX.Element;
};

const ICON_MAP: IconMap = {
  "1": ProfileUserOutlineIcon,
  "2": UserGroupIcon,
  "3": AccountSupervisorIcon,
};

const ICON_MAP_SAF: IconMap = {
  "1": AnalyticsIcon,
  "2": BarChartIcon,
  "3": SyncCardsIcon,
};

export const selectCatalogAdapter = createSelectAdapter("description", "code");

export const selectCatalogFormatData = (
  data: ICatalogData[],
  filterDocument?: string[],
): ICatalogFormatData[] => {
  const filterData = filterDocument
    ? data.filter((item) => !filterDocument.includes(item.codigo))
    : data;

  return filterData.map((item) => ({
    code: item.codigo,
    description: item.descripcion,
  }));
};

export const selectCatalogProfileFormatData = (
  data: ICatalogProfileData[],
): ICatalogFormatData[] =>
  data.map((item) => ({
    code: `${item.codigoGrupo}-${item.codigo}`,
    description: item.descripcion,
  }));

export const selectCatalogFormatDataBank = (
  data: ICatalogData[],
): ICatalogFormatData[] =>
  data.map((item) => ({
    code: `${item.codigo}-${item.descripcion}`,
    description: item.descripcion,
  }));

export const selectCatalogFormatDataCustomer = (
  data: ICatalogData[],
  iconMap: IconMap = ICON_MAP,
): PersonType[] =>
  data.map((item) => ({
    code: item.codigo,
    description: item.descripcion,
    icon: iconMap[item.codigo],
  }));

export const selectCatalogFormatDataSAF = (
  data: ICatalogData[],
  iconMap: IconMap = ICON_MAP_SAF,
): PersonType[] =>
  data.map((item) => ({
    code: item.codigo,
    description: item.descripcion,
    icon: iconMap[item.codigo],
  }));

export const formatNaturalSocity = (
  data: ITypesNaturalSocityResponse[],
): ITypesNaturalSocity[] =>
  data.map((item) => ({
    groupCode: item.codigoGrupo,
    value: item.codigo,
    label: item.descripcion,
  }));

export const formatPooledCustomers = (
  data: CustomerParticipant[],
): ISelectOptionGlobal[] =>
  data
    .filter((item) => item.documentNumber && item.customer)
    .map((item) => ({
      label: item.customer,
      value: item.documentNumber,
    }));
