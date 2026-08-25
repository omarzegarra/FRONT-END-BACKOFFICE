import { Skeleton } from "@mui/material";
import { CUSTOMER_DETAILS } from "modules/customer-registration/consts/customer";
import { ICustomerInfo } from "modules/customer-registration/modules/consult-card/interface/customer-info.interface";

interface ICustomerDetailProps {
  customer: ICustomerInfo;
  isFetchingCustoomerData: boolean;
}

export const CustomerDetail = ({
  customer,
  isFetchingCustoomerData,
}: ICustomerDetailProps) => {
  const getFieldName = (field: {
    label: string;
    name: keyof Omit<ICustomerInfo, "exception">;
  }) => {
    if (customer) {
      if (field.name === "documentNumber") {
        return `${customer.documentType} ${customer[field.name]}`;
      }
      return customer[field.name];
    }
    return "---";
  };

  return (
    <ul className="mt-[30px] text-blue-400 space-y-4 lg:mx-auto">
      {CUSTOMER_DETAILS.filter((detail) => {
        if (detail.name === "typeProduct") {
          return customer?.typeProduct;
        }
        return true;
      }).map((detail, index) => (
        <li
          key={index}
          className="flex justify-between text-sm px-1.5 pb-[5px] border-b border-[#E5E5E8]"
        >
          <span className="font-medium">{detail.label}:</span>
          {isFetchingCustoomerData ? (
            <Skeleton variant="rectangular" width="200px" />
          ) : (
            <span className="font-normal text-right">{getFieldName(detail)}</span>
          )}
        </li>
      ))}
    </ul>
  );
};
