import React, { memo, useState } from "react";
import { useFormBuilderStore } from "../../store/formBuilderStore";
import { FieldRenderer } from "../fields";
import { useFormValidation } from "../../hooks";

export const FormPreview = memo(() => {
	const { currentForm, formData, updateFormData, clearFormData } =
		useFormBuilderStore();
	const { validateMultipleFields } = useFormValidation();
	const [validationErrors, setValidationErrors] = useState<
		Record<string, string>
	>({});

	const handleFieldChange = (fieldId: string, value: any) => {
		updateFormData(fieldId, value);
	};

	const showNotification = (message: string, type: "success" | "error") => {
		const colors = {
			success: "bg-green-500",
			error: "bg-red-500",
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

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		const { isValid, errors } = validateMultipleFields(
			currentForm.fields,
			formData
		);
		setValidationErrors(errors);

		if (isValid) {
			showNotification("Form submitted successfully!", "success");
			console.log("Form Data:", formData);
		} else {
			showNotification(
				"Please fix the validation errors before submitting.",
				"error"
			);
		}
	};

	const handleReset = () => {
		clearFormData();
		setValidationErrors({});
		showNotification("Form reset successfully!", "success");
	};

	if (currentForm.fields.length === 0) {
		return (
			<div className="h-full flex items-center justify-center bg-gray-50">
				<div className="text-center max-w-md">
					<svg
						className="mx-auto h-16 w-16 text-gray-400 mb-6"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
						/>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
						/>
					</svg>
					<h3 className="text-lg font-medium text-gray-900 mb-2">
						No Form to Preview
					</h3>
					<p className="text-gray-500">
						Add some fields in the builder to see a live preview of your form
						here.
					</p>
				</div>
			</div>
		);
	}

	return (
		<div className="h-full">
			{/* Header */}
			<div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
				<h2 className="text-lg font-semibold text-gray-900">Form Preview</h2>
				<p className="text-sm text-gray-600 mt-1">
					Test your form and see how it works
				</p>
			</div>

			{/* Form */}
			<div className="p-6 overflow-y-auto">
				<div className="max-w-2xl mx-auto">
					<form onSubmit={handleSubmit} className="space-y-6">
						{/* Form Title */}
						{currentForm.title && (
							<div className="text-center pb-6 border-b border-gray-200">
								<h1 className="text-2xl font-bold text-gray-900">
									{currentForm.title}
								</h1>
							</div>
						)}

						{/* Form Fields */}
						<div className="space-y-6">
							{currentForm.fields.map(field => (
								<div key={field.id}>
									<FieldRenderer
										field={field}
										value={formData[field.id]}
										onChange={value => handleFieldChange(field.id, value)}
										error={validationErrors[field.id]}
										isPreview={true}
									/>
								</div>
							))}
						</div>

						{/* Form Actions */}
						<div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200">
							<button
								type="submit"
								className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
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
										d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
									/>
								</svg>
								Submit Form
							</button>
							<button
								type="button"
								onClick={handleReset}
								className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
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
								Reset Form
							</button>
						</div>
					</form>

					{/* Debug Info */}
					{Object.keys(formData).length > 0 && (
						<div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
							<h3 className="text-sm font-medium text-gray-900 mb-2 flex items-center">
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
										d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
									/>
								</svg>
								Form Data (Debug)
							</h3>
							<pre className="text-xs text-gray-600 overflow-x-auto bg-white p-3 rounded border font-mono">
								{JSON.stringify(formData, null, 2)}
							</pre>
						</div>
					)}
				</div>
			</div>
		</div>
	);
});
