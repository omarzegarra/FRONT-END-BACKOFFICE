import { useUserStore } from '../../UserManage/provider/useUserStore';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import UserDetailsList from './UserDetailsList';
import { HeaderModalUser } from '../HeaderModalUser';

interface Props {
	openListPermits: () => void;
	openEditProfile: () => void;
}

export const ProfileUser = ({ openListPermits, openEditProfile }: Props) => {
	const user = useUserStore((state) => state.user);

	return (
		<>
			<HeaderModalUser
				title='Perfil del Usuario'
				subtitle={`Código: ${user.code}`}
			/>

			<UserDetailsList user={user} />

			<div className='grid grid-cols-1 gap-y-[10px] sm:grid-cols-2 gap-x-5 mt-[30px]'>
				<CustomButton onClick={openEditProfile}>Editar Perfil</CustomButton>
				<CustomButton
					variant='outline'
					onClick={openListPermits}>
					Ver Permisos
				</CustomButton>
			</div>
		</>
	);
};
