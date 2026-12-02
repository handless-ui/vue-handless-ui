export interface ComboboxOption {
    value: string;
    label?: string;
    disabled?: boolean;
}

export interface ComboboxProps {
    modelValue?: string;
    "onUpdate:modelValue"?: (value: string) => void;
    options?: ComboboxOption[];
    "onUpdate:open"?: (open: boolean) => void;
    onChange?: (value: string) => void;
    disabled?: boolean;
    placeholder?: string;
    ariaLabel?: string;
}
