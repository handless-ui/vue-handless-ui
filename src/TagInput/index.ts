import { defineComponent, h, ref, watch } from 'vue';

export default defineComponent({
    name: 'UiTagInput',
    props: {
        /** 已添加的标签（v-model 绑定） */
        modelValue: {
            type: Array,
            default: () => []
        },
        /** 最多允许的标签数 */
        max: {
            type: Number,
            default: Infinity
        },
        disabled: {
            type: Boolean,
            default: false
        },
        placeholder: {
            type: String,
            default: "输入后回车添加"
        },
        ariaLabel: {
            type: String
        }
    },
    emits: {
        "update:modelValue": (value: string[]) => Array.isArray(value),
        change: (value: string[]) => Array.isArray(value)
    },
    setup(props, { emit }) {
        let tags = ref<string[]>(props.modelValue ? (props.modelValue as string[]).slice() : []);
        let text = ref("");
        let inputRef = ref<HTMLInputElement | null>(null);

        watch(() => props.modelValue, (value) => {
            tags.value = value ? (value as string[]).slice() : [];
        });

        let emitAll = (next: string[]) => {
            tags.value = next;
            text.value = "";
            emit("update:modelValue", next.slice());
            emit("change", next.slice());
        };

        let append = (source: string) => {
            let pieces = source
                .split(/[,，]/)
                .map((item) => item.trim())
                .filter((item) => Boolean(item));

            if (!pieces.length) return;

            let next = tags.value.slice();

            pieces.forEach((piece) => {
                if (next.length >= props.max) return;
                if (next.indexOf(piece) > -1) return;   // 默认去重，避免重复标签
                next.push(piece);
            });

            emitAll(next);
        };

        let remove = (index: number) => {
            emitAll(tags.value.filter((_, position) => position !== index));
        };

        let removeLast = () => {
            if (!tags.value.length) return;
            emitAll(tags.value.slice(0, tags.value.length - 1));
        };

        let focusInput = () => {
            if (!props.disabled && inputRef.value) inputRef.value.focus();
        };

        return () => {
            let children = tags.value.map((tag, index) => h("ui-tag", {
                key: tag + "@" + index,
                class: "ui-tag",
                "data-index": index,
                "data-value": tag
            }, [
                h("ui-tag-text", { class: "ui-tag-text" }, tag),
                h("ui-tag-remove", {
                    class: "ui-tag-remove",
                    role: "button",
                    tabindex: props.disabled ? -1 : 0,
                    "aria-label": `删除标签 ${tag}`,
                    "aria-disabled": props.disabled ? "true" : undefined,
                    onClick: (event: MouseEvent) => {
                        event.stopPropagation();
                        if (props.disabled) return;
                        remove(index);
                    },
                    onKeydown: (event: KeyboardEvent) => {
                        if (props.disabled) return;
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            remove(index);
                            focusInput();
                        }
                    }
                }, "×")
            ]));

            children.push(h("ui-tag-input-field", { class: "ui-tag-input-field" }, [h("input", {
                ref: inputRef,
                type: "text",
                disabled: props.disabled || tags.value.length >= props.max,
                "aria-label": props.ariaLabel || "添加标签",
                placeholder: tags.value.length ? "" : props.placeholder,
                value: text.value,
                onInput: (event: Event) => {
                    let raw = (event.target as HTMLInputElement).value;

                    // 输入中文逗号或英文逗号时立刻成词
                    if (raw.indexOf(",") > -1 || raw.indexOf("，") > -1) {
                        let tail = raw.split(/[,，]/).pop() || "";
                        append(raw);
                        text.value = tail;
                        return;
                    }

                    text.value = raw;
                },
                onKeydown: (event: KeyboardEvent) => {
                    if (props.disabled) return;

                    if (event.key === "Enter") {
                        event.preventDefault();
                        append(text.value);
                        return;
                    }

                    if (event.key === "Backspace" && text.value === "") {
                        event.preventDefault();
                        removeLast();
                    }
                },
                onPaste: (event: ClipboardEvent) => {
                    let raw = event.clipboardData ? event.clipboardData.getData("text") : "";
                    if (!raw || (raw.indexOf(",") < 0 && raw.indexOf("，") < 0)) return;

                    // 粘贴多值时直接拆分，不做逐字输入
                    event.preventDefault();
                    append(raw);
                }
            })]));

            return h("ui-tag-input", {
                class: ["ui-tag-input", props.disabled ? "disabled" : "", tags.value.length >= props.max ? "full" : ""],
                role: "group",
                "aria-label": props.ariaLabel,
                "aria-disabled": props.disabled ? "true" : undefined,
                "data-count": tags.value.length,
                onClick: () => focusInput()
            }, children);
        };
    }
});
