export interface PopoverProps {
    open?: boolean;
    "onUpdate:open"?: (open: boolean) => void;
    /** 期望朝向，默认 bottom-start */
    placement?: "top" | "bottom" | "left" | "right" | "top-start" | "top-end" | "bottom-start" | "bottom-end" | "left-start" | "left-end" | "right-start" | "right-end";
    /** 与触发器的间距，默认 6 */
    offset?: number;
    ariaLabel?: string;
}
