'use client';
import { createContext, useContext, useState } from 'react';
import { IProfilingFormat } from '../interfaces/profiling.interface';
import { useAuthStore } from '@global/store/auth/useAuthStore';

interface ProfilingDataContextType {
	dataTable: IProfilingFormat[];
	handleChangeDataTable: (data: IProfilingFormat[]) => void;
	userCode: string;
}

const ProfilingDataContext = createContext<ProfilingDataContextType | null>(
	null,
);

export const ProfilingDataProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const [dataTable, setDataTable] = useState<IProfilingFormat[]>([]);
	const userCode = useAuthStore((state) => state.code);

	const handleChangeDataTable = (data: IProfilingFormat[]) => {
		setDataTable(data);
	};

	return (
		<ProfilingDataContext.Provider
			value={{ dataTable, handleChangeDataTable, userCode }}>
			{children}
		</ProfilingDataContext.Provider>
	);
};

export const useProfilingData = (): ProfilingDataContextType => {
	const context = useContext(ProfilingDataContext);
	if (!context) {
		throw new Error(
			'useProfilingData must be used within a ProfilingDataProvider',
		);
	}
	return context;
};
