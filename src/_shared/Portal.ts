import { defineComponent, h, Teleport } from "vue";

/**
 * 把子树挂到 body（或指定容器）上，避免被父级的 overflow / transform / z-index 裁剪。
 *
 * Vue 侧直接复用内置 Teleport，不需要额外的 DOM 逻辑。
 */
export default defineComponent({
    name: "UiPortal",
    props: {
        /** 目标容器，默认 body */
        to: {
            type: String,
            default: "body"
        }
    },
    setup(props, { slots }) {
        return () => {
            return h(Teleport, { to: props.to }, slots.default ? slots.default() : []);
        };
    }
});
