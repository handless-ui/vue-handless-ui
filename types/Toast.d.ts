export interface ToastProps {
    open?: boolean;
    /** 回写 v-model:open：到点或点关闭按钮时置为 false */
    "onUpdate:open"?: (open: boolean) => void;
    /** 额外抛出的语义事件 */
    onClose?: () => void;
    /** 自动关闭毫秒数，0 表示不自动关闭，默认 3000 */
    duration?: number;
    placement?: "top-left" | "top" | "top-right" | "bottom-left" | "bottom" | "bottom-right";
    /** 语义色，error 会用 assertive 播报 */
    tone?: "info" | "success" | "error";
    ariaLabel?: string;
    closeLabel?: string;
    showClose?: boolean;
}
