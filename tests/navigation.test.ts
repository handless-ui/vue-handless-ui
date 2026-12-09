import { describe, it, expect, afterEach } from "vitest";
import { UiCollapsible, UiAccordion, UiTabs } from "../src/index";
import { mount, cleanup, click, key, $, $$, h } from "./helpers";

afterEach(cleanup);

describe("UiCollapsible", () => {
    it("关闭时只有触发器", async () => {
        const container = await mount(UiCollapsible, { open: false, trigger: "展开" }, { default: () => "内容" });
        expect($(container, "ui-collapsible")!.className).toContain("closed");
        expect($(container, "ui-collapsible-trigger")!.getAttribute("aria-expanded")).toBe("false");
        expect(container.querySelector("ui-collapsible-content")).toBeNull();
    });

    it("打开时渲染 region 并建立 aria-controls", async () => {
        const container = await mount(UiCollapsible, { open: true, trigger: "展开", ariaLabel: "面板" }, { default: () => "内容" });
        const trigger = $(container, "ui-collapsible-trigger")!;
        const content = $(container, "ui-collapsible-content")!;
        expect(trigger.getAttribute("aria-expanded")).toBe("true");
        expect(trigger.getAttribute("aria-controls")).toBe(content.id);
        expect(content.getAttribute("role")).toBe("region");
        expect(content.getAttribute("aria-label")).toBe("面板");
    });

    it("点击与回车都 emit update:open", async () => {
        let open: boolean | undefined;
        let toggles = 0;
        const container = await mount(UiCollapsible, {
            open: false,
            trigger: "展开",
            "onUpdate:open": (v: boolean) => { open = v; toggles += 1; }
        });
        await click($(container, "ui-collapsible-trigger"));
        expect(open).toBe(true);
        await key($(container, "ui-collapsible-trigger"), "Enter");
        expect(open).toBe(true);
        expect(toggles).toBe(2);
    });

    it("disabled 时不响应", async () => {
        let called = false;
        const container = await mount(UiCollapsible, {
            open: false, trigger: "展开", disabled: true,
            "onUpdate:open": () => (called = true)
        });
        const trigger = $(container, "ui-collapsible-trigger")!;
        expect(trigger.getAttribute("tabindex")).toBe("-1");
        await click(trigger);
        expect(called).toBe(false);
    });
});

describe("UiAccordion", () => {
    const items = [
        { key: "a", title: "第一项" },
        { key: "b", title: "第二项" },
        { key: "c", title: "禁用项", disabled: true }
    ];
    const slot = { default: (scope: any) => `内容-${scope.item.key}-${scope.open}` };

    it("输出 item / trigger / panel 结构与 ARIA", async () => {
        const container = await mount(UiAccordion, { items, modelValue: ["a"] }, slot);
        const root = $(container, "ui-accordion")!;
        expect(root.className).toContain("ui-accordion");
        const triggers = $$(container, "ui-accordion-trigger");
        expect(triggers.length).toBe(3);
        expect(triggers[0].getAttribute("aria-expanded")).toBe("true");
        expect(triggers[1].getAttribute("aria-expanded")).toBe("false");
        expect($(container, "ui-accordion-panel")!.textContent).toBe("内容-a-true");
    });

    it("单开模式点击另一项只保留一个", async () => {
        let model: string[] | undefined;
        const container = await mount(UiAccordion, {
            items, modelValue: ["a"],
            "onUpdate:modelValue": (v: string[]) => (model = v)
        }, slot);
        await click($$(container, "ui-accordion-trigger")[1]);
        expect(model).toEqual(["b"]);
    });

    it("multiple 时累加", async () => {
        let model: string[] | undefined;
        const container = await mount(UiAccordion, {
            items, modelValue: ["a"], multiple: true,
            "onUpdate:modelValue": (v: string[]) => (model = v)
        }, slot);
        await click($$(container, "ui-accordion-trigger")[1]);
        expect(model).toEqual(["a", "b"]);
    });

    it("禁用项不可展开", async () => {
        let called = false;
        const container = await mount(UiAccordion, {
            items, modelValue: [],
            "onUpdate:modelValue": () => (called = true)
        }, slot);
        await click($$(container, "ui-accordion-trigger")[2]);
        expect(called).toBe(false);
    });
});

describe("UiTabs", () => {
    const items = [
        { key: "a", label: "标签一" },
        { key: "b", label: "标签二" },
        { key: "c", label: "禁用", disabled: true }
    ];
    const slot = { default: (scope: any) => `面板-${scope.item.key}` };

    it("输出 tablist / tab / tabpanel 语义且只渲染激活面板", async () => {
        const container = await mount(UiTabs, { items, modelValue: "a", ariaLabel: "视图" }, slot);
        const list = $(container, "ui-tabs-list")!;
        expect(list.getAttribute("role")).toBe("tablist");
        expect(list.getAttribute("aria-label")).toBe("视图");
        expect($$(container, "ui-tabs-trigger")[0].getAttribute("aria-selected")).toBe("true");
        expect($$(container, "ui-tabs-panel").length).toBe(1);
        expect($(container, "ui-tabs-panel")!.textContent).toBe("面板-a");
    });

    it("点击标签 emit 新 key", async () => {
        let model: string | undefined;
        const container = await mount(UiTabs, {
            items, modelValue: "a",
            "onUpdate:modelValue": (v: string) => (model = v),
            onChange: (v: string) => (model = v)
        }, slot);
        await click($$(container, "ui-tabs-trigger")[1]);
        expect(model).toBe("b");
    });

    it("方向键在标签间移动并 emit", async () => {
        let model: string | undefined;
        const container = await mount(UiTabs, {
            items, modelValue: "a",
            "onUpdate:modelValue": (v: string) => (model = v)
        }, slot);
        const first = $$(container, "ui-tabs-trigger")[0];
        first.focus();
        await key(first, "ArrowRight");
        expect(model).toBe("b");
    });

    it("禁用标签点击无效", async () => {
        let called = false;
        const container = await mount(UiTabs, {
            items, modelValue: "a",
            "onUpdate:modelValue": () => (called = true)
        }, slot);
        await click($$(container, "ui-tabs-trigger")[2]);
        expect(called).toBe(false);
    });
});
