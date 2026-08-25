export const adaptPatrimonios = (
  data: any[],
): { value: string; label: string; codsubg: string }[] => {
  return data.map((item) => {
    const libreria = item.libreria?.trim() ?? item.LIBRERIA?.trim() ?? "";
    const nomemp = item.nomemp?.trim() ?? item.NOMEMP?.trim() ?? "";
    const rawCodsubg =
      item.codsubg ?? item.CODSUBG ?? item.cODSUBG ?? item.codSubG;
    const codsubg = rawCodsubg != null ? String(rawCodsubg) : "";
    return {
      value: libreria,
      label: `${libreria.replace(/^(PATRIM)/, "")}  -  ${nomemp}`,
      codsubg,
    };
  });
};
