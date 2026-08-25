export const blobUrl = (data: Blob) => {
  const blob = new Blob([data], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  return url;
};

export const urlToBlob = async (url: string): Promise<Blob> => {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Error al obtener la URL");
  return await response.blob();
};
