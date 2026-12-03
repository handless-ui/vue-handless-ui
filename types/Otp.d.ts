export interface OtpProps {
    /** 已输入的验证码（v-model） */
    modelValue?: string;
    "onUpdate:modelValue"?: (value: string) => void;
    onChange?: (value: string) => void;
    /** 位数，默认 6 */
    length?: number;
    /** numeric 只允许数字（默认），text 允许任意文本 */
    type?: "numeric" | "text";
    /** 以密码形式展示 */
    mask?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
}
