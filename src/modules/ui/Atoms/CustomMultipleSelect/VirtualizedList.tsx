import { CustomCheckbox } from '../CustomCheckbox/CustomCheckbox';

interface Value {
	value: string;
	label: string;
}

interface VirtualizedListProps {
	items: Value[];
	selectedValues: string[];
	handleChangeValue: (item: Value) => void;
	parentRef: React.RefObject<HTMLDivElement>;
	rowVirtualizer: any;
	isMultiSelect?: boolean;
	showMenu?: (isOpen: boolean) => void;
	selectedValue?: string[];
	rawItems?: Value[];
}

export const VirtualizedList = ({
	items,
	selectedValues,
	handleChangeValue,
	parentRef,
	rowVirtualizer,
	isMultiSelect = true,
	showMenu,
	selectedValue,
	rawItems = [],
}: VirtualizedListProps) => {
	const handleClickSelect = (item: Value) => {
		handleChangeValue(item);
		showMenu(false);
	};

	return (
		<div
			ref={parentRef}
			className='overflow-y-auto overflow-x-auto'>
			<ul
				style={{
					height: `${rowVirtualizer.getTotalSize()}px`,
					position: 'relative',
				}}>
				{rowVirtualizer.getVirtualItems().map((virtualItem) => {
					const item = items[virtualItem.index];
					return (
						<li
							key={item.value}
							ref={virtualItem.measureElement}
							className={`w-full min-w-max flex-nowrap flex items-center gap-x-2 ${
								!isMultiSelect ? 'cursor-pointer py-4' : 'py-4'
							} ${
								!isMultiSelect && selectedValue?.includes(item.value)
									? 'bg-blue-50'
									: ''
							}`}
							onClick={() => !isMultiSelect && handleClickSelect(item)}
							style={{
								position: 'absolute',
								top: 0,
								left: 0,
								// width: "100%",
								transform: `translateY(${virtualItem.start}px)`,
								wordWrap: 'break-word',
								whiteSpace: 'normal',
							}}>
							{isMultiSelect && (
								<CustomCheckbox
									checked={
										item.value === 'all'
											? rawItems.length > 0 &&
											  rawItems.every((i) => selectedValues.includes(i.value))
											: selectedValues.includes(item.value)
									}
									onChange={() => handleChangeValue(item)}
								/>
							)}
							<span
								className={`text-start ${
									!isMultiSelect ? 'text-sm' : 'text-xs'
								} text-blue-400`}>
								{item.label}
							</span>
						</li>
					);
				})}
			</ul>
		</div>
	);
};
