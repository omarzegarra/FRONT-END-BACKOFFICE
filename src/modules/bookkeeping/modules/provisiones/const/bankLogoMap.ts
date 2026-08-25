export const bankLogoMap: Record<number, string> = {
  1: "/imgs/bancos/bcp-logo.png",
  2: "/imgs/bancos/bcp-logo.png",
  3: "/imgs/bancos/interbank-logo.png",
  11: "/imgs/bancos/bbva-logo.png",
  18: "/imgs/bancos/banco-de-la-nacion-logo.png",
  38: "/imgs/bancos/banbif-logo.png",
  41: "/imgs/bancos/scotiabank-logo.png",
  93: "/imgs/bancos/logo-alfin-banco.png",
  58: "/imgs/bancos/logo-alfin-banco.png",
};

export const getBankLogo = (codigoBanco?: string | number): string => {
  if (!codigoBanco) return "/imgs/bancos/banbif-logo.png";
  return bankLogoMap[codigoBanco] || "/imgs/bancos/banbif-logo.png";
};
