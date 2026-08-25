import { useRouter } from "next/navigation";

export const useCreditReport = () => {
  const router = useRouter();

  const onGoBack = () => {
    router.push("/intranet/riesgos/");
  };

  return {
    onGoBack
  };
};
