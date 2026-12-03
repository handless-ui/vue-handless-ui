export interface NumberInputProps {
    /** 受控值，清空时为 undefined（v-model） */
    modelValue?: number;
    "onUpdate:modelValue"?: (value: number | undefined) => void;
    onChange?: (value: number | undefined) => void;
    min?: number;
    max?: number;
    /** 步进值，默认 1 */
    step?: number;
    /** 小数位数，-1 表示不处理 */
    precision?: number;
    disabled?: boolean;
    ariaLabel?: string;
}
