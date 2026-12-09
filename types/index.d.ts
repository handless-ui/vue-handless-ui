import type { DefineComponent, App } from "vue";

import type { RadioGroupProps, RadioProps } from "./Radio";
import type { CheckGroupProps, CheckProps } from "./Check";
import type { SwitchProps } from "./Switch";
import type { PopupProps } from "./Popup";
import type { InputProps } from "./Input";
import type { SelectProps } from "./Select";
import type { MultiSelectProps } from "./MultiSelect";
import type { ComboboxProps } from "./Combobox";
import type { SliderProps } from "./Slider";
import type { OtpProps } from "./Otp";
import type { NumberInputProps } from "./NumberInput";
import type { TagInputProps } from "./TagInput";
import type { RatingProps } from "./Rating";
import type { FileUploadProps } from "./FileUpload";
import type { MentionProps } from "./Mention";
import type { DialogProps, AlertDialogProps, DrawerProps } from "./Dialog";
import type { PopoverProps } from "./Popover";
import type { DropdownMenuProps, ContextMenuProps } from "./Menu";

export const UiRadioGroup: DefineComponent<RadioGroupProps>;
export const UiRadio: DefineComponent<RadioProps>;
export const UiCheckGroup: DefineComponent<CheckGroupProps>;
export const UiCheck: DefineComponent<CheckProps>;
export const UiSwitch: DefineComponent<SwitchProps>;
export const UiPopup: DefineComponent<PopupProps>;
export const UiInput: DefineComponent<InputProps>;
export const UiSelect: DefineComponent<SelectProps>;
export const UiMultiSelect: DefineComponent<MultiSelectProps>;
export const UiCombobox: DefineComponent<ComboboxProps>;
export const UiSlider: DefineComponent<SliderProps>;
export const UiOtp: DefineComponent<OtpProps>;
export const UiNumberInput: DefineComponent<NumberInputProps>;
export const UiTagInput: DefineComponent<TagInputProps>;
export const UiRating: DefineComponent<RatingProps>;
export const UiFileUpload: DefineComponent<FileUploadProps>;
export const UiMention: DefineComponent<MentionProps>;
export const UiDialog: DefineComponent<DialogProps>;
export const UiAlertDialog: DefineComponent<AlertDialogProps>;
export const UiDrawer: DefineComponent<DrawerProps>;
export const UiPopover: DefineComponent<PopoverProps>;
export const UiDropdownMenu: DefineComponent<DropdownMenuProps>;
export const UiContextMenu: DefineComponent<ContextMenuProps>;

export type { RadioGroupProps, RadioProps } from "./Radio";
export type { CheckGroupProps, CheckProps } from "./Check";
export type { SwitchProps } from "./Switch";
export type { PopupProps } from "./Popup";
export type { InputProps } from "./Input";
export type { SelectProps, SelectOption } from "./Select";
export type { MultiSelectProps, MultiSelectOption } from "./MultiSelect";
export type { ComboboxProps, ComboboxOption } from "./Combobox";
export type { SliderProps } from "./Slider";
export type { OtpProps } from "./Otp";
export type { NumberInputProps } from "./NumberInput";
export type { TagInputProps } from "./TagInput";
export type { RatingProps } from "./Rating";
export type { FileUploadProps, UploadFileItem } from "./FileUpload";
export type { MentionProps, MentionOption } from "./Mention";
export type { DialogProps, AlertDialogProps, DrawerProps } from "./Dialog";
export type { PopoverProps } from "./Popover";
export type { DropdownMenuProps, ContextMenuProps, MenuItem } from "./Menu";

// 脚本标签 / UMD 全局：window.VueHandlessUI

export as namespace VueHandlessUI;
