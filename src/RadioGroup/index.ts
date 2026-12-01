import { defineComponent, h, renderSlot, provide, reactive, ref, watch, onMounted, nextTick } from 'vue';
import { radioContextKey, type RadioGroupContextValue } from "../Context";
import { useRovingFocus } from "../_shared/useRovingFocus";

export default defineComponent({
    name: 'UiRadioGroup',
    props: {
        modelValue: {
            type: String
        },
        /** 整组禁用 */
        disabled: {
            type: Boolean,
            default: false
        },
        /** 无障碍名称，渲染为 radiogroup 的 aria-label */
        ariaLabel: {
            type: String
        },
        /** 组名，透传到子项的 name 属性 */
        name: {
            type: String
        },
        /** 方向键的方向：横向组用左右（默认），纵向组用上下 */
        orientation: {
            type: String,
            default: "horizontal"
        }
    },
    emits: {
        "update:modelValue": (value: string) => typeof value === "string"
    },
    setup(props, { slots, emit }) {

        let selected = ref<string | undefined>(props.modelValue);

        let select = (value: string) => {
            if (props.disabled) return;
            if (selected.value === value) return;

            selected.value = value;
            emit("update:modelValue", value);
        };

        // reactive 对象：子项直接读属性就能拿到最新的选中值
        let context: RadioGroupContextValue = reactive({
            disabled: props.disabled,
            name: props.name,
            selected: props.modelValue,
            select
        });

        provide(radioContextKey, context);

        watch(() => props.modelValue, newValue => {
            selected.value = newValue;
            context.selected = newValue;
        });

        watch(() => props.disabled, newValue => {
            context.disabled = newValue;
        });

        // 左右（或上下）方向键在组内移动焦点，移动即选中，和原生 radio 一致
        let roving = useRovingFocus({
            orientation: props.orientation === "vertical" ? "vertical" : "horizontal",
            onMove: (element) => {
                let value = element.getAttribute("data-value");
                if (value !== null) select(value);
            }
        });

        // 一个都没选中时，把第一个可用项设成可聚焦，保证整组能被 Tab 进入
        let patchTabIndex = () => {
            let root = roving.containerRef.value;
            if (!root) return;

            let items = Array.from(root.querySelectorAll<HTMLElement>("[data-ui-roving]"))
                .filter((element) => element.getAttribute("aria-disabled") !== "true");
            if (!items.length) return;

            let hasChecked = items.some((element) => element.getAttribute("aria-checked") === "true");
            items.forEach((element, index) => {
                element.tabIndex = hasChecked ? (element.getAttribute("aria-checked") === "true" ? 0 : -1) : (index === 0 ? 0 : -1);
            });
        };

        onMounted(() => {
            nextTick(patchTabIndex);
        });

        watch(selected, () => {
            nextTick(patchTabIndex);
        });

        return () => {
            return h("ui-radio-group", {
                ref: roving.containerRef,
                class: ["ui-radio-group", props.disabled ? "disabled" : ""],
                role: "radiogroup",
                "aria-label": props.ariaLabel,
                "aria-disabled": props.disabled ? "true" : undefined,
                onKeydown: roving.onKeyDown
            }, [renderSlot(slots, "default", {})]);
        };
    }
});
