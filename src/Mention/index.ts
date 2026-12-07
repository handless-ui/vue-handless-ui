import { computed, defineComponent, h, ref, watch } from 'vue';
import { useFloating } from "../_shared/useFloating";
import { useDismissable } from "../_shared/useDismissable";

export interface VueMentionOption {
    value: string;
    label?: string;
    disabled?: boolean;
}

interface MentionState {
    open: boolean;
    query: string;
    start: number;
    caret: number;
    indexes: number[];
    active: number;
}

let emptyState = (): MentionState => ({ open: false, query: "", start: -1, caret: -1, indexes: [], active: -1 });

export default defineComponent({
    name: 'UiMention',
    props: {
        /** 文本内容（v-model 绑定） */
        modelValue: {
            type: String,
            default: ""
        },
        /** 候选列表 */
        options: {
            type: Array,
            default: () => []
        },
        /** 触发符，默认 @ */
        trigger: {
            type: String,
            default: "@"
        },
        disabled: {
            type: Boolean,
            default: false
        },
        ariaLabel: {
            type: String
        },
        placeholder: {
            type: String
        },
        /** 文本域行数，默认 3 */
        rows: {
            type: Number,
            default: 3
        }
    },
    emits: {
        "update:modelValue": (value: string) => value !== void 0,
        change: (value: string) => value !== void 0
    },
    setup(props, { emit }) {
        let text = ref(props.modelValue || "");
        let state = ref<MentionState>(emptyState());
        let owner = ref<HTMLElement | null>(null);
        let textarea = ref<HTMLTextAreaElement | null>(null);

        watch(() => props.modelValue, (value) => {
            if (value !== void 0 && value !== text.value) text.value = value;
        });

        let enabled = computed(() => state.value.open);

        let floating = useFloating({
            placement: "bottom-start",
            offset: 4,
            enabled
        });

        // 每次打开都重算一次位置，锚点始终是文本域
        watch(enabled, (open) => {
            if (!open || !textarea.value) return;
            floating.referenceRef.value = textarea.value;
            floating.update();
        });

        useDismissable({
            enabled,
            element: owner,
            onDismiss: () => {
                state.value = emptyState();
            }
        });

        // 从光标往回找触发符，遇到空白或换行就认为不在提及上下文中
        let detect = (value: string, caret: number) => {
            let head = value.slice(0, caret);
            let start = head.lastIndexOf(props.trigger);

            if (start < 0) {
                state.value = emptyState();
                return;
            }

            // 触发符前面必须是开头或空白，避免把 a@b 这种邮箱当成提及
            if (start > 0 && !/[\s(（,，]/.test(head[start - 1])) {
                state.value = emptyState();
                return;
            }

            let keyword = head.slice(start + props.trigger.length);
            if (/[\s\n]/.test(keyword)) {
                state.value = emptyState();
                return;
            }

            let options = props.options as VueMentionOption[];
            let lower = keyword.toLowerCase();
            let indexes: number[] = [];

            options.forEach((option, index) => {
                if (option.disabled) return;
                let label = (option.label || option.value).toLowerCase();
                if (!lower || label.indexOf(lower) > -1) indexes.push(index);
            });

            state.value = {
                open: indexes.length > 0,
                query: keyword,
                start,
                caret,
                indexes,
                active: indexes.length ? indexes[0] : -1
            };
        };

        let change = (value: string) => {
            text.value = value;
            emit("update:modelValue", value);
            emit("change", value);
        };

        let insert = (index: number) => {
            let options = props.options as VueMentionOption[];
            let option = options[index];
            if (!option) return;

            let current = state.value;
            let label = option.label || option.value;
            let suffix = text.value.slice(current.caret);
            let next = text.value.slice(0, current.start) + props.trigger + label + " " + suffix.replace(/^\s+/, "");
            let caret = current.start + props.trigger.length + label.length + 1;

            change(next);
            state.value = emptyState();

            let target = textarea.value;
            if (target) {
                target.focus();
                // 值已经变了，等 DOM 同步后重新定位光标
                setTimeout(() => {
                    target.setSelectionRange(caret, caret);
                }, 0);
            }
        };

        return () => {
            let children = [];

            children.push(h("ui-mention-input", { class: "ui-mention-input" }, [h("textarea", {
                ref: (element: unknown) => {
                    textarea.value = element as HTMLTextAreaElement | null;
                    floating.referenceRef.value = element as HTMLTextAreaElement | null;
                },
                class: "ui-mention-textarea",
                rows: props.rows,
                disabled: props.disabled,
                placeholder: props.placeholder,
                role: "combobox",
                "aria-autocomplete": "list",
                "aria-expanded": String(state.value.open),
                "aria-label": props.ariaLabel,
                value: text.value,
                onInput: (event: Event) => {
                    let target = event.target as HTMLTextAreaElement;
                    change(target.value);
                    detect(target.value, target.selectionStart || 0);
                },
                onClick: (event: MouseEvent) => {
                    let target = event.target as HTMLTextAreaElement;
                    detect(target.value, target.selectionStart || 0);
                },
                onKeydown: (event: KeyboardEvent) => {
                    let current = state.value;
                    if (props.disabled || !current.open) return;

                    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                        event.preventDefault();
                        let offset = current.indexes.indexOf(current.active);
                        let step = event.key === "ArrowDown" ? 1 : -1;
                        let next = offset < 0
                            ? 0
                            : (offset + step + current.indexes.length) % current.indexes.length;

                        state.value = Object.assign({}, current, { active: current.indexes[next] });
                        return;
                    }

                    if (event.key === "Enter" || event.key === "Tab") {
                        event.preventDefault();
                        insert(current.active);
                        return;
                    }

                    if (event.key === "Escape") {
                        event.preventDefault();
                        state.value = emptyState();
                    }
                },
                onBlur: () => {
                    state.value = emptyState();
                }
            })]));

            if (state.value.open) {
                let options = props.options as VueMentionOption[];

                children.push(h("ui-mention-content", {
                    ref: floating.floatingRef,
                    class: "ui-mention-content",
                    role: "listbox",
                    "aria-label": props.ariaLabel,
                    style: floating.style()
                }, state.value.indexes.map((index) => {
                    let option = options[index];

                    return h("ui-mention-item", {
                        key: option.value + "-" + index,
                        class: ["ui-mention-item", state.value.active === index ? "active" : ""],
                        role: "option",
                        "aria-selected": String(state.value.active === index),
                        "data-value": option.value,
                        onPointerdown: (event: PointerEvent) => event.preventDefault(),
                        onPointerenter: () => {
                            state.value = Object.assign({}, state.value, { active: index });
                        },
                        onClick: () => insert(index)
                    }, option.label || option.value);
                })));
            }

            return h("ui-mention", {
                ref: owner,
                class: ["ui-mention", state.value.open ? "open" : "closed", props.disabled ? "disabled" : ""],
                "data-state": state.value.open ? "open" : "closed"
            }, children);
        };
    }
});
