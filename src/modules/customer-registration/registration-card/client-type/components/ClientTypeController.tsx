import React from 'react'
import { Controller } from 'react-hook-form'

interface Props {
    control: any
    options: any,
    name: string
}

export const ClientTypeController = ({control, options,name}: Props) => {
  return (
     <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <div className="flex flex-wrap justify-center gap-6 sm:gap-16 w-full">
            {options.map((option) => (
              <div
                key={option.code}
                className={`sm:max-w-[270px] w-full max-h-[276px] sm:h-[276px] rounded-[20px] bg-white flex items-center justify-between sm:pt-10 flex-row sm:flex-col text-[#14205B] p-6 gap-4 sm:gap-0 ${
                  field.value === option.code
                    ? "outline outline-blue-200"
                    : "outline outline-[#DADADA]"
                }`}
                onClick={() => field.onChange(option.code)}
              >
                <div className="flex sm:flex-col items-center gap-4 sm:px-8">
                  <div className="size-[50px] sm:size-[150px] bg-[#F1FAFF] sm:rounded-[20px] rounded-sm flex items-center justify-center">
                    {option.icon}
                  </div>

                  <p className="text-base font-medium sm:text-center sm:self-auto self-center">
                    {option.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      />

  )
}
