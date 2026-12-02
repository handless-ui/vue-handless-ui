import { computed, defineComponent, h, ref, watch } from 'vue';
import { useSelectList, type SelectItemData } from "../_shared/useSelectList";

export default defineComponent({
    name: 'UiSelect',
    props: {
        /** 当前选中的值（v-model 绑定） */
        modelValue: {
            type: String
        },
        /** 选项列表，组件内部据此渲染 ui-select-item */
        options: {
            type: Array,
            default: () => []
        },
        /** 展开状态，可用 v-model:open 双向绑定 */
        open: {
            type: Boolean,
            default: false
        },
        disabled: {
            type: Boolean,
            default: false
        },
        placeholder: {
            type: String,
            default: "请选择"
        },
        ariaLabel: {
            type: String
        }
    },
    emits: {
        "update:modelValue": (value: string) => value !== void 0,
        "update:open": (open: boolean) => open !== void 0,
        change: (value: string) => value !== void 0
    },
    setup(props, { slots, emit }) {
        let innerValue = ref<string | void>(props.modelValue);

        watch(() => props.modelValue, (value) => {
            innerValue.value = value;
        });

        let innerOpen = ref(Boolean(props.open));

        watch(() => props.open, (value) => {
            innerOpen.value = Boolean(value);
        });

        let disabledRef = computed(() => props.disabled);
        let itemsRef = computed(() => props.options as SelectItemData[]);

        let openChange = (next: boolean) => {
            innerOpen.value = next;
            emit("update:open", next);
        };

        let select = (item: SelectItemData) => {
            innerValue.value = item.value;
            emit("update:modelValue", item.value);
            emit("change", item.value);
            openChange(false);
        };

        let list = useSelectList({
            open: innerOpen,
            disabled: disabledRef,
            items: itemsRef,
            onOpenChange: openChange,
            onActivate: select
        });

        watch(innerOpen, () => list.resetActive());

        let current = computed(() => itemsRef.value.find((item) => item.value === innerValue.value));

        return () => {
            let children = [];

            children.push(h("ui-select-trigger", {
                ref: list.triggerRef,
                class: ["ui-select-trigger", current.value ? "filled" : "placeholder"],
                role: "combobox",
                "aria-haspopup": "listbox",
                "aria-expanded": String(innerOpen.value),
                "aria-controls": innerOpen.value ? list.listId : undefined,
                "aria-activedescendant": list.activeDescendant.value,
                "aria-label": props.ariaLabel,
                "aria-disabled": props.disabled ? "true" : undefined,
                tabindex: props.disabled ? -1 : 0,
                onClick: () => {
                    if (props.disabled) return;
                    openChange(!innerOpen.value);
                },
                onKeydown: list.onTriggerKeyDown
            }, slots.default
                ? slots.default()
                : (current.value ? (current.value.label || current.value.value) : props.placeholder)));

            if (innerOpen.value) {
                children.push(h("ui-select-content", {
                    ref: list.contentRef,
                    class: "ui-select-content",
                    id: list.listId,
                    role: "listbox",
                    "aria-label": props.ariaLabel,
                    "data-placement": list.placement.value,
                    style: list.style()
                }, itemsRef.value.map((option, index) => {
                    let classes = ["ui-select-item", option.value === innerValue.value ? "selected" : "unselected"];
                    if (index === list.activeIndex.value) classes.push("active");
                    if (option.disabled) classes.push("disabled");

                    return h("ui-select-item", {
                        key: option.value,
                        id: list.itemId(index),
                        class: classes,
                        role: "option",
                        "aria-selected": String(option.value === innerValue.value),
                        "aria-disabled": option.disabled ? "true" : undefined,
                        "data-value": option.value,
                        "data-state": option.value === innerValue.value ? "selected" : "unselected",
                        onPointerdown: (event: PointerEvent) => event.preventDefault(),
                        onPointerenter: () => {
                            if (!option.disabled) list.activeIndex.value = index;
                        },
                        onClick: () => {
                            if (option.disabled) return;
                            select(option);
                        }
                    }, option.label || option.value);
                })));
            }

            return h("ui-select", {
                ref: list.rootRef,
                class: ["ui-select", innerOpen.value ? "open" : "closed", props.disabled ? "disabled" : ""],
                "data-state": innerOpen.value ? "open" : "closed"
            }, children);
        };
    }
});
