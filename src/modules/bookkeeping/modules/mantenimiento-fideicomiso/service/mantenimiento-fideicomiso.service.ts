import httpClient from "@global/providers/HttpProvider/http.service";
import { IDeleteFidesRequest, IDeleteUsuarioParticipeResponse, IFideicomisoListResponse, IRegistrarFidesRequest, ITipoDocumentosResponse, IUsuarioParticipeResponse, IUsuariosResponse, IValidadoresFideicomisoRequest } from "../interface/mantenimiento-fideicomiso.interface";

export const getFideicomisoList = (page: string, size: string): Promise<IFideicomisoListResponse> => {
    return httpClient(`/st-backoffice/fideicomiso/getFideicomisos/${page}/${size}`,
        { method: "get" }
    );
};

export const getFideicomisoListByCodemp = (page: string, size: string, codemp: string): Promise<IFideicomisoListResponse> => {
    return httpClient(`/st-backoffice/fideicomiso/getFideicomisosByCodemp/${page}/${size}/${codemp}`,
        { method: "get" }
    );
};

export const getUsuarios = (): Promise<IUsuariosResponse> => {
    return httpClient(`/st-backoffice/fideicomiso/getClientes`,
        { method: "get" }
    )
}

export const getUsuarioParticipe = (codFideicomiso: string): Promise<IUsuarioParticipeResponse> => {
    return httpClient(`/st-backoffice/fideicomiso/getFides?idprop=${codFideicomiso}`,
        { method: "get" }
    )
}

export const registrarFides = (body: IRegistrarFidesRequest): Promise<any> => {
    return httpClient(`/st-backoffice/fideicomiso/registrarFides`, {
        method: "post",
        body
    });
};

export const deleteUsuarioParticipe = (body: IDeleteFidesRequest): Promise<IDeleteUsuarioParticipeResponse> => {
    const {codCliente, codProp, tipoFide} = body;
    return httpClient(`/st-backoffice/fideicomiso/eliminarFides?ccli01=${codCliente}&idprop=${codProp}&tfide=${tipoFide}`,
        { method: "get" }
    )
}

export const validadoresFideicomiso = (body: IValidadoresFideicomisoRequest): Promise<any> => {
    return httpClient(`/st-backoffice/instruccion/validadores-fideicomisos`, {
        method: "post",
        body: [body]
    });
};

export const obtenerTipoDocumentos = (): Promise<ITipoDocumentosResponse> => {
    return httpClient(`/st-backoffice/util/getTipoDocumentos`,
        { method: "get" }
    )
}

export const registrarDocumento = (
  request: {
    idProp: number;
    idCliente: number;
    tipoFide: string;
    usuario: string;
  },
  file: File
): Promise<any> => {

  const formData = new FormData();
  formData.append(
    "request",
    new Blob([JSON.stringify(request)], { type: "application/json" })
  );
  formData.append("file", file);

  return httpClient(`/st-backoffice/fideicomiso/registrarDocumento`, {
    method: "post",
    body: formData,
    config: {
      headers: {
        "Content-Type": undefined
      }
    }
  });
};