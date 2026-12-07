/**
 * Vue 组件测试辅助：createApp 挂载到 jsdom，统一 nextTick / 事件派发 / 清理。
 */
import { createApp, h, nextTick, type App } from "vue";

type Mounted = { app: App; container: HTMLElement };
const mounted: Mounted[] = [];

export { h };

export async function mount(component: any, props: Record<string, any> = {}, slots?: Record<string, any>) {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const app = createApp({ render: () => h(component, props, slots) });
    app.mount(container);
    await nextTick();
    mounted.push({ app, container });
    return container;
}

export function cleanup() {
    while (mounted.length) {
        const entry = mounted.pop()!;
        entry.app.unmount();
        entry.container.remove();
    }
    document.body.innerHTML = "";
}

export async function click(el: Element | null | undefined) {
    if (!el) throw new Error("click: element not found");
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    await nextTick();
}

export async function key(el: Element | Document | null | undefined, name: string) {
    if (!el) throw new Error("key: element not found");
    el.dispatchEvent(new KeyboardEvent("keydown", { key: name, bubbles: true, cancelable: true }));
    await nextTick();
}

export async function typeInto(el: Element | null | undefined, value: string) {
    if (!el) throw new Error("typeInto: element not found");
    const input = el as HTMLInputElement | HTMLTextAreaElement;
    input.value = value;
    if (typeof input.setSelectionRange === "function") input.setSelectionRange(value.length, value.length);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await nextTick();
}

export async function fire(el: Element | null | undefined, type: string) {
    if (!el) throw new Error("fire: element not found");
    el.dispatchEvent(new Event(type, { bubbles: true }));
    await nextTick();
}

export function $(container: ParentNode, selector: string): HTMLElement | null {
    return container.querySelector(selector) as HTMLElement | null;
}

export function $$(container: ParentNode, selector: string): HTMLElement[] {
    return Array.from(container.querySelectorAll(selector)) as HTMLElement[];
}
