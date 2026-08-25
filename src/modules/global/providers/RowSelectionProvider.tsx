"use client"
import { ICustodyLetter } from 'modules/values/interfaces/response/custody-letter.interface';
import { createContext, useContext, useState } from 'react';

interface RowSelectionContextType {
	selectRow: ICustodyLetter[];
	handleSelectRow: (custody: ICustodyLetter | null) => void;
	toggleSelectAllRows: (custodies: ICustodyLetter[]) => void;
	resetSelectRow: () => void
}

const RowSelectionContext = createContext<RowSelectionContextType | null>(null);

export const RowSelectionProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [selectRow, setSelectRow] = useState<ICustodyLetter[]>([]);

  const handleSelectRow = (custody: ICustodyLetter) => {
    setSelectRow((prev) =>
      prev.includes(custody)
        ? prev.filter((item) => item.letterCode !== custody.letterCode)
        : [...prev, custody],
    );
  };

  const resetSelectRow = () => {
    setSelectRow([]);
  }

  const toggleSelectAllRows = (custodies: ICustodyLetter[]) => {
    if (selectRow.length === custodies.length) {
      setSelectRow([]);
    } else {
      setSelectRow(custodies);
    }
  }

  return (
		<RowSelectionContext.Provider
			value={{
				selectRow,
				handleSelectRow,
				toggleSelectAllRows,
				resetSelectRow,
			}}>
			{children}
		</RowSelectionContext.Provider>
	);
};

export const useRowSelection = (): RowSelectionContextType => {
  const context = useContext(RowSelectionContext);
  if (!context) {
    throw new Error(
      'useRowSelection must be used within a RowSelectionProvider',
    );
  }
  return context;
};
