import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import {
    FormBuilderState,
    FormBuilderActions,
    FormField,
    FormStructure,
    FieldType
} from '../types/form';

const createDefaultForm = (): FormStructure => ({
    id: uuidv4(),
    title: 'Untitled Form',
    fields: [],
    createdAt: new Date(),
    updatedAt: new Date(),
});

const createDefaultField = (type: FieldType): FormField => ({
    id: uuidv4(),
    type,
    label: `${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
    placeholder: `Enter ${type}...`,
    validation: {
        required: false,
        ...(type === 'number' ? { min: 1, max: 100 } : {}),
    },
    ...(type === 'dropdown' ? {
        options: [
            { value: 'option1', label: 'Option 1' },
            { value: 'option2', label: 'Option 2' }
        ]
    } : {}),
});

const STORAGE_KEY = 'form-builder-data';

type FormBuilderStore = FormBuilderState & FormBuilderActions;

export const useFormBuilderStore = create<FormBuilderStore>((set, get) => ({
    // Initial state
    currentForm: createDefaultForm(),
    selectedFieldId: null,
    draggedFieldId: null,
    isPreviewMode: false,
    formData: {},
    validationErrors: {},

    // Form management actions
    setFormTitle: (title: string) =>
        set((state) => ({
            currentForm: {
                ...state.currentForm,
                title,
                updatedAt: new Date(),
            },
        })),

    resetForm: () =>
        set({
            currentForm: createDefaultForm(),
            selectedFieldId: null,
            formData: {},
            validationErrors: {},
            isPreviewMode: false,
        }),

    loadForm: (form: FormStructure) =>
        set({
            currentForm: form,
            selectedFieldId: null,
            formData: {},
            validationErrors: {},
            isPreviewMode: false,
        }),

    // Field management actions
    addField: (type: FieldType) =>
        set((state) => {
            const newField = createDefaultField(type);
            return {
                currentForm: {
                    ...state.currentForm,
                    fields: [...state.currentForm.fields, newField],
                    updatedAt: new Date(),
                },
                selectedFieldId: newField.id,
            };
        }),

    updateField: (fieldId: string, updates: Partial<FormField>) =>
        set((state) => ({
            currentForm: {
                ...state.currentForm,
                fields: state.currentForm.fields.map((field) =>
                    field.id === fieldId ? { ...field, ...updates } : field
                ),
                updatedAt: new Date(),
            },
        })),

    removeField: (fieldId: string) =>
        set((state) => ({
            currentForm: {
                ...state.currentForm,
                fields: state.currentForm.fields.filter((field) => field.id !== fieldId),
                updatedAt: new Date(),
            },
            selectedFieldId: state.selectedFieldId === fieldId ? null : state.selectedFieldId,
            formData: Object.fromEntries(
                Object.entries(state.formData).filter(([key]) => key !== fieldId)
            ),
            validationErrors: Object.fromEntries(
                Object.entries(state.validationErrors).filter(([key]) => key !== fieldId)
            ),
        })),

    reorderFields: (draggedFieldId: string, targetFieldId: string) =>
        set((state) => {
            const fields = [...state.currentForm.fields];
            const dragIndex = fields.findIndex(f => f.id === draggedFieldId);
            const hoverIndex = fields.findIndex(f => f.id === targetFieldId);

            if (dragIndex === -1 || hoverIndex === -1) return state;

            const draggedField = fields[dragIndex];
            fields.splice(dragIndex, 1);
            fields.splice(hoverIndex, 0, draggedField);

            return {
                currentForm: {
                    ...state.currentForm,
                    fields,
                    updatedAt: new Date(),
                },
            };
        }),

    // Field selection and drag state
    selectField: (fieldId: string | null) =>
        set({ selectedFieldId: fieldId }),

    setDraggedField: (fieldId: string | null) =>
        set({ draggedFieldId: fieldId }),

    // Preview mode
    togglePreviewMode: () =>
        set((state) => ({ isPreviewMode: !state.isPreviewMode })),

    setPreviewMode: (isPreview: boolean) =>
        set({ isPreviewMode: isPreview }),

    // Form data and validation
    updateFormData: (fieldId: string, value: string | number) =>
        set((state) => ({
            formData: {
                ...state.formData,
                [fieldId]: value,
            },
            validationErrors: Object.fromEntries(
                Object.entries(state.validationErrors).filter(([key]) => key !== fieldId)
            ),
        })),

    clearFormData: () =>
        set({
            formData: {},
            validationErrors: {},
        }),

    validateField: (fieldId: string): boolean => {
        const state = get();
        const field = state.currentForm.fields.find((f) => f.id === fieldId);
        if (!field) return true;

        const value = state.formData[fieldId];
        const { validation } = field;
        let error = '';

        // Required validation
        if (validation.required && (!value || value === '')) {
            error = validation.message || `${field.label} is required`;
        }

        // Number validation
        if (field.type === 'number' && value !== undefined && value !== '') {
            const numValue = Number(value);
            if (isNaN(numValue)) {
                error = 'Please enter a valid number';
            } else {
                if (validation.min !== undefined && numValue < validation.min) {
                    error = `Value must be at least ${validation.min}`;
                }
                if (validation.max !== undefined && numValue > validation.max) {
                    error = `Value must be at most ${validation.max}`;
                }
            }
        }

        if (error) {
            set((state) => ({
                validationErrors: {
                    ...state.validationErrors,
                    [fieldId]: error,
                },
            }));
            return false;
        }

        return true;
    },

    validateForm: (): boolean => {
        const state = get();
        let isValid = true;
        const errors: Record<string, string> = {};

        state.currentForm.fields.forEach((field) => {
            const value = state.formData[field.id];
            const { validation } = field;

            // Required validation
            if (validation.required && (!value || value === '')) {
                errors[field.id] = validation.message || `${field.label} is required`;
                isValid = false;
            }

            // Number validation
            if (field.type === 'number' && value !== undefined && value !== '') {
                const numValue = Number(value);
                if (isNaN(numValue)) {
                    errors[field.id] = 'Please enter a valid number';
                    isValid = false;
                } else {
                    if (validation.min !== undefined && numValue < validation.min) {
                        errors[field.id] = `Value must be at least ${validation.min}`;
                        isValid = false;
                    }
                    if (validation.max !== undefined && numValue > validation.max) {
                        errors[field.id] = `Value must be at most ${validation.max}`;
                        isValid = false;
                    }
                }
            }
        });

        set({ validationErrors: errors });
        return isValid;
    },

    clearValidationErrors: () =>
        set({ validationErrors: {} }),

    // Persistence
    saveToLocalStorage: () => {
        const state = get();
        const dataToSave = {
            currentForm: state.currentForm,
            formData: state.formData,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    },

    loadFromLocalStorage: (): boolean => {
        try {
            const savedData = localStorage.getItem(STORAGE_KEY);
            if (savedData) {
                const { currentForm, formData } = JSON.parse(savedData);
                set({
                    currentForm: {
                        ...currentForm,
                        createdAt: new Date(currentForm.createdAt),
                        updatedAt: new Date(currentForm.updatedAt),
                    },
                    formData: formData || {},
                    selectedFieldId: null,
                    validationErrors: {},
                    isPreviewMode: false,
                });
                return true;
            }
        } catch (error) {
            console.error('Failed to load form data from localStorage:', error);
        }
        return false;
    },
}));
