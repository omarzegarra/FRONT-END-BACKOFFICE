import { Skeleton } from '@mui/material';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useConfigurePermits } from './useConfigurePermits';
import { CustomMultipleSelect } from '@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect';
import { ConfigureTablePermits } from './ConfigureTablePermits/ConfigureTablePermits';
import { CustomAutocomplete } from '@ui/Atoms/CustomAutocomplete/CustomAutocomplete';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';

interface Props {
	closePermissions: () => void;
}

export const ConfigurePermits = ({ closePermissions }: Props) => {
	const {
		control,
		handleSubmit,
		dataModules,
		isFetchinModules,
		dataMenu,
		isFetchingMenu,
		dataOption,
		isFetchingOption,
		dataCompany,
		isFetchingCompany,
		onSubmit,
		isPendingRegister,
		listPermission,
		handleDeletePermission,
		dataPermissions,
		isFetchingPermissions,
		handleAction,
		onDeletePermissionData,
		isValid,
	} = useConfigurePermits(closePermissions);

	return (
		<>
			<h3 className='font-bold text-[20px] text-blue-400 2xl:text-[32px] mb-[30px]'>
				Nuevo Permiso
			</h3>
			<form
				onSubmit={handleSubmit((data) => onSubmit(data))}
				className='text-blue-300'>
				<div className='grid grid-cols-1 gap-y-[10px] lg:grid-cols-4'>
					<div className='flex flex-col gap-y-[10px]'>
						<h3 className='w-full h-[48px] flex justify-center items-center bg-skyblue-800 lg:w-full'>
							Módulo
						</h3>
						<div className='lg:mr-2'>
							{isFetchinModules ? (
								<Skeleton
									variant='rectangular'
									height={50}
								/>
							) : (
								<CustomAutocomplete
									control={control}
									name='module'
									options={dataModules}
									width='100%'
								/>
							)}
						</div>
					</div>
					<div className='flex flex-col gap-y-[10px]'>
						<h3 className='w-full h-[48px] flex justify-center items-center bg-skyblue-800 lg:w-full'>
							Menú
						</h3>
						<div className='lg:mr-2'>
							{isFetchingMenu ? (
								<Skeleton
									variant='rectangular'
									height={50}
								/>
							) : (
								<CustomSelectForms
									control={control}
									name='menu'
									options={dataMenu}
									width='100%'
								/>
							)}
						</div>
					</div>
					<div className='flex flex-col gap-y-[10px]'>
						<h3 className='w-full h-[48px] flex justify-center items-center bg-skyblue-800 lg:w-full'>
							Opción
						</h3>
						<div className='lg:mr-2'>
							{isFetchingOption ? (
								<Skeleton
									variant='rectangular'
									height={50}
								/>
							) : (
								<CustomSelectForms
									control={control}
									name='option'
									options={dataOption}
									width='100%'
								/>
							)}
						</div>
					</div>
					<div className='flex flex-col gap-y-[10px]'>
						<h3 className='w-full h-[48px] flex justify-center items-center bg-skyblue-800 lg:w-full'>
							Empresa
						</h3>
						{isFetchingCompany ? (
							<Skeleton
								variant='rectangular'
								height={50}
							/>
						) : (
							<CustomMultipleSelect
								items={dataCompany}
								name='company'
								control={control}
								placeholder='Digite'
								height='h-[50px]'
							/>
						)}
					</div>
				</div>
				<div className='grid grid-cols-1 mt-[30px] lg:max-w-[70%] lg:mx-auto lg:grid-cols-2 gap-y-2 lg:gap-x-5'>
					<CustomButton
						type='button'
						variant='outline'
						onClick={closePermissions}>
						Regresar
					</CustomButton>
					<CustomButton
						type='submit'
						disabled={isPendingRegister || isFetchingPermissions || !isValid}>
						Agregar otro
					</CustomButton>
				</div>
				{(listPermission.length > 0 || dataPermissions.length > 0) && (
					<>
						<ConfigureTablePermits
							localPermission={listPermission}
							dataPetmission={dataPermissions}
							onDeletePemissionData={onDeletePermissionData}
							onDeletePemissionLocal={handleDeletePermission}
						/>
						<div className='grid grid-cols-1 mt-[30px] lg:max-w-[70%] lg:mx-auto'>
							<CustomButton
								type='button'
								disabled={
									isPendingRegister ||
									isFetchingPermissions ||
									listPermission.length === 0
								}
								onClick={handleAction}>
								Guardar
							</CustomButton>
						</div>
					</>
				)}
			</form>
		</>
	);
};
