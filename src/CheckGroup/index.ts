import { defineComponent, h, renderSlot, provide, reactive, ref, watch } from 'vue';
import { checkContextKey, type CheckGroupContextValue } from "../Context";

function sameValues(current: Array<string>, next: Array<string>) {
    if (current.length !== next.length) return false;
    for (let index = 0; index < current.length; index += 1) {
        if (current[index] !== next[index]) return false;
    }
    return true;
}

export default defineComponent({
    name: 'UiCheckGroup',
    props: {
        modelValue: {
            type: Array<string>
        },
        /** 整组禁用 */
        disabled: {
            type: Boolean,
            default: false
        },
        /** 无障碍名称，渲染为 group 的 aria-label */
        ariaLabel: {
            type: String
        },
        /** 组名，透传到子项的 name 属性 */
        name: {
            type: String
        }
    },
    emits: {
        "update:modelValue": (value: Array<string>) => Array.isArray(value)
    },
    setup(props, { slots, emit }) {

        let values = ref<Array<string>>(props.modelValue ? props.modelValue.slice() : []);

        // reactive 对象：子项直接读 values 就能拿到最新的选中集合
        let context: CheckGroupContextValue = reactive({
            disabled: props.disabled,
            name: props.name,
            values: props.modelValue ? props.modelValue.slice() : [],
            toggle: () => void 0
        });

        provide(checkContextKey, context);

        let toggle = (value: string) => {
            if (props.disabled) return;

            let current = values.value;
            // 始终给出新数组，父级 state 不会被就地改写
            let next = current.indexOf(value) > -1
                ? current.filter((item) => item !== value)
                : current.concat(value);

            values.value = next;
            context.values = next;
            emit("update:modelValue", next.slice());
        };

        context.toggle = toggle;

        // 受控值变化时同步；内容一致就不再写入，避免父级每次重建数组带来的多余渲染
        watch(() => props.modelValue, (newValue) => {
            let next = newValue ? newValue.slice() : [];
            if (sameValues(values.value, next)) return;

            values.value = next;
            context.values = next;
        });

        watch(() => props.disabled, (newValue) => {
            context.disabled = newValue;
        });

        return () => {
            return h("ui-check-group", {
                class: ["ui-check-group", props.disabled ? "disabled" : ""],
                role: "group",
                "aria-label": props.ariaLabel,
                "aria-disabled": props.disabled ? "true" : undefined
            }, [renderSlot(slots, "default", {})]);
        };
    }
});
