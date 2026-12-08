export interface MenuItem {
    /** 唯一标识，选中时回传 */
    key: string;
    label: string;
    disabled?: boolean;
    /** 危险操作，输出 danger class 供你染成红色 */
    danger?: boolean;
}

export interface DropdownMenuProps {
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
    items?: MenuItem[];
    /** 选中某项时触发 */
    onSelect?: (key: string) => void;
    placement?: "top" | "bottom" | "left" | "right" | "top-start" | "top-end" | "bottom-start" | "bottom-end";
    ariaLabel?: string;
}

export interface ContextMenuProps {
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
    items?: MenuItem[];
    onSelect?: (key: string) => void;
    ariaLabel?: string;
}
