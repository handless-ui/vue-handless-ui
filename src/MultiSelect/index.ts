import { computed, defineComponent, h, ref, watch } from 'vue';
import { useSelectList, type SelectItemData } from "../_shared/useSelectList";

function sameValues(current: string[], next: string[]) {
    if (current.length !== next.length) return false;
    for (let index = 0; index < current.length; index += 1) {
        if (current[index] !== next[index]) return false;
    }
    return true;
}

export default defineComponent({
    name: 'UiMultiSelect',
    props: {
        /** 已选中的值列表（v-model 绑定） */
        modelValue: {
            type: Array,
            default: () => []
        },
        options: {
            type: Array,
            default: () => []
        },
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
        "update:modelValue": (value: string[]) => Array.isArray(value),
        "update:open": (open: boolean) => open !== void 0,
        change: (value: string[]) => Array.isArray(value)
    },
    setup(props, { slots, emit }) {
        let values = ref<string[]>(props.modelValue ? (props.modelValue as string[]).slice() : []);

        watch(() => props.modelValue, (value) => {
            let next = value ? (value as string[]).slice() : [];
            if (!sameValues(values.value, next)) values.value = next;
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

        // 多选不关闭面板，选中/取消后继续留在列表里
        let toggle = (item: SelectItemData) => {
            let next = values.value.indexOf(item.value) > -1
                ? values.value.filter((value) => value !== item.value)
                : values.value.concat(item.value);

            values.value = next;
            emit("update:modelValue", next.slice());
            emit("change", next.slice());
        };

        let list = useSelectList({
            open: innerOpen,
            disabled: disabledRef,
            items: itemsRef,
            onOpenChange: openChange,
            onActivate: toggle
        });

        watch(innerOpen, () => list.resetActive());

        let selectedOptions = computed(() => itemsRef.value.filter((item) => values.value.indexOf(item.value) > -1));

        return () => {
            let children = [];
            let summary = selectedOptions.value.map((item) => item.label || item.value).join("、");

            children.push(h("ui-select-trigger", {
                ref: list.triggerRef,
                class: ["ui-select-trigger", selectedOptions.value.length ? "filled" : "placeholder"],
                role: "combobox",
                "aria-haspopup": "listbox",
                "aria-expanded": String(innerOpen.value),
                "aria-controls": innerOpen.value ? list.listId : undefined,
                "aria-activedescendant": list.activeDescendant.value,
                "aria-label": props.ariaLabel,
                "aria-multiselectable": "true",
                "aria-disabled": props.disabled ? "true" : undefined,
                tabindex: props.disabled ? -1 : 0,
                "data-count": values.value.length,
                onClick: () => {
                    if (props.disabled) return;
                    openChange(!innerOpen.value);
                },
                onKeydown: list.onTriggerKeyDown
            }, slots.default
                ? slots.default()
                : (selectedOptions.value.length ? summary : props.placeholder)));

            if (innerOpen.value) {
                children.push(h("ui-select-content", {
                    ref: list.contentRef,
                    class: "ui-select-content",
                    id: list.listId,
                    role: "listbox",
                    "aria-label": props.ariaLabel,
                    "aria-multiselectable": "true",
                    "data-placement": list.placement.value,
                    style: list.style()
                }, itemsRef.value.map((option, index) => {
                    let checked = values.value.indexOf(option.value) > -1;
                    let classes = ["ui-select-item", checked ? "checked" : "unchecked"];
                    if (index === list.activeIndex.value) classes.push("active");
                    if (option.disabled) classes.push("disabled");

                    return h("ui-select-item", {
                        key: option.value,
                        id: list.itemId(index),
                        class: classes,
                        role: "option",
                        "aria-selected": String(checked),
                        "aria-disabled": option.disabled ? "true" : undefined,
                        "data-value": option.value,
                        "data-state": checked ? "checked" : "unchecked",
                        onPointerdown: (event: PointerEvent) => event.preventDefault(),
                        onPointerenter: () => {
                            if (!option.disabled) list.activeIndex.value = index;
                        },
                        onClick: () => {
                            if (option.disabled) return;
                            toggle(option);
                        }
                    }, option.label || option.value);
                })));
            }

            return h("ui-select", {
                ref: list.rootRef,
                class: ["ui-multi-select", innerOpen.value ? "open" : "closed", props.disabled ? "disabled" : ""],
                "data-state": innerOpen.value ? "open" : "closed"
            }, children);
        };
    }
});
