import { useTypeClientStore } from "../store/useTypeClientStore";

export const usePreloadClientType = () => {
  const typeClient = useTypeClientStore((state) => state.initialValues.typeClient);
  return { typeClient };
};
