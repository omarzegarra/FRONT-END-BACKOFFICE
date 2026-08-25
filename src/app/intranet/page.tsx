import { NavigationButtons } from "modules/navigation/components/NavigationButtons/NavigationButtons";
import { Welcome } from "modules/navigation/components/Welcome/Welcome";

export default async function ModulesPage() {

  return (
    <>
      <Welcome />
      <div className="px-5 py-[26px] bg-white w-full rounded-[10px] mt-5">
        <div className="text-black">
          <h4 className="font-normal text-sm">Intranet Coril</h4>
          <h3 className="font-medium text-2xl">Menú de opciones</h3>
        </div>
        <NavigationButtons />
      </div>
    </>
  );
}
