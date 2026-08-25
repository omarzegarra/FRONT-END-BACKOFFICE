import {
  ICustodyLetter,
  IValuesCustodyLetter,
} from "modules/values/interfaces/response/custody-letter.interface";
import {
  MassiveValueBody,
  MassiveValueSchema,
} from "../schema/massiveValue.schema";

export const formatMassiveIndividualAdapter = (
  username: string,
  data: MassiveValueSchema,
  letter: ICustodyLetter,
  value: IValuesCustodyLetter
): MassiveValueBody => {
  return {
    flagConf: +data.conformity,
    txtConf: data.comment,
    usuario: username,
    codEmpresa: letter.companyCode,
    codCarta: letter.letterCode,
    codValores: [value.valueCode],
  };
};
