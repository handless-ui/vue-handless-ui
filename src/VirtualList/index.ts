import { defineComponent, h, ref } from 'vue';

/** 虚拟滚动列表：只渲染视口附近的行，行高固定 */
export default defineComponent({
    name: 'UiVirtualList',
    props: {
        items: { type: Array, default: () => [] },
        height: { type: Number, default: 260 },
        itemHeight: { type: Number, default: 36 },
        overscan: { type: Number, default: 3 },
        ariaLabel: { type: String }
    },
    setup(props, { slots }) {
        let scrollTop = ref(0);

        return () => {
            let items = props.items as unknown[];
            let height = props.height as number;
            let itemHeight = props.itemHeight as number;
            let overscan = props.overscan as number;

            let total = items.length * itemHeight;
            let start = Math.max(0, Math.floor(scrollTop.value / itemHeight) - overscan);
            let visibleCount = Math.ceil(height / itemHeight) + overscan * 2;
            let end = Math.min(items.length, start + visibleCount);

            let rows: any[] = [];
            for (let index = start; index < end; index += 1) {
                rows.push(h("div", {
                    class: "ui-virtual-list-item",
                    role: "listitem",
                    "data-index": index,
                    key: index
                }, slots.default ? slots.default({ item: items[index], index: index }) : [String(items[index])]));
            }

            return h("ui-virtual-list", {
                class: "ui-virtual-list",
                role: "list",
                "aria-label": props.ariaLabel,
                style: { height: height + "px", overflowY: "auto" },
                onScroll: (event: Event) => {
                    scrollTop.value = (event.target as HTMLElement).scrollTop;
                }
            }, [
                h("ui-virtual-list-inner", { class: "ui-virtual-list-inner", style: { height: total + "px" } }, [
                    h("div", { class: "ui-virtual-list-spacer", "aria-hidden": "true", style: { height: start * itemHeight + "px" } }),
                    ...rows,
                    h("div", { class: "ui-virtual-list-spacer", "aria-hidden": "true", style: { height: Math.max(0, total - end * itemHeight) + "px" } })
                ])
            ]);
        };
    }
});
