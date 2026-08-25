'use client';

import { useCallback, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ContainerAccounting } from 'modules/accounting/components/ContainerAccounting';
import { PurchaseRegisterForm } from './PurchaseRegisterForm';
import { SelectStepAccountingProvider } from 'modules/accounting/providers/SelectStepAccountingProvider';
import { PurchaseUpload } from './PurchaseUpload';
import { useFacturasSire } from '../hooks/useFacturasSire';
import { FacturasSireSection } from './FacturasSireSection';
import { PeriodoDescargaTable } from './PeriodoDescargaTable';
import { getPeriodoDescarga } from 'modules/accounting/services/purchase.service';
import { useCompanyPermission } from 'modules/values/hooks/useCompanyPermission';

export const ContainerPurchaseRegister = () => {
	const facturasSire = useFacturasSire();
	const { rawCompanies } = useCompanyPermission('values');

	const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);

	const handleCompanyChange = useCallback((companies: string[]) => {
		setSelectedCompanies(companies);
	}, []);

	const rucMap = useMemo(() => {
		const map = new Map<string, string>();
		rawCompanies.forEach((c) => map.set(String(c.codemp), String(c.ruc)));
		return map;
	}, [rawCompanies]);

	const { data: periodoDescargaData, isFetching: isFetchingPeriodo } = useQuery({
		queryKey: ['periodo-descarga', selectedCompanies],
		queryFn: () => getPeriodoDescarga(selectedCompanies),
		enabled: selectedCompanies.length > 0,
		staleTime: 0,
	});

	const periodoDescargaItems = useMemo(() => {
		if (!periodoDescargaData?.data) return [];
		return periodoDescargaData.data.map((item) => ({
			...item,
			ruc: rucMap.get(String(item.codemp)) || String(item.codemp),
		}));
	}, [periodoDescargaData, rucMap]);

	return (
		<SelectStepAccountingProvider>
			<PeriodoDescargaTable
				items={periodoDescargaItems}
				isLoading={isFetchingPeriodo && selectedCompanies.length > 0}
				selectedCount={selectedCompanies.length}
			/>
			<ContainerAccounting
				titleFirst='Registro de Compras'
				titleSecond='Generar Registro de Compras'>
				<PurchaseRegisterForm
					onOpenFacturasSire={facturasSire.openModal}
					onCompanyChange={handleCompanyChange}
					onFilterChange={facturasSire.closeModal}
				/>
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
					isPendingFetch={facturasSire.isPendingFetch}
				/>
			)}
		</SelectStepAccountingProvider>
	);
};
