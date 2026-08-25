export const getTotalParticipation = (itemsNatural, itemsJuridical) => {
    const totalNatural = itemsNatural.reduce(
      (acc, i) => acc + Number(i.data?.participacionPorcent || 0),
      0,
    );
    const totalJuridical = itemsJuridical.reduce(
      (acc, i) => acc + Number(i.data?.participacionPorcent || 0),
      0,
    );
    return totalNatural + totalJuridical;
  };