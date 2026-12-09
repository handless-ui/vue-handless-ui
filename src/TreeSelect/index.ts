import { computed, defineComponent, h, ref, watch } from 'vue';
import UiPortal from "../_shared/Portal";
import { useFloating, type FloatingPlacement } from "../_shared/useFloating";
import { useRovingFocus } from "../_shared/useRovingFocus";

interface TreeItem {
    key: string;
    label: string;
    children?: TreeItem[];
}

function findLabel(items: TreeItem[], key: string): string {
    for (let index = 0; index < items.length; index += 1) {
        if (items[index].key === key) return items[index].label;
        if (items[index].children) {
            let nested = findLabel(items[index].children as TreeItem[], key);
            if (nested) return nested;
        }
    }
    return "";
}

/** 树形下拉选择：触发器 + 面板里的一棵可选树 */
export default defineComponent({
    name: 'UiTreeSelect',
    props: {
        options: { type: Array, default: () => [] },
        modelValue: { type: String },
        open: { type: Boolean, default: false },
        placeholder: { type: String, default: "请选择" },
        defaultExpanded: { type: Array, default: () => [] },
        disabled: { type: Boolean, default: false },
        ariaLabel: { type: String }
    },
    emits: {
        "update:modelValue": (value: string) => value !== void 0,
        select: (value: string) => value !== void 0,
        "update:open": (open: boolean) => open !== void 0
    },
    setup(props, { emit }) {
        let seed = Math.random().toString(36).slice(2, 8);
        let contentId = "ui-tree-select-" + seed;

        let triggerRef = ref<HTMLElement | null>(null);
        let contentRef = ref<HTMLElement | null>(null);
        let expanded = ref<string[]>((props.defaultExpanded as string[]) || []);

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

        let roving = useRovingFocus({ orientation: "vertical", loop: false });

        let openChange = (next: boolean) => {
            innerOpen.value = next;
            emit("update:open", next);
        };

        let toggle = (key: string) => {
            expanded.value = expanded.value.indexOf(key) > -1
                ? expanded.value.filter((item) => item !== key)
                : expanded.value.concat(key);
        };

        let choose = (node: TreeItem) => {
            let hasChildren = Boolean(node.children && node.children.length);
            if (hasChildren) {
                toggle(node.key);
                return;
            }
            emit("update:modelValue", node.key);
            emit("select", node.key);
            openChange(false);
            if (triggerRef.value) triggerRef.value.focus();
        };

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

        let renderNodes = (list: TreeItem[], depth: number): any[] => list.map((node) => {
            let children = node.children || [];
            let hasChildren = children.length > 0;
            let isOpen = expanded.value.indexOf(node.key) > -1;

            return h("ui-tree-select-item", { key: node.key, class: "ui-tree-select-item", "data-depth": depth, role: "none" }, [
                h("ui-tree-select-node", {
                    class: "ui-tree-select-node" + (node.key === props.modelValue ? " selected" : "") + (isOpen ? " open" : ""),
                    role: "treeitem",
                    "aria-level": depth + 1,
                    "aria-expanded": hasChildren ? isOpen : undefined,
                    "aria-selected": node.key === props.modelValue,
                    "data-ui-roving": "true",
                    "data-key": node.key,
                    "data-has-children": hasChildren ? "true" : "false",
                    tabindex: -1,
                    onClick: () => choose(node)
                }, [
                    h("ui-tree-select-toggle", { class: "ui-tree-select-toggle" + (hasChildren ? "" : " empty"), "aria-hidden": "true" }, hasChildren ? (isOpen ? "−" : "+") : ""),
                    h("ui-tree-select-label", { class: "ui-tree-select-label" }, node.label)
                ]),
                hasChildren && isOpen ? h("ui-tree-select-group", { class: "ui-tree-select-group", role: "group" }, renderNodes(children, depth + 1)) : null
            ]);
        });

        let findNode = (key: string): TreeItem | void => {
            let nodes: TreeItem[] = [];
            let walk = (list: TreeItem[]) => list.forEach((node) => {
                nodes.push(node);
                if (node.children && expanded.value.indexOf(node.key) > -1) walk(node.children as TreeItem[]);
            });
            walk(props.options as TreeItem[]);
            return nodes.find((item) => item.key === key);
        };

        return () => {
            let options = props.options as TreeItem[];
            let label = props.modelValue ? findLabel(options, props.modelValue) : "";
            let open = innerOpen.value;

            return h("ui-tree-select", {
                class: "ui-tree-select " + (open ? "open" : "closed"),
                "data-state": open ? "open" : "closed"
            }, [
                h("ui-tree-select-trigger", {
                    class: "ui-tree-select-trigger" + (props.disabled ? " disabled" : ""),
                    role: "combobox",
                    tabindex: props.disabled ? -1 : 0,
                    "aria-haspopup": "tree",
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
                }, [
                    label
                        ? h("span", { class: "ui-tree-select-value" }, label)
                        : h("span", { class: "ui-tree-select-placeholder" }, props.placeholder),
                    h("span", { class: "ui-tree-select-arrow", "aria-hidden": "true" }, "▾")
                ]),
                h(UiPortal, null, {
                    default: () => open ? h("ui-tree-select-content", {
                        class: "ui-tree-select-content",
                        id: contentId,
                        role: "tree",
                        "aria-label": props.ariaLabel,
                        "data-placement": floating.state.placement,
                        style: floating.style(),
                        ref: (element: any) => {
                            contentRef.value = element;
                            floating.floatingRef.value = element;
                            roving.containerRef.value = element;
                        },
                        onKeydown: (event: KeyboardEvent) => {
                            let element = document.activeElement as HTMLElement | null;
                            let key = element && element.getAttribute ? element.getAttribute("data-key") : null;

                            if (key && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
                                let hasChildren = element && element.getAttribute("data-has-children") === "true";
                                let isOpen = element && element.getAttribute("aria-expanded") === "true";
                                if (event.key === "ArrowRight" && hasChildren && !isOpen) {
                                    event.preventDefault();
                                    toggle(key);
                                } else if (event.key === "ArrowLeft" && isOpen) {
                                    event.preventDefault();
                                    toggle(key);
                                }
                                return;
                            }

                            if (key && (event.key === " " || event.key === "Enter")) {
                                event.preventDefault();
                                let node = findNode(key);
                                if (node) choose(node);
                                return;
                            }

                            roving.onKeyDown(event);
                        }
                    }, renderNodes(options, 0)) : null
                })
            ]);
        };
    }
});
