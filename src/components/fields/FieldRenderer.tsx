import { memo } from "react";
import { FormField } from "../../types/form";
import { TextField } from "./TextField";
import { NumberField } from "./NumberField";
import { DropdownField } from "./DropdownField";

interface FieldRendererProps {
	field: FormField;
	value?: string | number;
	onChange?: (value: string | number) => void;
	error?: string;
	isPreview?: boolean;
}

export const FieldRenderer = memo<FieldRendererProps>(
	({ field, value, onChange, error, isPreview = false }) => {
		const handleChange = (newValue: string | number) => {
			onChange?.(newValue);
		};

		switch (field.type) {
			case "text":
				return (
					<TextField
						field={field}
						value={value as string}
						onChange={handleChange}
						error={error}
						isPreview={isPreview}
					/>
				);
			case "number":
				return (
					<NumberField
						field={field}
						value={value}
						onChange={handleChange}
						error={error}
						isPreview={isPreview}
					/>
				);
			case "dropdown":
				return (
					<DropdownField
						field={field}
						value={value as string}
						onChange={handleChange}
						error={error}
						isPreview={isPreview}
					/>
				);
			default:
				return <div>Unknown field type: {field.type}</div>;
		}
	}
);
