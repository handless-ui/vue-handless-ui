import type { TreeNodeData } from "./Tree";

export interface CascaderOption {
    value: string;
    label?: string;
    disabled?: boolean;
    children?: CascaderOption[];
}

export interface CascaderProps {
    options?: CascaderOption[];
    /** 已提交的路径，v-model 绑定 */
    modelValue?: string[];
    "onUpdate:modelValue"?: (path: string[]) => void;
    onChange?: (path: string[]) => void;
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
    placeholder?: string;
    separator?: string;
    changeOnSelect?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
}

export interface TreeSelectProps {
    options?: TreeNodeData[];
    modelValue?: string;
    "onUpdate:modelValue"?: (key: string) => void;
    onSelect?: (key: string) => void;
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
    placeholder?: string;
    defaultExpanded?: string[];
    disabled?: boolean;
    ariaLabel?: string;
}
