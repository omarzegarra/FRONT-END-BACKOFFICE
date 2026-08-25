export const currencyFormat = (value: number) => {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}


export const currencyFormat2 = (value: string | number, minDigits: number, maxDigits: number) => {
  if(typeof value == "string") {
    return formatter(Number(value), minDigits, maxDigits);
  } 
  return formatter(value, minDigits, maxDigits);
}

const formatter = (value: number, minDigits: number, maxDigits: number) => {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: minDigits,
    maximumFractionDigits: maxDigits
  });
} 