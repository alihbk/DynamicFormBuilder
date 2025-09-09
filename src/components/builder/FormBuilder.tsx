import React, { memo, useCallback } from "react";
import { FieldType } from "../../types/form";
import { useFormBuilderStore } from "../../store/formBuilderStore";
import { DraggableField } from "../dnd";
import { FieldRenderer } from "../fields";
import { FieldConfigurator } from "./FieldConfigurator";

const FIELD_TYPES: {
	type: FieldType;
	label: string;
	icon: React.ReactNode;
	description: string;
}[] = [
	{
		type: "text",
		label: "Text Input",
		description: "Single line text input",
		icon: (
			<svg
				className="w-5 h-5"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M4 6h16M4 12h16M4 18h7"
				/>
			</svg>
		),
	},
	{
		type: "number",
		label: "Number Input",
		description: "Numeric input with validation",
		icon: (
			<svg
				className="w-5 h-5"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
				/>
			</svg>
		),
	},
	{
		type: "dropdown",
		label: "Dropdown Select",
		description: "Select from multiple options",
		icon: (
			<svg
				className="w-5 h-5"
				fill="none"
				stroke="currentColor"
				viewBox="0 0 24 24"
			>
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M19 9l-7 7-7-7"
				/>
			</svg>
		),
	},
];

export const FormBuilder = memo(() => {
	const {
		currentForm,
		selectedFieldId,
		addField,
		removeField,
		selectField,
		setFormTitle,
		saveToLocalStorage,
		loadFromLocalStorage,
		resetForm,
	} = useFormBuilderStore();

	const selectedField = currentForm.fields.find(
		field => field.id === selectedFieldId
	);

	const handleAddField = useCallback(
		(type: FieldType) => {
			addField(type);
		},
		[addField]
	);

	const handleFieldSelect = useCallback(
		(fieldId: string) => {
			selectField(fieldId);
		},
		[selectField]
	);

	const handleFieldRemove = useCallback(
		(fieldId: string) => {
			removeField(fieldId);
		},
		[removeField]
	);

	const handleFormTitleChange = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			setFormTitle(e.target.value);
		},
		[setFormTitle]
	);

	const showNotification = (
		message: string,
		type: "success" | "info" | "warning"
	) => {
		const colors = {
			success: "bg-green-500",
			info: "bg-blue-500",
			warning: "bg-orange-500",
		};

		const notification = document.createElement("div");
		notification.className = `fixed top-4 right-4 ${colors[type]} text-white px-4 py-2 rounded-lg shadow-lg z-50 transition-all duration-300`;
		notification.innerHTML = message;
		document.body.appendChild(notification);
		setTimeout(() => {
			notification.style.opacity = "0";
			setTimeout(() => document.body.removeChild(notification), 300);
		}, 2500);
	};

	const handleSave = useCallback(() => {
		saveToLocalStorage();
		showNotification("Form saved successfully!", "success");
	}, [saveToLocalStorage]);

	const handleLoad = useCallback(() => {
		loadFromLocalStorage();
		showNotification("Form loaded successfully!", "info");
	}, [loadFromLocalStorage]);

	const handleReset = useCallback(() => {
		if (
			confirm(
				"Are you sure you want to reset the form? This will delete all fields."
			)
		) {
			resetForm();
			showNotification("Form reset successfully!", "warning");
		}
	}, [resetForm]);

	return (
		<div className="h-full">
			{/* Clean Header */}
			<div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
				<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
					<div>
						<h2 className="text-lg font-semibold text-gray-900">
							Form Builder
						</h2>
						<p className="text-sm text-gray-600 mt-1">sanbuk</p>
					</div>
					<div className="flex gap-2">
						<button
							onClick={handleLoad}
							className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
						>
							<svg
								className="w-4 h-4 mr-2"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
								/>
							</svg>
							Load
						</button>
						<button
							onClick={handleSave}
							className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
						>
							<svg
								className="w-4 h-4 mr-2"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3-3m0 0l-3 3m3-3v12"
								/>
							</svg>
							Save
						</button>
						<button
							onClick={handleReset}
							className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
						>
							<svg
								className="w-4 h-4 mr-2"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
								/>
							</svg>
							Reset
						</button>
					</div>
				</div>

				{/* Form Title Input */}
				<div className="mt-4">
					<label className="block text-sm font-medium text-gray-700 mb-2">
						Form Title
					</label>
					<input
						type="text"
						value={currentForm.title}
						onChange={handleFormTitleChange}
						className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
						placeholder="Enter your form title..."
					/>
				</div>
			</div>

			<div className="flex flex-col lg:flex-row h-full">
				{/* Left Panel - Form Fields */}
				<div className="flex-1 p-6">
					{/* Field Type Buttons */}
					<div className="mb-8">
						<h3 className="text-sm font-medium text-gray-900 mb-4">
							Add Fields
						</h3>
						<div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
							{FIELD_TYPES.map(({ type, label, icon, description }) => (
								<button
									key={type}
									onClick={() => handleAddField(type)}
									className="group relative p-4 text-left border border-gray-300 rounded-lg hover:border-gray-400 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 bg-white"
								>
									<div className="flex items-center space-x-3">
										<div className="flex-shrink-0 text-gray-600 group-hover:text-primary-600 transition-colors">
											{icon}
										</div>
										<div className="flex-1 min-w-0">
											<p className="text-sm font-medium text-gray-900 group-hover:text-primary-900">
												{label}
											</p>
											<p className="text-xs text-gray-500 group-hover:text-primary-700">
												{description}
											</p>
										</div>
									</div>
								</button>
							))}
						</div>
					</div>

					{/* Form Structure */}
					<div>
						<div className="flex items-center justify-between mb-4">
							<h3 className="text-sm font-medium text-gray-900">
								Form Structure
							</h3>
							{currentForm.fields.length > 0 && (
								<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
									{currentForm.fields.length} field
									{currentForm.fields.length !== 1 ? "s" : ""}
								</span>
							)}
						</div>

						{currentForm.fields.length === 0 ? (
							<div className="text-center py-12 border-2 border-gray-300 border-dashed rounded-lg">
								<svg
									className="mx-auto h-12 w-12 text-gray-400"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2z"
									/>
								</svg>
								<h3 className="mt-2 text-sm font-medium text-gray-900">
									No fields added yet
								</h3>
								<p className="mt-1 text-sm text-gray-500">
									Get started by adding a field component above.
								</p>
							</div>
						) : (
							<div className="space-y-3">
								{currentForm.fields.map((field, index) => (
									<DraggableField
										key={field.id}
										field={field}
										isSelected={field.id === selectedFieldId}
										onSelect={() => handleFieldSelect(field.id)}
										onRemove={() => handleFieldRemove(field.id)}
									>
										<div className="flex items-center space-x-3">
											<span className="flex-shrink-0 w-6 h-6 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center text-xs font-medium">
												{index + 1}
											</span>
											<div className="flex-1">
												<FieldRenderer field={field} isPreview={false} />
											</div>
										</div>
									</DraggableField>
								))}
							</div>
						)}
					</div>
				</div>

				{/* Right Panel - Field Configuration */}
				<div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-gray-200 bg-gray-50">
					{selectedField ? (
						<FieldConfigurator field={selectedField} />
					) : (
						<div className="p-6 text-center">
							<svg
								className="mx-auto h-12 w-12 text-gray-400 mb-4"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
								/>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
								/>
							</svg>
							<h3 className="text-sm font-medium text-gray-900 mb-2">
								Field Configuration
							</h3>
							<p className="text-sm text-gray-500">
								Select a field from the form structure to configure its
								properties and validation rules.
							</p>
						</div>
					)}
				</div>
			</div>
		</div>
	);
});
