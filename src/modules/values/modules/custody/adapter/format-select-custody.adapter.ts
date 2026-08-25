import { createSelectAdapter } from "@global/adapters/create-select-adapter";

export const formatSelectCompanyAdapter2 = createSelectAdapter('nomemp', 'codemp');

export const formatSelectCompanyAdapter = createSelectAdapter('nomemp', 'libreria');

export const formatSelectCustomerAdapter = createSelectAdapter('nombreCliente', 'codCliente');

export const formatGetRequiredAdapter = createSelectAdapter('obligado', 'codObligado');

export const formatTipoInstrumentoAdapter = createSelectAdapter('descripcionLarga', 'codigoTabla');