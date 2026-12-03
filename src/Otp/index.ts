import { defineComponent, h, ref, watch } from 'vue';

function toChars(value: string | void, length: number, type: "numeric" | "text") {
    let source = (value || "").replace(type === "numeric" ? /[^\d]/g : /[\r\n\t]/g, "").slice(0, length);
    let chars: string[] = [];
    for (let index = 0; index < length; index += 1) chars.push(source[index] || "");
    return chars;
}

export default defineComponent({
    name: 'UiOtp',
    props: {
        /** 已输入的验证码（v-model 绑定） */
        modelValue: {
            type: String
        },
        /** 位数，默认 6 */
        length: {
            type: Number,
            default: 6
        },
        /** numeric 只允许数字，text 允许任意文本 */
        type: {
            type: String,
            default: "numeric"
        },
        /** 以密码形式展示 */
        mask: {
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
        "update:modelValue": (value: string) => value !== void 0,
        change: (value: string) => value !== void 0
    },
    setup(props, { emit }) {
        let type: "numeric" | "text" = props.type === "text" ? "text" : "numeric";

        let chars = ref<string[]>(toChars(props.modelValue, props.length, type));
        let refs = ref<Array<HTMLInputElement | null>>([]);

        watch(() => props.modelValue, (value) => {
            chars.value = toChars(value, props.length, type);
        });

        let commit = (next: string[]) => {
            let normalized = toChars(next.join(""), props.length, type);
            chars.value = normalized;
            emit("update:modelValue", normalized.join(""));
            emit("change", normalized.join(""));
        };

        let focusAt = (index: number) => {
            let target = refs.value[Math.min(Math.max(index, 0), props.length - 1)];
            if (target) {
                target.focus();
                target.select();
            }
        };

        let write = (index: number, text: string) => {
            let next = chars.value.slice();
            next[index] = text.slice(-1);
            commit(next);
        };

        return () => {
            return h("ui-otp", {
                class: ["ui-otp", props.disabled ? "disabled" : ""],
                role: "group",
                "aria-label": props.ariaLabel || "验证码",
                "aria-disabled": props.disabled ? "true" : undefined,
                "data-length": props.length,
                "data-filled": chars.value.filter((char) => char !== "").length
            }, chars.value.map((char, index) => h("ui-otp-input", {
                key: index,
                class: ["ui-otp-input", char ? "filled" : "empty"],
                "data-index": index
            }, [h("input", {
                ref: (element: unknown) => {
                    refs.value[index] = element as HTMLInputElement | null;
                },
                type: props.mask ? "password" : "text",
                inputmode: type === "numeric" ? "numeric" : "text",
                autocomplete: index === 0 ? "one-time-code" : "off",
                maxlength: 1,
                disabled: props.disabled,
                "aria-label": `${props.ariaLabel || "验证码"}第 ${index + 1} 位`,
                value: char,
                onFocus: (event: FocusEvent) => (event.target as HTMLInputElement).select(),
                onInput: (event: Event) => {
                    let raw = (event.target as HTMLInputElement).value;

                    if (!raw) {
                        write(index, "");
                        return;
                    }

                    if (type === "numeric") raw = raw.replace(/[^\d]/g, "");
                    if (!raw) {
                        write(index, "");
                        return;
                    }

                    // 一次输入多个字符（输入法 / 浏览器自动填充）时向后铺开
                    if (raw.length > 1) {
                        let next = chars.value.slice();
                        for (let offset = 0; offset < raw.length; offset += 1) {
                            if (index + offset < props.length) next[index + offset] = raw[offset];
                        }
                        commit(next);
                        focusAt(index + raw.length);
                        return;
                    }

                    write(index, raw);
                    focusAt(index + 1);
                },
                onKeydown: (event: KeyboardEvent) => {
                    if (event.key === "Backspace") {
                        event.preventDefault();
                        if (char) {
                            write(index, "");
                        } else if (index > 0) {
                            let next = chars.value.slice();
                            next[index - 1] = "";
                            commit(next);
                            focusAt(index - 1);
                        }
                        return;
                    }

                    if (event.key === "Delete") {
                        event.preventDefault();
                        write(index, "");
                        return;
                    }

                    if (event.key === "ArrowLeft") {
                        event.preventDefault();
                        focusAt(index - 1);
                        return;
                    }

                    if (event.key === "ArrowRight") {
                        event.preventDefault();
                        focusAt(index + 1);
                        return;
                    }

                    if (event.key === "Home") {
                        event.preventDefault();
                        focusAt(0);
                        return;
                    }

                    if (event.key === "End") {
                        event.preventDefault();
                        focusAt(props.length - 1);
                    }
                },
                onPaste: (event: ClipboardEvent) => {
                    let text = event.clipboardData ? event.clipboardData.getData("text") : "";
                    if (!text) return;

                    event.preventDefault();
                    let next = chars.value.slice();
                    let source = type === "numeric" ? text.replace(/[^\d]/g, "") : text.replace(/[\r\n\t]/g, "");

                    for (let offset = 0; offset < source.length; offset += 1) {
                        if (index + offset < props.length) next[index + offset] = source[offset];
                    }

                    commit(next);
                    focusAt(index + source.length);
                }
            })])));
        };
    }
});
