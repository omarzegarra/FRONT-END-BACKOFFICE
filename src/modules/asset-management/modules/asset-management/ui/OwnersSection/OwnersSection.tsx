import { WarningBox } from "../WarningBox/WarningBox";
import TrashIcon from "@global/icons/modules/TrashIcon";

interface OwnerItem {
  id?: string;
  ownerCode?: string;
  percentage?: number;
  fullName?: string;
}

interface OwnersSectionProps {
	onAdd?: () => void;
	onRemove?: (index: number) => void;
	owners: OwnerItem[];
	disabled?: boolean;
    available?: number;
}

export const OwnersSection = ({ onAdd, disabled = true, available = 0, owners, onRemove }: OwnersSectionProps) => {
	return (
		<section className="flex flex-col gap-2 mt-6">
			<div className="flex items-center justify-between">
				<h4 className="text-sm font-semibold text-blue-900">Propietarios</h4>

				<button
					type="button"
					disabled={disabled}
					onClick={onAdd}
					className={`
						inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium
						${disabled
							? 'bg-[#A9B9D6] text-white opacity-50 cursor-not-allowed'
							: 'bg-[#295C9E] text-white hover:bg-[#1e4c85]'
						}
					`}
				>
					<span className="flex items-center justify-center w-5 h-5 rounded-full border border-white text-white text-xs">
						+
					</span>
					<span>
						Agregar propietario
					</span>
				</button>
			</div>
            {available === 0 ? (
				<div className="border border-green-400 text-green-800 text-sm rounded p-2 flex items-center gap-2" style={{ backgroundColor: '#e7f7ee' }}>
					<span>✅</span> Total: 100%
				</div>
				
			): (
				<div className="mt-1">
					<WarningBox
						text={`Aún queda ${available}% por asignar. El total debe ser exactamente 100%.`}
					/>
				</div>
			)}
			{owners.length > 0 && (
				<table className="w-full border-collapse mt-2 text-sm">
					<thead className="bg-blue-100 text-blue-900">
						<tr>
						<th className="p-2 text-left">N° Documento</th>
						<th className="p-2 text-left">Nombre del propietario</th>
						<th className="p-2 text-left">Porcentaje de propiedad</th>
						<th className="p-2 text-left">Retirar</th>
						</tr>
					</thead>
					<tbody>
						{owners.map((owner, idx) => (
						<tr key={idx} className="bg-blue-50 border-t text-gray-900">
							<td className="p-2">{owner.ownerCode?.split(" - ")[0]}</td>
							<td className="p-2">{owner.fullName?.split(" - ")[0]}</td>
							<td className="p-2">{owner.percentage} %</td>
							<td className="p-2">
							<div className="flex items-center gap-2">
								<button onClick={() => onRemove(idx)} type="button" className='bg-[#FDE6E6] w-[30px] h-[30px] flex items-center justify-center rounded-[10px] lg:w-[20px] lg:h-[20px]'>
								 	<TrashIcon className='text-red-100 text-2xl lg:text-[20px]' />
								</button>
							</div>
							</td>
						</tr>
						))}
					</tbody>
				</table>
			)}
		</section>
	);
};
