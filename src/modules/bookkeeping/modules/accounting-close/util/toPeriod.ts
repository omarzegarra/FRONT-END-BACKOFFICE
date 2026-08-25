export const toPeriod = (uiPeriod: string) => {
  if (!uiPeriod) return "";
  return uiPeriod.replace("/", "-");
};