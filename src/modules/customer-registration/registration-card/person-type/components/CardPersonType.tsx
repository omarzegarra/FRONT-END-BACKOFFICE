import { Control, Controller, Path } from "react-hook-form";
import { PersonType } from "modules/customer-registration/interface/response-customer-registration";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";

interface CardNaturalPersonProps<T> {
  control: Control<T>;
  personType: PersonType[];
  name: Path<T>;
  type: "product" | "person";
  disabledValidation?: boolean;
  initialValue?: string;
}

export function CardPersonType<T>({
  control,
  name,
  personType,
  type,
  disabledValidation = false,
  initialValue,
}: CardNaturalPersonProps<T>) {
  const customerCode = useClientRegisterStore((state) => state.clientCode);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const selectedValue = field.value || "";
        const baseValue = initialValue || selectedValue.toString();

        const invalidEdit = (
          baseValue: string,
          value: string,
          type: "product" | "person"
        ) => {
          const typesDefinitions: Record<
            "product" | "person",
            Record<string, string[]>
          > = {
            product: {
              "1": ["2"],
              "2": ["1"],
              "3": ["1", "2"],
            },
            person: {
              "1": ["2", "3"],
              "2": ["1", "3"],
              "3": ["1", "2"],
            },
          };
          return typesDefinitions[type]?.[baseValue]?.includes(value);
        };

        const handleOptionSelect = (value: string) => {
          if (
            customerCode &&
            invalidEdit(baseValue, value, type) &&
            !disabledValidation
          )
            return;
          field.onChange(value);
        };

        const disabledCard = (card: PersonType) => {
          const disabled =
            customerCode &&
            invalidEdit(baseValue, card.code, type) && !disabledValidation;

          return disabled
            ? "cursor-not-allowed bg-opacity-50"
            : "cursor-pointer";
        };

        return (
          <>
            {personType.map((person) => (
              <div
                className={`sm:max-w-[270px] w-full max-h-[276px] sm:h-[276px] rounded-[20px] bg-white flex items-center justify-between sm:pt-10 flex-row sm:flex-col text-[#14205B] p-6 gap-4 sm:gap-0 ${
                  selectedValue === person.code
                    ? "outline outline-blue-200"
                    : "outline outline-[#DADADA]"
                } ${disabledCard(person)}`}
                key={person.code}
                onClick={() => handleOptionSelect(person.code)}
              >
                <div className="flex sm:flex-col items-center gap-4 sm:px-8">
                  <div className="size-[50px] sm:size-[150px] bg-[#F1FAFF] sm:rounded-[20px] rounded-sm flex items-center justify-center">
                    <person.icon className="size-7 sm:size-10" />
                  </div>

                  <p className="text-base font-medium sm:text-center sm:self-auto self-center">
                    {person.description}
                  </p>
                </div>
              </div>
            ))}
          </>
        );
      }}
    />
  );
}
