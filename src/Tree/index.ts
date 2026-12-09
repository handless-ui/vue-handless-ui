import { defineComponent, h, ref } from 'vue';
import { useRovingFocus } from "../_shared/useRovingFocus";

interface TreeItem {
    key: string;
    label: string;
    disabled?: boolean;
    children?: TreeItem[];
}

/** 树形选择：层级展开 / 收起 + 单选或多选 */
export default defineComponent({
    name: 'UiTree',
    props: {
        items: { type: Array, default: () => [] },
        modelValue: { type: Array, default: () => [] },
        multiple: { type: Boolean, default: false },
        expanded: { type: Array },
        defaultExpanded: { type: Array, default: () => [] },
        changeOnSelect: { type: Boolean, default: false },
        disabled: { type: Boolean, default: false },
        ariaLabel: { type: String }
    },
    emits: {
        "update:modelValue": (value: string[]) => Array.isArray(value),
        select: (value: string[]) => Array.isArray(value),
        "update:expanded": (expanded: string[]) => Array.isArray(expanded)
    },
    setup(props, { emit }) {
        let roving = useRovingFocus({ orientation: "vertical", loop: false });
        let innerExpanded = ref<string[]>((props.defaultExpanded as string[]) || []);
        let seed = Math.random().toString(36).slice(2, 8);

        let expandedList = () => props.expanded === void 0
            ? innerExpanded.value
            : props.expanded as string[];

        let expandChange = (next: string[]) => {
            if (props.expanded === void 0) innerExpanded.value = next;
            emit("update:expanded", next);
        };

        let toggle = (key: string) => {
            let list = expandedList();
            expandChange(list.indexOf(key) > -1 ? list.filter((item) => item !== key) : list.concat(key));
        };

        let select = (key: string) => {
            let list = props.modelValue as string[];
            let next: string[];

            if (props.multiple) {
                next = list.indexOf(key) > -1 ? list.filter((item) => item !== key) : list.concat(key);
            } else if (list.indexOf(key) === -1) {
                next = [key];
            } else {
                return;
            }

            emit("update:modelValue", next);
            emit("select", next);
        };

        let renderNodes = (list: TreeItem[], depth: number): any[] => list.map((node) => {
            let children = node.children || [];
            let hasChildren = children.length > 0;
            let open = expandedList().indexOf(node.key) > -1;
            let selected = (props.modelValue as string[]).indexOf(node.key) > -1;
            let itemDisabled = props.disabled || Boolean(node.disabled);

            return h("ui-tree-item", { key: node.key, class: "ui-tree-item", "data-depth": depth, role: "none" }, [
                h("ui-tree-node", {
                    class: "ui-tree-node" + (open ? " open" : "") + (selected ? " selected" : "") + (itemDisabled ? " disabled" : ""),
                    role: "treeitem",
                    "aria-level": depth + 1,
                    "aria-expanded": hasChildren ? open : undefined,
                    "aria-selected": selected,
                    "aria-disabled": itemDisabled || undefined,
                    "data-ui-roving": "true",
                    "data-key": node.key,
                    "data-has-children": hasChildren ? "true" : "false",
                    "data-expanded": open ? "true" : "false",
                    tabindex: -1,
                    onClick: () => {
                        if (itemDisabled) return;
                        if (hasChildren) toggle(node.key);
                        if (!hasChildren || props.changeOnSelect) select(node.key);
                    }
                }, [
                    h("ui-tree-toggle", { class: "ui-tree-toggle" + (hasChildren ? "" : " empty"), "aria-hidden": "true" }, hasChildren ? (open ? "−" : "+") : ""),
                    h("ui-tree-label", { class: "ui-tree-label" }, node.label)
                ]),
                hasChildren && open ? h("ui-tree-group", { class: "ui-tree-group", role: "group", "data-depth": depth + 1 }, renderNodes(children, depth + 1)) : null
            ]);
        });

        return () => {
            let items = props.items as TreeItem[];

            return h("ui-tree", {
                class: "ui-tree" + (props.disabled ? " disabled" : ""),
                role: "tree",
                tabindex: props.disabled ? -1 : 0,
                "aria-label": props.ariaLabel,
                "aria-multiselectable": props.multiple || undefined,
                ref: roving.containerRef,
                onKeydown: (event: KeyboardEvent) => {
                    if (props.disabled) return;
                    let element = document.activeElement as HTMLElement | null;
                    let key = element && element.getAttribute ? element.getAttribute("data-key") : null;

                    if (key && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
                        let hasChildren = element && element.getAttribute("data-has-children") === "true";
                        let isOpen = element && element.getAttribute("data-expanded") === "true";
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
                        let hasChildren = element && element.getAttribute("data-has-children") === "true";
                        if (event.key === " " && hasChildren) toggle(key);
                        else select(key);
                        return;
                    }

                    roving.onKeyDown(event);
                }
            }, renderNodes(items, 0));
        };
    }
});
