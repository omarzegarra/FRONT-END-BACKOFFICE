import httpClient from "@global/providers/HttpProvider/http.service"
import { BancoResponse, CategoriaResponse, EntidadPagoResponse, InstruccionResponse, ReglaCuentaResponse, TipoCuentaResponse, TipoDocumentoResponse, UsuarioResponse } from "../interfaces/tesoreria.interface";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL + "st-backoffice/extranet"
const TESORERIA_BASE_URL = `${BASE_URL}/tesoreria`
//const BASE_URL = "http://localhost:8092/st-backoffice/extranet"

const parseNumber = (value: any) =>
  Number(String(value ?? "").replace(/,/g, "")) || 0

const getMonedaId = (moneda?: string) =>
  moneda === "SOL"
    ? 1
    : moneda === "USD"
      ? 2
      : null

const calcularMontoDestinoEntreCuentas = (form: any) => {
  const transferencia = form.transferenciaEntreCuentas
  const monedaOrigen = transferencia?.monedaOrigen
  const monedaDestino = transferencia?.monedaDestino
  const monto = parseNumber(transferencia?.monto)
  const tipoCambio = parseNumber(transferencia?.tipoCambio)

  if (!monedaOrigen || !monedaDestino || monedaOrigen === monedaDestino) {
    return monto
  }

  if (monedaOrigen === "USD" && monedaDestino === "SOL") {
    return monto * tipoCambio
  }

  if (monedaOrigen === "SOL" && monedaDestino === "USD") {
    return tipoCambio > 0 ? monto / tipoCambio : 0
  }

  return monto * tipoCambio
}

const optionValue = (value: any) =>
  value?.value ?? value ?? null

const optionLabel = (value: any) =>
  value?.label ?? value ?? null

const firstValue = (...values: any[]) =>
  values.find((value) => value !== undefined && value !== null && String(value).trim() !== "") ?? null

export const listarBancos = async (): Promise<BancoResponse[]> => {

  const res = await httpClient<{ status: boolean; data: BancoResponse[] }>(
    "/bancos",
    {
      method: "get",
      baseURL: BASE_URL
    }
  )

  return res.data
}

export const listarTiposCuenta = async (): Promise<TipoCuentaResponse[]> => {

  const res = await httpClient<{ status: boolean; data: TipoCuentaResponse[] }>(
    "/tipos-cuenta",
    {
      method: "get",
      baseURL: BASE_URL
    }
  )

  return res.data
}

export const obtenerReglaCuenta = async (
  entidadFinancieraId: number,
  tipoCuentaCodigo: string
): Promise<ReglaCuentaResponse> => {

  const res = await httpClient<{ status: boolean; data: ReglaCuentaResponse }>(
    `/regla-cuenta?entidadFinancieraId=${entidadFinancieraId}&tipoCuentaCodigo=${tipoCuentaCodigo}`,
    {
      method: "get",
      baseURL: BASE_URL
    }
  )

  return res.data
}

export const listarTiposDocumento = async (): Promise<TipoDocumentoResponse[]> => {

  const res = await httpClient<{ status: boolean; data: TipoDocumentoResponse[] }>(
    "/tipos-documento",
    {
      method: "get",
      baseURL: BASE_URL
    }
  )

  return res.data
}

export const listarCategorias = async (): Promise<CategoriaResponse[]> => {

  const res = await httpClient<{ status: boolean; data: CategoriaResponse[] }>(
    "/categorias?tipoPagoId=1",
    {
      method: "get",
      baseURL: BASE_URL
    }
  )

  return res.data
}

export const listarEntidades = async (
  tipoPagoId: number,
  categoriaId?: number
): Promise<EntidadPagoResponse[]> => {

  let url = `/entidades-pago/list?tipoPagoId=${tipoPagoId}`

  if (categoriaId) {
    url += `&categoriaId=${categoriaId}`
  }

  const res = await httpClient<{ status: boolean; data: EntidadPagoResponse[] }>(
    url,
    {
      method: "get",
      baseURL: BASE_URL
    }
  )

  return res.data
}

export const registrarInstruccionTesoreria = async (form: any, tipo: string, userCode: string) => {

  const formData = new FormData()

  const cuenta = form.cuentaCargo?.cuenta
  const patrimonio = form.cuentaCargo?.patrimonio

  const data: any = {
    fideicomisoId: patrimonio?.fideicomisoId ?? patrimonio?.value ?? null,
    monedaId:
      cuenta?.moneda === "SOL"
        ? 1
        : cuenta?.moneda === "USD"
          ? 2
          : null,
    codigoCuenta: cuenta?.codigoCuenta?.toString() ?? null,
    nroCuenta: cuenta?.numero ?? null,
    bancoCargo: cuenta?.codigoBanco?.toString() ?? null,
    monto: form.cuentaCargo?.monto ?? 0,
    esMasivo: tipo === "MASIVO",
    userName: userCode,
    documentos: [],
    beneficiarios: []
  }

  if (tipo === "ENTRE_CUENTAS") {
    const transferencia = form.transferenciaEntreCuentas
    const cuentaCargo = transferencia?.cuentaCargo
    const cuentaAbono = transferencia?.cuentaAbono
    const montoOrigen = parseNumber(transferencia?.monto)
    const tipoCambio = parseNumber(transferencia?.tipoCambio)
    const montoDestino = calcularMontoDestinoEntreCuentas(form)

    data.fideicomisoId = transferencia?.patrimonio?.fideicomisoId ?? null
    data.monedaId = getMonedaId(transferencia?.monedaOrigen)
    data.codigoCuenta = cuentaCargo?.codigoCuenta?.toString() ?? null
    data.nroCuenta = cuentaCargo?.numero ?? null
    data.bancoCargo = cuentaCargo?.codigoBanco?.toString() ?? null
    data.monto = montoOrigen
    data.tipoOperacion = "ENTRE_CUENTAS"
    data.tipoCambio = tipoCambio > 0 ? tipoCambio : null
    data.montoDestino = montoDestino
    data.referencia = transferencia?.referencia ?? null
    data.codigoCuentaDestino = cuentaAbono?.codigoCuenta?.toString() ?? null
    data.nroCuentaDestino = cuentaAbono?.numero ?? null
    data.monedaDestinoId = getMonedaId(transferencia?.monedaDestino)
    data.beneficiarios = [
      {
        entidadFinancieraId: null,
        codigoBanco: cuentaAbono?.codigoBanco ?? null,
        nroCuenta: cuentaAbono?.numero ?? null,
        razonSocial: transferencia?.beneficiarioPropio?.trim() || "Beneficiario propio",
        tipoDocumento: 1,
        numeroDocumento: "00000000",
        identificadorServicio: "ENTRE_CUENTAS",
        importe: montoDestino,
        monedaId: getMonedaId(transferencia?.monedaDestino),
        tipoCuentaCodigo: null,
        cci: null
      }
    ]
  }

  if (tipo === "EXTERIOR") {
    const transferencia = form.exteriorTransferencia
    const beneficiario = form.exteriorBeneficiario
    const bancoDestino = form.exteriorBancoDestino
    const bancoGrupo = transferencia?.bancoGrupo || bancoDestino?.bancoGrupo || beneficiario?.bancoGrupo
    const isBcp = String(bancoGrupo || "").toUpperCase() === "BCP"
    const isScotiabank = String(bancoGrupo || "").toUpperCase() === "SCOTIABANK"
    const isBbva = !isBcp && !isScotiabank
    const montoExterior = isBbva
      ? parseNumber(beneficiario?.importe)
      : parseNumber(transferencia?.monto)

    data.tipoOperacion = "EXTERIOR"
    data.monedaId = getMonedaId(cuenta?.moneda) ?? 2
    data.monto = montoExterior
    data.referencia = firstValue(beneficiario?.referencia, transferencia?.scotiaInstrucciones)
    data.exteriorBancoGrupo = bancoGrupo ?? null
    data.exteriorCodigoGasto = firstValue(
      transferencia?.comision,
      optionValue(transferencia?.scotiaCodigoGastoExterior),
      optionValue(beneficiario?.gastos)
    )
    data.exteriorNumeroOrden = transferencia?.scotiaNumeroOrden ?? null
    data.exteriorInstrucciones = transferencia?.scotiaInstrucciones ?? null
    data.exteriorBancoCodigoTipo = firstValue(
      optionValue(bancoDestino?.bcpTipoCodigoBanco),
      "SWIFT"
    )
    data.exteriorBancoCodigo = firstValue(
      bancoDestino?.bcpCodigoBanco,
      bancoDestino?.codigoSwift,
      optionValue(bancoDestino?.scotiaTipoCuenta)
    )
    data.exteriorBancoNombre = firstValue(
      bancoDestino?.bcpBancoPagador,
      bancoDestino?.banco,
      bancoDestino?.scotiaNombreBanco
    )
    data.exteriorBancoDireccion = firstValue(bancoDestino?.bcpDireccion, bancoDestino?.direccion)
    data.exteriorBancoPais = firstValue(optionLabel(bancoDestino?.bcpPais), optionLabel(bancoDestino?.scotiaPais))
    data.exteriorBancoCiudad = firstValue(optionLabel(bancoDestino?.bcpCiudad), bancoDestino?.ciudadPais, bancoDestino?.scotiaCiudad)
    data.exteriorBancoEstado = optionLabel(bancoDestino?.bcpEstado)
    data.exteriorUsaIntermediario = Boolean(transferencia?.usaIntermediario || bancoDestino?.usaIntermediario || bancoDestino?.scotiaUsaIntermediario)
    data.exteriorIntermediarioCodigoTipo = firstValue(
      optionValue(transferencia?.intermediarioTipoCodigo),
      optionValue(bancoDestino?.scotiaIntermediarioTipoCuenta),
      "SWIFT"
    )
    data.exteriorIntermediarioCodigo = firstValue(transferencia?.intermediarioCodigoBanco, bancoDestino?.intermediarioSwift)
    data.exteriorIntermediarioBancoNombre = firstValue(
      transferencia?.intermediarioNombreBanco,
      bancoDestino?.intermediarioBanco,
      bancoDestino?.scotiaIntermediarioNombreBanco
    )
    data.exteriorIntermediarioDireccion = firstValue(transferencia?.intermediarioDireccion, bancoDestino?.intermediarioDireccion)
    data.exteriorIntermediarioPais = firstValue(optionLabel(transferencia?.intermediarioPais), optionLabel(bancoDestino?.scotiaIntermediarioPais))
    data.exteriorIntermediarioCiudad = firstValue(optionLabel(transferencia?.intermediarioCiudad), bancoDestino?.intermediarioCiudadPais, bancoDestino?.scotiaIntermediarioCiudad)
    data.exteriorIntermediarioEstado = optionLabel(transferencia?.intermediarioEstado)
    data.exteriorIntermediarioCuenta = firstValue(transferencia?.intermediarioCuentaBancoPagador, bancoDestino?.intermediarioCuenta)
    data.beneficiarios = [
      {
        entidadFinancieraId: null,
        codigoBanco: null,
        nroCuenta: firstValue(
          beneficiario?.cuentaBeneficiario,
          beneficiario?.bcpNumeroCuenta,
          beneficiario?.scotiaCuentaAbono
        ),
        razonSocial: firstValue(
          beneficiario?.nombreBeneficiario,
          beneficiario?.scotiaNombreRazonSocial,
          "Beneficiario exterior"
        ),
        tipoDocumento: 1,
        numeroDocumento: "00000000",
        identificadorServicio: "EXTERIOR",
        importe: montoExterior,
        monedaId: getMonedaId(optionValue(transferencia?.moneda ?? beneficiario?.moneda)) ?? 2,
        direccion: firstValue(
          beneficiario?.direccionBeneficiario,
          beneficiario?.bcpDireccion,
          beneficiario?.scotiaDireccion
        ),
        pais: firstValue(optionLabel(beneficiario?.bcpPais), optionLabel(beneficiario?.scotiaPais)),
        ciudad: firstValue(optionLabel(beneficiario?.bcpCiudad), beneficiario?.scotiaCiudad),
        estado: optionLabel(beneficiario?.bcpEstado),
        formatoCuenta: isBcp
          ? optionValue(beneficiario?.bcpTipoCuenta)
          : isScotiabank
          ? optionValue(beneficiario?.scotiaFormatoCuenta)
          : "CUENTA_BANCARIA"
      }
    ]
  }

  const documentos: any[] = []
  const archivos: File[] = []

  if (tipo === "MASIVO") {
    formData.append("archivos", form.archivoMasivo)
    documentos.push({
      flagCartaInstruccion: false
    })
    data.documentos = documentos
    formData.append(
      "data",
      new Blob([JSON.stringify(data)], {
        type: "application/json"
      })
    )

    try {
      const res = await httpClient("/instruccion", {
        method: "post",
        baseURL: TESORERIA_BASE_URL,
        body: formData,
        config: {
          headers: {
            'Content-Type': undefined
          }
        }
      })

      return res
    } catch (error: any) {
      console.error("Error registrarInstruccion:", error)
      throw error
    }
  }



  if (form.cartaAdjunta) {
    documentos.push({
      flagCartaInstruccion: true
    })
    archivos.push(form.cartaAdjunta)
  }

  if (form.imagenes?.length) {
    form.imagenes.forEach((file: File) => {
      documentos.push({
        flagCartaInstruccion: false
      })
      archivos.push(file)
    })
  }

  data.documentos = documentos

  if (tipo === "EMISION_CHEQUE") {
    const documentacion = form.chequeDocumentacion
    const beneficiario = form.chequeBeneficiario

    documentos.length = 0
    archivos.length = 0

    if (documentacion?.cartaInstruccion) {
      documentos.push({
        flagCartaInstruccion: true
      })
      archivos.push(documentacion.cartaInstruccion)
    }

    if (documentacion?.chequeInstruccion) {
      documentos.push({
        flagCartaInstruccion: false
      })
      archivos.push(documentacion.chequeInstruccion)
    }

    data.documentos = documentos
    data.beneficiarios = [
      {
        entidadFinancieraId: null,
        codigoBanco: null,
        nroCuenta: null,
        razonSocial: beneficiario?.titularCuenta,
        tipoDocumento: Number(beneficiario?.tipoDocumento?.value),
        numeroDocumento: beneficiario?.numeroDocumento || "00000000",
        identificadorServicio: "CHEQUE",
        importe: form.cuentaCargo?.monto
      }
    ]
    data.fechaEmisionCheque = documentacion?.fechaEmision || null
    data.fechaCobroCheque = documentacion?.fechaCobro || null
  }

  if (tipo === "INSTRUCCION") {
    data.beneficiarios = form.beneficiarios.map((b: any) => ({
      entidadFinancieraId: b.bancoId || 1,
      nroCuenta: b.cuenta,
      razonSocial: b.titular,
      tipoDocumento: b.tipoDocumentoCodigo,
      numeroDocumento: b.numeroDocumento || "00000000",
      importe: b.importe
    }))
  }

  if (tipo === "SERVICIO") {
    data.beneficiarios = form.cuentaCargo?.servicios.map((s: any) => ({
      entidadFinancieraId: null,
      nroCuenta: null,
      razonSocial: s.entidad,
      tipoDocumento: Number(s.tipoDocumento),
      numeroDocumento: s.ruc,
      identificadorServicio: s.suministro,
      importe: s.importe
    }))
  }

  if (tipo === "INSTITUCION") {
    data.beneficiarios = [
      {
        entidadFinancieraId: form.cuentaCargo?.tipoPago?.codigoBanco ?? null,
        nroCuenta: form.cuentaCargo?.tipoPago?.nroCuenta ?? null,
        razonSocial: form.cuentaCargo?.tipoPago?.label,
        tipoDocumento: Number(form.cuentaCargo?.tipoPago?.tipoDocumento),
        numeroDocumento: form.cuentaCargo?.tipoPago?.ruc,
        identificadorServicio: "PAGO",
        importe: form.cuentaCargo?.monto
      }
    ]
  }

  archivos.forEach((file) => {
    formData.append("archivos", file)
  })

  formData.append(
    "data",
    new Blob([JSON.stringify(data)], {
      type: "application/json"
    })
  )

  try {
    const res = await httpClient("/instruccion", {
      method: "post",
      baseURL: TESORERIA_BASE_URL,
      body: formData,
      config: {
        headers: {
          'Content-Type': undefined
        }
      }
    })

    return res
  } catch (error: any) {
    console.error("Error registrarInstruccion:", error)
    throw error
  }
}

export const listarInstrucciones = async (params: {
  fideicomisoId?: number
  nroCuenta?: string
  fechaInicio?: string
  fechaFin?: string
}): Promise<InstruccionResponse[]> => {

  const query = new URLSearchParams()

  if (params.fideicomisoId) query.append("fideicomisoId", params.fideicomisoId.toString())
  if (params.nroCuenta) query.append("nroCuenta", params.nroCuenta)
  if (params.fechaInicio) query.append("fechaInicio", params.fechaInicio)
  if (params.fechaFin) query.append("fechaFin", params.fechaFin)

  const queryString = query.toString()

  const url = queryString
    ? `/instrucciones?${queryString}`
    : `/instrucciones`

  const res = await httpClient<{ status: boolean; data: InstruccionResponse[] }>(
    url,
    {
      method: "get",
      baseURL: TESORERIA_BASE_URL
    }
  )

  return res.data
}

export const actualizarEstadoInstrucciones = async (payload: any) => {

  return await httpClient("/instrucciones/estado", {
    method: "put",
    baseURL: TESORERIA_BASE_URL,
    body: payload
  })

}

export const obtenerDocumento = async (id: number) => {

  const res = await httpClient<{
    status: boolean
    data: any
  }>(
    `/documentos/${id}`,
    {
      method: "get",
      baseURL: TESORERIA_BASE_URL
    }
  )

  return res.data
}

export const obtenerDocumentoExtranet = async (params: {
  instruccionId: number
  fideicomisoId: number
  esMasivo: boolean
}) => {

  const query = new URLSearchParams({
    instruccionId: params.instruccionId.toString(),
    fideicomisoId: params.fideicomisoId.toString(),
    esMasivo: params.esMasivo.toString()
  })

  const res = await httpClient<{ status: boolean; data: { nombre: string; base64: string } }>(
    `/documento?${query.toString()}`,
    {
      method: "get",
      baseURL: TESORERIA_BASE_URL
    }
  )

  return res.data
}

export const enviarOtpCorreo = async (usuario: UsuarioResponse): Promise<number> => {

  const res = await httpClient<{
    status: boolean
    message: string
    data: number
  }>(
    "st-backoffice/users/alerts/v1/send-pin",
    {
      method: "post",
      body: {
        tipoDocumento: "1",
        numeroDocumento: usuario.numeroDocumento,
        metodoEnvio: "2",
        destino: usuario.correo
      }
    }
  )

  return res.data
}

export const validarOtpCorreo = async (
  idPin: number,
  valorPin: string,
  numeroDocumento: string,
): Promise<boolean> => {

  const res = await httpClient<{
    status: boolean
    message: string
    data: boolean
  }>(
    "st-backoffice/users/alerts/v1/verify-pin",
    {
      method: "post",
      body: {
        tipoDocumento: "1",
        numeroDocumento: numeroDocumento,
        idPin,
        valorPin
      }
    }
  )

  return res.data
}

export const actualizarEstadoTesoreriaInstrucciones = async (payload: any) => {

  return await httpClient("/instrucciones/estado", {
    method: "put",
    baseURL: TESORERIA_BASE_URL,
    body: payload
  })

}

export const obtenerUsuario = async (codUsu: number): Promise<UsuarioResponse> => {

  const res = await httpClient<{
    status: boolean
    data: UsuarioResponse
  }>(
    `/usuario?codUsu=${codUsu}`,
    {
      method: "get",
      baseURL: TESORERIA_BASE_URL
    }
  )

  return res.data
}

export const obtenerDetalleInstruccion = async (params: {
  instruccionId: number
  fideicomisoId: number
}) => {

  const query = new URLSearchParams({
    idInstruccion: params.instruccionId.toString(),
    idFideicomiso: params.fideicomisoId.toString()
  })

  const res = await httpClient<{
    status: boolean
    data: any
  }>(
    `/detalle-instruccion?${query.toString()}`,
    {
      method: "get",
      baseURL: TESORERIA_BASE_URL
    }
  )

  return res.data
}

export const adjuntarVoucher = async (
  instruccionId: number,
  fideicomisoId: number,
  file: File
) => {

  const formData = new FormData()
  formData.append("file", file)
  formData.append("instruccionId", instruccionId.toString())
  formData.append("fideicomisoId", fideicomisoId.toString())

  const res = await httpClient<{
    status: boolean
    message: string
    data: any
  }>(
    `/instrucciones/adjuntar-voucher`,
    {
      method: "post",
      baseURL: TESORERIA_BASE_URL,
      body: formData,
      config: {
        headers: {
          "Content-Type": undefined, // 👈 importante para multipart
        }
      }
    }
  )

  return res.data
}

export const reprocesarMovimiento = async (payload: {
  instruccionId: number
  fideicomisoId: number
}) => {
  const res = await httpClient<{
    status: boolean
    message: string
  }>(
    "/instrucciones/reprocesar",
    {
      method: "post",
      baseURL: TESORERIA_BASE_URL,
      body: payload
    }
  )

  return res
}

export const actualizarSaldoOperativo = async (payload: {
  codEmp: number
  codigoCuenta: number
  moneda: number
  nuevoSaldo: number
  motivo: string
  usuario: string
}) => {

  const res = await httpClient<{
    status: boolean
    message: string
    data: any
  }>(
    "/cuentas-operativas/saldo",
    {
      method: "put",
      baseURL: TESORERIA_BASE_URL,
      body: payload
    }
  )

  return res.data
}

export const obtenerDocumentosDisponibles = async (params: {
  instruccionId: number
  fideicomisoId: number
  esExtranet: boolean
}) => {

  const query = new URLSearchParams({
    instruccionId: params.instruccionId.toString(),
    fideicomisoId: params.fideicomisoId.toString(),
    esExtranet: params.esExtranet.toString()
  })

  const res = await httpClient<{
    status: boolean
    data: {
      id: number
      nombre: string
      tipo: string
      seleccionado: boolean
    }[]
  }>(
    `/documentos/disponibles?${query.toString()}`,
    {
      method: "get",
      baseURL: TESORERIA_BASE_URL
    }
  )

  return res.data
}

export const descargarDocumentos = async (
  params: {
    instruccionId: number
    fideicomisoId: number
    esExtranet: boolean
  },
  documentoIds: number[]
) => {

  const query = new URLSearchParams({
    instruccionId: params.instruccionId.toString(),
    fideicomisoId: params.fideicomisoId.toString(),
    esExtranet: params.esExtranet.toString()
  })

  const res = await httpClient<{
    status: boolean
    data: {
      nombre: string
      tipoContenido: string
      base64: string
    }
  }>(
    `/documentos/descargar?${query.toString()}`,
    {
      method: "post",
      baseURL: TESORERIA_BASE_URL,
      body: {
        documentoIds
      }
    }
  )

  return res.data
}
