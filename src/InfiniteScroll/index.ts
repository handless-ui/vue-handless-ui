import { defineComponent, h } from 'vue';

/** 触底加载：滚到距底部 distance 之内时抛 loadmore，loading 期间不重复触发 */
export default defineComponent({
    name: 'UiInfiniteScroll',
    props: {
        distance: { type: Number, default: 80 },
        loading: { type: Boolean, default: false },
        disabled: { type: Boolean, default: false },
        height: { type: Number },
        ariaLabel: { type: String }
    },
    emits: {
        loadmore: () => true
    },
    setup(props, { slots, emit }) {
        return () => h("ui-infinite-scroll", {
            class: "ui-infinite-scroll" + (props.loading ? " loading" : ""),
            "aria-busy": props.loading || undefined,
            "aria-label": props.ariaLabel,
            style: { overflowY: "auto", height: props.height ? props.height + "px" : "auto" },
            onScroll: (event: Event) => {
                if (props.disabled || props.loading) return;
                let element = event.target as HTMLElement;
                if (element.scrollHeight - element.scrollTop - element.clientHeight > (props.distance as number)) return;
                emit("loadmore");
            }
        }, [
            slots.default ? slots.default() : null,
            h("ui-infinite-scroll-sentinel", { class: "ui-infinite-scroll-sentinel", "aria-hidden": "true" })
        ]);
    }
});
