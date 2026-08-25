import { CheckedIcon } from "@global/icons";
import { BoxInformation } from "./BoxInformation";
import { CUSTOMER_HOLDER_FOREIGN, CUSTOMER_HOLDER_PERUVIAN } from "../../constant";
import { PersonalData } from "../../interface/customer-requirement.interface";

interface PersonalDataInformationProps {
  foreign: boolean;
  personalData: PersonalData;
  descriptionDocument?: string;
  isMain?: boolean;
}

export const PersonalDataInformation = ({
  foreign,
  personalData,
  descriptionDocument,
  isMain = true,
}: PersonalDataInformationProps) => {
  const typeArray = foreign
    ? CUSTOMER_HOLDER_FOREIGN
    : CUSTOMER_HOLDER_PERUVIAN;

  const filterMainArray = !isMain
    ? typeArray.filter(
        (item) =>
          item.name !== "documentIssueDate" &&
          item.name !== "documentExpirationDate" &&
          item.name !== "birthDate"
      )
    : typeArray;

  return (
    <div className="flex flex-col gap-5 mt-5">
      <h4 className="text-blue-400 font-medium text-lg flex items-center gap-2 uppercase">
        <CheckedIcon /> {foreign ? "Migraciones" : "Reniec"}
      </h4>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {filterMainArray.map((customer) => (
          <BoxInformation
            key={customer.name}
            label={
              customer.name === "document"
                ? descriptionDocument
                : customer.label
            }
            value={personalData[customer.name]}
            hasFiles={false}
            className={
              customer.name === "fullName"
                ? "lg:col-span-2"
                : "lg:col-span-1"
            }
          />
        ))}
      </div>

    </div>
  );
};
