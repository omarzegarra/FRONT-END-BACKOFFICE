import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { getObligaciones, getObligacionesByCodemp } from "../../services/obligaciones.service";
import { useState, useMemo, useEffect } from "react";
import { useObligacionesParamsStore } from "../../store/useObligacionesParams";
import { useQuery } from '@tanstack/react-query';
import { useModal } from "@global/hooks/useModal";

export const useObligacionesTable = () => {

    const modalDetails = useModal();
    const urlParams = useObligacionesParamsStore((state) => state.urlParams);
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const bodyRequest = useObligacionesParamsStore((state) => state.bodyRequest);
    const setUrlParams = useObligacionesParamsStore((state) => state.setUrlParams);

    const modalMethodsDetails = useModal();
    const [currentItem, setCurrentItem] = useState<any>(null);

    const fetchAllObligaciones = async (page: number, size: number) => {
        const raw = await getObligaciones({ page, size });
        return raw;
    };

    const fetchObligacionesByCompany = async (page: number, size: number, codemp: string) => {
        const raw = await getObligacionesByCodemp({ page, size }, codemp);
        return raw;
    };

    // Static mock data to avoid infinite loop
    const dataTable = useMemo(() => [
        {
            id: "1",
            codigo: "OBL001",
            descripcion: "Pago de impuesto a la renta 2024",
            estado: "PENDIENTE",
            tipoObligacion: "TRIBUTARIA",
            fechaVencimiento: "2024-12-31",
            monto: 15000.50,
            moneda: "PEN"
        },
        {
            id: "2", 
            codigo: "OBL002",
            descripcion: "Pago de CTS empleados",
            estado: "VENCIDA",
            tipoObligacion: "LABORAL",
            fechaVencimiento: "2024-11-15",
            monto: 8500.75,
            moneda: "PEN"
        },
        {
            id: "3",
            codigo: "OBL003", 
            descripcion: "Factura proveedor ABC",
            estado: "PAGADA",
            tipoObligacion: "COMERCIAL",
            fechaVencimiento: "2024-10-20",
            monto: 3200.00,
            moneda: "USD"
        }
    ], []);

    const isFetchingDataTable = false;

    // Set pagination values only once
    useEffect(() => {
        setTotalElements(dataTable.length);
        setTotalPages(Math.ceil(dataTable.length / (urlParams.size || 10)));
    }, [dataTable.length, urlParams.size]);

    const {
        parentRef,
        virtualizer
    } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 50,
    });

    const handleViewDetails = (item: any) => {
        setCurrentItem(item);
        modalMethodsDetails.openModal();
    };

    return {
        parentRef,
        virtualizer,
        dataTable,
        isFetchingDataTable,
        setUrlParams,
        totalElements,
        totalPages,
        page: urlParams.page,
        size: urlParams.size,
        modalDetails: modalMethodsDetails,
        currentItem,
        handleViewDetails
    };
};