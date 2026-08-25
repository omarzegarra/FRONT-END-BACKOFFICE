import { Controller, useFormContext } from 'react-hook-form';
import { ACCOUNT_TYPE } from '../constants/accountType';
import { Checkbox } from '@mui/material';
import { CheckedIcon } from '@global/icons';
import { ITypesNaturalSocity } from 'modules/customer-registration/interface/response-customer-registration';
import { useClientRegisterStore } from 'modules/customer-registration/store/useClientRegisterStore';


interface CardAccountProps {
	watchTypeOption: string;
	dataNaturalSocity: ITypesNaturalSocity[];
}

export const CardAccountType = ({
	watchTypeOption,
	dataNaturalSocity,
}: CardAccountProps) => {
	const customerCode = useClientRegisterStore((state) => state.clientCode);

	const { control, setValue } = useFormContext();

	return (
		<Controller
			name='typeAccount'
			control={control}
			render={({ field }) => {
				const selectedOption = field.value || '';

				const invalidEdit = (selectedValue: string, value: string) => {
					const typesDefinitions: Record<string, string[]> = {
						'1': ['2'],
						'2': ['1'],
					};
					return typesDefinitions[selectedValue]?.includes(value) ?? false;
				};

				const handleOptionSelect = (value: string) => {
					if (customerCode && invalidEdit(selectedOption, value)) return;
					setValue('typeOption', '', { shouldValidate: true });
					field.onChange(value);
				};

				const disabledCard = (card: { value: string }) => {
					const disabled =
						customerCode && invalidEdit(selectedOption, card.value);
					return disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';
				};

				return (
					<>
						{ACCOUNT_TYPE.map((account) => {

						return (
							<div
							key={account.value}
							className={`sm:max-w-[250px] w-full h-fit rounded-[20px] bg-white flex items-center justify-between sm:pt-10 flex-row sm:flex-col text-[#14205B] p-6 gap-4 sm:gap-0 ${
								selectedOption === account.value
								? "outline outline-blue-200"
								: "outline outline-[#DADADA]"
							} ${disabledCard(account)}`}
							onClick={() => handleOptionSelect(account.value)}
							>
							<div className="flex flex-col items-center gap-4 w-full">
								<div className="flex sm:flex-col items-center w-full gap-4">
								<div className="size-[50px] sm:size-[150px] bg-[#F1FAFF] sm:rounded-[20px] rounded-sm flex items-center justify-center">
									{<account.icon className="size-7 sm:size-10" />}
								</div>

								<p className="text-base font-medium sm:text-center sm:self-auto self-center">
									{account.label}
								</p>
								</div>

								<div
								className={`flex flex-col gap-2 w-full transition-all duration-1000 ease-in-out ${
									selectedOption === account.value ? "opacity-100 h-fit" : "opacity-0 h-0"
								}`}
								>
								{dataNaturalSocity.map((option) => {
									if (option.groupCode !== account.label) return null;

									return (
									<div
										key={option.value}
										className={`items-center ${
										selectedOption === account.value ? "flex" : "hidden"
										}`}
									>
										<Checkbox
										onChange={(e) =>
											setValue("typeOption", option.value, { shouldValidate: true })
										}
										checkedIcon={<CheckedIcon />}
										checked={option.value === watchTypeOption}
										/>
										<span>{option.label}</span>
									</div>
									);
								})}
								</div>
							</div>
							</div>
						);
						})}


					</>
				);
			}}
		/>
	);
};
