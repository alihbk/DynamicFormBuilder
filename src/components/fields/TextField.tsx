import React, { memo } from "react";
import { FormField } from "../../types/form";

interface TextFieldProps {
	field: FormField;
	value?: string;
	onChange?: (value: string) => void;
	error?: string;
	isPreview?: boolean;
}

export const TextField = memo<TextFieldProps>(
	({ field, value = "", onChange, error, isPreview = false }) => {
		const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
			onChange?.(e.target.value);
		};

		const inputId = `field-${field.id}`;

		return (
			<div className="space-y-2">
				<label
					htmlFor={inputId}
					className="block text-sm font-medium text-gray-700"
				>
					{field.label}
					{field.validation.required && (
						<span className="text-red-500 ml-1">*</span>
					)}
				</label>
				<input
					id={inputId}
					type="text"
					value={value}
					onChange={handleChange}
					placeholder={field.placeholder}
					disabled={!isPreview}
					className={`block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-1 sm:text-sm transition-colors ${
						error
							? "border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500"
							: "border-gray-300 focus:ring-primary-500 focus:border-primary-500"
					} ${!isPreview ? "bg-gray-50 cursor-not-allowed" : "bg-white"}`}
				/>
				{error && (
					<p className="text-sm text-red-600 flex items-center">
						<svg
							className="w-4 h-4 mr-1"
							fill="currentColor"
							viewBox="0 0 20 20"
						>
							<path
								fillRule="evenodd"
								d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
								clipRule="evenodd"
							/>
						</svg>
						{error}
					</p>
				)}
			</div>
		);
	}
);
