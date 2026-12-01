import type { InjectionKey } from "vue";

/** 单选组向子项暴露的上下文（reactive 对象，子项直接读属性即可获得响应式） */
export interface RadioGroupContextValue {
    /** 组级禁用，子项继承 */
    disabled: boolean;
    /** 组名，渲染到子项的 name 属性上，方便表单语义 */
    name?: string;
    /** 当前选中值 */
    selected?: string;
    /** 选中某个值，由 Group 统一去重并回传 */
    select: (value: string) => void;
}

/** 多选组向子项暴露的上下文 */
export interface CheckGroupContextValue {
    /** 组级禁用，子项继承 */
    disabled: boolean;
    /** 组名，渲染到子项的 name 属性上，方便表单语义 */
    name?: string;
    /** 当前选中值集合 */
    values: string[];
    /** 切换某个值 */
    toggle: (value: string) => void;
}

/** 用 Symbol 做注入键：不会和业务自己的 provide/inject 撞名 */
export const radioContextKey: InjectionKey<RadioGroupContextValue> = Symbol("UiRadioGroup");
export const checkContextKey: InjectionKey<CheckGroupContextValue> = Symbol("UiCheckGroup");
