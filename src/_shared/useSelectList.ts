import { computed, ref, type ComputedRef, type Ref } from "vue";
import { useFloating } from "./useFloating";
import { useDismissable } from "./useDismissable";

/**
 * 下拉类组件（Select / MultiSelect / Combobox）共用的列表逻辑：
 * 开关态、当前高亮项、键盘导航、外部点击关闭、浮层定位、ARIA 关联。
 *
 * 选中之后做什么由调用方决定，这里只管「高亮哪一项」和「什么时候触发选中」。
 */
export interface SelectItemData {
    value: string;
    label?: string;
    disabled?: boolean;
}

export interface SelectListOptions {
    open: Ref<boolean>;
    disabled: Ref<boolean>;
    items: Ref<SelectItemData[]>;
    onOpenChange: (open: boolean) => void;
    onActivate: (item: SelectItemData) => void;
}

let seed = 0;

export function useSelectList(options: SelectListOptions) {
    let { open, disabled, items, onOpenChange, onActivate } = options;

    seed += 1;
    let listId = "ui-select-list-" + seed;

    let rootRef = ref<HTMLElement | null>(null) as Ref<HTMLElement | null>;
    let activeIndex = ref(-1);

    let enabled = computed(() => open.value && !disabled.value);

    let floating = useFloating({
        placement: "bottom-start",
        offset: 4,
        enabled
    });

    useDismissable({
        enabled: open,
        element: rootRef,
        onDismiss: () => onOpenChange(false)
    });

    // 可选项（跳过禁用项）的下标集合，方向键只在里面游走
    let enabledIndexes = computed(() => items.value
        .map((item, index) => (item.disabled ? -1 : index))
        .filter((index) => index > -1));

    let move = (step: 1 | -1) => {
        let list = enabledIndexes.value;
        if (!list.length) {
            activeIndex.value = -1;
            return;
        }

        let current = list.indexOf(activeIndex.value);
        let next = current < 0
            ? (step === 1 ? 0 : list.length - 1)
            : (current + step + list.length) % list.length;

        activeIndex.value = list[next];
    };

    let edge = (where: "first" | "last") => {
        let list = enabledIndexes.value;
        if (!list.length) {
            activeIndex.value = -1;
            return;
        }
        activeIndex.value = where === "first" ? list[0] : list[list.length - 1];
    };

    let activate = (index: number) => {
        let item = items.value[index];
        if (!item || item.disabled) return;
        onActivate(item);
    };

    // 打开时默认高亮第一个可选项；关闭时清空高亮
    let resetActive = () => {
        let list = enabledIndexes.value;
        activeIndex.value = open.value ? (list.length ? list[0] : -1) : -1;
    };

    let onTriggerKeyDown = (event: KeyboardEvent) => {
        if (disabled.value) return;

        switch (event.key) {
            case "ArrowDown":
                event.preventDefault();
                if (!open.value) onOpenChange(true);
                else move(1);
                break;
            case "ArrowUp":
                event.preventDefault();
                if (!open.value) onOpenChange(true);
                else move(-1);
                break;
            case "Home":
                if (!open.value) return;
                event.preventDefault();
                edge("first");
                break;
            case "End":
                if (!open.value) return;
                event.preventDefault();
                edge("last");
                break;
            case "Enter":
                if (!open.value) {
                    event.preventDefault();
                    onOpenChange(true);
                    break;
                }
                event.preventDefault();
                if (activeIndex.value > -1) activate(activeIndex.value);
                break;
            case " ":
                if (!open.value) {
                    event.preventDefault();
                    onOpenChange(true);
                }
                break;
            case "Escape":
                if (!open.value) return;
                onOpenChange(false);
                break;
            case "Tab":
                if (open.value) onOpenChange(false);
                break;
            default:
                break;
        }
    };

    let itemId = (index: number) => listId + "-item-" + index;

    let activeDescendant: ComputedRef<string | undefined> = computed(
        () => (open.value && activeIndex.value > -1 ? itemId(activeIndex.value) : undefined)
    );

    return {
        rootRef,
        triggerRef: floating.referenceRef,
        contentRef: floating.floatingRef,
        style: floating.style,
        placement: computed(() => floating.state.placement),
        update: floating.update,
        listId,
        itemId,
        activeDescendant,
        activeIndex,
        resetActive,
        onTriggerKeyDown,
        activate
    };
}
