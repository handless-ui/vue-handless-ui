import { onUnmounted, ref, watch, type Ref } from "vue";

/**
 * 让「关闭」晚一步发生：元素先留在 DOM 里播完退出动画，再真正卸载。
 *
 * 只负责「什么时候还在」，样式和动画时长交给消费者的 CSS。
 */
export interface PresenceOptions {
    /** 退出动画的兜底时长（毫秒），动画没触发 transitionend 时按它收尾 */
    duration?: number;
}

export function usePresence(open: Ref<boolean>, options: PresenceOptions = {}) {
    let { duration = 300 } = options;
    let present = ref(Boolean(open.value));
    let timer: number | null = null;

    let clear = () => {
        if (timer !== null) {
            window.clearTimeout(timer);
            timer = null;
        }
    };

    watch(open, (value) => {
        clear();
        if (value) {
            present.value = true;
            return;
        }
        if (!present.value) return;
        timer = window.setTimeout(() => {
            present.value = false;
            timer = null;
        }, duration);
    });

    onUnmounted(clear);

    let onTransitionEnd = (event: TransitionEvent) => {
        if (open.value) return;
        // 忽略子元素冒泡上来的动画
        if (event.target !== event.currentTarget) return;
        present.value = false;
    };

    return { present, onTransitionEnd };
}
