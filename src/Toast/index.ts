import { defineComponent, h, onUnmounted, watch } from 'vue';
import UiPortal from "../_shared/Portal";

export default defineComponent({
    name: 'UiToast',
    props: {
        open: {
            type: Boolean,
            default: false
        },
        /** 自动关闭毫秒数，0 表示不自动关闭，默认 3000 */
        duration: {
            type: Number,
            default: 3000
        },
        placement: {
            type: String,
            default: "top-right"
        },
        /** 语义色，error 会用 assertive 播报 */
        tone: {
            type: String,
            default: "info"
        },
        ariaLabel: {
            type: String
        },
        closeLabel: {
            type: String,
            default: "关闭提示"
        },
        showClose: {
            type: Boolean,
            default: true
        }
    },
    emits: {
        "update:open": (open: boolean) => open !== void 0,
        close: () => true
    },
    setup(props, { slots, emit }) {
        let timer: ReturnType<typeof setTimeout> | null = null;

        let clear = () => {
            if (timer === null) return;
            clearTimeout(timer);
            timer = null;
        };

        /** 自动到点或点关闭按钮：同时回写 v-model:open 与抛语义事件 */
        let close = () => {
            emit("update:open", false);
            emit("close");
        };

        watch([() => props.open, () => props.duration], ([open, duration]) => {
            clear();
            if (!open || duration <= 0) return;

            timer = setTimeout(close, duration);
        }, { immediate: true });

        onUnmounted(() => clear());

        return () => {
            let polite = props.tone !== "error";

            return h(UiPortal, null, {
                default: () => h("ui-toast-region", {
                    class: "ui-toast-region",
                    "data-placement": props.placement,
                    role: "status",
                    "aria-live": polite ? "polite" : "assertive",
                    "aria-atomic": "true"
                }, props.open ? [
                    h("ui-toast", {
                        class: "ui-toast open",
                        "data-state": "open",
                        "data-tone": props.tone,
                        "aria-label": props.ariaLabel
                    }, [
                        h("ui-toast-content", { class: "ui-toast-content" }, slots.default ? slots.default() : []),
                        props.showClose ? h("ui-toast-close", {
                            class: "ui-toast-close",
                            role: "button",
                            tabindex: 0,
                            "aria-label": props.closeLabel,
                            onClick: close,
                            onKeydown: (event: KeyboardEvent) => {
                                if (event.key === " " || event.key === "Enter") {
                                    event.preventDefault();
                                    close();
                                }
                            }
                        }, "×") : null
                    ])
                ] : [])
            });
        };
    }
});
