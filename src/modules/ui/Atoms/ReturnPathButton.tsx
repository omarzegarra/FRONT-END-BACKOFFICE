interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	label: string;
	icon: React.ReactNode;
}


export const ReturnPathButton = ({ icon, label, ...props }:Props) => {
  return (
    <button
      {...props}
    >
      {icon}
      <span className="text-sm text-blue-400 font-medium">{label}</span>
    </button>
  )
}
