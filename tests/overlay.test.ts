import { describe, it, expect, afterEach } from "vitest";
import { UiDialog, UiAlertDialog, UiDrawer, UiPopover, UiDropdownMenu, UiContextMenu, UiToast } from "../src/index";
import { mount, cleanup, click, key, $, $$, fire, h } from "./helpers";

afterEach(cleanup);

describe("UiDialog", () => {
    it("打开时输出 dialog 语义与标题关联", async () => {
        await mount(UiDialog, { open: true, title: "标题", description: "说明" }, { default: () => "正文" });
        const root = document.querySelector(".ui-dialog.open") as HTMLElement;
        expect(root).not.toBeNull();
        expect(root.getAttribute("role")).toBe("dialog");
        expect(root.getAttribute("aria-modal")).toBe("true");
        const title = root.querySelector(".ui-dialog-title")!;
        expect(root.getAttribute("aria-labelledby")).toBe(title.id);
        expect(document.body.textContent).toContain("正文");
    });

    it("Esc emit update:open(false)", async () => {
        let open: boolean | undefined;
        await mount(UiDialog, { open: true, "onUpdate:open": (v: boolean) => (open = v) });
        await key(document, "Escape");
        expect(open).toBe(false);
    });

    it("点击遮罩关闭，点击内容不关闭", async () => {
        let open: boolean | undefined;
        await mount(UiDialog, { open: true, "onUpdate:open": (v: boolean) => (open = v) });
        await click(document.querySelector(".ui-dialog-content"));
        expect(open).toBeUndefined();
        await click(document.querySelector(".ui-dialog-overlay"));
        expect(open).toBe(false);
    });

    it("closeOnEsc=false 时 Esc 无效", async () => {
        let called = false;
        await mount(UiDialog, {
            open: true, closeOnEsc: false,
            "onUpdate:open": () => (called = true)
        });
        await key(document, "Escape");
        expect(called).toBe(false);
    });
});

describe("UiAlertDialog", () => {
    it("Esc 与遮罩都不关闭", async () => {
        let called = false;
        await mount(UiAlertDialog, {
            open: true, title: "确认",
            "onUpdate:open": () => (called = true)
        });
        const root = document.querySelector(".ui-alertdialog") as HTMLElement;
        expect(root.getAttribute("role")).toBe("alertdialog");
        await key(document, "Escape");
        await click(document.querySelector(".ui-alertdialog-overlay"));
        expect(called).toBe(false);
    });
});

describe("UiDrawer", () => {
    it("按方向输出 data-placement 与语义", async () => {
        await mount(UiDrawer, { open: true, placement: "left", title: "设置" });
        const root = document.querySelector(".ui-drawer") as HTMLElement;
        expect(root.getAttribute("data-placement")).toBe("left");
        expect(root.getAttribute("role")).toBe("dialog");
        expect(root.getAttribute("aria-modal")).toBe("true");
    });

    it("Esc 关闭", async () => {
        let open: boolean | undefined;
        await mount(UiDrawer, {
            open: true, placement: "bottom",
            "onUpdate:open": (v: boolean) => (open = v)
        });
        await key(document, "Escape");
        expect(open).toBe(false);
    });
});

describe("UiPopover", () => {
    it("打开时渲染内容面板并带 aria-label", async () => {
        await mount(UiPopover, { open: true, ariaLabel: "气泡" }, { default: () => "内容" });
        const content = document.querySelector("ui-popover-content") as HTMLElement;
        expect(content).not.toBeNull();
        expect(content.getAttribute("aria-label")).toBe("气泡");
    });

    it("点击触发器 emit update:open", async () => {
        let open: boolean | undefined;
        await mount(UiPopover, {
            open: false,
            "onUpdate:open": (v: boolean) => (open = v)
        }, { default: () => "内容", trigger: () => "更多" });
        await click(document.querySelector("ui-popover-trigger"));
        expect(open).toBe(true);
    });
});

describe("UiDropdownMenu", () => {
    const items = [{ key: "a", label: "编辑" }, { key: "b", label: "删除", danger: true }];

    it("渲染菜单项与 menu 语义", async () => {
        await mount(UiDropdownMenu, { open: true, items, ariaLabel: "操作" }, { trigger: () => "菜单" });
        const content = document.querySelector("ui-dropdown-content") as HTMLElement;
        expect(content.getAttribute("role")).toBe("menu");
        expect(content.getAttribute("aria-label")).toBe("操作");
        const list = $$(document.body, "ui-dropdown-item");
        expect(list.length).toBe(2);
        expect(list[1].className).toContain("danger");
    });

    it("选中项 emit select 并关闭", async () => {
        let selected: string | undefined;
        let open: boolean | undefined;
        await mount(UiDropdownMenu, {
            open: true, items,
            onSelect: (k: string) => (selected = k),
            "onUpdate:open": (v: boolean) => (open = v)
        }, { trigger: () => "菜单" });
        await click($$(document.body, "ui-dropdown-item")[0]);
        expect(selected).toBe("a");
        expect(open).toBe(false);
    });
});

describe("UiContextMenu", () => {
    const items = [{ key: "copy", label: "复制" }];

    it("打开时渲染菜单内容", async () => {
        await mount(UiContextMenu, { open: true, items }, { default: () => "区域" });
        expect(document.querySelector("ui-context-menu-content")).not.toBeNull();
    });

    it("右键 emit update:open(true)", async () => {
        let open: boolean | undefined;
        const container = await mount(UiContextMenu, {
            items,
            "onUpdate:open": (v: boolean) => (open = v)
        }, { default: () => "右键区域" });
        await fire($(container, "ui-context-menu"), "contextmenu");
        expect(open).toBe(true);
    });

    it("选中项 emit select", async () => {
        let selected: string | undefined;
        await mount(UiContextMenu, {
            open: true, items,
            onSelect: (k: string) => (selected = k)
        }, { default: () => "区域" });
        await click($$(document.body, "ui-context-menu-item")[0]);
        expect(selected).toBe("copy");
    });
});

describe("UiToast", () => {
    it("渲染 region 与 toast，error 用 assertive", async () => {
        await mount(UiToast, { open: true, duration: 0, tone: "error" }, { default: () => "出错了" });
        const region = document.querySelector("ui-toast-region") as HTMLElement;
        expect(region.getAttribute("role")).toBe("status");
        expect(region.getAttribute("aria-live")).toBe("assertive");
        expect(document.querySelector("ui-toast.open")).not.toBeNull();
        expect(document.body.textContent).toContain("出错了");
    });

    it("点击关闭按钮 emit update:open(false)", async () => {
        let open: boolean | undefined;
        let closed = false;
        await mount(UiToast, {
            open: true, duration: 0,
            "onUpdate:open": (v: boolean) => (open = v),
            onClose: () => (closed = true)
        }, { default: () => "提示" });
        await click(document.querySelector("ui-toast-close"));
        expect(open).toBe(false);
        expect(closed).toBe(true);
    });

    it("showClose=false 不渲染关闭按钮", async () => {
        await mount(UiToast, { open: true, duration: 0, showClose: false }, { default: () => "提示" });
        expect(document.querySelector("ui-toast-close")).toBeNull();
    });
});
