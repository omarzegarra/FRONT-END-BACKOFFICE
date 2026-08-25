import { cn } from "@global/utils/mergeClasses";
import React from "react";

interface CardCompanyTypeProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  logo: string;
  className?: string;
  color: string;
}

export const CardCompanyType = ({
  name,
  color,
  logo,
  className,
  ...props
}: CardCompanyTypeProps) => {
  return (
    <div
      {...props}
      className={cn(
        className,
        "transition-all duration-300 bg-white flex items-center justify-between pt-10 flex-row text-[#14205B] rounded-[10px] p-6 gap-4 sm:gap-0 sm:flex-col sm:min-h-[276px] sm:px-5 sm:pt-14"
      )}
    >
      <picture>
        <source
          srcSet={logo}
          media="(max-width: 639px)"
          width="50"
          height="50"
        />
        <img src={logo} alt="company-logo" width="195" height="50" />
      </picture>

      <div className="flex-1 w-full h-full flex items-center justify-between flex-col sm:pt-10 gap-2">
        <p className="text-sm sm:text-base font-medium sm:text-center self-start sm:self-auto">
          {name}
        </p>
        <div
          className="block w-full h-3 sm:h-4"
          style={{
            backgroundColor: `#${color}`,
          }}
        ></div>
      </div>
    </div>
  );
};
