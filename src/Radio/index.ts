import { defineComponent, h, renderSlot, inject } from 'vue';
import { radioContextKey } from "../Context";

export default defineComponent({
    name: 'UiRadio',
    props: {
        /** 本选项的值 */
        value: {
            type: String
        },
        /** 单独禁用本项，会与 Group 的 disabled 取并集 */
        disabled: {
            type: Boolean,
            default: false
        }
    },
    setup(props, { slots }) {
        let context = inject(radioContextKey);
        if (!context) {
            throw new Error("UiRadio 必须放在 UiRadioGroup 内使用");
        }

        return () => {
            let value = props.value === void 0 ? "" : String(props.value);
            let disabled = props.disabled || context.disabled;
            // 选中与否由 Group 的当前值推导，组件不再维护一份会漂移的本地状态
            let isChecked = context.selected !== void 0 && context.selected === value;

            return h("ui-radio", {
                class: ["ui-radio", isChecked ? "checked" : "unchecked", disabled ? "disabled" : ""],
                role: "radio",
                "aria-checked": String(isChecked),
                "aria-disabled": disabled ? "true" : undefined,
                name: context.name,
                tabindex: disabled ? -1 : (isChecked ? 0 : -1),
                "data-state": isChecked ? "checked" : "unchecked",
                "data-ui-roving": "",
                "data-value": value,
                style: {
                    cursor: disabled ? "not-allowed" : "pointer",
                    userSelect: "none"
                },
                onClick() {
                    if (disabled || isChecked) return;
                    context.select(value);
                },
                onKeydown(event: KeyboardEvent) {
                    if (disabled) return;
                    if (event.key === " " || event.key === "Enter") {
                        event.preventDefault();
                        if (!isChecked) context.select(value);
                    }
                }
            }, [renderSlot(slots, "default", {})]);
        };
    }
});
