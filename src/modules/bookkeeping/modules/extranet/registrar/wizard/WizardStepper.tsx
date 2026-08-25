"use client"

interface Props {
  current: number
  total: number
}

export const WizardStepper: React.FC<Props> = ({ current, total }) => {

  return (
    <div className="flex justify-center mb-10 gap-4">
      {Array.from({ length: total }).map((_, i) => {
        const step = i + 1

        return (
          <div
            key={step}
            className={`
              w-16 h-1 rounded
              ${step <= current ? "bg-[#0E1B4D]" : "bg-gray-300"}
            `}
          />
        )
      })}
    </div>
  )
}