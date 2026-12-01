import { defineComponent, h, renderSlot, inject } from 'vue';
import { throttle } from "oipage/web/throttle/index";
import { checkContextKey } from "../Context";

export default defineComponent({
    name: 'UiCheck',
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
        let context = inject(checkContextKey);
        if (!context) {
            throw new Error("UiCheck 必须放在 UiCheckGroup 内使用");
        }

        let toggle = throttle((disabled: boolean, value: string) => {
            if (disabled) return;
            context.toggle(value);
        }, {
            keep: true,
            opportunity: "begin"
        });

        return () => {
            let value = props.value === void 0 ? "" : String(props.value);
            let disabled = props.disabled || context.disabled;
            // 选中与否直接由 Group 的值集合推导，不再维护本地副本
            let isChecked = context.values.indexOf(value) > -1;

            return h("ui-check", {
                class: ["ui-check", isChecked ? "checked" : "unchecked", disabled ? "disabled" : ""],
                role: "checkbox",
                "aria-checked": String(isChecked),
                "aria-disabled": disabled ? "true" : undefined,
                name: context.name,
                tabindex: disabled ? -1 : 0,
                "data-state": isChecked ? "checked" : "unchecked",
                "data-value": value,
                style: {
                    cursor: disabled ? "not-allowed" : "pointer",
                    userSelect: "none"
                },
                onClick() {
                    toggle(disabled, value);
                },
                onKeydown(event: KeyboardEvent) {
                    if (event.key === " " || event.key === "Enter") {
                        event.preventDefault();
                        toggle(disabled, value);
                    }
                }
            }, [renderSlot(slots, "default", {})]);
        };
    }
});
