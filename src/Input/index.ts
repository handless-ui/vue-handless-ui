import { defineComponent, h, ref, watch } from 'vue';

export default defineComponent({
    name: 'UiInput',
    props: {
        modelValue: {
            type: [String, Number]
        },
        format: {
            type: Function
        },
        pipe: {
            type: Function
        },
        /** 原生 input 的 type，默认 text */
        type: {
            type: String,
            default: "text"
        },
        /** 原生 id，便于和 <label for> 关联 */
        id: {
            type: String
        },
        /** 原生 name，便于表单提交 */
        name: {
            type: String
        },
        placeholder: {
            type: String
        },
        disabled: {
            type: Boolean,
            default: false
        },
        readOnly: {
            type: Boolean,
            default: false
        },
        /** 无障碍名称，没有可见 label 时传 */
        ariaLabel: {
            type: String
        },
        /** 关联的说明元素 id */
        ariaDescribedby: {
            type: String
        },
        /** 是否处于校验失败状态，透传为 aria-invalid */
        ariaInvalid: {
            type: Boolean,
            default: false
        }
    },
    emits: {
        "update:modelValue": (value: String | Number) => typeof value === "string" || typeof value === "number"
    },
    setup(props, { emit }) {

        // 输入格式化
        let formatFun = props.format || ((input: any) => input);

        // 输入控制
        let pipeFun = props.pipe || ((newInput: any, oldInput: any) => newInput);

        let inputValue = ref("");
        let isInput = ref(false);

        watch(() => props.modelValue, newValue => {
            let newInput = pipeFun(newValue, inputValue.value || "");
            inputValue.value = newInput;

            if (newValue !== newInput) {
                emit("update:modelValue", newInput || "");
            }
        }, {
            immediate: true
        });

        return () => {
            return h("input", {
                value: isInput.value ? inputValue.value : formatFun(inputValue.value),
                type: props.type,
                class: ["ui-input"],
                id: props.id,
                name: props.name,
                placeholder: props.placeholder,
                disabled: props.disabled || undefined,
                readonly: props.readOnly || undefined,
                "aria-label": props.ariaLabel,
                "aria-describedby": props.ariaDescribedby,
                "aria-invalid": props.ariaInvalid ? "true" : undefined,
                onFocus() {
                    isInput.value = true;
                },
                onBlur() {
                    isInput.value = false;
                },
                onInput(event: any) {
                    let newInput = pipeFun(event.target.value, inputValue.value);
                    inputValue.value = newInput;
                    emit("update:modelValue", newInput);

                    if (event.target.value != newInput) {
                        event.target.value = newInput;
                    }
                }
            });
        };
    }
});
