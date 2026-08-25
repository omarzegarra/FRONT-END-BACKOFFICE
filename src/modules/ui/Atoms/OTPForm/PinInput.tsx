interface Props {
  lenghtPinInput: number;
  value: string;
  error: boolean;
}

export const PinInput = ({ lenghtPinInput, value, error }: Props) => {
  return (
    <div className="flex justify-center gap-x-[28px] mb-4">
      {Array.from(Array(lenghtPinInput).keys()).map((_, index) => (
        <input
          value={value[index] ? value[index] : ""}
          name={`pin-${index}`}
          key={index}
          disabled
          type="text"
          className={`w-[40px] h-[40px] text-[28px] font-medium text-xl border rounded-[8px] flex justify-center items-center text-black text-center 2xl:w-[60px] 2xl:h-[54px] ${
            error
              ? "bg-[#FFCCBE] border-[#FFCCBE] "
              : "bg-[#E9E9E9] border-[#E9E9E9] "
          }`}
        />
      ))}
    </div>
  );
};
