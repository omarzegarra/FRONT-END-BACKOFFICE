interface StatusItem {
  label: string
  value: number
  percent: number
  color: string
}

interface Props {
  title: string
  centerPercent: number
  centerLabel: string
  data: StatusItem[]
}

export const StatusDonutChart = ({
  title,
  centerPercent,
  centerLabel,
  data
}: Props) => {

  const radius = 14

  let accumulatedOffset = 0

  return (
    <div className="bg-white rounded-[16px] border border-white px-6 py-5">

      <p className="text-sm font-semibold text-[#1f2d5a] mb-6">
        {title}
      </p>

      <div className="flex flex-col items-center">

        <div className="relative w-[140px] h-[140px]">

          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">

            <circle
              cx="18"
              cy="18"
              r={radius}
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="5"
            />

            {data.map((item) => {

              const dash = `${item.percent} ${100 - item.percent}`
              const offset = -accumulatedOffset
              accumulatedOffset += item.percent

              return (
                <circle
                  key={item.label}
                  cx="18"
                  cy="18"
                  r={radius}
                  fill="none"
                  stroke={item.color}
                  strokeWidth="5"
                  strokeDasharray={dash}
                  strokeDashoffset={offset}
                  strokeLinecap="round"
                />
              )

            })}

          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">

            <span className="text-[26px] font-bold text-[#1f2d5a]">
              {centerPercent}%
            </span>

            <span className="text-[12px] text-gray-500 tracking-wide">
              {centerLabel}
            </span>

          </div>

        </div>

        <div className="mt-8 w-full space-y-3">

          {data.map(item => (

            <div
              key={item.label}
              className="flex items-center justify-between text-[15px]"
            >

              <div className="flex items-center gap-3">

                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />

                <span className="text-[#1f2d5a]">
                  {item.label}
                </span>

              </div>

              <span className="text-[#1f2d5a]">
                {item.value} / {item.percent}%
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}