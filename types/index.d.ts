import type { DefineComponent, App } from "vue";

import type { RadioGroupProps, RadioProps } from "./Radio";
import type { CheckGroupProps, CheckProps } from "./Check";
import type { SwitchProps } from "./Switch";
import type { PopupProps } from "./Popup";
import type { InputProps } from "./Input";

export const UiRadioGroup: DefineComponent<RadioGroupProps>;
export const UiRadio: DefineComponent<RadioProps>;
export const UiCheckGroup: DefineComponent<CheckGroupProps>;
export const UiCheck: DefineComponent<CheckProps>;
export const UiSwitch: DefineComponent<SwitchProps>;
export const UiPopup: DefineComponent<PopupProps>;
export const UiInput: DefineComponent<InputProps>;

export type { RadioGroupProps, RadioProps } from "./Radio";
export type { CheckGroupProps, CheckProps } from "./Check";
export type { SwitchProps } from "./Switch";
export type { PopupProps } from "./Popup";
export type { InputProps } from "./Input";

// 脚本标签 / UMD 全局：window.VueHandlessUI

export as namespace VueHandlessUI;
