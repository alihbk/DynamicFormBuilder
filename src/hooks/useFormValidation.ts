import { useCallback } from 'react';
import { FormField, ValidationRule } from '../types/form';

export interface ValidationResult {
    isValid: boolean;
    error?: string;
}

export const useFormValidation = () => {
    const validateField = useCallback((
        field: FormField,
        value: string | number | undefined
    ): ValidationResult => {
        const { validation } = field;

        // Required validation
        if (validation.required && (!value || value === '')) {
            return {
                isValid: false,
                error: validation.message || `${field.label} is required`
            };
        }

        // Skip further validation if field is empty and not required
        if (!value || value === '') {
            return { isValid: true };
        }

        // Number field specific validation
        if (field.type === 'number') {
            const numValue = Number(value);

            if (isNaN(numValue)) {
                return {
                    isValid: false,
                    error: 'Please enter a valid number'
                };
            }

            if (validation.min !== undefined && numValue < validation.min) {
                return {
                    isValid: false,
                    error: `Value must be at least ${validation.min}`
                };
            }

            if (validation.max !== undefined && numValue > validation.max) {
                return {
                    isValid: false,
                    error: `Value must be at most ${validation.max}`
                };
            }
        }

        return { isValid: true };
    }, []);

    const validateMultipleFields = useCallback((
        fields: FormField[],
        formData: Record<string, string | number>
    ): { isValid: boolean; errors: Record<string, string> } => {
        const errors: Record<string, string> = {};
        let isValid = true;

        fields.forEach(field => {
            const result = validateField(field, formData[field.id]);
            if (!result.isValid && result.error) {
                errors[field.id] = result.error;
                isValid = false;
            }
        });

        return { isValid, errors };
    }, [validateField]);

    const validateByRule = useCallback((
        value: string | number | undefined,
        rule: ValidationRule,
        fieldLabel: string
    ): ValidationResult => {
        // Required validation
        if (rule.required && (!value || value === '')) {
            return {
                isValid: false,
                error: rule.message || `${fieldLabel} is required`
            };
        }

        // Skip further validation if field is empty and not required
        if (!value || value === '') {
            return { isValid: true };
        }

        // Number validation
        if (typeof value === 'number' || !isNaN(Number(value))) {
            const numValue = Number(value);

            if (rule.min !== undefined && numValue < rule.min) {
                return {
                    isValid: false,
                    error: `Value must be at least ${rule.min}`
                };
            }

            if (rule.max !== undefined && numValue > rule.max) {
                return {
                    isValid: false,
                    error: `Value must be at most ${rule.max}`
                };
            }
        }

        return { isValid: true };
    }, []);

    return {
        validateField,
        validateMultipleFields,
        validateByRule,
    };
};
