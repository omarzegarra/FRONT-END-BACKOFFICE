import { IUser } from "modules/users/interfaces/user-interface";

export const formatUserDetails = (user: IUser) => [
	{ label: 'DNI', value: user.dni },
	{ label: 'Nombres', value: user.name },
	{ label: 'Apellidos', value: `${user.patternalSurname} ${user.maternalSurname}` },
	{ label: 'Teléfono', value: user.cellphone },
	{ label: 'Correo', value: user.email },
	{ label: 'Funcionario', value: 'Funcionario' }
];
