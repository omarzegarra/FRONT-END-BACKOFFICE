'use client';

import { ContainerAccounting } from 'modules/accounting/components/ContainerAccounting';
import { SelectStepAccountingProvider } from 'modules/accounting/providers/SelectStepAccountingProvider';
import { PurchaseRegisterForm } from '../../purchase-register/components/PurchaseRegisterForm';
import { PurchaseUpload } from '../../purchase-register/components/PurchaseUpload';
import { useFacturasSire } from '../../purchase-register/hooks/useFacturasSire';
import { FacturasSireSection } from '../../purchase-register/components/FacturasSireSection';

export const ContainerPurchaseRegister = () => {
	const facturasSire = useFacturasSire();

	return (
		<SelectStepAccountingProvider>
			<ContainerAccounting
				titleFirst='Reporte Sire'
				titleSecond='Generar Registro de Compras'>
				<PurchaseRegisterForm onOpenFacturasSire={facturasSire.openModal} onCompanyChange={() => {}} />
				<PurchaseUpload />
			</ContainerAccounting>

			{facturasSire.open && (
				<FacturasSireSection
					facturas={facturasSire.facturas}
					totalFiltered={facturasSire.totalFiltered}
					totalFacturas={facturasSire.totalFacturas}
					currentPage={facturasSire.currentPage}
					totalPages={facturasSire.totalPages}
					pageSize={facturasSire.pageSize}
					goToPage={facturasSire.goToPage}
					hasSelection={facturasSire.hasSelection}
					allSelected={facturasSire.allSelected}
					pageSelected={facturasSire.pageSelected}
					isPendingAction={facturasSire.isPendingAction}
					isPendingFetch={facturasSire.isPendingFetch}
					filters={facturasSire.filters}
					setFilter={facturasSire.setFilter}
					clearFilters={facturasSire.clearFilters}
					isFacturaSelected={facturasSire.isFacturaSelected}
					toggleSelectAll={facturasSire.toggleSelectAll}
					toggleSelectPage={facturasSire.toggleSelectPage}
					toggleFactura={facturasSire.toggleFactura}
					selectedCount={facturasSire.selectedFacturas.length}
					onDescargarXml={facturasSire.onDescargarXml}
					onDescargarCdr={facturasSire.onDescargarCdr}
					onDescargarPdf={facturasSire.onDescargarPdf}
					onDescargarDetraccion={facturasSire.onDescargarDetraccion}
					isDetraccionBlocked={facturasSire.isDetraccionBlocked}
					onGenerarReporte={facturasSire.onGenerarReporte}
					onClose={facturasSire.closeModal}
				/>
			)}
		</SelectStepAccountingProvider>
	);
};
