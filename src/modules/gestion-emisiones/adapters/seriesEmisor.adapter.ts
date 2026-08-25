export const adaptSeriesEmisor = (
  data: any[],
): { value: string; label: string }[] => {
  return data
    .filter((item) => item.serieEmisor > 0)
    .map((item) => ({
      value: String(item.serieEmisor),
      label: `Serie ${item.serieEmisor} — ${item.cantidadEmisiones} emisión${
        item.cantidadEmisiones !== 1 ? "es" : ""
      }`,
    }));
};
