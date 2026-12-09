export interface CollapsibleProps {
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
    "onOpenChange"?: (open: boolean) => void;
    /** 触发器文案，通常用 #trigger 插槽 */
    trigger?: string;
    disabled?: boolean;
    ariaLabel?: string;
}

export interface AccordionItemData {
    key: string;
    title: string;
    disabled?: boolean;
}

export interface AccordionProps {
    items?: AccordionItemData[];
    /** 展开的 key 列表，v-model 绑定 */
    modelValue?: string[];
    "onUpdate:modelValue"?: (value: string[]) => void;
    onChange?: (value: string[]) => void;
    multiple?: boolean;
}

export interface TabItemData {
    key: string;
    label: string;
    disabled?: boolean;
}

export interface TabsProps {
    items?: TabItemData[];
    modelValue?: string;
    "onUpdate:modelValue"?: (value: string) => void;
    onChange?: (value: string) => void;
    orientation?: "horizontal" | "vertical";
    ariaLabel?: string;
}
