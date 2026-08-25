import React from "react";

interface TableDetailDebeHaberProps {
  detailTransaction: {
    value?: string;
    option?: string;
    code?: string;
  }[];
  name: string;
  isFetching?: boolean;
}

export const TableDetailDebeHaber = ({
  detailTransaction,
  name,
  isFetching,
}: TableDetailDebeHaberProps) => {
  return (
    <div className="w-full mt-4 lg:w-1/2 lg:mt-0">
      <div className="text-center bg-skyblue-800 text-blue-300 font-medium text-sm px-2 py-3 relative">
        {name}
      </div>
      {isFetching ? (
        <div className="animate-pulse bg-gray-200 w-full h-52" />
      ) : (
        <div className="space-y-4 mt-4">
          {detailTransaction.map((item, index) => (
            <div className="flex items-center gap-x-2 px-2" key={index}>
              <div className="flex-1 flex items-center justify-center p-3 rounded-xl text-gray-50 bg-[#E8E9EF] overflow-auto">
                <span className="truncate">{item.value}</span>
              </div>
              <div className="flex-1 flex items-center justify-center p-3 rounded-xl text-gray-50 bg-[#E8E9EF] overflow-auto">
                <span className="truncate">{item.code}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
