import { CustomModal } from "@ui/CustomModal/CustomModal";
import { IRolPreCliente } from "../../interface/pre-cliente-request.interface";
import { Skeleton } from "@mui/material";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

interface IModalRolesPreClienteProps {
    open?: boolean;
    onClose?: () => void;
    data: IRolPreCliente[];
    loading: boolean;
}

export const ModalRolesPreCliente = ({
    open,
    onClose,
    data,
    loading
}: IModalRolesPreClienteProps) => {

    return (
        <CustomModal
            width="1200px"
            open={open}
            onClose={onClose}
        >
            <h3 className="font-medium text-xl text-blue-400 lg:text-3xl mb-6">
                Roles del Partícipe
            </h3>

            {loading ? (
                <Skeleton variant="rectangular" height={300} />
            ) : data.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No se encontraron roles</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm table-fixed">
                        <thead>
                            <tr className="bg-blue-50 text-blue-900">
                                <th className="p-3 text-center w-[35%]">Fideicomiso</th>
                                <th className="p-3 text-center w-[25%]">Rol</th>
                                <th className="p-3 text-center w-[15%]">Tipo Doc.</th>
                                <th className="p-3 text-center w-[15%]">N° Doc.</th>
                                <th className="p-3 text-center w-[10%]">Orden</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item, i) => (
                                <tr key={i} className="border-b text-black">
                                    <td className="p-3 text-center break-words">{item.nomFide}</td>
                                    <td className="p-3 text-center break-words">{item.desc}</td>
                                    <td className="p-3 text-center">{item.descTipoDocumento}</td>
                                    <td className="p-3 text-center">{item.nDoc}</td>
                                    <td className="p-3 text-center">{item.orderValidador}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div className="flex justify-end mt-6">
                <CustomButton
                    variant="outline"
                    onClick={onClose}
                    className="min-w-[150px]"
                >
                    Cerrar
                </CustomButton>
            </div>
        </CustomModal>
    );
};