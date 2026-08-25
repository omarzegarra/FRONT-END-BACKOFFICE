import {
  IAccountPatrimonyData,
  IGetPatrimoniesResponse,
  IGetPatrimoniesWithAccountContent,
  IPatrimonWithAccount,
  ITranferAccountDataFormat,
} from "../interfaces/response/patrimony.interface";

export const formatDataPatrimony = (
  data: IGetPatrimoniesWithAccountContent[]
): IPatrimonWithAccount[] => {
  return data.map((item) => {
    return {
      library: item.libreria,
      company: item.empresa,
      startDate: item.fechaDesde,
      endDate: item.fechaHasta,
      code: item.codigo,
      accounts: item.cuentas.map((account) => {
        return {
          library: item.libreria,
          company: item.empresa,
          startDate: item.fechaDesde,
          endDate: item.fechaHasta,
          code: item.codigo,
          accountCode: account.ccuenta,
          accountName: account.ncuenta,
          configuration: account.configuracion,
          lastLoad: account.ultCarga,
          cbco20: account.cbco20,
          file: account.file,
          ccta20: account.ccta20,
          ccon20: account.ccon20,
          tmon20: account.tmon20,
          tcta20: account.tcta20,
          loadOk: account.cargaOk,
          nlar20: account.nlar20,
          currency: account.moneda,
        };
      }),
    };
  });
};

interface IMassiveRequest {
  cuentas: ITranferAccountDataFormat[];
}

export const formatDataPatrimonySend = (
  datos: IAccountPatrimonyData[]
): ITranferAccountDataFormat | IMassiveRequest => {
  if (datos.length === 1) {
    return {
      libreria: datos[0].library,
      fdesde: datos[0].startDate,
      fhasta: datos[0].endDate,
      codCliente: datos[0].code,
      ccuenta: datos[0].accountCode,
      cbco20: datos[0].cbco20,
      file: datos[0].file,
      ccta20: datos[0].ccta20,
      ccon20: datos[0].ccon20,
      tmon20: datos[0].tmon20,
      tcta20: datos[0].tcta20,
      cargaOk: datos[0].loadOk,
      // cargaOk: "SI",
      nbanco: datos[0].nlar20
    };
  }

  return {
    cuentas: datos.map((item) => {
      return {
        libreria: item.library,
        fdesde: item.startDate,
        fhasta: item.endDate,
        codCliente: item.code,
        ccuenta: item.accountCode,
        cbco20: item.cbco20,
        file: item.file,
        ccta20: item.ccta20,
        ccon20: item.ccon20,
        tmon20: item.tmon20,
        tcta20: item.tcta20,
        cargaOk: item.loadOk,
        // cargaOk: "SI",
        nbanco: item.accountName,
      };
    }),
  };
};


export const formatSelectPatrimony = (data: IGetPatrimoniesResponse) => {
  return data.data.map((item) => {
    return {
      label: item.codigo + " - " + item.libreria,
      value: item.libreria
    };
  });
};