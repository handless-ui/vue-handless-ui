import { defineComponent, h, renderSlot, ref, watch } from 'vue';
import { throttle } from "oipage/web/throttle/index";

export default defineComponent({
    name: 'UiSwitch',
    props: {
        modelValue: {
            type: Boolean
        },
        /** 是否禁用 */
        disabled: {
            type: Boolean,
            default: false
        },
        /** 无障碍名称，图标开关这类没有可见文案的场景必须传 */
        ariaLabel: {
            type: String
        }
    },
    emits: {
        "update:modelValue": (value: boolean) => typeof value === "boolean"
    },
    setup(props, { slots, emit }) {

        let isOn = ref(props.modelValue || false);

        watch(() => props.modelValue, newValue => {
            isOn.value = Boolean(newValue);
        });

        let toggle = throttle(() => {
            if (props.disabled) return;
            isOn.value = !isOn.value;
            emit("update:modelValue", isOn.value);
        }, {
            keep: true,
            opportunity: "begin"
        });

        return () => {
            return h("ui-switch", {
                class: ["ui-switch", isOn.value ? "on" : "off", props.disabled ? "disabled" : ""],
                role: "switch",
                "aria-checked": String(isOn.value),
                "aria-label": props.ariaLabel,
                "aria-disabled": props.disabled ? "true" : undefined,
                tabindex: props.disabled ? -1 : 0,
                "data-state": isOn.value ? "on" : "off",
                style: {
                    cursor: props.disabled ? "not-allowed" : "pointer",
                    userSelect: "none"
                },
                onClick: toggle,
                onKeydown: (event: KeyboardEvent) => {
                    if (event.key === " " || event.key === "Enter") {
                        event.preventDefault();
                        toggle();
                    }
                }
            }, renderSlot(slots, "default", {}));
        };
    }
});
