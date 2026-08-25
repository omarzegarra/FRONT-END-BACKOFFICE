import { useEffect, useRef } from "react";

interface UbigeoFields {
  department: string;
  province: string;
  district: string;
  country?: string;
}

interface UseInitialFormReset<T> {
  reset: (values: T) => void;
  initialValues: T;
  isCompleted: boolean;
  setInitialUbigeoValues?: (department: string, province: string, district: string, country?: string) => void
}

export const useInitialFormReset = <T>({
  initialValues,
  reset,
  isCompleted,
  setInitialUbigeoValues
}: UseInitialFormReset<T>) => {
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (initialValues && isCompleted && !hasInitialized.current) {
      if(setInitialUbigeoValues) {
        const { department, province, district, country } = initialValues as unknown as Partial<UbigeoFields>;
        setInitialUbigeoValues(department || '', province || '', district || '', country || 'PE');
      }
      reset(initialValues);
      hasInitialized.current = true;
    }
  }, [initialValues]);
};
