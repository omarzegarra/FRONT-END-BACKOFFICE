import { cn } from "@global/utils/mergeClasses";
import { BoxDropzoneExceptionFile } from "./BoxDropzoneExceptionFile";

interface FileOriginFundProps {
  name: string;
  label: string;
  company: string;
  classNameContainer?: React.HTMLAttributes<HTMLDivElement>["className"];
}

export const FileExceptionFile = ({
  name,
  label,
  classNameContainer,
}: FileOriginFundProps) => {
  return (
    <div className={cn("flex flex-col gap-3", classNameContainer)}>
      <span className="text-xs text-blue-400 font-normal leading-none">
        {label}
      </span>
      <BoxDropzoneExceptionFile
        accept="source-funds"
        maxFiles={1}
        name={name}
      />
    </div>
  );
};
