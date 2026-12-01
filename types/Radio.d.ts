/** 单选组：持有当前选中值，需配合 UiRadio 使用 */
export interface RadioGroupProps {
    /** 当前选中的值，需与某个 UiRadio 的 value 一致（v-model 绑定） */
    modelValue?: string;
    /** 选中项变化时触发，参数为新的选中值 */
    "onUpdate:modelValue"?: (value: string) => void;
    /** 整组禁用 */
    disabled?: boolean;
    /** 无障碍名称，渲染为 radiogroup 的 aria-label */
    ariaLabel?: string;
    /** 组名，透传到子项的 name 属性 */
    name?: string;
    /** 方向键的方向：横向组用左右（默认），纵向组用上下 */
    orientation?: "horizontal" | "vertical";
}

/** 单选项：声明本选项的值 */
export interface RadioProps {
    /** 本选项的值，选中时同步为 Group 的 modelValue */
    value?: string;
    /** 单独禁用本项，会与 Group 的 disabled 取并集 */
    disabled?: boolean;
}
