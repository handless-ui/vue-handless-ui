import { defineComponent, h } from 'vue';
import DialogBase from "./base";

export default defineComponent({
    name: 'UiDialog',
    props: {
        /** 是否打开，可用 v-model:open 双向绑定 */
        open: {
            type: Boolean,
            default: false
        },
        placement: {
            type: String,
            default: "center"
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
            kind: "dialog",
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
