export interface MultiSelectOption {
    value: string;
    label?: string;
    disabled?: boolean;
}

export interface MultiSelectProps {
    /** 已选中的值列表（v-model） */
    modelValue?: string[];
    "onUpdate:modelValue"?: (value: string[]) => void;
    options?: MultiSelectOption[];
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
    /** 勾选 / 取消勾选时触发，回传新数组 */
    onChange?: (value: string[]) => void;
    disabled?: boolean;
    placeholder?: string;
    ariaLabel?: string;
}
