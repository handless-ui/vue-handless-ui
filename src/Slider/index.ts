import { defineComponent, h, ref, watch } from 'vue';

function clamp(value: number, min: number, max: number) {
    return Math.min(Math.max(value, min), max);
}

function roundToStep(value: number, min: number, step: number) {
    if (!step) return value;
    let offset = (value - min) / step;
    return min + Math.round(offset) * step;
}

export default defineComponent({
    name: 'UiSlider',
    props: {
        /** 受控值，传数组即为范围模式（v-model 绑定） */
        modelValue: {
            type: [Number, Array]
        },
        min: {
            type: Number,
            default: 0
        },
        max: {
            type: Number,
            default: 100
        },
        step: {
            type: Number,
            default: 1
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
        "update:modelValue": (value: number | number[]) => value !== void 0,
        change: (value: number | number[]) => value !== void 0
    },
    setup(props, { emit }) {
        let innerValue = ref<number | number[]>(
            props.modelValue === void 0
                ? ((props.min + props.max) / 2)
                : (props.modelValue as number | number[])
        );

        watch(() => props.modelValue, (value) => {
            if (value !== void 0) innerValue.value = value as number | number[];
        });

        let rootRef = ref<HTMLElement | null>(null);
        let dragging = ref<number | null>(null);

        let values = () => Array.isArray(innerValue.value)
            ? (innerValue.value as number[]).slice()
            : [innerValue.value as number];

        let shape = () => (Array.isArray(innerValue.value) ? "range" : "single");

        let percent = (item: number) => {
            if (props.max === props.min) return 0;
            return ((item - props.min) / (props.max - props.min)) * 100;
        };

        let commit = (next: number[]) => {
            let payload: number | number[] = shape() === "range" ? [next[0], next[1]] : next[0];
            innerValue.value = payload;
            emit("update:modelValue", payload);
            emit("change", payload);
        };

        let valueFromClient = (clientX: number) => {
            let root = rootRef.value;
            if (!root) return props.min;

            let rect = root.getBoundingClientRect();
            if (!rect.width) return props.min;

            let ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
            return clamp(roundToStep(props.min + ratio * (props.max - props.min), props.min, props.step), props.min, props.max);
        };

        let nearestIndex = (raw: number) => {
            let list = values();
            if (list.length < 2) return 0;
            return Math.abs(list[0] - raw) <= Math.abs(list[1] - raw) ? 0 : 1;
        };

        let apply = (index: number, raw: number) => {
            let next = values();

            if (next.length > 1) {
                if (index === 0) next[0] = Math.min(raw, next[1]);
                else next[1] = Math.max(raw, next[0]);
            } else {
                next[0] = raw;
            }

            commit(next);
        };

        return () => {
            let list = values();

            return h("ui-slider", {
                ref: rootRef,
                class: ["ui-slider", shape(), props.disabled ? "disabled" : ""],
                role: "group",
                "aria-label": props.ariaLabel,
                "aria-disabled": props.disabled ? "true" : undefined,
                "data-shape": shape(),
                "data-values": list.join(","),
                style: {
                    "--ui-slider-from": percent(list[0]) + "%",
                    "--ui-slider-to": percent(list[list.length - 1]) + "%"
                },
                onPointerdown: (event: PointerEvent) => {
                    if (props.disabled) return;

                    let raw = valueFromClient(event.clientX);
                    let index = nearestIndex(raw);

                    dragging.value = index;
                    (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
                    apply(index, raw);
                },
                onPointermove: (event: PointerEvent) => {
                    if (props.disabled || dragging.value === null) return;
                    apply(dragging.value, valueFromClient(event.clientX));
                },
                onPointerup: (event: PointerEvent) => {
                    if (dragging.value === null) return;
                    dragging.value = null;
                    (event.currentTarget as HTMLElement).releasePointerCapture?.(event.pointerId);
                },
                onPointercancel: () => {
                    dragging.value = null;
                }
            }, [h("ui-slider-track", { class: "ui-slider-track" })].concat(list.map((item, index) => h("ui-slider-thumb", {
                key: index,
                class: "ui-slider-thumb",
                role: "slider",
                tabindex: props.disabled ? -1 : 0,
                "data-index": index,
                "aria-label": list.length > 1
                    ? `${props.ariaLabel || "滑块"} ${index === 0 ? "起始值" : "结束值"}`
                    : props.ariaLabel,
                "aria-valuemin": list.length > 1 && index === 1 ? list[0] : props.min,
                "aria-valuemax": list.length > 1 && index === 0 ? list[1] : props.max,
                "aria-valuenow": item,
                "aria-valuetext": String(item),
                onKeydown: (event: KeyboardEvent) => {
                    if (props.disabled) return;

                    let delta = 0;
                    if (event.key === "ArrowRight" || event.key === "ArrowUp") delta = props.step;
                    else if (event.key === "ArrowLeft" || event.key === "ArrowDown") delta = -props.step;
                    else if (event.key === "PageUp") delta = props.step * 10;
                    else if (event.key === "PageDown") delta = -props.step * 10;
                    else if (event.key === "Home") delta = props.min - item;
                    else if (event.key === "End") delta = props.max - item;
                    else return;

                    event.preventDefault();
                    apply(index, clamp(roundToStep(item + delta, props.min, props.step), props.min, props.max));
                }
            }))));
        };
    }
});
