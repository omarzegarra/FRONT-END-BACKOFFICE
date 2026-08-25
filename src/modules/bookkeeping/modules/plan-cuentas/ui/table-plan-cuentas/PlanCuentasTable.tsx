import { Box, IconButton, Skeleton, TableRow, Tooltip } from "@mui/material"
import { CustomTableBody } from "@ui/Atoms/Table/CustomTableBody"
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell"
import { CustomTableContainer } from "@ui/Atoms/Table/CustomTableContainer"
import { CustomTableHead } from "@ui/Atoms/Table/CustomTableHead"
import { TemplateReadySearch } from "modules/bookkeeping/components/TemplateReadySearch/TemplateReadySearch"
import { usePlanCuentasTable } from "./usePlanCuentasTable"
import { COLUMNS_PLAN_CUENTAS } from "../../const/columns.const"
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect"
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable"
import { IPlanCuentasItem } from "../../interface/planCuentas.interface"
import { ArrowDownIcon } from "@global/icons"
import { ArrowRightIcon } from "@global/icons/ArrowRightIcon"
import { Fragment, useEffect, useMemo, useState } from "react"
import { ModalDetalleCuenta } from "../modal-detalle-cuenta/ModalDetalleCuenta"
import { ModalEliminarCuenta } from "../modal-eliminar-cuenta/ModalEliminarCuenta"
import { ModalEditarCuenta } from "../modal-editar-cuenta/ModalEditarCuenta"
import { IconVer } from "@global/icons/IconVer"
import { IconEditar } from "@global/icons/IconEditar"
import { IconEliminar } from "@global/icons/IconEliminar"

interface PlanCuentaNode extends IPlanCuentasItem {
    rowKey: string;
    children: PlanCuentaNode[];
}

const HighlightText = ({ value, query }: { value: string; query?: string }) => {
    const text = String(value ?? "");
    const search = String(query ?? "").trim();

    if (!search) return <>{text}</>;

    const lowerText = text.toLowerCase();
    const lowerSearch = search.toLowerCase();
    const parts: { chunk: string; isMatch: boolean }[] = [];
    let cursor = 0;
    let matchIndex = lowerText.indexOf(lowerSearch);

    while (matchIndex !== -1) {
        if (matchIndex > cursor) {
            parts.push({ chunk: text.slice(cursor, matchIndex), isMatch: false });
        }
        parts.push({ chunk: text.slice(matchIndex, matchIndex + search.length), isMatch: true });
        cursor = matchIndex + search.length;
        matchIndex = lowerText.indexOf(lowerSearch, cursor);
    }
    if (cursor < text.length) {
        parts.push({ chunk: text.slice(cursor), isMatch: false });
    }

    return (
        <>
            {parts.map(({ chunk, isMatch }, index) =>
                isMatch ? (
                    <mark key={`${chunk}-${index}`} className="rounded bg-yellow-100 px-1">
                        {chunk}
                    </mark>
                ) : (
                    <span key={`${chunk}-${index}`}>{chunk}</span>
                )
            )}
        </>
    );
};

const computeNivel = (codigoCuenta: string): number => {
    const parts = codigoCuenta.split(".");
    const s3 = parts[2] ?? "00";
    const s4 = parts[3] ?? "00";
    const s5 = parts[4] ?? "00";
    const s6 = parts[5] ?? "00";

    if (Number(s6) !== 0) return 5;
    if (Number(s5) !== 0) return 4;
    if (Number(s4) !== 0) return 3;
    if (Number(s3) !== 0) return 2;
    return 1;
};

const getMoneda = (codigoCuenta: string): string => {
    const s3FirstDigit = codigoCuenta.split(".")[2]?.[0];
    if (s3FirstDigit === "1") return "SOLES";
    if (s3FirstDigit === "2") return "DOLARES";
    return "";
};

const buildTree = (items: IPlanCuentasItem[]) => {
     const roots: PlanCuentaNode[] = [];
     const stack: PlanCuentaNode[] = [];

     items.forEach((item, index) => {
         const node: PlanCuentaNode = {
             ...item,
             nivel: computeNivel(item.codigoCuenta),   // ← override del backend
             rowKey: `${item.codigoCuenta}-${index}`,
             children: []
         };

         while (stack.length > 0 && (stack[stack.length - 1].nivel ?? 0) >= (node.nivel ?? 0)) {
             stack.pop();
         }

         const parent = stack[stack.length - 1];

         if (parent) {
             parent.children.push(node);
         } else {
             roots.push(node);
         }

         stack.push(node);
     });

     return roots;
 };

const getExpandableKeys = (nodes: PlanCuentaNode[]): Record<string, boolean> => {
    return nodes.reduce<Record<string, boolean>>((acc, node) => {
        if (node.children.length > 0) {
            acc[node.rowKey] = true;
        }

        return {
            ...acc,
            ...getExpandableKeys(node.children)
        };
    }, {});
};

interface PlanCuentaRowsProps {
    rows: PlanCuentaNode[];
    searchTerm: string;
    expandedRows: Record<string, boolean>;
    toggleRow: (rowKey: string) => void;
    onOpenDetalle: (row: IPlanCuentasItem) => void;
    level?: number;
    onOpenEditar: (row: IPlanCuentasItem) => void;
    onOpenEliminar: (row: IPlanCuentasItem) => void;
}

const PlanCuentaRows = ({
    rows,
    searchTerm,
    expandedRows,
    toggleRow,
    onOpenDetalle,
    level = 0,
    onOpenEditar,
    onOpenEliminar
}: PlanCuentaRowsProps) => {
    return (
        <>
            {rows.map((row) => {
                const hasChildren = row.children.length > 0;
                const isExpanded = Boolean(expandedRows[row.rowKey]);
                // const isTitulo = String(row.tipo ?? "").toUpperCase().includes("T");
                const isTitulo = String(row.tipo ?? "").toUpperCase().startsWith("T");

                return (
                    <Fragment key={row.rowKey}>
                        <TableRow className={level > 0 ? "bg-[#FAFBFD]" : "bg-white"}>
                            <CustomTableCell align="left">
                                <div
                                    className="flex items-center gap-2"
                                    style={{ paddingLeft: `${level * 24}px` }}
                                >
                                    <span className="inline-flex h-8 w-8 items-center justify-center">
                                        {hasChildren && (
                                            <IconButton
                                                size="small"
                                                onClick={() => toggleRow(row.rowKey)}
                                            >
                                                {isExpanded ? (
                                                    <ArrowDownIcon sx={{ fontSize: "20px", color: "#0A3D8D" }} />
                                                ) : (
                                                    <ArrowRightIcon sx={{ fontSize: "20px" }} fill="#0A3D8D" />
                                                )}
                                            </IconButton>
                                        )}
                                    </span>

                                    <span className={isTitulo ? "font-semibold text-blue-300" : "font-normal"}>
                                        <HighlightText value={row.codigoCuenta} query={searchTerm} />
                                    </span>
                                </div>
                            </CustomTableCell>

                            <CustomTableCell align="left">
                                <span className={isTitulo ? "font-semibold text-blue-300" : "font-normal"}>
                                    <HighlightText value={row.nombre} query={searchTerm} />
                                </span>
                            </CustomTableCell>

                            <CustomTableCell align="center">
                                {row.tipo}
                            </CustomTableCell>

                            <CustomTableCell align="center">
                                {getMoneda(row.codigoCuenta)}
                            </CustomTableCell>

                            <CustomTableCell align="center">
                                <div className="flex items-center justify-center gap-2">
                                    <Tooltip title="Ver"><IconButton size="small" onClick={() => onOpenDetalle(row)}><IconVer /></IconButton></Tooltip>
                                    <Tooltip title="Editar"><IconButton size="small" onClick={() => onOpenEditar(row)}><IconEditar /></IconButton></Tooltip>
                                    <Tooltip title="Eliminar"><IconButton size="small" onClick={() => onOpenEliminar(row)}><IconEliminar /></IconButton></Tooltip>
                                    {/* <EyeFillIcon
                                        className="cursor-pointer"
                                        onClick={() => onOpenDetalle(row)}
                                    />
                                    <PencilEditIcon
                                        className="cursor-pointer"
                                        style={{ color: "#EAB308", width: "18px", height: "18px" }}
                                        onClick={() => onOpenEditar(row)}
                                    />
                                    <TrashIcon
                                        className="cursor-pointer"
                                        style={{ color: "#EF4444", width: "18px", height: "18px" }}
                                        onClick={() => onOpenEliminar(row)}
                                    /> */}
                                </div>
                            </CustomTableCell>
                        </TableRow>

                        {hasChildren && isExpanded && (
                            <PlanCuentaRows
                                rows={row.children}
                                searchTerm={searchTerm}
                                expandedRows={expandedRows}
                                toggleRow={toggleRow}
                                onOpenDetalle={onOpenDetalle}
                                level={level + 1}
                                onOpenEditar={onOpenEditar}
                                onOpenEliminar={onOpenEliminar}
                            />
                        )}
                    </Fragment>
                );
            })}
        </>
    );
};

export const PlanCuentasTable = () => {

    const {
        dataTable,
        isFetchingDataTable,
        totalElements,
        totalPages,
        page,
        size,
        setUrlParams,
        searchTerm,
        detalleCuenta,
        isDetalleOpen,
        isFetchingDetalle,
        handleOpenDetalle,
        handleCloseDetalle,
        cuentaParaAccion, 
        isEliminarOpen, 
        isEditarOpen,
        isEliminando, 
        isEditando, 
        eliminarCuenta, 
        editarCuenta,
        handleOpenEliminar, 
        handleCloseEliminar,
        handleOpenEditar, 
        handleCloseEditar,
    } = usePlanCuentasTable();

    const countVisibleRows = (
        nodes: PlanCuentaNode[],
        expandedRows: Record<string, boolean>
    ): number => {
        return nodes.reduce((total, node) => {
            const childrenCount = expandedRows[node.rowKey]
                ? countVisibleRows(node.children, expandedRows)
                : 0;

            return total + 1 + childrenCount;
        }, 0);
    };

    const treeData = useMemo(() => buildTree(dataTable), [dataTable]);
    const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

    useEffect(() => {
        if (searchTerm) {
            setExpandedRows(getExpandableKeys(treeData));
            return;
        }

        setExpandedRows({});
    }, [treeData, searchTerm]);

    const toggleRow = (rowKey: string) => {
        setExpandedRows((current) => ({
            ...current,
            [rowKey]: !current[rowKey]
        }));
    };

    const visibleRowsCount = useMemo(
        () => countVisibleRows(treeData, expandedRows),
        [treeData, expandedRows]
    );

    const visibleRows = useMemo(
        () => Array.from({ length: visibleRowsCount }),
        [visibleRowsCount]
    );

    return (
        <Box>
            { dataTable.length === 0 && !isFetchingDataTable? (
                <TemplateReadySearch
                    title="Empieza tu búsqueda"
                    desc="Usa los filtros y presiona buscar para ver el plan de cuentas"
                />
            ): (
                <>
                    { isFetchingDataTable? (
                        <Skeleton variant="rectangular" height="400px"/>
                    ): (
                        <CustomTableContainer data={visibleRows}>
                            <CustomTableHead className="[&_th]:sticky [&_th]:top-0 [&_th]:z-[2] [&_th]:bg-skyblue-800">
                                <TableRow>
                                    { COLUMNS_PLAN_CUENTAS.map((column) => (
                                        <CustomTableCell
                                            key={ column.key }
                                            align="center"
                                            width="200px"
                                        >
                                            { column.label }
                                        </CustomTableCell>
                                    ))}
                                </TableRow>
                            </CustomTableHead>

                            <CustomTableBody>
                                <PlanCuentaRows
                                    rows={treeData}
                                    searchTerm={searchTerm}
                                    expandedRows={expandedRows}
                                    toggleRow={toggleRow}
                                    onOpenDetalle={handleOpenDetalle}
                                    onOpenEditar={handleOpenEditar}
                                    onOpenEliminar={handleOpenEliminar}
                                />
                            </CustomTableBody>
                        </CustomTableContainer>
                    )}

                    <div className="mt-[25px] mb-3 flex justify-between">
                        {isFetchingDataTable ? (
                            <Skeleton variant="rectangular" width="400px" height={48} />
                        ) : (
                            <TotalElementSelect
                                totalElement={totalElements}
                                setUrlParams={setUrlParams}
                                lastOpntion={totalElements}
                                size={size}
                            />
                        )}

                        {isFetchingDataTable ? (
                            <Skeleton variant="rectangular" width="400px" height={48} />
                        ) : (
                            <PaginationTable
                                totalPages={totalPages}
                                setUrlParams={setUrlParams}
                                pageParams={page}
                            />
                        )}
                    </div>
                </>
            )}
            <ModalDetalleCuenta
                open={ isDetalleOpen || isFetchingDetalle }
                onClose={ handleCloseDetalle }
                data={ detalleCuenta }
                loading={ isFetchingDetalle }
            />

            <ModalEliminarCuenta
                open={isEliminarOpen}
                onClose={handleCloseEliminar}
                cuenta={cuentaParaAccion}
                onConfirm={() => eliminarCuenta()}
                isLoading={isEliminando}
            />

            <ModalEditarCuenta
                open={isEditarOpen}
                onClose={handleCloseEditar}
                cuenta={cuentaParaAccion}
                onConfirm={(desc) => editarCuenta(desc)}
                isLoading={isEditando}
            />
        </Box>
    );
};