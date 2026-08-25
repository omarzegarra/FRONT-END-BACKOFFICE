import { createContext, useContext, useState } from 'react';
import { IValuesCustodyLetter } from 'modules/values/interfaces/response/custody-letter.interface';

interface RegisterLetterContextType {
	file: File;
	onReset: () => void;
	valueData: IValuesCustodyLetter;
	onResetUploadFile: () => void;
	onUploadFile: (file: File) => void;
	isEdit: boolean;
	onSetValueData: (data: Partial<IValuesCustodyLetter>) => void;
}

const RegisterLetterContext = createContext<RegisterLetterContextType | null>(
	null,
);

export const RegisterLetterProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const [valueData, setValueData] = useState<IValuesCustodyLetter>(null);
	const [file, setFile] = useState<File>(null);
	const [isEdit, setIsEdit] = useState(false);

	const onSetValueData = (data: Partial<IValuesCustodyLetter>) => {
		setValueData((prev) => ({
			...prev,
			...data,
		}));

		setIsEdit(true);
	};

	const onUploadFile = (file: File) => {
		setFile(file);
	};

	const onResetUploadFile = () => {
		setFile(null);
	};

	const onReset = () => {
		setValueData(null);
		setIsEdit(false);
	};

	return (
		<RegisterLetterContext.Provider
			value={{
				onSetValueData,
				valueData,
				onReset,
				onUploadFile,
				file,
				isEdit,
				onResetUploadFile,
			}}>
			{children}
		</RegisterLetterContext.Provider>
	);
};

export const useRegisterLetterProvider = (): RegisterLetterContextType => {
	const context = useContext(RegisterLetterContext);
	if (!context) {
		throw new Error(
			'useUserChangePassword must be used within a UserChangePasswordProvider',
		);
	}
	return context;
};
