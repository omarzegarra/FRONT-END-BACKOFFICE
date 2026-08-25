export const maskPhone = (phone: string, visibleDigits: number, maskChar = '*') => {
  const maskedPart = maskChar.repeat(phone.length - visibleDigits);
  return phone.slice(0, visibleDigits) + maskedPart;
};