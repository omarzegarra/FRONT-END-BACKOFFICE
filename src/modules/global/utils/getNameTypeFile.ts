export const getNameTypeFile = (URLfile: string) => {
  const lastUrlSlice = URLfile.split("/").pop();
  const type = lastUrlSlice?.split(".").pop();
  const name = lastUrlSlice?.split(".")[0] + "." + type;
  const decodedName = decodeURIComponent(name || "");
  return { name: decodedName, type };
};
