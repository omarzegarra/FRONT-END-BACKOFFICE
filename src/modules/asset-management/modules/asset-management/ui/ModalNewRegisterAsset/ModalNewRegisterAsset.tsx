import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalNewRegisterAsset } from './useModalNewRegisterAsset';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { CustomCheckUpload } from '@ui/Atoms/CustomCheckUpload/CustomCheckUpload';
import { AssetManagementSchemaType } from '../../schemas/new-register.schema';
import { OwnersSection } from '../OwnersSection/OwnersSection';
import { ModalAddOwner } from '../ModalAddOwner/ModalAddOwner';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { PencilEditIcon } from '@global/icons';
import { ModalAddTasacion } from '../ModalAddTasacion/ModalAddTasacion';
import { ModalAddSeguro } from '../ModalAddSeguro/ModalAddSeguro';
import { useWatch } from 'react-hook-form';

interface IModalNewRegisterAssetProps {
	onClose?: () => void;
	open?: boolean;
	companyCode?: number;
	assetToEdit?: any;
}

export const ModalNewRegisterAsset = ({
	open,
	onClose, 
	companyCode,
	assetToEdit
}: IModalNewRegisterAssetProps) => {
	const {
		control,
		handleSubmit,
		isValid,
		productList,
		watchAssetCode,
		currenciesList,
		isFetchingSearchOwners,
		ownersSearchList,
		setSearchOwner,
		removeOwner,
		watchOwners,
		availableOwnership,
		departamentos,
		provincias,
		distritos,
		countriesList,
		appraisalData,
		seguroData,
		seguroDocuments,
		appraisalDocuments,
		setAppraisalData,
		setAppraisalDocuments,
		setSeguroData,
		setSeguroDocuments,
		setSearchDepartamento,
		setSearchProvincia,
		setSearchDistrito,
		isFetchingSearchDepartamentos,
		isFetchingSearProvincias,
		isFetchingSearchDistritos,
		isVehicleAsset,
		isMuebleAsset,
		showOwnerModal,
		setShowOwnerModal,
		showTasacionModal,
		setShowTasacionModal,
		showSeguroModal,
		setShowSeguroModal,
		handleAddOwner,
		revaluationCurrencySymbol,
		isLegalEntityChecked,
  		setIsLegalEntityChecked,
		isTasacionEntityChecked,
  		setIsTasacionEntityChecked,
		filteredOwnersList
	} = useModalNewRegisterAsset(onClose, companyCode, assetToEdit, open);

	const allowAddOwner = availableOwnership > 0;
	const showSubCode = false; 
	const isEdit = !!assetToEdit;

	const selectedCurrency = useWatch({ control, name: "currencyType" });

	let currencySymbol = "";

	if (selectedCurrency === "USD") {
		currencySymbol = "$";
	} else if (selectedCurrency === "PEN") {
		currencySymbol = "S/.";
	}

	const watchAssetCodeValue = useWatch({ control, name: "assetCode" });
	const isEdificacion = watchAssetCodeValue?.startsWith("02");
	const isTerreno = watchAssetCodeValue?.startsWith("01");

	const watchRegistryRecordFile = useWatch({ control, name: "registryRecordFile" });
	const watchAppraisalFile = useWatch({ control, name: "appraisalFile" });
	const watchAccountingCertFile = useWatch({ control, name: "accountingCertFile" });
	const watchLiteralCopyFile = useWatch({ control, name: "literalCopyFile" });
	const watchPolizaSeguroFile = useWatch({ control, name: "polizaSeguroFile" });

	return (
		<CustomModal
			width="1200px"
			open={open}
			onClose={onClose}>
			<form
				className='flex flex-col gap-4'
				onSubmit={handleSubmit}>
				<h3 className='font-medium text-xl text-blue-400 lg:text-3xl'>
					{assetToEdit ? "Editar patrimonio" : "Registro nuevo"}
				</h3>

				<div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
					<CustomInput
						name='productCode'
						hasValidation
						label='Código del patrimonio'
						variant='secondary'
						control={control}
						width='100%'
						disabled 
						placeholder='Digite el código'
					/>
					{showSubCode && (
						<CustomInput
							name='subCode'
							hasValidation
							label='Sub - código del patrimonio'
							variant='secondary'
							control={control}
							width='100%'
							disabled 
							placeholder='Digite sub - código'
						/>
					)}
	
					<CustomSelectForms
						name='assetCode'
						label='Código del bien'
						variant='secondary'
						control={control}
						width='100%'
						options={productList}
						disabled={isEdit}
					/>

					{watchAssetCode && (
						<CustomInput
							name='transactionCode'
							hasValidation
							label='Código de transacción'
							variant='secondary'
							control={control}
							width='100%'
							disabled
							placeholder='Digite código de transacción'
						/>
					)}

					<CustomInput
						name='assetDetail'
						label='Detalle del Bien'
						variant='secondary'
						control={control}
						width='100%'
						placeholder='Digite detalle del Bien'
						infoTooltip="* Partida registral<br />* Número de serie"
					/>

					<CustomInput
						name='assetDescription'
						label='Descripción del Bien (Opcional)'
						variant='secondary'
						control={control}
						width='100%'
						placeholder='Digite descripción del bien'
					/>

					{!isVehicleAsset && !isMuebleAsset && (
  						<>
							<div className='text-blue-400'>
								<span className='text-xs mb-2 block'>
									Departamento del Bien
								</span>
								<CustomSearchInput
									name='departamento'
									control={control}
									width='100%'
									options={departamentos.map(d => ({ label: d, value: d }))}
									onSearch={setSearchDepartamento}
									loading={isFetchingSearchDepartamentos}
									placeholder='Seleccione'
									
								/>
							</div>

							<div className='text-blue-400'>
								<span className='text-xs mb-2 block'>
									Provincia del bien
								</span>
								<CustomSearchInput
									name='provincia'
									control={control}
									width='100%'
									options={provincias.map(p => ({ label: p, value: p }))}
									onSearch={setSearchProvincia}
									loading={isFetchingSearProvincias} 
									placeholder='Seleccione'
								/>
							</div>

							<div className='text-blue-400'>
								<span className='text-xs mb-2 block'>
									Distrito del Bien
								</span>
								<CustomSearchInput
									name='distrito'
									control={control}
									width='100%'
									options={distritos.map(d => ({ label: d, value: d }))}
									onSearch={setSearchDistrito}
									loading={isFetchingSearchDistritos}
									placeholder='Seleccione'
								/>
							</div>

							<CustomInput
								name='ownerUbigeo'
								label='Ubigeo del Bien'
								variant='secondary'
								control={control}
								width='100%'
								disabled
								placeholder='Ubigeo auto-generado'
							/>

							<CustomInput
								name='address'
								hasValidation
								label='Dirección:'
								variant='secondary'
								control={control}
								width='100%'
								placeholder='Digite la dirección'
							/>
						</>
					)}

					{isVehicleAsset && (
						<CustomInput
							name='assetPlaca'
							hasValidation
							label='Placa vehicular:'
							variant='secondary'
							control={control}
							width='100%'
							placeholder='Digite el número de placa vehicular'
						/>
					)}

					<div className='text-blue-400'>
						<span className='text-xs mb-2 block'>
							Fecha de Ingreso del Bien
						</span>
						<CustomDatePicker
							name="fechaIngreso"
							control={control}
							width='100%'
							label=""
						/>
					</div>

					<div className="text-blue-400">
						<div className="flex items-center justify-between mb-1">
							<span className="text-xs">Documento del propietario</span>

							<label className="flex items-center gap-1 text-xs text-gray-600 cursor-pointer select-none">
								<input
									type="checkbox"
									checked={isLegalEntityChecked}
									onChange={(e) => setIsLegalEntityChecked(e.target.checked)}
									className="w-4 h-4 accent-blue-500"
								/>
								<span>
									Persona Jurídica
								</span>
							</label>
						</div>

						<CustomSearchInput
							name="ownerDocument"
							control={control}
							width="100%"
							options={ownersSearchList}
							onSearch={setSearchOwner}
							loading={isFetchingSearchOwners}
							placeholder="Digite el documento"
						/>
					</div>

					<CustomInput
						name='percentageOwnership'
						hasValidation
						label='% de Propiedad'
						variant='secondary'
						control={control}
						width='100%'
						placeholder='Digite el % de Propiedad'
						type='number'
					/>

					<CustomSelectForms
						name='countryCode'
						label='Código del País'
						variant='secondary'
						control={control}
						width='100%'
						options={countriesList}
					/>

					<CustomSelectForms
						name='currencyType'
						label='Tipo de moneda'
						variant='secondary'
						control={control}
						width='100%'
						options={currenciesList}
					/>

					<CustomInput
						name='commercialValue'
						hasValidation
						label={ isLegalEntityChecked? 'Costo / Certificación contable': 'Costo / Valor comercial' }
						variant='secondary'
						control={control}
						width='100%'
						placeholder={ isLegalEntityChecked? "Digite el valor de la certificación contable": "Digite el valor comercial" }
						type='number'
						disabled={(!isLegalEntityChecked && !isEdificacion) && isTasacionEntityChecked}
						currencySymbol={currencySymbol}
					/>

					<CustomInput
						name='assetDepreciationValue'
						hasValidation
						label='Valor depreciado del Bien (Opcional)'
						variant='secondary'
						control={control}
						width='100%'
						placeholder='Digite el valor depreciado'
						type='number'
						disabled={!isLegalEntityChecked || !isEdificacion}
						currencySymbol={currencySymbol}
					/>

					<div className="text-blue-400">
						<div className="flex items-center justify-between mb-1">
							<span className="text-xs">Valor revaluado del Bien (Opcional)</span>
							{ !isEdificacion && !isTerreno &&
								<label className="flex items-center gap-1 text-xs text-gray-600 cursor-pointer select-none">
									<input
										type="checkbox"
										checked={isTasacionEntityChecked}
										onChange={(e) => setIsTasacionEntityChecked(e.target.checked)}
										className="w-4 h-4 accent-blue-500"
									/>
									<span>
										Validar Tasación
									</span>
								</label>
							}
						</div>

						<CustomInput
							name='assetRevaluationValue'
							hasValidation
							variant='secondary'
							control={control}
							width='100%'
							placeholder='Digite el valor revaluado'
							type='number'
							currencySymbol={revaluationCurrencySymbol || currencySymbol}
							disabled={true}
						/>
					</div>

				</div>

				<h4 className="mt-2 text-blue-400 font-medium">Documentos</h4>
				<div className="space-y-3">
					<CustomCheckUpload<AssetManagementSchemaType>
						control={control}
						nameCheck="registryRecordCheck"
						nameFile="registryRecordFile"
						label="Documento Inicial"
						labelButton={isEdit ? "Reemplazar archivo" : "Subir archivo"}
						labelSecondButton={isEdit ? "Quitar nuevo archivo" : "Remover"}
						hint="(Opcional)"
  						requiredUpload={false}
						accept='.pdf, .xlsx'
						messageType={true}
						disabledCheck={isEdit && !!watchRegistryRecordFile}
						
					/>

					<CustomCheckUpload<AssetManagementSchemaType>
						control={control}
						nameCheck="appraisalCheck"
						nameFile="appraisalFile"
						label="Tasación"
						labelButton="Registrar"
						labelSecondButton="Editar"
						hint="(Opcional)"
  						requiredUpload={false}
						useCustomAction
						onPrimaryAction={() => setShowTasacionModal(true)}
						onSecondaryAction={() => {
							setShowTasacionModal(true);
						}}
						iconUpload={[]}
						iconSecondButton={<PencilEditIcon className="w-4 h-4" />}
						hidePrimary={!!appraisalData}
						alwaysShowSecondary={!!appraisalData}
						disabledCheck={isEdit && !!watchAppraisalFile}
					/>

					<CustomCheckUpload<AssetManagementSchemaType>
						control={control}
						nameCheck="accountingCertCheck"
						nameFile="accountingCertFile"
						label="Certificado Contable"
						labelButton="Subir archivo"
						labelSecondButton="Remover"
						hint={ "(Opcional)" }
  						requiredUpload={false}
						accept='.pdf, .xlsx'
						messageType={true}
						disabledCheck={isEdit && !!watchAccountingCertFile}
					/>

					<CustomCheckUpload<AssetManagementSchemaType>
						control={control}
						nameCheck="literalCopyCheck"
						nameFile="literalCopyFile"
						label="Copia Literal"
						labelButton="Subir archivo"
						labelSecondButton="Remover"
						hint="(Opcional)"
						accept='.pdf, .xlsx'
						messageType={true}
						disabledCheck={isEdit && !!watchLiteralCopyFile}
					/>

					<CustomCheckUpload<AssetManagementSchemaType> 
						control={control}
						nameCheck="polizaSeguroCheck"
						nameFile="polizaSeguroFile"
						label="Póliza de Seguro"
						labelButton="Registrar"
						labelSecondButton="Editar"
						hint="(Opcional)"
  						requiredUpload={false}
						useCustomAction
						onPrimaryAction={() => setShowSeguroModal(true)}
						onSecondaryAction={() => {
							setShowSeguroModal(true);
						}}
						iconUpload={[]}
						iconSecondButton={<PencilEditIcon className="w-4 h-4" />}
						hidePrimary={!!seguroData}
  						alwaysShowSecondary={!!seguroData}
						disabledCheck={isEdit && !!watchPolizaSeguroFile}
					/>

				</div>
				<OwnersSection 
					disabled={!allowAddOwner} 
					onAdd={() => setShowOwnerModal(true)}
					owners={watchOwners ?? []}
					onRemove={(index) => removeOwner(index)}
					available={availableOwnership}
				/>
				<div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2'>
					<CustomButton
						variant='outline'
						onClick={onClose}>
						Cancelar
					</CustomButton>
					<CustomButton
						type='submit'
						disabled={!isValid}>
						{assetToEdit ? "Guardar cambios" : "Registrar"}
					</CustomButton>
				</div>
			</form>
			{showOwnerModal && (
				<ModalAddOwner
					open={showOwnerModal}
					onClose={() => setShowOwnerModal(false)}
					availablePercentage={availableOwnership}
					onAdd={handleAddOwner}
					ownersSearchList={filteredOwnersList}
					isFetchingSearchOwners={isFetchingSearchOwners}
					setSearchOwner={setSearchOwner}
				/>
			)}
			{showTasacionModal && (
				<ModalAddTasacion
					open={showTasacionModal}
					onClose={() => setShowTasacionModal(false)}
					setAppraisalData={setAppraisalData}
					setAppraisalDocuments={setAppraisalDocuments}
					mode='parent'
					companyCode={companyCode}
					currencyIso={selectedCurrency}
					appraisalData={appraisalData}
    				appraisalDocuments={appraisalDocuments}
				/>
			)}
			{showSeguroModal && (
				<ModalAddSeguro
					open={showSeguroModal}
					onClose={() => setShowSeguroModal(false)}
					setSeguroData={setSeguroData}
					setSeguroDocuments={setSeguroDocuments}
					mode='parent'
					companyCode={companyCode} 
					seguroData={seguroData}
					seguroDocuments={seguroDocuments}
				/>
			)}
		</CustomModal>
	);
};
