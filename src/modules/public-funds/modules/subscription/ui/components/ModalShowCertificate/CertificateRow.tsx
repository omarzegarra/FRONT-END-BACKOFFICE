import { Tooltip } from "@mui/material";
import { ICertificadoData } from "../../../interfaces/subscription.interface"
import { DownloadIcon } from "@global/icons/DownloadIcon";
import { useDownloadCertificate } from "./useDownloadCertificate";

interface Props {
    certificado: ICertificadoData;
    index: number;
}

export const CertificateRow = ({ certificado, index }: Props) => {
    const {fileName} = certificado;
    const { downloadCertificate } = useDownloadCertificate();
    return (
        <>
        <div className="w-full flex flex-row justify-between">
            <span>{index} - {fileName}</span>
            <button type="button" onClick={() => downloadCertificate(fileName)}
            >
                <Tooltip title="Ver certificado de participación" placement="top" arrow>
                    <span>
                        <DownloadIcon fill="#0072b4"/>
                    </span>
                </Tooltip>
            </button>
        </div>
        </>
        
    )
}
