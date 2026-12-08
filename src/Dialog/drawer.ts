import { defineComponent, h } from 'vue';
import DialogBase from "./base";

/**
 * 侧边抽屉：和 Dialog 同一套底座，默认从右侧滑出，
 * placement 传 left / right / bottom 即可换方向。
 */
export default defineComponent({
    name: 'UiDrawer',
    props: {
        open: {
            type: Boolean,
            default: false
        },
        placement: {
            type: String,
            default: "right"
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
        return () => h(DialogBase, {
            kind: "drawer",
            placement: props.placement,
            open: props.open,
            title: props.title,
            description: props.description,
            ariaLabel: props.ariaLabel,
            closeOnEsc: props.closeOnEsc,
            closeOnOverlay: props.closeOnOverlay,
            lockScroll: props.lockScroll,
            showClose: props.showClose,
            "onUpdate:open": (next: boolean) => emit("update:open", next)
        }, slots);
    }
});
