export interface RatingProps {
    /** 当前分数（v-model） */
    modelValue?: number;
    "onUpdate:modelValue"?: (value: number) => void;
    onChange?: (value: number) => void;
    /** 星星总数，默认 5 */
    max?: number;
    /** 允许半星 */
    allowHalf?: boolean;
    /** 只读展示 */
    readOnly?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
}
