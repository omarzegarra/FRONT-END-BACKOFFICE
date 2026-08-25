import { DownloadArrowIcon, MessageTextIcon } from "@global/icons";
import { IFileObservation } from "../../interface/observations.interface";

interface BoxChatProps {
  date: string;
  name: string;
  message: string;
  files: IFileObservation[];
  onDownloadFile: (idFile: string) => Promise<void>;
}

export const BoxChat = ({
  date,
  name,
  message,
  files,
  onDownloadFile,
}: BoxChatProps) => {
  return (
    <div className="border border-blue-200 rounded-lg p-3 bg-[#E7F0FD] flex gap-x-2">
      <MessageTextIcon
        sx={{ fontSize: "16px", display: "block" }}
        className="text-blue-200"
      />
      <div className="flex flex-col gap-1">
        <div className="flex gap-x-2 items-center">
          <span className="text-blue-400 text-xs font-medium">{date}</span>
          <span className="text-[#272626] text-xs font-normal">({name})</span>
        </div>
        <p className="text-[#131A3A] text-sm font-normal">{message}</p>
        {files.length > 0 && (
          <div className="flex items-stretch gap-2 flex-wrap">
            {files.map((file) => (
              <div
                key={file.idFileObs}
                className="flex items-center gap-2 bg-white p-2 rounded"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-blue-200 font-normal text-xs">
                    {file.filename}
                  </span>
                  {/* <small className="text-[#4C4B4B] text-[10px] font-normal">
                  (2.3 MB)
                </small> */}
                </div>
                <button
                  type="button"
                  className="cursor-pointer"
                  onClick={() => onDownloadFile(file.idFileObs)}
                >
                  <DownloadArrowIcon
                    className="text-blue-200"
                    sx={{ fontSize: "16px" }}
                  />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
