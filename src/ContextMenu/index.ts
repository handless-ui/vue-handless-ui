import { defineComponent, h, nextTick, ref, watch } from 'vue';
import UiPortal from "../_shared/Portal";
import { useRovingFocus } from "../_shared/useRovingFocus";

let seed = 0;

export default defineComponent({
    name: 'UiContextMenu',
    props: {
        open: {
            type: Boolean,
            default: false
        },
        items: {
            type: Array,
            default: () => []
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
        let menuId = "ui-context-menu-" + seed;

        let rootRef = ref<HTMLElement | null>(null);
        let position = ref({ x: 0, y: 0 });
        let roving = useRovingFocus({ orientation: "vertical", loop: true });

        let openChange = (next: boolean) => emit("update:open", next);

        let choose = (key: string) => {
            emit("select", key);
            openChange(false);
        };

        let openAt = (x: number, y: number) => {
            position.value = { x, y };
            openChange(true);
        };

        let onPointerDown = (event: PointerEvent) => {
            if (roving.containerRef.value && roving.containerRef.value.contains(event.target as Node)) return;
            openChange(false);
        };

        let onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            openChange(false);
            if (rootRef.value) rootRef.value.focus();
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

            return h("ui-context-menu", {
                ref: rootRef,
                class: ["ui-context-menu", props.open ? "open" : "closed"],
                "data-state": props.open ? "open" : "closed",
                tabindex: 0,
                "aria-label": props.ariaLabel,
                onContextmenu: (event: MouseEvent) => {
                    event.preventDefault();
                    openAt(event.clientX, event.clientY);
                },
                onKeydown: (event: KeyboardEvent) => {
                    // 键盘呼出：Shift+F10 或右侧菜单键
                    if ((event.key === "F10" && event.shiftKey) || event.key === "ContextMenu") {
                        event.preventDefault();

                        let root = rootRef.value;
                        if (!root) return;
                        let rect = root.getBoundingClientRect();
                        openAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
                    }
                }
            }, [
                slots.default ? slots.default() : [],

                props.open ? h(UiPortal, null, {
                    default: () => h("ui-context-menu-content", {
                        ref: (element: unknown) => {
                            roving.containerRef.value = element as HTMLElement | null;
                        },
                        class: "ui-context-menu-content",
                        id: menuId,
                        role: "menu",
                        "aria-label": props.ariaLabel,
                        style: { position: "fixed", left: position.value.x + "px", top: position.value.y + "px" },
                        onKeydown: roving.onKeyDown
                    }, items.map((item) => h("ui-context-menu-item", {
                        key: item.key,
                        class: ["ui-context-menu-item", item.danger ? "danger" : "", item.disabled ? "disabled" : ""],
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
