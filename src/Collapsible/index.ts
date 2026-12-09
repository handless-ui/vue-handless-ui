import { defineComponent, h } from 'vue';

/** 折叠面板：触发器 + 一块可开合内容 */
export default defineComponent({
    name: 'UiCollapsible',
    props: {
        open: { type: Boolean, default: false },
        trigger: { type: String },
        disabled: { type: Boolean, default: false },
        ariaLabel: { type: String }
    },
    emits: {
        "update:open": (open: boolean) => open !== void 0,
        "open-change": (open: boolean) => open !== void 0
    },
    setup(props, { slots, emit }) {
        let seed = Math.random().toString(36).slice(2, 8);
        let contentId = "ui-collapsible-" + seed;

        let openChange = (next: boolean) => {
            emit("update:open", next);
            emit("open-change", next);
        };

        return () => {
            let disabled = props.disabled;
            let open = props.open;

            let trigger = h("ui-collapsible-trigger", {
                class: "ui-collapsible-trigger",
                role: "button",
                tabindex: disabled ? -1 : 0,
                "aria-expanded": open,
                "aria-controls": open ? contentId : undefined,
                onClick: () => { if (!disabled) openChange(!open); },
                onKeydown: (event: KeyboardEvent) => {
                    if (disabled) return;
                    if (event.key === " " || event.key === "Enter") {
                        event.preventDefault();
                        openChange(!open);
                    }
                }
            }, slots.trigger ? slots.trigger() : (props.trigger ? [props.trigger] : []));

            return h("ui-collapsible", {
                class: "ui-collapsible " + (open ? "open" : "closed") + (disabled ? " disabled" : ""),
                "data-state": open ? "open" : "closed",
                "aria-disabled": disabled || undefined
            }, [
                trigger,
                open ? h("ui-collapsible-content", {
                    class: "ui-collapsible-content",
                    id: contentId,
                    role: "region",
                    "aria-label": props.ariaLabel
                }, slots.default ? slots.default() : []) : null
            ]);
        };
    }
});
