export function formatFileName(fileName: string) {
  const decoded = decodeURIComponent(fileName);

  const lastDotIndex = decoded.lastIndexOf('.');
  const name = lastDotIndex !== -1 ? decoded.slice(0, lastDotIndex) : decoded;
  const extension = lastDotIndex !== -1 ? decoded.slice(lastDotIndex) : '';

  const formattedName = name
    .toLocaleLowerCase()
    .replace(/[^a-zA-Z0-9]+/g, '-') 
    .replace(/^-+|-+$/g, '');      

  return `${formattedName}${extension.toLocaleLowerCase()}`;
}