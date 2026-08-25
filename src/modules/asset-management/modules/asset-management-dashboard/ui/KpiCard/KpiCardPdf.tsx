interface KpiCardPdfProps {
    label:    string;
    value:    number | string;
    sub:      string;
    color:    string;
    progress: number;
}
 
export const KpiCardPdf = ({ label, value, sub, color, progress }: KpiCardPdfProps) => {
    const radius       = 26;
    const circumference = 2 * Math.PI * radius;           // 163.36
    const offset       = circumference - (progress / 100) * circumference;
 
    return (
        // bg-white rounded-[14px] shadow-sm border border-white overflow-hidden
        <div style={{
            backgroundColor: "#fff",
            borderRadius:    "14px",
            border:          "1px solid #fff",
            boxShadow:       "0 1px 3px rgba(0,0,0,0.08)",
            overflow:        "hidden",       // crítico — igual que el original
        }}>
            {/* h-2 w-full — barra de color superior */}
            <div style={{ height: "8px", width: "100%", backgroundColor: color }} />
 
            {/* px-5 py-4 flex items-center justify-between */}
            <div style={{
                padding:        "16px 20px",
                display:        "flex",
                alignItems:     "center",
                justifyContent: "space-between",
            }}>
                <div>
                    {/* text-xs text-gray-500 font-semibold uppercase tracking-wide */}
                    <p style={{
                        margin:        0,
                        fontSize:      "11px",
                        color:         "#6b7280",
                        fontWeight:    600,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                    }}>
                        {label}
                    </p>
 
                    {/* text-4xl font-bold text-[#1f2d5a] mt-1 */}
                    <p style={{
                        margin:     "4px 0 0",
                        fontSize:   "36px",
                        fontWeight: 700,
                        color:      "#1f2d5a",
                        lineHeight: 1,
                    }}>
                        {value}
                    </p>
 
                    {/* text-sm text-gray-500 mt-1 */}
                    <p style={{
                        margin:   "4px 0 0",
                        fontSize: "13px",
                        color:    "#6b7280",
                    }}>
                        {sub}
                    </p>
                </div>
 
                {/* SVG donut — idéntico al original */}
                <svg width="64" height="64" style={{ flexShrink: 0 }}>
                    <circle
                        cx="32" cy="32" r={radius}
                        stroke="#e5e7eb" strokeWidth="6" fill="none"
                    />
                    <circle
                        cx="32" cy="32" r={radius}
                        stroke={color} strokeWidth="6" fill="none"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        transform="rotate(-90 32 32)"
                    />
                </svg>
            </div>
        </div>
    );
};