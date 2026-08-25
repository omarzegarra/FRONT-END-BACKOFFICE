import { useModal } from "@global/hooks/useModal";
import { CustomTableCell } from "@ui/Atoms/Table/CustomTableCell";
import { OrdersFormat } from "../../interfaces/get-order-viewer.interface";
import { BadgeOrderViewerStatus } from "./BadgeOrderViewerStatus/BadgeOrderViewerStatus";
import { ModalObservation } from "./ModalObservation/ModalObservation";
import { resolveCurrencySymbol } from "../../adapter/format-order-viewer.adapter";

/**
 * Caracteres de observacion que entran en la celda. Pasado ese largo se recorta y se
 * ofrece "Ver más": la columna mide 200px y el texto completo estiraba la fila entera.
 */
const OBSERVATION_PREVIEW_LENGTH = 60;

interface IRowOrderViewerProps {
  item: OrdersFormat;
}

export const RowOrderViewer = ({ item }: IRowOrderViewerProps) => {
  const observationModal = useModal();
  const isCompra = item.side === 'C';
  const estadoTradeDesc = item.tradeStatusDescription?.trim() || item.tradeStatus;

  // La fila llego por WebSocket y aun le faltan las columnas que solo trae el REST:
  // se marcan con un guion para que se lea "todavia no llego" y no "no tiene valor".
  const pendingPlaceholder = item.isIncomplete ? '—' : '';
  const fill = (value?: string) => (value?.trim() ? value : pendingPlaceholder);

  const averagePriceNumber = Number(item.averagePrice);
  const hasAveragePrice = Boolean(item.averagePrice?.trim()) && Number.isFinite(averagePriceNumber);
  const currencySymbol = resolveCurrencySymbol(item.currency);
  const formattedAveragePrice = hasAveragePrice
    ? [
      currencySymbol,
      // Hasta 3 decimales y sin ceros de relleno: `4.650` se ve `4.65` y `145.000` se ve `145`.
      averagePriceNumber.toLocaleString('es-PE', { minimumFractionDigits: 0, maximumFractionDigits: 3 }),
    ]
      .filter(Boolean)
      .join(' ')
    : fill(item.averagePrice);

  const observation = item.notes?.trim() ?? '';
  const isObservationTruncated = observation.length > OBSERVATION_PREVIEW_LENGTH;

  return (
    <>
      <CustomTableCell align="center">
        {item.orderNumber}
      </CustomTableCell>
      <CustomTableCell align="center">
        <div className="flex items-center justify-center">
          <BadgeOrderViewerStatus tradeStatus={estadoTradeDesc} />
        </div>
      </CustomTableCell>
      <CustomTableCell
        align="center"
      >
        <div className="flex items-center justify-center">
          <span className="text-sm">{fill(item.executedQuantity)}</span>
        </div>
      </CustomTableCell>
      <CustomTableCell align="center">
        {formattedAveragePrice}
      </CustomTableCell>
      <CustomTableCell align="center">
        {fill(item.csol93)}
      </CustomTableCell>
      <CustomTableCell align="center">
        {fill(item.clientCode)}
      </CustomTableCell>
      <CustomTableCell align="center">
        {item.emissionDate || item.emissionTime ? (
          <div className="flex flex-col items-center leading-tight">
            <span>{item.emissionDate}</span>
            {item.emissionTime && (
              <span className="text-xs text-gray-500">{item.emissionTime}</span>
            )}
          </div>
        ) : (
          pendingPlaceholder
        )}
      </CustomTableCell>
      <CustomTableCell align="center">
        {fill(item.expirationDate)}
      </CustomTableCell>
      <CustomTableCell align="center">
        {fill(item.marketDescription)}
      </CustomTableCell>
      <CustomTableCell align="center">
        {item.operation?.trim() ? (
          <span className="text-sm">
            <strong style={{ color: isCompra ? '#12AC59' : '#D32F2F' }}>
              {isCompra ? 'C' : 'V'}
            </strong>
            {` ${item.operation.replace(/^[CV]\s*/, '')}`}
          </span>
        ) : (
          pendingPlaceholder
        )}
      </CustomTableCell>
      <CustomTableCell align="center">
        {fill(item.user)}
      </CustomTableCell>
      <CustomTableCell align="center">
        {fill(item.employee)}
      </CustomTableCell>
      <CustomTableCell align="center">
        {observation ? (
          <>
            <span className="text-sm break-words">
              {isObservationTruncated
                ? `${observation.slice(0, OBSERVATION_PREVIEW_LENGTH)}...`
                : observation}
            </span>
            {isObservationTruncated && (
              <button
                type="button"
                onClick={observationModal.openModal}
                className="ml-1 text-sm text-[#1164E7] underline hover:opacity-80"
              >
                Ver más
              </button>
            )}
            {observationModal.open && (
              <ModalObservation
                open={observationModal.open}
                onClose={observationModal.closeModal}
                observation={observation}
                orderNumber={item.orderNumber}
              />
            )}
          </>
        ) : (
          pendingPlaceholder
        )}
      </CustomTableCell>
    </>
  );
};
