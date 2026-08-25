interface KpiCardProps {
  label: string
  value: number | string
  sub: string
  color: string
  progress: number
}

export const KpiCard = ({
  label,
  value,
  sub,
  color,
  progress
}: KpiCardProps) => {

  const radius = 26
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className="bg-white rounded-[14px] shadow-sm border border-white overflow-hidden">

      <div
        className="h-2 w-full"
        style={{ backgroundColor: color }}
      />

      <div className="px-5 py-4 flex items-center justify-between">

        <div>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">
            {label}
          </p>

          <p className="text-4xl font-bold text-[#1f2d5a] mt-1">
            {value}
          </p>

          <p className="text-sm text-gray-500 mt-1">
            {sub}
          </p>
        </div>

        <svg width="64" height="64">

          <circle
            cx="32"
            cy="32"
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="6"
            fill="none"
          />

          <circle
            cx="32"
            cy="32"
            r={radius}
            stroke={color}
            strokeWidth="6"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 32 32)"
          />

        </svg>

      </div>

    </div>
  )
}