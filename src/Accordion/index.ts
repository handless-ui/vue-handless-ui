import { defineComponent, h } from 'vue';
import { useRovingFocus } from "../_shared/useRovingFocus";

interface AccordionItem {
    key: string;
    title: string;
    disabled?: boolean;
}

/** 手风琴：多个可折叠项，支持单开 / 多开 */
export default defineComponent({
    name: 'UiAccordion',
    props: {
        items: { type: Array, default: () => [] },
        modelValue: { type: Array, default: () => [] },
        multiple: { type: Boolean, default: false }
    },
    emits: {
        "update:modelValue": (value: string[]) => Array.isArray(value),
        change: (value: string[]) => Array.isArray(value)
    },
    setup(props, { slots, emit }) {
        let roving = useRovingFocus({ orientation: "vertical", loop: true });
        let seed = Math.random().toString(36).slice(2, 8);

        let toggle = (key: string) => {
            let list = props.modelValue as string[];
            let next: string[];

            if (list.indexOf(key) > -1) {
                next = list.filter((item) => item !== key);
            } else {
                next = props.multiple ? list.concat(key) : [key];
            }

            emit("update:modelValue", next);
            emit("change", next);
        };

        return () => {
            let list = props.modelValue as string[];
            let items = props.items as AccordionItem[];

            return h("ui-accordion", {
                class: "ui-accordion",
                role: "presentation",
                ref: roving.containerRef,
                onKeydown: roving.onKeyDown
            }, items.map((item) => {
                let open = list.indexOf(item.key) > -1;
                let triggerId = "ui-accordion-" + seed + "-" + item.key + "-trigger";
                let panelId = "ui-accordion-" + seed + "-" + item.key + "-panel";

                return h("ui-accordion-item", {
                    key: item.key,
                    class: "ui-accordion-item " + (open ? "open" : "closed") + (item.disabled ? " disabled" : ""),
                    "data-state": open ? "open" : "closed",
                    "data-key": item.key
                }, [
                    h("ui-accordion-trigger", {
                        class: "ui-accordion-trigger",
                        id: triggerId,
                        role: "button",
                        tabindex: item.disabled ? -1 : 0,
                        "data-ui-roving": "true",
                        "data-key": item.key,
                        "aria-expanded": open,
                        "aria-controls": panelId,
                        "aria-disabled": item.disabled || undefined,
                        onClick: () => { if (!item.disabled) toggle(item.key); },
                        onKeydown: (event: KeyboardEvent) => {
                            if (item.disabled) return;
                            if (event.key === " " || event.key === "Enter") {
                                event.preventDefault();
                                toggle(item.key);
                            }
                        }
                    }, item.title),
                    open ? h("ui-accordion-panel", {
                        class: "ui-accordion-panel",
                        id: panelId,
                        role: "region",
                        "aria-labelledby": triggerId
                    }, slots.default ? slots.default({ item: item, open: open }) : []) : null
                ]);
            }));
        };
    }
});
