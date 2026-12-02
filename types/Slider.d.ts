export interface SliderProps {
    /** 受控值，传数组即为范围模式（v-model） */
    modelValue?: number | number[];
    "onUpdate:modelValue"?: (value: number | number[]) => void;
    onChange?: (value: number | number[]) => void;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    ariaLabel?: string;
}
