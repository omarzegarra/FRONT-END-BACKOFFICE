import { cn } from "@global/utils/mergeClasses";
import { BoxDropzoneController } from "@ui/BoxDropzoneController/BoxDropzoneController";
import { BoxDropzoneFileUrl } from "./BoxDropzoneFileUrl";
import { IFileUrlDropzoneProps } from "../../interface/file-url-dropzone.interface";
import { NAME_FILES } from "../../interface/mutiple-files.interface";

interface FileOriginFundProps {
  name: string;
  label: string;
  classNameContainer?: React.HTMLAttributes<HTMLDivElement>["className"];
  files?: IFileUrlDropzoneProps[];
  typeFileSource: NAME_FILES;
}

export const FileOriginFund = ({
  name,
  label,
  classNameContainer,
  files = [],
  typeFileSource,
}: FileOriginFundProps) => {
  return (
    <div className={cn("flex flex-col gap-3", classNameContainer)}>
      <span className="text-xs text-blue-400 font-normal leading-none">
        {label}
      </span>
      <BoxDropzoneFileUrl
        maxSize={20 * 1024 * 1024}
        name={name}
        accept="source-funds"
        maxFiles={5}
        file={files}
        classNameContainerFiles="max-h-[200px]"
        typeFileSource={typeFileSource}
      />
    </div>
  );
};
