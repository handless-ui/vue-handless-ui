/** 弹出层遮罩 */
export interface PopupProps {
    /** 是否显示，默认 false */
    modelValue?: boolean;
    /** 点击遮罩触发，通常在这里关闭弹层 */
    onClick?: () => void;
}
