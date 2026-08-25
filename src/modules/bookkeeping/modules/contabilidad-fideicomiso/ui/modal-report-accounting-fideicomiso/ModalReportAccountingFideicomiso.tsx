'use client';
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomModal } from "@ui/CustomModal/CustomModal";
import { ITypePatrimonies } from "modules/asset-management/modules/active-type/interface/type-patrimonies.interface";
import { useModalReportAccountingFideicomiso } from "./useModalReportAccountingFideicomiso";
import { Tab, Tabs } from "@mui/material";
import { useEffect, useState } from "react";
import { cn } from "@global/utils/mergeClasses";
import { useWatch } from "react-hook-form";
import { StatementFinancialPosition } from "./StatementFinancialPosition";
import { StatementIncome } from "./StatementIncome";
import { IAccountingFideicomisoItem } from "../../interface/accounting-fideicomiso.interface";

interface Props {
    open: boolean;
    onClose: () => void;
    data?: IAccountingFideicomisoItem;
    onEdit?: (data: ITypePatrimonies) => void;
    className?: string;
}

export const ModalReportAccountingFideicomiso = ({
    open,
    onClose,
    data,
}: Props) => {

    const TABS = [
        'ESF - Estado de situación financiera',
        'ER - Estado de resultados',
        'CAL - Cálculo tributario',
        'IG - Ingresos y gastos'
    ];

    const [value, setValue] = useState(0);
    const {
        control,
        companiesList,
        fecha,
        setFecha,
        fechaComparacion,
        setFechaComparacion,
        erData,
        setErData,
        handleGenerarPdf,
        handleGenerarExcel,
    } = useModalReportAccountingFideicomiso();

    const selectedCompany = useWatch({ control, name: "value" });

    useEffect(() => {
        if (selectedCompany && selectedCompany !== "0") {
            setValue(Number(selectedCompany) - 1);
        }
    }, [selectedCompany]);

    // tipo activo: si se seleccionó un tipo específico usa ese, si es "Todos" usa el tab activo
    const tipoActual = selectedCompany !== "0" ? (selectedCompany ?? "1") : String(value + 1);

    const canGenerate =
        tipoActual === "1" ? Boolean(fecha && fechaComparacion) :
        tipoActual === "2" ? Boolean(erData) :
        false;

    const handleTabChange = (newValue: number) => {
        setValue(newValue);
    };

    const getStep = () => {
        switch (value) {
            case 0:
                return (
                    <StatementFinancialPosition
                        fecha={fecha}
                        fechaComparacion={fechaComparacion}
                        onFechaChange={setFecha}
                        onFechaComparacionChange={setFechaComparacion}
                    />
                );
            case 1:
                return (
                    <StatementIncome
                        onErDataChange={setErData}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <CustomModal
            className="!p-8 lg:max-h-none"
            width="1000px"
            open={open}
            onClose={onClose}>
            <div className="flex flex-col gap-4 overflow-y-auto px-12 pt-12 pb-12 pr-12 max-h-[calc(100vh-64px)]">
                <h3 className='font-medium text-xl lg:text-3xl'>Generar reportes contables</h3>
                <div className="grid grid-cols-4 gap-4 w-full">
                    <div className="col-span-2">
                        <CustomSelectForms
                            name='value'
                            control={control}
                            options={companiesList}
                            label='Seleccione el tipo:'
                            width='100%'
                            containerClassName="w-full"
                        />
                    </div>

                    <div className="col-span-1">
                        <button
                            className='btn-success px-4 !h-12 rounded w-full disabled:opacity-40 disabled:cursor-not-allowed'
                            disabled={!canGenerate}
                            onClick={() => data?.libreria && handleGenerarExcel(data.libreria, tipoActual)}
                        >
                            Generar Excel
                        </button>
                    </div>

                    <div className="col-span-1">
                        <button
                            className='btn-danger px-4 !h-12 rounded w-full disabled:opacity-40 disabled:cursor-not-allowed'
                            disabled={!canGenerate}
                            onClick={() => data?.libreria && handleGenerarPdf(data.libreria, tipoActual)}
                        >
                            Generar PDF
                        </button>
                    </div>
                </div>

                <Tabs
                    value={value}
                    onChange={(_, newValue) => handleTabChange(newValue)}
                    className="w-full bg-[#E8E9EF] rounded-full px-2"
                    variant="scrollable"
                    scrollButtons="auto"
                    TabIndicatorProps={{ style: { display: "none" } }}
                    sx={{ minHeight: 64 }}
                >
                    {TABS.map((label, originalIndex) => {
                        if (selectedCompany === "0" || Number(selectedCompany) - 1 === originalIndex) {
                            return (
                                <Tab
                                    key={label}
                                    label={label}
                                    value={originalIndex}
                                    sx={{ minHeight: 64 }}
                                    className={cn(
                                        "text-sm sm:text-base transition-colors text-blue-600",
                                        value === originalIndex ? "bg-white" : "bg-transparent"
                                    )}
                                />
                            );
                        }
                        return null;
                    })}
                </Tabs>

                <div className="w-full text-blue-400">{getStep()}</div>
            </div>
        </CustomModal>
    );
};
