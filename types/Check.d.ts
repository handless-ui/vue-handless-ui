/** 多选组：持有选中值集合，需配合 UiCheck 使用 */
export interface CheckGroupProps {
    /** 当前选中的值集合（v-model 绑定） */
    modelValue?: Array<string>;
    /** 任一选项变化时触发，参数是新的数组副本 */
    "onUpdate:modelValue"?: (value: Array<string>) => void;
    /** 整组禁用 */
    disabled?: boolean;
    /** 无障碍名称，渲染为 group 的 aria-label */
    ariaLabel?: string;
    /** 组名，透传到子项的 name 属性 */
    name?: string;
}

/** 多选项：声明本选项的值 */
export interface CheckProps {
    /** 本选项的值，点击时加入或移出 Group 的数组 */
    value?: string;
    /** 单独禁用本项，会与 Group 的 disabled 取并集 */
    disabled?: boolean;
}
