export interface SelectOption {
    /** 选项值，同时作为选中后回传的标识 */
    value: string;
    /** 展示文案，缺省时直接显示 value */
    label?: string;
    /** 不可选 */
    disabled?: boolean;
}

/** 下拉选择：options 数组 + v-model，内部渲染 ui-select-trigger / ui-select-item */
export interface SelectProps {
    /** 当前选中的值（v-model） */
    modelValue?: string;
    "onUpdate:modelValue"?: (value: string) => void;
    /** 选项列表 */
    options?: SelectOption[];
    /** 展开状态（v-model:open） */
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
    /** 选中某一项时触发 */
    onChange?: (value: string) => void;
    disabled?: boolean;
    placeholder?: string;
    ariaLabel?: string;
}
