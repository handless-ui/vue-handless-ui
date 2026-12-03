import { defineComponent, h, ref, watch } from 'vue';

function clamp(value: number, min: number | undefined, max: number | undefined) {
    if (min !== void 0 && value < min) return min;
    if (max !== void 0 && value > max) return max;
    return value;
}

function fix(value: number, precision: number) {
    if (precision < 0) return value;
    let factor = Math.pow(10, precision);
    return Math.round(value * factor) / factor;
}

export default defineComponent({
    name: 'UiNumberInput',
    props: {
        /** 受控值，清空时为 undefined（v-model 绑定） */
        modelValue: {
            type: Number
        },
        min: {
            type: Number
        },
        max: {
            type: Number
        },
        /** 步进值，默认 1 */
        step: {
            type: Number,
            default: 1
        },
        /** 小数位数，-1 表示不处理 */
        precision: {
            type: Number,
            default: -1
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
        "update:modelValue": (value: number | undefined) => true,
        change: (value: number | undefined) => true
    },
    setup(props, { emit }) {
        let display = (value: number | void) => (value === void 0 || Number.isNaN(value) ? "" : String(value));

        let text = ref(display(props.modelValue));

        watch(() => props.modelValue, (value) => {
            text.value = display(value);
        });

        let commit = (value: number | undefined) => {
            if (value !== void 0) {
                value = fix(clamp(value, props.min as number | undefined, props.max as number | undefined), props.precision);
            }

            text.value = display(value);
            emit("update:modelValue", value);
            emit("change", value);
        };

        let stepTo = (direction: 1 | -1, times: number) => {
            if (props.disabled) return;

            let current = Number(text.value);
            if (Number.isNaN(current) || text.value.trim() === "") {
                current = props.min === void 0 ? 0 : props.min;
            }

            commit(current + props.step * direction * times);
        };

        let press = (direction: 1 | -1) => stepTo(direction, 1);

        return () => {
            return h("ui-number", {
                class: ["ui-number", props.disabled ? "disabled" : ""],
                role: "group",
                "aria-label": props.ariaLabel,
                "aria-disabled": props.disabled ? "true" : undefined,
                "data-value": props.modelValue === void 0 ? "" : props.modelValue
            }, [
                h("ui-number-input", { class: "ui-number-input" }, [h("input", {
                    type: "text",
                    inputmode: "decimal",
                    role: "spinbutton",
                    "aria-valuemin": props.min,
                    "aria-valuemax": props.max,
                    "aria-valuenow": typeof props.modelValue === "number" ? props.modelValue : undefined,
                    "aria-label": props.ariaLabel,
                    disabled: props.disabled,
                    value: text.value,
                    onInput: (event: Event) => {
                        let raw = (event.target as HTMLInputElement).value;
                        // 只允许数字、负号、小数点，其余字符直接丢弃
                        if (!/^[+-]?\d*\.?\d*$/.test(raw) && raw !== "") return;

                        text.value = raw;
                        let parsed = raw === "" || raw === "-" || raw === "." ? void 0 : Number(raw);

                        if (parsed === void 0) {
                            emit("update:modelValue", undefined);
                            return;
                        }

                        let rounded = fix(clamp(parsed, props.min as number | undefined, props.max as number | undefined), props.precision);

                        emit("update:modelValue", rounded);
                        emit("change", rounded);
                        text.value = raw;
                    },
                    onBlur: () => {
                        let parsed = Number(text.value);
                        if (text.value.trim() === "" || Number.isNaN(parsed)) {
                            text.value = display(props.modelValue);
                            return;
                        }
                        commit(parsed);
                    },
                    onKeydown: (event: KeyboardEvent) => {
                        if (event.key === "ArrowUp") {
                            event.preventDefault();
                            stepTo(1, event.shiftKey ? 10 : 1);
                        } else if (event.key === "ArrowDown") {
                            event.preventDefault();
                            stepTo(-1, event.shiftKey ? 10 : 1);
                        } else if (event.key === "PageUp") {
                            event.preventDefault();
                            stepTo(1, 10);
                        } else if (event.key === "PageDown") {
                            event.preventDefault();
                            stepTo(-1, 10);
                        }
                    }
                })]),
                h("ui-number-stepper", { class: "ui-number-stepper" }, [
                    h("ui-number-button", {
                        class: ["ui-number-button", "up"],
                        role: "button",
                        "aria-label": "增加",
                        "aria-disabled": props.disabled ? "true" : undefined,
                        tabindex: props.disabled ? -1 : 0,
                        "data-direction": "up",
                        onClick: () => press(1),
                        onKeydown: (event: KeyboardEvent) => {
                            if (event.key === " " || event.key === "Enter") {
                                event.preventDefault();
                                press(1);
                            }
                        }
                    }),
                    h("ui-number-button", {
                        class: ["ui-number-button", "down"],
                        role: "button",
                        "aria-label": "减少",
                        "aria-disabled": props.disabled ? "true" : undefined,
                        tabindex: props.disabled ? -1 : 0,
                        "data-direction": "down",
                        onClick: () => press(-1),
                        onKeydown: (event: KeyboardEvent) => {
                            if (event.key === " " || event.key === "Enter") {
                                event.preventDefault();
                                press(-1);
                            }
                        }
                    })
                ])
            ]);
        };
    }
});
