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
import type { ToastProps } from "./Toast";
import type { CollapsibleProps, AccordionProps, TabsProps } from "./Collapse";
import type { TreeProps } from "./Tree";
import type { VirtualListProps, InfiniteScrollProps } from "./Data";
import type { CascaderProps, TreeSelectProps } from "./Cascade";

/** 单选组 */
export const UiRadioGroup: DefineComponent<RadioGroupProps>;
/** 单选项（需配合 UiRadioGroup 使用） */
export const UiRadio: DefineComponent<RadioProps>;
/** 多选组 */
export const UiCheckGroup: DefineComponent<CheckGroupProps>;
/** 多选项（需配合 UiCheckGroup 使用） */
export const UiCheck: DefineComponent<CheckProps>;
/** 开关 */
export const UiSwitch: DefineComponent<SwitchProps>;
/** 弹出层遮罩 */
export const UiPopup: DefineComponent<PopupProps>;
/** 文本输入框 */
export const UiInput: DefineComponent<InputProps>;

/** 下拉选择 */
export const UiSelect: DefineComponent<SelectProps>;
/** 下拉多选 */
export const UiMultiSelect: DefineComponent<MultiSelectProps>;
/** 可输入的下拉选择 */
export const UiCombobox: DefineComponent<ComboboxProps>;
/** 滑块，支持范围值 */
export const UiSlider: DefineComponent<SliderProps>;
/** 验证码输入 */
export const UiOtp: DefineComponent<OtpProps>;
/** 数字输入 */
export const UiNumberInput: DefineComponent<NumberInputProps>;
/** 标签输入 */
export const UiTagInput: DefineComponent<TagInputProps>;
/** 评分 */
export const UiRating: DefineComponent<RatingProps>;
/** 文件上传队列 */
export const UiFileUpload: DefineComponent<FileUploadProps>;
/** 提及输入 */
export const UiMention: DefineComponent<MentionProps>;

/** 模态对话框 */
export const UiDialog: DefineComponent<DialogProps>;
/** 确认型弹窗（必须点按钮才会关闭） */
export const UiAlertDialog: DefineComponent<AlertDialogProps>;
/** 侧边抽屉 */
export const UiDrawer: DefineComponent<DrawerProps>;
/** 气泡浮层 */
export const UiPopover: DefineComponent<PopoverProps>;
/** 下拉菜单 */
export const UiDropdownMenu: DefineComponent<DropdownMenuProps>;
/** 右键菜单 */
export const UiContextMenu: DefineComponent<ContextMenuProps>;
/** 轻提示 */
export const UiToast: DefineComponent<ToastProps>;

/** 折叠面板 */
export const UiCollapsible: DefineComponent<CollapsibleProps>;
/** 手风琴 */
export const UiAccordion: DefineComponent<AccordionProps>;
/** 标签页 */
export const UiTabs: DefineComponent<TabsProps>;
/** 树形选择 */
export const UiTree: DefineComponent<TreeProps>;
/** 虚拟滚动列表 */
export const UiVirtualList: DefineComponent<VirtualListProps>;
/** 触底加载 */
export const UiInfiniteScroll: DefineComponent<InfiniteScrollProps>;
/** 级联选择 */
export const UiCascader: DefineComponent<CascaderProps>;
/** 树形下拉选择 */
export const UiTreeSelect: DefineComponent<TreeSelectProps>;

/** 插件：app.use(...) 时全局注册全部组件 */
export interface VueHandlessUIPlugin {
    install(app: App): void;
}

declare const plugin: VueHandlessUIPlugin;
export default plugin;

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
export type { ToastProps } from "./Toast";
export type { CollapsibleProps, AccordionProps, AccordionItemData, TabsProps, TabItemData } from "./Collapse";
export type { TreeProps, TreeNodeData } from "./Tree";
export type { VirtualListProps, InfiniteScrollProps } from "./Data";
export type { CascaderProps, CascaderOption, TreeSelectProps } from "./Cascade";

// 脚本标签 / UMD 全局：window.VueHandlessUI
export as namespace VueHandlessUI;
