export const toCalc = (uiCalc: string) => {
  const v = (uiCalc || "").toUpperCase();
  if (v.startsWith("C")) return "C";
  if (v.startsWith("N")) return "N";
  return "T";
};