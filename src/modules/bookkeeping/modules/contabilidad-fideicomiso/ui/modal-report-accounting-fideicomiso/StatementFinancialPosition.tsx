import { Collapse, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";

interface FormValues {
    fileDate: string | null;
    comparisonDate: string | null;
    notas: Record<string, string>;
}

interface Props {
    fecha: string | null;
    fechaComparacion: string | null;
    onFechaChange: (value: string | null) => void;
    onFechaComparacionChange: (value: string | null) => void;
}

export const StatementFinancialPosition = ({
    fecha,
    fechaComparacion,
    onFechaChange,
    onFechaComparacionChange,
}: Props) => {

    const { control, handleSubmit, setValue, watch } = useForm<FormValues>({
        defaultValues: {
            fileDate: null,
            comparisonDate: null,
            notas: {}
        },
    });

    const fileDateValue = watch("fileDate");
    const comparisonDateValue = watch("comparisonDate");

    useEffect(() => {
        onFechaChange(fileDateValue ?? null);
    }, [fileDateValue]);

    useEffect(() => {
        onFechaComparacionChange(comparisonDateValue ?? null);
    }, [comparisonDateValue]);

    // Sync external changes back to form if needed
    useEffect(() => {
        if (fecha !== fileDateValue) setValue("fileDate", fecha);
    }, [fecha]);

    useEffect(() => {
        if (fechaComparacion !== comparisonDateValue) setValue("comparisonDate", fechaComparacion);
    }, [fechaComparacion]);

    const MAIN_DETAILS_COLUMNS = [
        { key: 'id', label: 'ID' },
        { key: 'descripcion', label: 'Descripción' },
        { key: 'nota', label: 'Nota' }
    ];

    const CLIENT_TABLE_MOCKS = [
        { id: "Activo", descripcion: "Efectivo y equivalentes de efectivo" },
        { id: "1002", descripcion: "Valores negociables" },
        { id: "1003", descripcion: "Cuentas por cobrar" },
        { id: "1004", descripcion: "Activos en titulización, neto" },
        { id: "1005", descripcion: "Gastos pagados por anticipado" },
        { id: "1006", descripcion: "Activos en titulización, neto." },
        { id: "1007", descripcion: "Inversiones en Valores." },
        { id: "1008", descripcion: "Cuentas por cobrar." },
        { id: "101", descripcion: "Registro de valores y bienes entregados en garantía" },
        { id: "102", descripcion: "Valores y bienes entregados en custodia" },
        { id: "103", descripcion: "Registro de garantías recibidas" },
        { id: "104", descripcion: "Créditos a favor no utilizados" },
        { id: "1501", descripcion: "Sobregiros y pagarés bancarios" },
        { id: "1502", descripcion: "Cuentas por pagar" },
        { id: "1503", descripcion: "Parte corriente de obligaciones por titulización" },
        { id: "1504", descripcion: "Otras cuentas por pagar" },
        { id: "1505", descripcion: "Obligaciones por titulización" },
        { id: "1506", descripcion: "Ganancias diferidas" },
        { id: "1508", descripcion: "Título de participación" },
        { id: "1509", descripcion: "Aportes adicionales" },
        { id: "1510", descripcion: "Reservas" },
        { id: "1511", descripcion: "Resultados acumulados" },
        { id: "1512", descripcion: "Resultados del Ejercicio" },
        { id: "501", descripcion: "Control de valores y bienes entregados en garantía" },
        { id: "502", descripcion: "Control de valores y bienes entregados en custodia" },
        { id: "503", descripcion: "Responsabilidad de garantías recibidas" },
        { id: "504", descripcion: "Control de créditos a favor no utilizados" },
        { id: "1507", descripcion: "Contingencias" }
    ];

    const [open, setOpen] = useState(false);

    const onSubmit = () => {
        setOpen((prev) => !prev);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-11">
                <CustomDatePicker
                    name="fileDate"
                    label="Fecha:"
                    width="100%"
                    control={control}
                />
                <CustomDatePicker
                    name="comparisonDate"
                    label="Fecha de comparación:"
                    width="100%"
                    control={control}
                />
            </div>

            <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded"
            >
                {open ? "Ocultar Notas" : "Mostrar Notas"}
            </button>

            <Collapse in={open} timeout="auto" unmountOnExit>
                <div className="p-4">
                    <TableContainer
                        sx={{
                            paddingBottom: '20px',
                            overflowX: 'auto',
                            '&::-webkit-scrollbar': { height: '18px' },
                            '&::-webkit-scrollbar-track': {
                                background: '#74C947',
                                borderRadius: '10px',
                                height: '18px',
                            },
                            '&::-webkit-scrollbar-thumb': {
                                background: '#FFFFFF',
                                borderRadius: '20px',
                                border: '2px solid transparent',
                                backgroundClip: 'content-box',
                            },
                        }}>
                        <Table>
                            <TableHead>
                                <TableRow className='bg-[#EBF7FF]'>
                                    {MAIN_DETAILS_COLUMNS.map((column) => (
                                        <TableCell
                                            key={column.key}
                                            align='center'
                                            className='text-sm sm:text-base font-medium'>
                                            {column.label}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {CLIENT_TABLE_MOCKS.map((row) => (
                                    <TableRow key={row.id}>
                                        <TableCell align='center'>{row.id}</TableCell>
                                        <TableCell align='center'>{row.descripcion}</TableCell>
                                        <TableCell align='center'>
                                            <CustomInput
                                                name={`notas.${row.id}`}
                                                control={control}
                                                width="100%"
                                                placeholder=""
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </Collapse>
        </form>
    );
};
