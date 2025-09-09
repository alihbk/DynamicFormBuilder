export type FieldType = 'text' | 'number' | 'dropdown';

export interface ValidationRule {
    required?: boolean;
    min?: number;
    max?: number;
    message?: string;
}

export interface DropdownOption {
    value: string;
    label: string;
}

export interface FormField {
    id: string;
    type: FieldType;
    label: string;
    placeholder?: string;
    validation: ValidationRule;
    options?: DropdownOption[]; // For dropdown fields
    value?: string | number;
    error?: string;
}

export interface FormStructure {
    id: string;
    title: string;
    fields: FormField[];
    createdAt: Date;
    updatedAt: Date;
}

export interface FormBuilderState {
    currentForm: FormStructure;
    selectedFieldId: string | null;
    draggedFieldId: string | null;
    isPreviewMode: boolean;
    formData: Record<string, string | number>;
    validationErrors: Record<string, string>;
}

export interface FormBuilderActions {
    // Form management
    setFormTitle: (title: string) => void;
    resetForm: () => void;
    loadForm: (form: FormStructure) => void;

    // Field management
    addField: (type: FieldType) => void;
    updateField: (fieldId: string, updates: Partial<FormField>) => void;
    removeField: (fieldId: string) => void;
    reorderFields: (draggedFieldId: string, targetFieldId: string) => void;

    // Field selection and drag state
    selectField: (fieldId: string | null) => void;
    setDraggedField: (fieldId: string | null) => void;

    // Preview mode
    togglePreviewMode: () => void;
    setPreviewMode: (isPreview: boolean) => void;

    // Form data and validation
    updateFormData: (fieldId: string, value: string | number) => void;
    clearFormData: () => void;
    validateField: (fieldId: string) => boolean;
    validateForm: () => boolean;
    clearValidationErrors: () => void;

    // Persistence
    saveToLocalStorage: () => void;
    loadFromLocalStorage: () => boolean;
}
