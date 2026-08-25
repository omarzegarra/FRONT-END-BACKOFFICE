"use client";
import { ArrowBackIcon } from "@global/icons/ArrowBackIcon";
import { useRouter } from "next/navigation";

interface Props {
  title: string;
  subtitle: string;
  path?: string;
  step?: () => void;
  children: React.ReactNode;
}

export const LayoutCustomerRegistration = ({
  subtitle,
  title,
  children,
  path,
  step,
}: Props) => {
  const router = useRouter();

  const backStep = () => {
    if (path) {
      router.push(path);
    }
    if (step) {
      step();
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-16rem)] py-8 md:px-12 flex flex-col gap-6 sm:gap-16 relative">
      <header className="text-black">
        {(path || step) && (
          <button
            className="flex items-center gap-2 cursor-pointer justify-center mb-4"
            type="button"
            onClick={backStep}
          >
            <ArrowBackIcon />
            <span className="text-blue-400 hidden font-medium lg:text-base lg:block">
              Anterior
            </span>
          </button>
        )}
        <span className="text-sm sn:text-lg">{subtitle}</span>
        <h1 className="text-base sm:text-2xl font-medium">{title}</h1>
      </header>
      {children}
    </div>
  );
};
