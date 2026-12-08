import { defineComponent, h } from 'vue';
import DialogBase from "./base";

/**
 * 确认型弹窗：读屏会以 alertdialog 播报，Esc 与点遮罩都不关闭，
 * 必须由里面的按钮显式确认或取消。
 */
export default defineComponent({
    name: 'UiAlertDialog',
    props: {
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
        }
    },
    emits: {
        "update:open": (open: boolean) => open !== void 0
    },
    setup(props, { slots, emit }) {
        return () => h(DialogBase, {
            kind: "alertdialog",
            placement: "center",
            open: props.open,
            title: props.title,
            description: props.description,
            ariaLabel: props.ariaLabel,
            closeOnEsc: false,
            closeOnOverlay: false,
            lockScroll: true,
            showClose: false,
            "onUpdate:open": (next: boolean) => emit("update:open", next)
        }, slots);
    }
});
