import { IAuthorizedVinculationDataBody } from 'modules/customer-registration/interface/register-vinculation-data.interface';
import { ProxyDataNaturalSchema } from '../schema/proxy-data-natura.schema';

export const formatProxyDataNaturalAdapter = (data: ProxyDataNaturalSchema): IAuthorizedVinculationDataBody => {
	const [anoNac, mesNac, diaNac] = data.birthDate.split('-').map(Number);
	const [anoPoderInsc, mesPoderInsc, diaPoderInsc] = data.powerDate.split('-').map(String);

	return {
		tipoDocumento: +data.documentType,
		numeroDocumento: data.documentNumber,
		nombres: data.firstName,
		appaterno: data.paternalSurname,
		apmaterno: data.maternalSurname,
		sexo: data.genre,
		nacionalidad: data.nationality,
		codPaisNac: data.birthCountry,
		diaNac: diaNac ?? 0,
		mesNac: mesNac ?? 0,
		anoNac: anoNac ?? 0,
		codPais: data.nationality,
		direccion: data.address,
		codDist: data.district,
		telefono: data.phone,
		correo: data.email,
		estCivil: data.maritalStatus,
		profesion: Number(data.profession),
		partidaRegistral: data.registrationNumber,
		paisPoder: data.countryPower,
		tipoFirma: data.firmType,
		diaPoderInsc: diaPoderInsc ?? "",
		mesPoderInsc: mesPoderInsc ?? "",
		anoPoderInsc: anoPoderInsc ?? "",
	};
};

