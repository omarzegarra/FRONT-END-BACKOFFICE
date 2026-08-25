import {
  ContentData,
  ITimeline,
} from "../interfaces/response/timeline-table.interface";

const getValue = (...values: Array<string | undefined>) => {
  return values.find((value) => value !== undefined && value !== null && value !== "") ?? "";
};

export const formatTimelineAdapter = (data: ContentData[]): ITimeline[] => {
  return data.map((item) => ({
    date: getValue(item.fechaValoracion, item.fechaTir),
    isinCode: getValue(item.codigoIsin, item.isin),
    tirAnnual: getValue(item.tirAnual),
    tirDaily: getValue(item.tirDiaria),
    ammount: getValue(item.importe),
    duration: getValue(item.duracion),
    hour: getValue(item.hora),
    mnemonic: getValue(item.nemoni),
    issuer: getValue(item.emisor),
    currency: getValue(item.moneda),
    rateType: getValue(item.tipota),
    couponRate: getValue(item.tasacup),
    maturityDate: getValue(item.fechven),
    riskRating: getValue(item.clasrsg),
    nominalValue: getValue(item.valnomi),
    cleanPricePercent: getValue(item.preclmp),
    surcharge: getValue(item.sobrtas),
    cleanPrice: getValue(item.preclm2),
    dirtyPrice: getValue(item.precsuc),
    accruedInterest: getValue(item.intcorr),
    currencyDetail: getValue(item.detmon),
  }));
};
