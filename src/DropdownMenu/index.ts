import { computed, defineComponent, h, nextTick, ref, watch } from 'vue';
import UiPortal from "../_shared/Portal";
import { useFloating, type FloatingPlacement } from "../_shared/useFloating";
import { useRovingFocus } from "../_shared/useRovingFocus";

let seed = 0;

export default defineComponent({
    name: 'UiDropdownMenu',
    props: {
        open: {
            type: Boolean,
            default: false
        },
        items: {
            type: Array,
            default: () => []
        },
        placement: {
            type: String,
            default: "bottom-start"
        },
        ariaLabel: {
            type: String
        }
    },
    emits: {
        "update:open": (open: boolean) => open !== void 0,
        select: (key: string) => typeof key === "string"
    },
    setup(props, { slots, emit }) {
        seed += 1;
        let menuId = "ui-dropdown-menu-" + seed;

        let triggerRef = ref<HTMLElement | null>(null);
        let roving = useRovingFocus({ orientation: "vertical", loop: true });

        let floating = useFloating({
            placement: props.placement as FloatingPlacement,
            offset: 6,
            enabled: computed(() => props.open)
        });

        let openChange = (next: boolean) => emit("update:open", next);

        let choose = (key: string) => {
            emit("select", key);
            openChange(false);
            if (triggerRef.value) triggerRef.value.focus();
        };

        let onPointerDown = (event: PointerEvent) => {
            let target = event.target as Node;
            if (triggerRef.value && triggerRef.value.contains(target)) return;
            if (roving.containerRef.value && roving.containerRef.value.contains(target)) return;
            openChange(false);
        };

        let onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            openChange(false);
            if (triggerRef.value) triggerRef.value.focus();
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

        watch(() => props.open, (open) => {
            if (open) {
                attach();
                floating.update();
                nextTick(() => {
                    let content = roving.containerRef.value;
                    if (!content) return;
                    let first = content.querySelector<HTMLElement>("[data-ui-roving]");
                    if (first) first.focus();
                });
            } else {
                detach();
            }
        });

        return () => {
            let items = props.items as Array<{ key: string; label: string; disabled?: boolean; danger?: boolean }>;

            return h("ui-dropdown", {
                class: ["ui-dropdown", props.open ? "open" : "closed"],
                "data-state": props.open ? "open" : "closed"
            }, [
                h("ui-dropdown-trigger", {
                    ref: (element: unknown) => {
                        triggerRef.value = element as HTMLElement | null;
                        floating.referenceRef.value = element as HTMLElement | null;
                    },
                    class: "ui-dropdown-trigger",
                    role: "button",
                    tabindex: 0,
                    "aria-haspopup": "menu",
                    "aria-expanded": String(props.open),
                    "aria-controls": props.open ? menuId : undefined,
                    onClick: () => openChange(!props.open),
                    onKeydown: (event: KeyboardEvent) => {
                        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                            event.preventDefault();
                            if (!props.open) openChange(true);
                            return;
                        }

                        if (event.key === " " || event.key === "Enter") {
                            event.preventDefault();
                            openChange(!props.open);
                        }
                    }
                }, slots.trigger ? slots.trigger() : []),

                props.open ? h(UiPortal, null, {
                    default: () => h("ui-dropdown-content", {
                        ref: (element: unknown) => {
                            roving.containerRef.value = element as HTMLElement | null;
                            floating.floatingRef.value = element as HTMLElement | null;
                        },
                        class: "ui-dropdown-content",
                        id: menuId,
                        role: "menu",
                        "aria-label": props.ariaLabel,
                        "data-placement": floating.state.placement,
                        style: floating.style(),
                        onKeydown: roving.onKeyDown
                    }, items.map((item) => h("ui-dropdown-item", {
                        key: item.key,
                        class: ["ui-dropdown-item", item.danger ? "danger" : "", item.disabled ? "disabled" : ""],
                        role: "menuitem",
                        tabindex: -1,
                        "data-ui-roving": "true",
                        "data-key": item.key,
                        "aria-disabled": item.disabled ? "true" : undefined,
                        onClick: () => {
                            if (item.disabled) return;
                            choose(item.key);
                        },
                        onKeydown: (event: KeyboardEvent) => {
                            if (item.disabled) return;
                            if (event.key === " " || event.key === "Enter") {
                                event.preventDefault();
                                choose(item.key);
                            }
                        }
                    }, item.label)))
                }) : null
            ]);
        };
    }
});
