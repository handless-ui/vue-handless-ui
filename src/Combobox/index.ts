import { computed, defineComponent, h, ref, watch } from 'vue';
import { useSelectList, type SelectItemData } from "../_shared/useSelectList";

export default defineComponent({
    name: 'UiCombobox',
    props: {
        modelValue: {
            type: String
        },
        options: {
            type: Array,
            default: () => []
        },
        disabled: {
            type: Boolean,
            default: false
        },
        placeholder: {
            type: String,
            default: ""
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
    setup(props, { emit }) {
        let innerValue = ref<string | void>(props.modelValue);
        let innerOpen = ref(false);
        let query = ref("");
        let typed = ref(false);

        let disabledRef = computed(() => props.disabled);
        let itemsRef = computed(() => props.options as SelectItemData[]);

        let selected = computed(() => itemsRef.value.find((item) => item.value === innerValue.value));
        let selectedLabel = computed(() => (selected.value ? (selected.value.label || selected.value.value) : ""));

        watch(() => props.modelValue, (value) => {
            innerValue.value = value;
            if (!typed.value) query.value = "";
        });

        let openChange = (next: boolean) => {
            innerOpen.value = next;

            if (!next) {
                // 关闭时把输入框内容恢复成已选项的文案，避免留下半截搜索词
                query.value = "";
                typed.value = false;
            }

            emit("update:open", next);
        };

        let choose = (item: SelectItemData) => {
            innerValue.value = item.value;
            typed.value = false;
            query.value = "";
            emit("update:modelValue", item.value);
            emit("change", item.value);
            openChange(false);
        };

        let filtered = computed(() => {
            let keyword = query.value.trim().toLowerCase();
            if (!keyword) return itemsRef.value;

            return itemsRef.value.filter((option) => {
                let text = (option.label || option.value).toLowerCase();
                return text.indexOf(keyword) > -1;
            });
        });

        let list = useSelectList({
            open: innerOpen,
            disabled: disabledRef,
            items: filtered,
            onOpenChange: openChange,
            onActivate: choose
        });

        watch(innerOpen, () => list.resetActive());

        // 过滤结果变了，把高亮拉回第一项
        watch([query, innerOpen], () => {
            if (!innerOpen.value) {
                list.activeIndex.value = -1;
                return;
            }

            let first = filtered.value.findIndex((option) => !option.disabled);
            list.activeIndex.value = first;
        });

        return () => {
            let children = [];

            children.push(h("ui-combobox-input", { class: "ui-combobox-input" }, [h("input", {
                ref: list.triggerRef,
                type: "text",
                role: "combobox",
                "aria-autocomplete": "list",
                "aria-haspopup": "listbox",
                "aria-expanded": String(innerOpen.value),
                "aria-controls": innerOpen.value ? list.listId : undefined,
                "aria-activedescendant": list.activeDescendant.value,
                "aria-label": props.ariaLabel,
                "aria-disabled": props.disabled ? "true" : undefined,
                disabled: props.disabled,
                placeholder: props.placeholder,
                autocomplete: "off",
                value: typed.value ? query.value : (innerOpen.value ? query.value : selectedLabel.value),
                onFocus: () => {
                    if (props.disabled) return;
                    openChange(true);
                },
                onBlur: () => {
                    if (innerOpen.value) openChange(false);
                },
                onInput: (event: Event) => {
                    let text = (event.target as HTMLInputElement).value;
                    typed.value = true;
                    query.value = text;
                    if (!innerOpen.value) openChange(true);
                },
                onKeydown: list.onTriggerKeyDown
            })]));

            if (innerOpen.value) {
                children.push(h("ui-combobox-content", {
                    ref: list.contentRef,
                    class: "ui-combobox-content",
                    id: list.listId,
                    role: "listbox",
                    "aria-label": props.ariaLabel,
                    "data-placement": list.placement.value,
                    style: list.style()
                }, filtered.value.length
                    ? filtered.value.map((option, index) => {
                        let checked = option.value === innerValue.value;
                        let classes = ["ui-combobox-item", checked ? "selected" : "unselected"];
                        if (index === list.activeIndex.value) classes.push("active");
                        if (option.disabled) classes.push("disabled");

                        return h("ui-combobox-item", {
                            key: option.value,
                            id: list.itemId(index),
                            class: classes,
                            role: "option",
                            "aria-selected": String(checked),
                            "aria-disabled": option.disabled ? "true" : undefined,
                            "data-value": option.value,
                            onPointerdown: (event: PointerEvent) => event.preventDefault(),
                            onPointerenter: () => {
                                if (!option.disabled) list.activeIndex.value = index;
                            },
                            onClick: () => {
                                if (option.disabled) return;
                                choose(option);
                            }
                        }, option.label || option.value);
                    })
                    : [h("ui-combobox-empty", { class: "ui-combobox-empty", role: "status" }, "没有匹配的选项")]));
            }

            return h("ui-combobox", {
                ref: list.rootRef,
                class: ["ui-combobox", innerOpen.value ? "open" : "closed", props.disabled ? "disabled" : ""],
                "data-state": innerOpen.value ? "open" : "closed"
            }, children);
        };
    }
});
