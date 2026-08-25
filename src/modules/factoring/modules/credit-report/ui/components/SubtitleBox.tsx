interface SubtitleBoxProps {
  subtitle: string;
  variant: "blue" | "gray";
}

export const SubtitleBox = ({ subtitle, variant }: SubtitleBoxProps) => {
  return (
    <div className={`px-4 py-2.5 ${variant === "blue" ? "bg-[#E7F0FF]" : "bg-[#E8E9EF]"}`}>
      <h3 className={`text-blue-300 text-lg ${variant === "blue" ? "font-bold" : "font-light"}`}>{subtitle}</h3>
    </div>
  );
};
