export const validateCCI = (valueRaw: string, bankCodeRaw: string) => {
  const value = valueRaw.replace(/\D/g, "");
  if (value.length !== 20) return false;

  const c1 = Number(value.charAt(18));
  const c2 = Number(value.charAt(19));
  let par = false;

  let v1 = 0;
  for (let i = 0; i < 6; i++) {
    let nDigit = Number(value.charAt(i));
    if (par) {
      nDigit = nDigit * 2;
      if (nDigit > 9) nDigit -= 9;
    }
    v1 += nDigit;
    par = !par;
  }
  v1 = (v1 * 9) % 10;
  if (c1 !== v1) return false;

  let v2 = 0;
  for (let i = 6; i < 18; i++) {
    let nDigit = Number(value.charAt(i));
    if (par) {
      nDigit = nDigit * 2;
      if (nDigit > 9) nDigit -= 9;
    }
    v2 += nDigit;
    par = !par;
  }
  v2 = (v2 * 9) % 10;
  if (c2 !== v2) return false;

  const bankCode = String(bankCodeRaw).padStart(3, "0");
  return value.substring(0, 3) === bankCode;
};
