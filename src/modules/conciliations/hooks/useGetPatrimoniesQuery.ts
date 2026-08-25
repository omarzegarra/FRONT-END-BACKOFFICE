import { useQuery } from "@tanstack/react-query";
import { IGetPatrimoniesRequest } from "../interfaces/request/patrimony.interface";
import { getPatrimonies } from "../services/patrimony.service";
import { formatSelectPatrimony } from "../adapter/format-data-patrimony";

interface Props extends IGetPatrimoniesRequest {
	libreria: string;
}

export const useGetPatrimoniesQuery = (codes: Props) => {

	const getLibrariesQuery = useQuery({
		queryKey: ['get-libraries', { codes }],
		queryFn: async () => {
			const res = await getPatrimonies(codes);
			const data = formatSelectPatrimony(res);
			return data;
		},
		enabled: Boolean(codes.codModulo && codes.codOpcion && codes.codUsuario),
	});


	return {
		...getLibrariesQuery
	};
};
