'use client';

import React from "react";

interface ArchivoItemProps {
  nombre: string;
  tamanio: number;
  onRemove: () => void;
}

const ArchivoItem: React.FC<ArchivoItemProps> = ({
  nombre,
  tamanio,
  onRemove
}) => {
  return (
    <div className='mt-4'>
      <div className='flex items-center justify-between p-4 bg-white border rounded-lg shadow-sm'>
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 flex items-center justify-center bg-blue-100 rounded-lg'>
            📄
          </div>

          <div>
            <p className='text-sm font-medium text-gray-700'>
              {nombre}
            </p>
            <p className='text-xs text-gray-400'>
              {(tamanio / 1024).toFixed(0)} KB
            </p>
          </div>
        </div>

        <button
          type='button'
          onClick={onRemove}
          className='text-red-500 hover:text-red-700'
        >
          ✕
        </button>
      </div>

      <div className='mt-2 h-2 bg-gray-200 rounded-full'>
        <div className='h-2 bg-blue-600 rounded-full w-full'></div>
      </div>
    </div>
  );
};

export default ArchivoItem;