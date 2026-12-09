import { defineComponent, h } from 'vue';
import { useRovingFocus } from "../_shared/useRovingFocus";

interface TabItem {
    key: string;
    label: string;
    disabled?: boolean;
}

/** 标签页：方向键移动即选中 */
export default defineComponent({
    name: 'UiTabs',
    props: {
        items: { type: Array, default: () => [] },
        modelValue: { type: String },
        orientation: { type: String, default: "horizontal" },
        ariaLabel: { type: String }
    },
    emits: {
        "update:modelValue": (value: string) => value !== void 0,
        change: (value: string) => value !== void 0
    },
    setup(props, { slots, emit }) {
        let seed = Math.random().toString(36).slice(2, 8);

        let select = (key: string) => {
            emit("update:modelValue", key);
            emit("change", key);
        };

        let roving = useRovingFocus({
            orientation: props.orientation === "vertical" ? "vertical" : "horizontal",
            loop: true,
            onMove: (element: HTMLElement) => {
                let key = element.getAttribute("data-key");
                if (key && key !== props.modelValue) select(key);
            }
        });

        return () => {
            let items = props.items as TabItem[];
            let active = items.find((item) => item.key === props.modelValue) || items[0];

            return h("ui-tabs", {
                class: "ui-tabs " + props.orientation,
                "data-orientation": props.orientation
            }, [
                h("ui-tabs-list", {
                    class: "ui-tabs-list",
                    role: "tablist",
                    "aria-orientation": props.orientation,
                    "aria-label": props.ariaLabel,
                    ref: roving.containerRef,
                    onKeydown: roving.onKeyDown
                }, items.map((item) => {
                    let selected = active ? item.key === active.key : false;
                    return h("ui-tabs-trigger", {
                        key: item.key,
                        class: "ui-tabs-trigger " + (selected ? "selected" : "") + (item.disabled ? " disabled" : ""),
                        id: "ui-tabs-" + seed + "-" + item.key + "-tab",
                        role: "tab",
                        tabindex: selected ? 0 : -1,
                        "data-ui-roving": "true",
                        "data-key": item.key,
                        "aria-selected": selected,
                        "aria-controls": "ui-tabs-" + seed + "-" + item.key + "-panel",
                        "aria-disabled": item.disabled || undefined,
                        onClick: () => { if (!item.disabled) select(item.key); },
                        onKeydown: (event: KeyboardEvent) => {
                            if (item.disabled) return;
                            if (event.key === " " || event.key === "Enter") {
                                event.preventDefault();
                                select(item.key);
                            }
                        }
                    }, item.label);
                })),
                active ? h("ui-tabs-panel", {
                    class: "ui-tabs-panel",
                    id: "ui-tabs-" + seed + "-" + active.key + "-panel",
                    role: "tabpanel",
                    "aria-labelledby": "ui-tabs-" + seed + "-" + active.key + "-tab",
                    tabindex: 0
                }, slots.default ? slots.default({ item: active }) : []) : null
            ]);
        };
    }
});
