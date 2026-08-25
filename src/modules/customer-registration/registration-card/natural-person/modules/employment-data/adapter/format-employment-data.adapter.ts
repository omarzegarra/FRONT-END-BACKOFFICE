import { IWorkDataBody } from "modules/customer-registration/interface/register-work-data.interface";
import { EmploymentDataSchema } from "../schema/employment-data.schema";
import { PersonalDataSchema } from "../../holder-data/schema/personal-data.schema";
import { ActionCard } from "modules/customer-registration/enum";

interface Props {
	data: EmploymentDataSchema;
	generalData: PersonalDataSchema;
	clientCode: string;
	actionCard: "register" | "update";
	company: string;
	userName : string;
}

export const formatEmploymentDataAdapter = ({ data, generalData, clientCode, actionCard, company,userName }: Props): IWorkDataBody => {
	return {
		codigoEmpresa: company,
		registro: actionCard === "register" ? ActionCard.REGISTER : ActionCard.UPDATE,
		codCliente: clientCode,
		ocupacion: data.occupation,
		actividad: data.economyActivity,
		cargo: data.jobTitle,
		centrolabores: data.workCenterName,
		codingresos: +data.annualSalary,
		codsituacion: +data.employmentStatus,
		direccionlaboral: data.addressJob,
		estadovinculacion: 0,
		numeroDocumento: generalData.docNumber,
		tipoDocumento: generalData.docType,
		profesion: +data.profession,
		tiemposervicio: +data.yearsOfService,
		usuario : userName,
	};
};
