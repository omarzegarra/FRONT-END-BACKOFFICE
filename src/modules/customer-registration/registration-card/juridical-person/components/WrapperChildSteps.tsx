import React from 'react'

interface Props {
    title: string;
    children: React.ReactNode
}

export const WrapperChildSteps = ({children,title}: Props) => {
  return (
    <div className="border border-blue-100 rounded-lg p-4 space-y-4">
        <h2 className="text-lg sm:text-xl font-medium">{title}</h2>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {children}
        </div>
    </div> 
  )
}
