import { computed, defineComponent, h, ref, watch } from 'vue';
import UiPortal from "../_shared/Portal";
import { useFloating, type FloatingPlacement } from "../_shared/useFloating";

let seed = 0;

export default defineComponent({
    name: 'UiPopover',
    props: {
        open: {
            type: Boolean,
            default: false
        },
        /** 期望朝向，默认 bottom-start */
        placement: {
            type: String,
            default: "bottom-start"
        },
        /** 与触发器的间距，默认 6 */
        offset: {
            type: Number,
            default: 6
        },
        ariaLabel: {
            type: String
        }
    },
    emits: {
        "update:open": (open: boolean) => open !== void 0
    },
    setup(props, { slots, emit }) {
        seed += 1;
        let contentId = "ui-popover-" + seed;

        let triggerRef = ref<HTMLElement | null>(null);
        let contentRef = ref<HTMLElement | null>(null);
        let enabled = computed(() => props.open);

        let floating = useFloating({
            placement: props.placement as FloatingPlacement,
            offset: props.offset,
            enabled
        });

        let close = () => emit("update:open", false);

        let onPointerDown = (event: PointerEvent) => {
            let target = event.target as Node;
            if (triggerRef.value && triggerRef.value.contains(target)) return;
            if (contentRef.value && contentRef.value.contains(target)) return;
            close();
        };

        let onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            close();
        };

        let listening = false;

        let attach = () => {
            if (listening || typeof document === "undefined") return;
            listening = true;
            document.addEventListener("pointerdown", onPointerDown, true);
            document.addEventListener("keydown", onKeyDown, true);
        };

        let detach = () => {
            if (!listening || typeof document === "undefined") return;
            listening = false;
            document.removeEventListener("pointerdown", onPointerDown, true);
            document.removeEventListener("keydown", onKeyDown, true);
        };

        watch(enabled, (open) => {
            if (open) {
                attach();
                floating.update();
            } else {
                detach();
            }
        });

        return () => {
            return h("ui-popover", {
                class: ["ui-popover", props.open ? "open" : "closed"],
                "data-state": props.open ? "open" : "closed"
            }, [
                h("ui-popover-trigger", {
                    ref: (element: unknown) => {
                        triggerRef.value = element as HTMLElement | null;
                        floating.referenceRef.value = element as HTMLElement | null;
                    },
                    class: "ui-popover-trigger",
                    role: "button",
                    tabindex: 0,
                    "aria-haspopup": "dialog",
                    "aria-expanded": String(props.open),
                    "aria-controls": props.open ? contentId : undefined,
                    onClick: () => emit("update:open", !props.open),
                    onKeydown: (event: KeyboardEvent) => {
                        if (event.key === " " || event.key === "Enter") {
                            event.preventDefault();
                            emit("update:open", !props.open);
                        }
                    }
                }, slots.trigger ? slots.trigger() : []),

                props.open ? h(UiPortal, null, {
                    default: () => h("ui-popover-content", {
                        ref: (element: unknown) => {
                            contentRef.value = element as HTMLElement | null;
                            floating.floatingRef.value = element as HTMLElement | null;
                        },
                        class: "ui-popover-content",
                        id: contentId,
                        role: "dialog",
                        "aria-label": props.ariaLabel,
                        "data-placement": floating.state.placement,
                        style: floating.style()
                    }, slots.default ? slots.default() : [])
                }) : null
            ]);
        };
    }
});
