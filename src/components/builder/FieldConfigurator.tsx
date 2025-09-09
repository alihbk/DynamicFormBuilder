import React, { memo, useCallback } from "react";
import { FormField, DropdownOption } from "../../types/form";
import { useFormBuilderStore } from "../../store/formBuilderStore";

interface FieldConfiguratorProps {
	field: FormField;
}

export const FieldConfigurator = memo<FieldConfiguratorProps>(({ field }) => {
	const { updateField } = useFormBuilderStore();

	const handleLabelChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			updateField(field.id, { label: e.target.value });
		},
		[field.id, updateField]
	);

	const handlePlaceholderChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			updateField(field.id, { placeholder: e.target.value });
		},
		[field.id, updateField]
	);

	const handleRequiredChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			updateField(field.id, {
				validation: { ...field.validation, required: e.target.checked },
			});
		},
		[field.id, field.validation, updateField]
	);

	const handleMinChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			const value = e.target.value === "" ? undefined : Number(e.target.value);
			updateField(field.id, {
				validation: { ...field.validation, min: value },
			});
		},
		[field.id, field.validation, updateField]
	);

	const handleMaxChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			const value = e.target.value === "" ? undefined : Number(e.target.value);
			updateField(field.id, {
				validation: { ...field.validation, max: value },
			});
		},
		[field.id, field.validation, updateField]
	);

	const handleOptionChange = useCallback(
		(index: number, optionField: keyof DropdownOption, value: string) => {
			const updatedOptions = [...(field.options || [])];
			updatedOptions[index] = {
				...updatedOptions[index],
				[optionField]: value,
			};
			updateField(field.id, { options: updatedOptions });
		},
		[field.id, field.options, updateField]
	);

	const addOption = useCallback(() => {
		const newOption: DropdownOption = {
			value: `option-${Date.now()}`,
			label: "New Option",
		};
		const updatedOptions = [...(field.options || []), newOption];
		updateField(field.id, { options: updatedOptions });
	}, [field.id, field.options, updateField]);

	const removeOption = useCallback(
		(index: number) => {
			const updatedOptions = [...(field.options || [])];
			updatedOptions.splice(index, 1);
			updateField(field.id, { options: updatedOptions });
		},
		[field.id, field.options, updateField]
	);

	return (
		<div className="p-6 space-y-6 h-full overflow-y-auto">
			{/* Header */}
			<div>
				<h3 className="text-lg font-medium text-gray-900">
					Field Configuration
				</h3>
				<p className="text-sm text-gray-500 mt-1">
					Configure the selected field's properties
				</p>
			</div>

			{/* Basic Settings */}
			<div className="space-y-4">
				<h4 className="text-sm font-medium text-gray-900 border-b border-gray-200 pb-2">
					Basic Properties
				</h4>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">
						Field Label
					</label>
					<input
						type="text"
						value={field.label}
						onChange={handleLabelChange}
						className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
						placeholder="Enter field label"
					/>
				</div>

				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">
						Placeholder Text
					</label>
					<input
						type="text"
						value={field.placeholder || ""}
						onChange={handlePlaceholderChange}
						className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
						placeholder="Enter placeholder text"
					/>
				</div>

				<div className="flex items-center">
					<input
						type="checkbox"
						id={`required-${field.id}`}
						checked={field.validation.required || false}
						onChange={handleRequiredChange}
						className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
					/>
					<label
						htmlFor={`required-${field.id}`}
						className="ml-2 block text-sm text-gray-900"
					>
						Required field
					</label>
				</div>
			</div>

			{/* Number Field Validation */}
			{field.type === "number" && (
				<div className="space-y-4">
					<h4 className="text-sm font-medium text-gray-900 border-b border-gray-200 pb-2">
						Number Validation
					</h4>

					<div className="grid grid-cols-2 gap-3">
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Min Value
							</label>
							<input
								type="number"
								value={field.validation.min ?? ""}
								onChange={handleMinChange}
								className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
								placeholder="Min"
							/>
						</div>
						<div>
							<label className="block text-sm font-medium text-gray-700 mb-1">
								Max Value
							</label>
							<input
								type="number"
								value={field.validation.max ?? ""}
								onChange={handleMaxChange}
								className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
								placeholder="Max"
							/>
						</div>
					</div>
				</div>
			)}

			{/* Dropdown Options */}
			{field.type === "dropdown" && (
				<div className="space-y-4">
					<div className="flex items-center justify-between">
						<h4 className="text-sm font-medium text-gray-900">
							Dropdown Options
						</h4>
						<button
							onClick={addOption}
							className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
						>
							<svg
								className="w-4 h-4 mr-1"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M12 6v6m0 0v6m0-6h6m-6 0H6"
								/>
							</svg>
							Add Option
						</button>
					</div>

					<div className="space-y-2">
						{field.options?.map((option, index) => (
							<div
								key={index}
								className="flex gap-2 p-3 bg-gray-50 rounded-md border border-gray-200"
							>
								<input
									type="text"
									value={option.label}
									onChange={e =>
										handleOptionChange(index, "label", e.target.value)
									}
									className="flex-1 px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
									placeholder="Option label"
								/>
								<input
									type="text"
									value={option.value}
									onChange={e =>
										handleOptionChange(index, "value", e.target.value)
									}
									className="flex-1 px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
									placeholder="Option value"
								/>
								<button
									onClick={() => removeOption(index)}
									className="px-2 py-1 text-red-600 hover:bg-red-50 rounded-md"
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
							</div>
						))}
					</div>

					{(!field.options || field.options.length === 0) && (
						<div className="text-center py-6 text-gray-500 text-sm">
							No options added yet. Click "Add Option" to get started.
						</div>
					)}
				</div>
			)}
		</div>
	);
});
