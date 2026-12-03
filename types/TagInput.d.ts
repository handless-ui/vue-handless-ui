export interface TagInputProps {
    /** 已添加的标签（v-model） */
    modelValue?: string[];
    "onUpdate:modelValue"?: (value: string[]) => void;
    onChange?: (value: string[]) => void;
    /** 最多允许的标签数 */
    max?: number;
    disabled?: boolean;
    placeholder?: string;
    ariaLabel?: string;
}
