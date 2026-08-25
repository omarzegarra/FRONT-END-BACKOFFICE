interface WarningBoxProps {
	text: string;
}

export const WarningBox = ({ text }: WarningBoxProps) => (
	<div className="mt-2 text-sm text-yellow-700 bg-yellow-100 border border-yellow-300 rounded px-3 py-2 flex items-center gap-2">
		<span className="text-lg leading-none">⚠️</span>
		<span>{text}</span>
	</div>
);