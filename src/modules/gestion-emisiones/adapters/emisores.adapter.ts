export const adaptEmisores = (
  data: any[],
): { value: string; label: string; notExists?: boolean }[] => {
  return data.map((item) => ({
    value: item.cemi18?.trim() ?? "",
    label: item.demi18?.trim() ?? "",
  }));
};
