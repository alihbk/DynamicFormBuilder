import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import { NumberField } from "../NumberField";
import { FormField } from "../../../types/form";

const createNumberField = (overrides?: Partial<FormField>): FormField => ({
	id: "test-number-field",
	type: "number",
	label: "Test Number Field",
	placeholder: "Enter a number",
	validation: {
		required: false,
		min: 1,
		max: 100,
	},
	...overrides,
});

describe("NumberField", () => {
	it("renders with correct label and placeholder", () => {
		const field = createNumberField();
		render(<NumberField field={field} isPreview={true} onChange={() => {}} />);

		expect(screen.getByLabelText("Test Number Field")).toBeInTheDocument();
		expect(screen.getByPlaceholderText("Enter a number")).toBeInTheDocument();
	});

	it("shows required indicator when field is required", () => {
		const field = createNumberField({
			validation: { required: true, min: 1, max: 100 },
		});

		render(<NumberField field={field} isPreview={true} onChange={() => {}} />);

		expect(screen.getByText("*")).toBeInTheDocument();
	});

	it("displays validation range when min and max are set", () => {
		const field = createNumberField();
		render(<NumberField field={field} isPreview={true} onChange={() => {}} />);

		expect(screen.getByText("Range: 1 - 100")).toBeInTheDocument();
	});

	it("calls onChange with numeric value when user types valid number", () => {
		const field = createNumberField();
		const mockOnChange = vi.fn();

		render(
			<NumberField field={field} isPreview={true} onChange={mockOnChange} />
		);

		const input = screen.getByRole("spinbutton");
		fireEvent.change(input, { target: { value: "42" } });

		expect(mockOnChange).toHaveBeenCalledWith(42);
	});

	it("handles empty input correctly", () => {
		const field = createNumberField();
		const mockOnChange = vi.fn();

		render(
			<NumberField
				field={field}
				value={42}
				isPreview={true}
				onChange={mockOnChange}
			/>
		);

		const input = screen.getByRole("spinbutton");
		fireEvent.change(input, { target: { value: "" } });

		expect(mockOnChange).toHaveBeenCalledWith("");
	});

	it("displays error message when provided", () => {
		const field = createNumberField();
		const errorMessage = "Value must be between 1 and 100";

		render(
			<NumberField
				field={field}
				isPreview={true}
				onChange={() => {}}
				error={errorMessage}
			/>
		);

		expect(screen.getByText(errorMessage)).toBeInTheDocument();
	});

	it("applies error styling when error is present", () => {
		const field = createNumberField();
		const errorMessage = "Invalid value";

		render(
			<NumberField
				field={field}
				isPreview={true}
				onChange={() => {}}
				error={errorMessage}
			/>
		);

		const input = screen.getByRole("spinbutton");
		expect(input).toHaveClass("border-red-300");
	});

	it("is disabled when not in preview mode", () => {
		const field = createNumberField();

		render(<NumberField field={field} isPreview={false} onChange={() => {}} />);

		const input = screen.getByRole("spinbutton");
		expect(input).toBeDisabled();
		expect(input).toHaveClass("bg-gray-50", "cursor-not-allowed");
	});

	it("sets min and max attributes correctly", () => {
		const field = createNumberField({
			validation: { min: 5, max: 50 },
		});

		render(<NumberField field={field} isPreview={true} onChange={() => {}} />);

		const input = screen.getByRole("spinbutton");
		expect(input).toHaveAttribute("min", "5");
		expect(input).toHaveAttribute("max", "50");
	});
});
