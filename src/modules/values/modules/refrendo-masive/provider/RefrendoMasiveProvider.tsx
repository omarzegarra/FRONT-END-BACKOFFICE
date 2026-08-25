import { useModal } from '@global/hooks/useModal';
import { IModals } from '@global/interface/modals.interface';
import { createContext, useContext, useState } from 'react';
import { IOrderRefrendoFormat } from '../interfaces/refrendo-masive.interface';

interface IRefrendoMasiveContext {
	refrendo: IOrderRefrendoFormat[];
	onSelectRefrendo: (referendo: IOrderRefrendoFormat) => void;
	resetRefrendos: () => void;
	togleSelectAllRefrendo: (referendos: IOrderRefrendoFormat[]) => void;
	modalDigitalOrder: IModals;
	modalPreviewFile: any;
	previewFile: string;
	setLoading: (loading: boolean) => void;
	loading: boolean;
}

const RefrendoMasiveContext = createContext<IRefrendoMasiveContext | null>(
	null,
);

export const RefrendoMasiveProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const [refrendo, setRefrendo] = useState<IOrderRefrendoFormat[]>([]);
	const [previewFile, setPreviewFile] = useState(null);
	const [loading, setLoading] = useState(false);

	const modalDigitalOrder = useModal();
	const modalPreviewFile = useModal();

	const handleOpenModalDigitalOrder = (url: string) => {
		modalPreviewFile.openModal();
		setPreviewFile(url);
	};

	const handleCloseModalPreviewFile = () => {
		modalPreviewFile.closeModal();
		setPreviewFile(null);
	};

	const onSelectRefrendo = (refrendo: IOrderRefrendoFormat) => {
		setRefrendo((prev) =>
			prev.includes(refrendo)
				? prev.filter((item) => item !== refrendo)
				: [...prev, refrendo],
		);
	};

	const resetRefrendos = () => {
		setRefrendo([]);
	};

	const togleSelectAllRefrendo = (items: IOrderRefrendoFormat[]) => {
		setRefrendo(refrendo.length === items.length ? [] : items);
	};

	const handleChangeLoading = (loading: boolean) => {
		setLoading(loading);
	};

	return (
		<RefrendoMasiveContext.Provider
			value={{
				loading,
				setLoading:handleChangeLoading,
				refrendo,
				onSelectRefrendo,
				resetRefrendos,
				togleSelectAllRefrendo,
				modalDigitalOrder,
				modalPreviewFile: {
					...modalPreviewFile,
					closeModal: handleCloseModalPreviewFile,
					openModal: handleOpenModalDigitalOrder,
				},
				previewFile,
			}}>
			{children}
		</RefrendoMasiveContext.Provider>
	);
};

export const useRefrendoMasiveProvider = (): IRefrendoMasiveContext => {
	const context = useContext(RefrendoMasiveContext);
	if (!context) {
		throw new Error(
			'useRefrendoMasiveProvider must be used within a RefrendoMasiveProvider',
		);
	}
	return context;
};
