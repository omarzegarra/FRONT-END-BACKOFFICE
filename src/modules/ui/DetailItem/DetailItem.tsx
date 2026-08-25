interface DetailItemProps {
    label?: string;
    value?: string;
}

export const DetailItem = ({
    label,
    value
}: DetailItemProps) => {
    return (
        <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-gray-600">
                { label }
            </span>
            <span className="min-h-[40px] rounded-md border border-blue-100 bg-gray-100 px-3 py-2 text-sm text-gray-900">
                { value || "-"}
            </span>
        </div>
    );
}