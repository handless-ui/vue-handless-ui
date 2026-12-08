export interface DialogProps {
    /** 是否打开（可用 v-model:open） */
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
    /** 出现位置，默认 center */
    placement?: "center" | "top" | "bottom" | "left" | "right";
    title?: string;
    description?: string;
    ariaLabel?: string;
    closeOnEsc?: boolean;
    closeOnOverlay?: boolean;
    lockScroll?: boolean;
    showClose?: boolean;
}

export interface AlertDialogProps {
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
    title?: string;
    description?: string;
    ariaLabel?: string;
}

export interface DrawerProps {
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
    /** 从哪边滑出，默认 right */
    placement?: "left" | "right" | "bottom" | "top";
    title?: string;
    description?: string;
    ariaLabel?: string;
    closeOnEsc?: boolean;
    closeOnOverlay?: boolean;
    lockScroll?: boolean;
    showClose?: boolean;
}
