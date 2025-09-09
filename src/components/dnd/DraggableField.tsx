import React, { memo } from "react";
import { useDrag, useDrop } from "react-dnd";
import { FormField } from "../../types/form";
import { useFormBuilderStore } from "../../store/formBuilderStore";

interface DraggableFieldProps {
	field: FormField;
	isSelected: boolean;
	onSelect: () => void;
	onRemove: () => void;
	children: React.ReactNode;
}

export const DraggableField = memo<DraggableFieldProps>(
	({ field, isSelected, onSelect, onRemove, children }) => {
		const { reorderFields } = useFormBuilderStore();

		const [{ isDragging }, dragRef] = useDrag({
			type: "FIELD",
			item: { id: field.id, type: field.type },
			collect: monitor => ({
				isDragging: monitor.isDragging(),
			}),
		});

		const [{ isOver }, dropRef] = useDrop({
			accept: "FIELD",
			hover: (draggedItem: { id: string }) => {
				if (draggedItem.id !== field.id) {
					reorderFields(draggedItem.id, field.id);
				}
			},
			collect: monitor => ({
				isOver: monitor.isOver(),
			}),
		});

		const ref = (node: HTMLDivElement | null) => {
			dragRef(dropRef(node));
		};

		return (
			<div
				ref={ref}
				onClick={onSelect}
				className={`group relative p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
					isDragging ? "opacity-50 scale-95" : "opacity-100"
				} ${
					isSelected
						? "border-primary-500 bg-primary-50 shadow-sm"
						: "border-gray-200 hover:border-gray-300 bg-white hover:shadow-sm"
				} ${isOver ? "bg-primary-50 border-primary-300" : ""}`}
			>
				{/* Drag Handle */}
				<div className="absolute left-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
					<svg
						className="w-4 h-4 text-gray-400 cursor-grab active:cursor-grabbing"
						fill="currentColor"
						viewBox="0 0 20 20"
					>
						<path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
					</svg>
				</div>

				{/* Remove Button */}
				<button
					onClick={e => {
						e.stopPropagation();
						onRemove();
					}}
					className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
					title="Remove field"
				>
					<svg
						className="w-4 h-4"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M6 18L18 6M6 6l12 12"
						/>
					</svg>
				</button>

				{/* Field Content */}
				<div className="pl-6 pr-8">{children}</div>

				{/* Field Type Badge */}
				<div className="absolute bottom-2 right-2">
					<span
						className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
							isSelected
								? "bg-primary-100 text-primary-800"
								: "bg-gray-100 text-gray-600"
						}`}
					>
						{field.type}
					</span>
				</div>
			</div>
		);
	}
);
