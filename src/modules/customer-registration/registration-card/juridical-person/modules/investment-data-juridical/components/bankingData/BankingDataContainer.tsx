import { COLUMNS_INVESTMENT_DATA } from "../../const/columns";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { PlusIcon } from "@heroicons/react/24/solid";
import TrashIcon from "@global/icons/modules/TrashIcon";
import { BankingDataModal } from "./BankingDataModal";
import { useBankingDataJuridical } from "../../hooks/useBankingDataJuridical";
import { CustomDeleteModal } from "modules/customer-registration/registration-card/juridical-person/components/CustomDeleteModal";

export const BankingDataContainer = () => {
  const {
    bankingModal,
    bankData,
    control,
    currenciesData,
    financialEntitiesData,
    typeAccountData,
    handleSubmit,
    onDeleteBankData,
    bankingDeleteModal,
  } = useBankingDataJuridical();

  return (
    <section className="w-full space-y-4 bg-white border-[#D1DDF1] rounded-xl p-4">
      <BankingDataModal
        onClose={bankingModal.closeModal}
        open={bankingModal.open}
        onSubmit={handleSubmit}
        control={control}
        currenciesData={currenciesData}
        financialEntitiesData={financialEntitiesData}
        typeAccountData={typeAccountData}
      />

      <CustomDeleteModal
        onClose={bankingDeleteModal.closeModal}
        open={bankingDeleteModal.open}
        onConfirm={onDeleteBankData}
        title="Eliminar cuenta bancaria"
        description="¿Estás seguro de que deseas eliminar esta cuenta bancaria?
        Esta acción no se puede deshacer."
      />

      <header className="flex flex-col gap-4 md:flex-row md:items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-lg font-medium">Datos Bancarios</h2>
          <p className="text-sm">
            Agregue al menos un dato bancario para continuar con el registro.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex self-end items-center gap-2 border-2 text-blue-200 border-blue-200 px-4 py-2 rounded-lg hover:bg-blue-200 hover:text-white transition-colors duration-300 text-sm md:text-base"
          onClick={bankingModal.openModal}
        >
          <PlusIcon className="size-5" />
          Agregar cuenta
        </button>
      </header>

      {bankData.length > 0 && (
        <TableContainer
          sx={{
            paddingBottom: "20px",
            overflowX: "auto",
            "&::-webkit-scrollbar": {
              height: "18px",
            },
            "&::-webkit-scrollbar-track": {
              background: "#74C947",
              borderRadius: "10px",
              height: "18px",
            },
            "&::-webkit-scrollbar-thumb": {
              background: "#FFFFFF",
              borderRadius: "20px",
              border: "2px solid transparent",
              backgroundClip: "content-box",
            },
          }}
        >
          <Table>
            <TableHead>
              <TableRow className="bg-[#EBF7FF]">
                {COLUMNS_INVESTMENT_DATA.map((column) => (
                  <TableCell
                    key={column.id}
                    align="center"
                    className="text-sm sm:text-base font-medium"
                  >
                    {column.value}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {bankData.map((row, index) => (
                <TableRow key={row.cci}>
                  <TableCell align="center">{index + 1}</TableCell>
                  <TableCell align="center">
                    {row.financialEntity.split("-")[1]}
                  </TableCell>
                  <TableCell align="center">
                    {row.money.split("-")[1]}
                  </TableCell>
                  <TableCell align="center">
                    {row.typeAcount.split("-")[1]}
                  </TableCell>
                  <TableCell align="center">{row.numberAccount}</TableCell>
                  <TableCell align="center">{row.cci}</TableCell>
                  <TableCell align="center">
                    <div
                      className="flex items-center justify-center"
                      onClick={() => bankingDeleteModal.openModal(row)}
                    >
                      <TrashIcon className="size-5 cursor-pointer text-red-500" />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </section>
  );
};
