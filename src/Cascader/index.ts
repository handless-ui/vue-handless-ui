import { computed, defineComponent, h, ref, watch } from 'vue';
import UiPortal from "../_shared/Portal";
import { useFloating, type FloatingPlacement } from "../_shared/useFloating";
import { useRovingFocus } from "../_shared/useRovingFocus";

interface CascadeOption {
    value: string;
    label?: string;
    disabled?: boolean;
    children?: CascadeOption[];
}

function childrenAt(options: CascadeOption[], path: string[], depth: number): CascadeOption[] {
    if (depth === 0) return options;
    let current = options;
    for (let index = 0; index < depth; index += 1) {
        let found = current.find((option) => option.value === path[index]);
        if (!found || !found.children) return [];
        current = found.children;
    }
    return current;
}

function labelsOf(options: CascadeOption[], path: string[]): string[] {
    let labels: string[] = [];
    let current = options;
    for (let index = 0; index < path.length; index += 1) {
        let found = current.find((option) => option.value === path[index]);
        if (!found) break;
        labels.push(found.label || found.value);
        current = found.children || [];
    }
    return labels;
}

/** 级联选择：多列联动，选中叶子（或 changeOnSelect 下的任意一级）才提交 */
export default defineComponent({
    name: 'UiCascader',
    props: {
        options: { type: Array, default: () => [] },
        modelValue: { type: Array, default: () => [] },
        open: { type: Boolean, default: false },
        placeholder: { type: String, default: "请选择" },
        separator: { type: String, default: " / " },
        changeOnSelect: { type: Boolean, default: false },
        disabled: { type: Boolean, default: false },
        ariaLabel: { type: String }
    },
    emits: {
        "update:modelValue": (path: string[]) => Array.isArray(path),
        change: (path: string[]) => Array.isArray(path),
        "update:open": (open: boolean) => open !== void 0
    },
    setup(props, { emit }) {
        let seed = Math.random().toString(36).slice(2, 8);
        let contentId = "ui-cascader-" + seed;

        let triggerRef = ref<HTMLElement | null>(null);
        let contentRef = ref<HTMLElement | null>(null);
        let draft = ref<string[]>((props.modelValue as string[]) || []);

        let innerOpen = ref(Boolean(props.open));

        watch(() => props.open, (value) => {
            innerOpen.value = Boolean(value);
        });

        let openRef = computed(() => innerOpen.value);

        let floating = useFloating({
            placement: "bottom-start" as FloatingPlacement,
            offset: 4,
            enabled: openRef
        });

        let roving = useRovingFocus({ orientation: "both", loop: true });

        let openChange = (next: boolean) => {
            innerOpen.value = next;
            emit("update:open", next);
        };

        watch(openRef, (value) => {
            if (value) draft.value = (props.modelValue as string[]) || [];
        });

        let listening = false;
        let onPointerDown = (event: PointerEvent) => {
            let target = event.target as Node;
            if (triggerRef.value && triggerRef.value.contains(target)) return;
            if (contentRef.value && contentRef.value.contains(target)) return;
            openChange(false);
        };
        let onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            openChange(false);
            if (triggerRef.value) triggerRef.value.focus();
        };

        watch(openRef, (value) => {
            if (typeof document === "undefined") return;
            if (value && !listening) {
                document.addEventListener("pointerdown", onPointerDown, true);
                document.addEventListener("keydown", onKeyDown, true);
                listening = true;
            }
            if (!value && listening) {
                document.removeEventListener("pointerdown", onPointerDown, true);
                document.removeEventListener("keydown", onKeyDown, true);
                listening = false;
            }
        });

        let choose = (option: CascadeOption, depth: number) => {
            if (option.disabled) return;
            let next = draft.value.slice(0, depth).concat(option.value);
            let hasChildren = Boolean(option.children && option.children.length);

            if (hasChildren && !props.changeOnSelect) {
                draft.value = next;
                return;
            }

            draft.value = next;
            emit("update:modelValue", next);
            emit("change", next);

            if (!hasChildren || !props.changeOnSelect) openChange(false);
        };

        return () => {
            let options = props.options as CascadeOption[];
            let value = (props.modelValue as string[]) || [];
            let open = innerOpen.value;
            let columns: Array<{ depth: number; options: CascadeOption[] }> = [];
            let depth = 0;

            while (true) {
                let list = childrenAt(options, draft.value, depth);
                if (!list.length) break;
                columns.push({ depth: depth, options: list });
                depth += 1;
            }

            let labels = labelsOf(options, value);

            return h("ui-cascader", {
                class: "ui-cascader " + (open ? "open" : "closed"),
                "data-state": open ? "open" : "closed"
            }, [
                h("ui-cascader-trigger", {
                    class: "ui-cascader-trigger" + (props.disabled ? " disabled" : ""),
                    role: "combobox",
                    tabindex: props.disabled ? -1 : 0,
                    "aria-haspopup": "listbox",
                    "aria-expanded": open,
                    "aria-controls": open ? contentId : undefined,
                    "aria-disabled": props.disabled || undefined,
                    "aria-label": props.ariaLabel,
                    ref: (element: any) => {
                        triggerRef.value = element;
                        floating.referenceRef.value = element;
                    },
                    onClick: () => { if (!props.disabled) openChange(!open); },
                    onKeydown: (event: KeyboardEvent) => {
                        if (props.disabled) return;
                        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                            event.preventDefault();
                            if (!open) openChange(true);
                            return;
                        }
                        if (event.key === " " || event.key === "Enter") {
                            event.preventDefault();
                            openChange(!open);
                        }
                    }
                }, labels.length
                    ? [h("span", { class: "ui-cascader-value" }, labels.join(props.separator))]
                    : [h("span", { class: "ui-cascader-placeholder" }, props.placeholder)]),
                h(UiPortal, null, {
                    default: () => open ? h("ui-cascader-content", {
                        class: "ui-cascader-content",
                        id: contentId,
                        role: "listbox",
                        "aria-label": props.ariaLabel,
                        "data-placement": floating.state.placement,
                        style: floating.style(),
                        ref: (element: any) => {
                            contentRef.value = element;
                            floating.floatingRef.value = element;
                            roving.containerRef.value = element;
                        },
                        onKeydown: roving.onKeyDown
                    }, columns.map((column) => h("ui-cascader-column", {
                        key: column.depth,
                        class: "ui-cascader-column",
                        "data-depth": column.depth,
                        role: "none"
                    }, column.options.map((option) => {
                        let selected = draft.value[column.depth] === option.value;
                        return h("ui-cascader-option", {
                            key: option.value,
                            class: "ui-cascader-option" + (selected ? " selected" : "") + (option.disabled ? " disabled" : ""),
                            role: "option",
                            tabindex: -1,
                            "data-ui-roving": "true",
                            "data-value": option.value,
                            "aria-selected": selected,
                            "aria-disabled": option.disabled || undefined,
                            onClick: () => choose(option, column.depth),
                            onKeydown: (event: KeyboardEvent) => {
                                if (event.key !== " " && event.key !== "Enter") return;
                                event.preventDefault();
                                choose(option, column.depth);
                            }
                        }, option.label || option.value);
                    })))) : null
                })
            ]);
        };
    }
});
