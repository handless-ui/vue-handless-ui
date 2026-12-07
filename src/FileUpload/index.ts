import { defineComponent, h, ref, watch } from 'vue';

export interface VueUploadFileItem {
    id?: string;
    name: string;
    size?: number;
    type?: string;
    file?: File;
}

let seed = 0;

function formatSize(size: number | undefined) {
    if (size === void 0) return "";
    if (size < 1024) return size + " B";
    if (size < 1024 * 1024) return (size / 1024).toFixed(1) + " KB";
    return (size / 1024 / 1024).toFixed(1) + " MB";
}

export default defineComponent({
    name: 'UiFileUpload',
    props: {
        /** 文件队列（v-model 绑定） */
        modelValue: {
            type: Array,
            default: () => []
        },
        /** 与原生 input 的 accept 一致 */
        accept: {
            type: String
        },
        multiple: {
            type: Boolean,
            default: false
        },
        /** 单文件体积上限（字节） */
        maxSize: {
            type: Number
        },
        /** 队列数量上限 */
        maxCount: {
            type: Number,
            default: Infinity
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
        "update:modelValue": (value: VueUploadFileItem[]) => Array.isArray(value),
        change: (value: VueUploadFileItem[]) => Array.isArray(value),
        /** 被拒绝的文件（超出体积 / 数量） */
        reject: (file: File, reason: string) => true
    },
    setup(props, { slots, emit }) {
        let items = ref<VueUploadFileItem[]>(props.modelValue ? (props.modelValue as VueUploadFileItem[]).slice() : []);
        let dragging = ref(false);
        let inputRef = ref<HTMLInputElement | null>(null);
        let depth = 0;

        watch(() => props.modelValue, (value) => {
            items.value = value ? (value as VueUploadFileItem[]).slice() : [];
        });

        let emitAll = (next: VueUploadFileItem[]) => {
            items.value = next;
            emit("update:modelValue", next.slice());
            emit("change", next.slice());
        };

        let accept = (source: File[]) => {
            let picked = props.multiple ? source : source.slice(0, 1);
            let next = items.value.slice();

            picked.forEach((file) => {
                if (next.length >= props.maxCount) {
                    emit("reject", file, "超出数量上限");
                    return;
                }

                if (props.maxSize !== void 0 && file.size > props.maxSize) {
                    emit("reject", file, "超出体积上限");
                    return;
                }

                seed += 1;
                next.push({
                    id: "file-" + seed,
                    name: file.name,
                    size: file.size,
                    type: file.type,
                    file
                });
            });

            emitAll(next);
        };

        let reset = () => {
            if (inputRef.value) inputRef.value.value = "";
        };

        let remove = (index: number) => {
            emitAll(items.value.filter((_, position) => position !== index));
        };

        let open = () => {
            if (props.disabled) return;
            if (inputRef.value) inputRef.value.click();
        };

        return () => {
            let children = [];

            children.push(h("ui-file-trigger", {
                class: ["ui-file-trigger", dragging.value ? "dragging" : ""],
                role: "button",
                tabindex: props.disabled ? -1 : 0,
                "aria-label": props.ariaLabel || "选择文件",
                "aria-disabled": props.disabled ? "true" : undefined,
                onClick: open,
                onKeydown: (event: KeyboardEvent) => {
                    if (props.disabled) return;
                    if (event.key === " " || event.key === "Enter") {
                        event.preventDefault();
                        open();
                    }
                }
            }, [
                h("ui-file-input", { class: "ui-file-input" }, [h("input", {
                    ref: inputRef,
                    type: "file",
                    accept: props.accept,
                    multiple: props.multiple,
                    disabled: props.disabled,
                    tabindex: -1,
                    "aria-hidden": "true",
                    onChange: (event: Event) => {
                        let target = event.target as HTMLInputElement;
                        let files = Array.prototype.slice.call(target.files || []) as File[];
                        if (files.length) accept(files);
                        reset();
                    }
                })]),
                h("ui-file-trigger-text", { class: "ui-file-trigger-text" },
                    slots.default
                        ? slots.default()
                        : (dragging.value ? "松开即可添加" : "点击选择文件，或把文件拖到这里"))
            ]));

            if (items.value.length) {
                children.push(h("ui-file-list", { class: "ui-file-list", role: "list" }, items.value.map((item, index) => {
                    return h("ui-file-item", {
                        key: item.id || index,
                        class: "ui-file-item",
                        role: "listitem",
                        "data-index": index,
                        "data-name": item.name
                    }, [
                        h("ui-file-name", { class: "ui-file-name" }, item.name),
                        h("ui-file-size", { class: "ui-file-size" }, formatSize(item.size)),
                        h("ui-file-remove", {
                            class: "ui-file-remove",
                            role: "button",
                            tabindex: props.disabled ? -1 : 0,
                            "aria-label": `移除 ${item.name}`,
                            "aria-disabled": props.disabled ? "true" : undefined,
                            onClick: () => {
                                if (props.disabled) return;
                                remove(index);
                            },
                            onKeydown: (event: KeyboardEvent) => {
                                if (props.disabled) return;
                                if (event.key === " " || event.key === "Enter") {
                                    event.preventDefault();
                                    remove(index);
                                }
                            }
                        }, "×")
                    ]);
                })));
            }

            return h("ui-file-upload", {
                class: ["ui-file-upload", dragging.value ? "dragging" : "idle", props.disabled ? "disabled" : ""],
                role: "group",
                "aria-label": props.ariaLabel || "文件上传",
                "aria-disabled": props.disabled ? "true" : undefined,
                "data-state": dragging.value ? "dragging" : "idle",
                "data-count": items.value.length,
                onDragenter: (event: DragEvent) => {
                    if (props.disabled) return;

                    event.preventDefault();
                    depth += 1;
                    dragging.value = true;
                },
                onDragover: (event: DragEvent) => {
                    // 不阻止默认行为的话 drop 事件不会触发
                    if (props.disabled) return;
                    event.preventDefault();
                },
                onDragleave: (event: DragEvent) => {
                    if (props.disabled) return;

                    event.preventDefault();
                    depth -= 1;
                    if (depth <= 0) {
                        depth = 0;
                        dragging.value = false;
                    }
                },
                onDrop: (event: DragEvent) => {
                    if (props.disabled) return;

                    event.preventDefault();
                    depth = 0;
                    dragging.value = false;

                    let files = Array.prototype.slice.call(event.dataTransfer ? event.dataTransfer.files : []) as File[];
                    if (files.length) accept(files);
                }
            }, children);
        };
    }
});
