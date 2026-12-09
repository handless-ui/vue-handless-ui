export interface TreeNodeData {
    key: string;
    label: string;
    disabled?: boolean;
    children?: TreeNodeData[];
}

export interface TreeProps {
    items?: TreeNodeData[];
    /** 选中的 key 列表，v-model 绑定 */
    modelValue?: string[];
    "onUpdate:modelValue"?: (value: string[]) => void;
    onSelect?: (value: string[]) => void;
    multiple?: boolean;
    expanded?: string[];
    "onUpdate:expanded"?: (expanded: string[]) => void;
    defaultExpanded?: string[];
    changeOnSelect?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
}
