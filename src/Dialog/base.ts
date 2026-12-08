import { defineComponent, h, nextTick, onUnmounted, ref, watch } from 'vue';
import UiPortal from "../_shared/Portal";

/**
 * Dialog / AlertDialog / Drawer 共用的结构（Vue 版）。
 *
 * 三者只是「标签名 + 默认行为」不同：
 *   Dialog       role=dialog       Esc 关闭、点遮罩关闭
 *   AlertDialog  role=alertdialog  Esc 与遮罩都不关闭，必须点按钮
 *   Drawer       从侧边滑出        默认贴右侧
 */
const FOCUSABLE = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "[contenteditable='true']",
    "[tabindex]:not([tabindex='-1'])"
].join(",");

let seed = 0;

function focusables(root: HTMLElement): HTMLElement[] {
    return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((element) => {
        if (element.hasAttribute("disabled")) return false;
        if (element.getAttribute("aria-hidden") === "true") return false;
        return true;
    });
}

export default defineComponent({
    name: 'UiOverlayBase',
    props: {
        kind: {
            type: String,
            default: "dialog"
        },
        placement: {
            type: String,
            default: "center"
        },
        open: {
            type: Boolean,
            default: false
        },
        title: {
            type: String
        },
        description: {
            type: String
        },
        ariaLabel: {
            type: String
        },
        closeOnEsc: {
            type: Boolean,
            default: true
        },
        closeOnOverlay: {
            type: Boolean,
            default: true
        },
        lockScroll: {
            type: Boolean,
            default: true
        },
        showClose: {
            type: Boolean,
            default: true
        }
    },
    emits: {
        "update:open": (open: boolean) => open !== void 0
    },
    setup(props, { slots, emit }) {
        seed += 1;
        let titleId = "ui-" + props.kind + "-title-" + seed;
        let descId = "ui-" + props.kind + "-desc-" + seed;

        let contentRef = ref<HTMLElement | null>(null);
        let previous: HTMLElement | null = null;
        let escHandler: ((event: KeyboardEvent) => void) | null = null;

        let close = () => emit("update:open", false);

        let onTab = (event: KeyboardEvent) => {
            let host = contentRef.value;
            if (!host || event.key !== "Tab") return;

            let list = focusables(host);
            if (!list.length) {
                event.preventDefault();
                return;
            }

            let first = list[0];
            let last = list[list.length - 1];
            let active = document.activeElement as HTMLElement | null;

            if (!event.shiftKey && active === last) {
                event.preventDefault();
                first.focus();
            } else if (event.shiftKey && (active === first || !host.contains(active))) {
                event.preventDefault();
                last.focus();
            }
        };

        let lockBody = () => {
            if (typeof document === "undefined") return;
            document.body.style.overflow = "hidden";
        };

        let unlockBody = () => {
            if (typeof document === "undefined") return;
            document.body.style.overflow = "";
        };

        let detach = () => {
            if (typeof document === "undefined") return;

            if (escHandler) {
                document.removeEventListener("keydown", escHandler, true);
                escHandler = null;
            }

            if (contentRef.value) contentRef.value.removeEventListener("keydown", onTab);

            if (props.lockScroll) unlockBody();

            if (previous && previous !== document.body) previous.focus();
            previous = null;
        };

        watch(() => props.open, (open) => {
            if (!open) {
                detach();
                return;
            }

            nextTick(() => {
                if (typeof document === "undefined") return;

                previous = document.activeElement as HTMLElement | null;

                if (props.lockScroll) lockBody();

                let host = contentRef.value;
                if (host) {
                    host.addEventListener("keydown", onTab);
                    // 焦点先落在内容容器，再进入第一个可聚焦元素
                    host.focus();
                    let list = focusables(host);
                    if (list.length) list[0].focus();
                }

                if (props.closeOnEsc) {
                    escHandler = (event: KeyboardEvent) => {
                        if (event.key !== "Escape") return;
                        event.stopPropagation();
                        close();
                    };
                    document.addEventListener("keydown", escHandler, true);
                }
            });
        }, { immediate: true });

        onUnmounted(() => detach());

        return () => {
            if (!props.open) return null;

            let children = [];

            if (props.title) {
                children.push(h("div", { id: titleId, class: "ui-" + props.kind + "-title" }, props.title));
            }

            if (props.description) {
                children.push(h("div", { id: descId, class: "ui-" + props.kind + "-description" }, props.description));
            }

            children.push(h("div", { class: "ui-" + props.kind + "-body" }, slots.default ? slots.default() : []));

            if (props.showClose) {
                children.push(h("div", {
                    class: "ui-" + props.kind + "-close",
                    role: "button",
                    tabindex: 0,
                    "aria-label": "关闭",
                    onClick: close,
                    onKeydown: (event: KeyboardEvent) => {
                        if (event.key === " " || event.key === "Enter") {
                            event.preventDefault();
                            close();
                        }
                    }
                }, "×"));
            }

            let root = h("div", {
                class: "ui-" + props.kind + " open",
                "data-placement": props.placement,
                "data-state": "open",
                role: props.kind === "alertdialog" ? "alertdialog" : "dialog",
                "aria-modal": "true",
                "aria-labelledby": props.title ? titleId : undefined,
                "aria-describedby": props.description ? descId : undefined,
                "aria-label": (props.title || props.description) ? undefined : props.ariaLabel
            }, [
                h("div", {
                    class: "ui-" + props.kind + "-overlay",
                    "aria-hidden": "true",
                    onClick: () => {
                        if (props.closeOnOverlay) close();
                    }
                }),
                h("div", {
                    class: "ui-" + props.kind + "-content",
                    tabindex: -1,
                    ref: (element: unknown) => {
                        contentRef.value = element as HTMLElement | null;
                    }
                }, children)
            ]);

            return h(UiPortal, null, { default: () => root });
        };
    }
});
