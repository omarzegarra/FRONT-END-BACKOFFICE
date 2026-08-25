import { CircleCheckGreenIcon } from "@global/icons";
import { DownloadIcon } from "@global/icons/DownloadIcon";
import { downloadFile } from "@global/utils/donwloadFile.util";
import { IRequirementsByCustomer } from "modules/customer-registration/interface/customer-requirements.interface";
import { IExceptionByCustomer } from "modules/customer-registration/modules/consult-card/interface/customer-info.interface";
import Image from "next/image";

interface StatusRequirementProps {
  requirements: IRequirementsByCustomer;
  status: string;
  exception: IExceptionByCustomer;
}

export const StatusRequirement = ({
  requirements,
  status,
  exception,
}: StatusRequirementProps) => {
  const listRequeriments = requirements?.list || [];

  return (
    <div className="">
      <Image
        src="/imgs/folder-image.png"
        alt="folder"
        width={100}
        height={100}
        className="mx-auto"
      />
      <p className="text-gray-350 text-center mt-7 font-normal text-base">
        La Ficha aún se encuentra en estado <b>{status}</b> .
      </p>
      {(exception.urlFile || exception.exceptionDescription) && (
        <div className="flex flex-col items-center gap-2 mt-3">
          {(() => {
            const prefix = "Solicita excepcion por documento: ";
            if (exception.exceptionDescription?.startsWith(prefix)) {
              const docs = exception.exceptionDescription
                .slice(prefix.length)
                .split(", ")
                .filter(Boolean);
              return (
                <div className="text-center">
                  <p className="font-bold text-gray-900 text-sm">Solicita excepción por los siguientes documentos:</p>
                  <ul className={`list-disc list-inside space-y-1 mt-1 text-left ${docs.length > 3 ? "columns-2" : ""}`}>
                    {docs.map((doc, i) => (
                      <li key={i} className="text-sm text-gray-800 break-inside-avoid">{doc}</li>
                    ))}
                  </ul>
                </div>
              );
            }
            return (
              <div className="text-center">
                <p className="font-bold text-gray-900 text-sm">{exception.exceptionDescription}</p>
                {exception.realDescription && (
                  <p className="text-sm text-gray-700 mt-1">
                    <strong>Descripción: </strong>{exception.realDescription}
                  </p>
                )}
              </div>
            );
          })()}
          {exception.urlFile && (
            <p className="flex items-center gap-2">
              <div className="p-1 w-fit bg-blue-200 rounded-lg">
                <DownloadIcon />
              </div>
              <span
                onClick={() => downloadFile(exception.urlFile, exception.nameFile)}
                className="underline text-blue-200 cursor-pointer"
              >
                {exception.nameFile.length > 50
                  ? `${exception.nameFile.slice(0, 50)}...`
                  : exception.nameFile}
              </span>
            </p>
          )}
        </div>
      )}
      <div className="w-full relative rounded-[10px] border-2 border-[#EBEBEB] py-4 px-5 flex justify-center items-center mt-5 flex-col lg:flex-row">
        <div className="w-fit flex lg:items-center flex-wrap gap-4 relative after:hidden after:lg:block after:content-[''] after:absolute after:top-[50%] after:left-0 after:translate-y-[-50%] after:h-[1px] after:w-full after:bg-[#74C947]">
          <div className="flex flex-wrap gap-4 w-full justify-center lg:w-fit lg:pr-24 lg:items-center lg:justify-between">
            {listRequeriments.map((step, index) => {
              return (
                <div key={`${step.requirementCode} - ${index}`}>
                  { 
                  step.customerCode &&
                  step.attachmentPath &&
                  step.attachmentDate && !!step.active  ? (
                    <CircleCheckGreenIcon className="text-[32px]" />
                  ) : (
                    <div className="w-[32px] h-[32px] bg-[#EBEBEB] rounded-[50%] flex items-center justify-center relative z-[10]">
                      <span className="text-[#C8CBCC]">{index + 1}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="rounded-[50px] bg-[#EBEBEB] px-4 py-1 text-center text-blue-400 z-[10] w-full lg:w-fit">
            {status}
          </div>
        </div>
      </div>
    </div>
  );
};
