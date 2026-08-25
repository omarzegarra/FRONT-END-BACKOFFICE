import { Collapse, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomCheckbox } from "@ui/Atoms/CustomCheckbox/CustomCheckbox";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { ErData } from "./useModalReportAccountingFideicomiso";

interface ErFormValues {
    trimestreInicial: string | null;
    trimestreComparacion: string | null;
    inicioAcumulado: string | null;
    acumuladoComparativo: string | null;
    notas: Record<string, string>;
}

interface Props {
    onErDataChange: (data: ErData | null) => void;
}

const getQuarterBounds = (monthYear: string | null) => {
    if (!monthYear) return null;
    const parts = monthYear.split('/');
    if (parts.length !== 2) return null;
    const month = parseInt(parts[0], 10);
    const year = parseInt(parts[1], 10);
    if (isNaN(month) || isNaN(year)) return null;
    const qStart = Math.floor((month - 1) / 3) * 3 + 1;
    const qEnd = qStart + 2;
    const lastDay = new Date(year, qEnd, 0).getDate();
    return {
        start: `${year}-${String(qStart).padStart(2, '0')}-01`,
        end: `${year}-${String(qEnd).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`
    };
};

const getYearBounds = (year: string | null) => {
    if (!year || isNaN(Number(year))) return null;
    return { start: `${year}-01-01`, end: `${year}-12-31` };
};

export const StatementIncome = ({ onErDataChange }: Props) => {

    const { control, handleSubmit, watch } = useForm<ErFormValues>({
        defaultValues: {
            trimestreInicial: null,
            trimestreComparacion: null,
            inicioAcumulado: null,
            acumuladoComparativo: null,
            notas: {}
        },
    });

    const [open, setOpen] = useState(false);
    const [mensual, setMensual] = useState(false);

    const trimestreInicial = watch("trimestreInicial");
    const trimestreComparacion = watch("trimestreComparacion");
    const inicioAcumulado = watch("inicioAcumulado");
    const acumuladoComparativo = watch("acumuladoComparativo");

    useEffect(() => {
        const q = getQuarterBounds(trimestreInicial);
        const qC = getQuarterBounds(trimestreComparacion);
        const acu = getYearBounds(inicioAcumulado);
        const acuC = getYearBounds(acumuladoComparativo);

        if (q && qC && acu && acuC) {
            onErDataChange({
                triIni: q.start,
                triFin: q.end,
                triIniC: qC.start,
                triFinC: qC.end,
                iniAcu: acu.start,
                finAcu: acu.end,
                iniAcuC: acuC.start,
                finAcuC: acuC.end,
                mensual,
            });
        } else {
            onErDataChange(null);
        }
    }, [trimestreInicial, trimestreComparacion, inicioAcumulado, acumuladoComparativo, mensual]);

    const MAIN_DETAILS_COLUMNS = [
        { key: 'id', label: 'ID' },
        { key: 'descripcion', label: 'Descripción' },
        { key: 'nota', label: 'Nota' }
    ];

    const CLIENT_TABLE_MOCKS = [
        { id: "2001", descripcion: "Intereses ganados" },
        { id: "2002", descripcion: "Alquileres ganados" },
        { id: "2003", descripcion: "Venta de activos en titulizados" },
        { id: "2004", descripcion: "Otros ingresos operacionales" },
        { id: "2005", descripcion: "Costo de servicio" },
        { id: "2006", descripcion: "Intereses de obligaciones emitidas por titulización" },
        { id: "2007", descripcion: "Costo neto de venta de activos titulizados" },
        { id: "2008", descripcion: "Otros costos operacionales" },
        { id: "2009", descripcion: "Ingresos financieros" },
        { id: "2010", descripcion: "Gastos financieros" },
        { id: "2011", descripcion: "Venta de valores" },
        { id: "2012", descripcion: "Costo neto de venta de valores" },
        { id: "2013", descripcion: "Otros ingresos (gastos)" },
        { id: "2014", descripcion: "Resultado por exposición a la inflación" },
        { id: "2015", descripcion: "Diferencia en Cambio (Neto)" },
        { id: "2016", descripcion: "Impuesto a la renta" },
        { id: "2017", descripcion: "Impuesto a la Renta Diferido" },
        { id: "2018", descripcion: "Ingresos extraordinarios" },
        { id: "2019", descripcion: "Gastos extraordinarios" },
    ];

    return (
        <form onSubmit={handleSubmit(() => setOpen(prev => !prev))} className="flex flex-col gap-4">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-11">

                <CustomDatePicker
                    name="trimestreInicial"
                    label="Trimestre Inicial:"
                    width="100%"
                    view="monthYear"
                    control={control}
                />

                <CustomDatePicker
                    name="trimestreComparacion"
                    label="Trimestre de Comparación:"
                    width="100%"
                    view="monthYear"
                    control={control}
                />

                <CustomDatePicker
                    name="inicioAcumulado"
                    label="Inicio Acumulado:"
                    width="100%"
                    view="year"
                    control={control}
                />

                <CustomDatePicker
                    name="acumuladoComparativo"
                    label="Acumulado Comparativo:"
                    width="100%"
                    view="year"
                    control={control}
                />

            </div>

            <div className="flex items-center gap-2">
                <CustomCheckbox
                    checked={mensual}
                    onChange={() => setMensual(prev => !prev)}
                />
                <span className="text-sm text-blue-400 font-medium">Mensual</span>
            </div>

            <CustomButton
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded"
            >
                {open ? "Ocultar Notas" : "Mostrar Notas"}
            </CustomButton>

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
