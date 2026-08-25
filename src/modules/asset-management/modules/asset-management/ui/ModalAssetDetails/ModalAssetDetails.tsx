import { CustomModal } from '@ui/CustomModal/CustomModal';
import { CustomBadgeStatus } from '../CustomBadgeStatus/CustomBadgeStatus';
import { formatDetailAssetAdapter } from '../../adapter/format-detail-asset.adapter';
import { AssetDocumentType, IClientItem, IPatrimonyItem } from '../../interface/asset-management.interface';
import { Accordion, AccordionDetails, AccordionSummary } from '@mui/material';
import { ArrowDownIcon, DocumentDownloadIcon, EyeIcon } from '@global/icons';
import { getAssetDocuments } from '../../adapter/format-document-asset.adapter';
import { useEffect, useState } from 'react';
import { FilePreview } from '@ui/Atoms/FilePreview/FilePreview';
import { getAssetDocumentBase64, getClientsByPatrimonyManagement } from '../../services/asset-management.service';
import { useLoaderStore } from '@global/store/loader/useLoader';

interface IModalAssetDetailsProps {
	onClose?: () => void;
	open?: boolean;
	asset?: IPatrimonyItem;
	companyCode?: number;
}

export const ModalAssetDetails = ({
	open,
	onClose,
	asset,
	companyCode
}: IModalAssetDetailsProps) => {
	
	const assetDetails = formatDetailAssetAdapter(asset);

	const [filePreview, setFilePreview] = useState<{ open: boolean; fileUrl: string | null }>({
		open: false,
		fileUrl: null,
	});

	const [docLoading, setDocLoading] = useState<string | null>(null);
	 const [cliLoading, setCliLoading] = useState<boolean>(false);
	const [clients, setClients] = useState<IClientItem[]>([]);
	const [ownersOpen, setOwnersOpen] = useState<boolean>(false);
	const [clientsLoaded, setClientsLoaded] = useState<boolean>(false);
	const setLoader = useLoaderStore((state) => state.setLoader);
	useEffect(() => {
		if (!open) {
			setFilePreview({ open: false, fileUrl: null });
			setDocLoading(null);
			setCliLoading(false);
			setClients([]);
			setOwnersOpen(false);
			setClientsLoaded(false);
		}
	}, [open]);

	const handleOpenPreview = (base64: string, contentType: string) => {
		setLoader(false)
		const byteCharacters = atob(base64);
		const byteNumbers = new Array(byteCharacters.length);
		for (let i = 0; i < byteCharacters.length; i++) {
			byteNumbers[i] = byteCharacters.charCodeAt(i);
		}
		const byteArray = new Uint8Array(byteNumbers);

		const blob = new Blob([byteArray], { type: contentType });

		const fileUrl = URL.createObjectURL(blob);
		setFilePreview({
			open: true,
			fileUrl,
		});
	};

	const handleClosePreview = () => {
		if (filePreview.fileUrl) {
			URL.revokeObjectURL(filePreview.fileUrl);
		}
		setFilePreview({ open: false, fileUrl: null });
	};

	const fetchDocBase64 = async (docType: AssetDocumentType) => {
		if (!asset?.id) throw new Error("Hubo un error con el patrimonio");
		setDocLoading(docType);
		try {
			const res = await getAssetDocumentBase64(Number(asset.id), docType, companyCode);
			if (res.status || !res.data) throw new Error(res.message || "No se pudo obtener el documento");
			
			return res.data; 
		} finally {
			setDocLoading(null);
		}
	};

	const loadClients = async () => {
		if (!asset?.id || cliLoading) return;
		setCliLoading(true);
		try {
			const res = await getClientsByPatrimonyManagement(Number(asset.id), Number(companyCode));
			if (res.status || !res.data) throw new Error(res.message || "No se pudo obtener los clientes");
			setClients(res.data);
			setClientsLoaded(true);
		} finally {
			setCliLoading(false);
		}
	};

	const onPreviewClick = async (docType: AssetDocumentType) => {
		setLoader(true)
		const doc = await fetchDocBase64(docType);
		if (doc.contentType === "application/pdf") {
			console.log("BASE64 contentType: ", doc.contentType);
			console.log("BASE64 base64: ", doc.base64);
			handleOpenPreview(doc.base64, doc.contentType);
		} else {
			onDownloadClick(docType, doc.fileName, doc.base64, doc.contentType);
		}
	};

	const onDownloadClick = async (
		docType: AssetDocumentType,
		fileName?: string,
		base64?: string,
		contentType?: string
	) => {
		setLoader(true)
		let fileBase64 = base64;
		let ct = contentType;
		let fn = fileName;

		if (!fileBase64 || !ct || !fn) {
			const doc = await fetchDocBase64(docType);
			fileBase64 = doc.base64;
			ct = doc.contentType;
			fn = doc.fileName;
		}

		const link = document.createElement("a");
		link.href = `data:${ct};base64,${fileBase64}`;
		link.download = fn;
		document.body.appendChild(link);
		link.click();
		link.remove();
		setLoader(false)
	};

	const onOwnersAccordionChange = async () => {
		const next = !ownersOpen;
		setOwnersOpen(next);
		if (next && !clientsLoaded) await loadClients();
	};

	return (
		<>
		{filePreview.open && filePreview.fileUrl && (
			<FilePreview
				open={filePreview.open}
				fileUrl={filePreview.fileUrl}
				handleClose={handleClosePreview}
			/>
		)}
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className='flex flex-col gap-4 text-blue-400'>
				<h3 className='font-medium text-2xl lg:text-3xl mb-4'>Detalle</h3>
				<div className='flex flex-col gap-4'>
					<div className='flex items-center justify-between mb-3'>
						<span className='text-base sm:text-lg font-medium'>Estado</span>
						<CustomBadgeStatus status={asset?.status.trimEnd()} />
					</div>

					{assetDetails.map((item, index) => (
						<div
							className='flex items-center justify-between text-sm sm:text-base '
							key={index}>
							<span className='font-medium'>{item.label}</span>
							<span>{item.value}</span>
						</div>
					))}

					{getAssetDocuments(asset).length > 0 && (
						<div className="mt-6">
							<h3 className="text-blue-400 text-base font-bold mb-3">Documentos del Patrimonio</h3>
							<table className="w-full border-collapse text-sm">
								<thead className="bg-blue-100 text-blue-900">
									<tr>
										<th className="p-2 text-left">Tipo</th>
										<th className="p-2 text-center">Ver</th>
										<th className="p-2 text-center">Descargar</th>
									</tr>
								</thead>
								<tbody>
									{getAssetDocuments(asset).map((doc, index) => (
										<tr key={index} className="bg-blue-50 border-t border-blue-100">
											<td className="p-2">{doc.label}</td>
											<td className="p-2 text-center">
												<button
													onClick={() => onPreviewClick(doc.type)}
													disabled={docLoading === doc.label}
													title={docLoading === doc.label ? "Cargando..." : "Ver"}
												>
													<EyeIcon className="text-blue-400 w-5 h-5" />
												</button>
											</td>
											<td className="p-2 text-center">
												<a
													onClick={() => onDownloadClick(doc.type, doc.fileName)}
													aria-disabled={docLoading === doc.label}
													title={docLoading === doc.label ? "Cargando..." : "Descargar"}
													className="inline-block items-center justify-center p-2 w-10 h-10 cursor-pointer rounded bg-blue-200"
												>
													<DocumentDownloadIcon/>
												</a>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}

				</div>
				<Accordion expanded={ownersOpen} onChange={onOwnersAccordionChange} className="shadow-none mt-5">
					<AccordionSummary
					className="!bg-blue-300 flex items-center justify-between rounded-[10px] mt-3"
					expandIcon={<ArrowDownIcon sx={{ color: "#FFF", fontSize: "34px" }} />}
					sx={{ flexDirection: "row-reverse" }}
					>
						<div className="flex items-center justify-between w-full">
							<h3 className="text-white font-bold text-sm ml-2">Propietarios</h3>
							<div className="flex flex-col">
							<div className="flex justify-between items-center text-white">
								<span>total: {asset?.owners ?? 0}</span>
							</div>
							</div>
						</div>
					</AccordionSummary>

					<AccordionDetails sx={{ padding: 0 }}>
						{cliLoading ? (
							<div className="p-4 text-sm text-blue-700">Cargando propietarios…</div>
						) : clients.length === 0 ? (
							<div className="p-4 text-sm text-blue-700">Sin propietarios</div>
						) : (
							<table className="w-full border-collapse mt-2 text-sm">
							<thead className="bg-blue-100 text-blue-900">
								<tr>
								<th className="p-2 text-left">Código</th>
								<th className="p-2 text-left">Nombre</th>
								<th className="p-2 text-left">Porcentaje</th>
								<th className="p-2 text-left">Tipo Doc</th>
								<th className="p-2 text-left">N° Doc</th>
								</tr>
							</thead>
							<tbody>
								{clients.map((c, idx) => (
								<tr key={idx} className="bg-blue-50 border-t border-blue-100">
									<td className="p-2">{c.clientId}</td>
									<td className="p-2">{c.clientNombre}</td>
									<td className="p-2">{c.ownershipPercentage}</td>
									<td className="p-2">{c.tipDocumento}</td>
									<td className="p-2">{c.numDocumento}</td>
								</tr>
								))}
							</tbody>
							</table>
						)}
					</AccordionDetails>
          		</Accordion>
			</div>
		</CustomModal>
		</>
	);
};