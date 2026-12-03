import { computed, defineComponent, h, ref, watch } from 'vue';

export default defineComponent({
    name: 'UiRating',
    props: {
        /** 当前分数（v-model 绑定） */
        modelValue: {
            type: Number,
            default: 0
        },
        /** 星星总数，默认 5 */
        max: {
            type: Number,
            default: 5
        },
        /** 允许半星 */
        allowHalf: {
            type: Boolean,
            default: false
        },
        /** 只读展示 */
        readOnly: {
            type: Boolean,
            default: false
        },
        disabled: {
            type: Boolean,
            default: false
        },
        ariaLabel: {
            type: String
        }
    },
    emits: {
        "update:modelValue": (value: number) => typeof value === "number",
        change: (value: number) => typeof value === "number"
    },
    setup(props, { emit }) {
        let value = ref(props.modelValue);
        let hover = ref<number | null>(null);

        watch(() => props.modelValue, (next) => {
            value.value = next;
        });

        let locked = computed(() => props.disabled || props.readOnly);
        let step = computed(() => (props.allowHalf ? 0.5 : 1));
        let display = computed(() => (hover.value === null ? value.value : hover.value));

        let rootRef = ref<HTMLElement | null>(null);
        let dragging = ref(false);

        let commit = (next: number) => {
            let clamped = Math.min(Math.max(next, 0), props.max);
            value.value = clamped;
            emit("update:modelValue", clamped);
            emit("change", clamped);
        };

        let valueFromClient = (clientX: number) => {
            let root = rootRef.value;
            if (!root) return 0;

            let rect = root.getBoundingClientRect();
            if (!rect.width) return 0;

            let ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
            let raw = ratio * props.max;

            return props.allowHalf ? Math.ceil(raw * 2) / 2 : Math.ceil(raw);
        };

        return () => {
            let stars = [];

            for (let index = 0; index < props.max; index += 1) {
                let filled = display.value >= index + 1;
                let half = !filled && props.allowHalf && display.value >= index + 0.5;

                stars.push(h("ui-rating-star", {
                    key: index,
                    class: ["ui-rating-star", filled ? "filled" : "", half ? "half" : ""],
                    "aria-hidden": "true",
                    "data-index": index,
                    "data-filled": String(filled),
                    "data-half": String(half)
                }, [
                    h("ui-rating-star-half", { class: "ui-rating-star-half" }),
                    h("ui-rating-star-full", { class: "ui-rating-star-full" })
                ]));
            }

            return h("ui-rating", {
                ref: rootRef,
                class: ["ui-rating", locked.value ? "disabled" : "", props.readOnly ? "readonly" : ""],
                role: "slider",
                tabindex: locked.value ? -1 : 0,
                "aria-label": props.ariaLabel,
                "aria-valuemin": 0,
                "aria-valuemax": props.max,
                "aria-valuenow": value.value,
                "aria-valuetext": `${value.value} / ${props.max}`,
                "aria-readonly": props.readOnly ? "true" : undefined,
                "aria-disabled": locked.value ? "true" : undefined,
                "data-max": props.max,
                "data-value": value.value,
                "data-hover": hover.value === null ? "" : hover.value,
                onPointerdown: (event: PointerEvent) => {
                    if (locked.value) return;

                    dragging.value = true;
                    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
                    commit(valueFromClient(event.clientX));
                },
                onPointermove: (event: PointerEvent) => {
                    if (locked.value) return;

                    let next = valueFromClient(event.clientX);
                    hover.value = next;

                    if (dragging.value) commit(next);
                },
                onPointerup: (event: PointerEvent) => {
                    if (dragging.value) {
                        dragging.value = false;
                        (event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId);
                    }
                },
                onPointerleave: () => {
                    dragging.value = false;
                    hover.value = null;
                },
                onKeydown: (event: KeyboardEvent) => {
                    if (locked.value) return;

                    let delta = 0;
                    if (event.key === "ArrowRight" || event.key === "ArrowUp") delta = step.value;
                    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") delta = -step.value;
                    else if (event.key === "Home") delta = -value.value;
                    else if (event.key === "End") delta = props.max - value.value;
                    else return;

                    event.preventDefault();
                    commit(value.value + delta);
                }
            }, stars);
        };
    }
});
