
interface QuantitativeScoreProps {
  score: string;
  description: string;
}

export const QuantitativeScore = ({
  description,
  score,
}: QuantitativeScoreProps) => {
  return (
    <div className="flex flex-col gap-y-2.5">
      <span className="font-medium text-sm text-blue-300">{description}</span>
      <div className="grow flex items-center gap-x-6">
        <div
          className="quantity-score-bar w-2/3 h-7 bg-[#E7F0FD] relative after:absolute after:top-0 after:left-0 after:h-7 after:bg-blue-300 after:z-10 after:content-[''] after:block"
          style={{
            ["--after-width" as any]: `${score}%`,
          }}
        />
        <span className="text-blue-300 font-medium text-sm">{score}%</span>
      </div>
    </div>
  );
};
