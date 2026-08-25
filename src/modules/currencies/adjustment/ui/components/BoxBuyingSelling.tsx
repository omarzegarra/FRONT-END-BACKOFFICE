import { cn } from "@global/utils/mergeClasses";

interface IBoxBuyingSellingProps {
  classNameContainer?: React.HTMLAttributes<HTMLDivElement>["className"];
}

export const BoxBuyingSelling = ({
  classNameContainer,
}: IBoxBuyingSellingProps) => {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-[#E0E7ED] py-6 px-10 w-full flex items-center",
        classNameContainer
      )}
    >
      <div className="flex flex-col gap-y-2 flex-1">
        <h2 className="text-blue-400 font-normal text-lg">Compra</h2>
        <span className="text-blue-200 font-medium text-3xl">3.554</span>
        <span className="text-[#3C4677] font-normal text-xs">
          04/06/2025 14:05:08
        </span>
      </div>
      <div className="flex flex-col gap-y-2 flex-1">
        <h2 className="text-blue-400 font-normal text-lg">Venta</h2>
        <span className="text-blue-200 font-medium text-3xl">3.555</span>
        <span className="text-[#3C4677] font-normal text-xs">
          04/06/2025 14:05:08
        </span>
      </div>
    </div>
  );
};
