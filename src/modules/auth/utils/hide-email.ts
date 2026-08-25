export const hideEmail = (email: string): string => {
  const [localPart, domain] = email.split("@");
  if (localPart.length <= 2) {
    return email;
  }
  const visiblePart = "...." + localPart.slice(-4);
  return `${visiblePart}@${domain}`;
};