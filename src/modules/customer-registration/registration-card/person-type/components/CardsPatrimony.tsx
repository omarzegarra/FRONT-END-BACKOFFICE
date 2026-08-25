import { Control, Controller } from "react-hook-form";
import { TypeAccountSchema } from "../schema/typeAccount.schema";
import { ACCOUNT_TYPE_PATRIMONY } from "../constants/accountType";

interface SelectPatimonyTypeProps {
  control: Control<TypeAccountSchema>;
}

export const CardsPatrimony = ({ control }: SelectPatimonyTypeProps) => {
  return (
    <Controller
      control={control}
      name="typeAccount"
      render={({ field }) => {

        const selectedOption = field.value || "";

        const handleOptionSelect = (value: string) => {
          field.onChange(value);
        };

        return (
          <>
            {ACCOUNT_TYPE_PATRIMONY.map((patrimony) => (
              <div
                key={patrimony.value}
                className={`cursor-pointer xl:max-w-[270px] w-full h-full rounded-[20px] bg-white flex items-center justify-between sm:pt-10 flex-row sm:flex-col text-[#14205B] p-6 gap-4 sm:gap-0 ${
                  selectedOption === patrimony.value
                    ? "outline outline-blue-200"
                    : "outline outline-[#DADADA]"
                }`}
                onClick={() => handleOptionSelect(patrimony.value)}
              >
                <div className="flex flex-col items-center gap-4 w-full">
                  <div className="flex sm:flex-col items-center w-full gap-4">
                    <div className="size-[50px] sm:size-[150px] bg-[#F1FAFF] sm:rounded-[20px] rounded-sm flex items-center justify-center">
                      {<patrimony.icon className="size-7 sm:size-10" />}
                    </div>

                    <p className="text-base font-medium sm:text-center sm:self-auto self-center">
                      {patrimony.label}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </>
        );
      }}
    />
  );
};
