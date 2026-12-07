import { describe, it, expect, afterEach } from "vitest";
import {
    UiSelect, UiMultiSelect, UiCombobox, UiSlider, UiOtp, UiNumberInput,
    UiTagInput, UiRating, UiFileUpload, UiMention
} from "../src/index";
import { mount, cleanup, click, key, typeInto, fire, $, $$, h } from "./helpers";

afterEach(cleanup);

const OPTIONS = [
    { value: "a", label: "苹果" },
    { value: "b", label: "香蕉" },
    { value: "c", label: "樱桃", disabled: true }
];

describe("UiSelect", () => {
    it("关闭时 aria-expanded=false 并显示占位", async () => {
        const container = await mount(UiSelect, { options: OPTIONS, placeholder: "选一个", ariaLabel: "水果" });
        const trigger = $(container, "ui-select-trigger")!;
        expect(trigger.getAttribute("role")).toBe("combobox");
        expect(trigger.getAttribute("aria-expanded")).toBe("false");
        expect(trigger.textContent).toBe("选一个");
    });

    it("点击触发器 emit update:open，选中项 emit v-model 并收起", async () => {
        let open: boolean | undefined;
        let model: string | undefined;
        let change: string | undefined;
        const container = await mount(UiSelect, {
            open: true,
            options: OPTIONS,
            "onUpdate:open": (v: boolean) => (open = v),
            "onUpdate:modelValue": (v: string) => (model = v),
            onChange: (v: string) => (change = v)
        });
        const items = $$(container, "ui-select-item");
        expect(items.length).toBe(3);
        await click(items[1]);
        expect(model).toBe("b");
        expect(change).toBe("b");
        expect(open).toBe(false);
    });

    it("禁用项不可选", async () => {
        let called = false;
        const container = await mount(UiSelect, {
            open: true,
            options: OPTIONS,
            "onUpdate:modelValue": () => (called = true)
        });
        const disabled = $$(container, "ui-select-item")[2];
        expect(disabled.getAttribute("aria-disabled")).toBe("true");
        await click(disabled);
        expect(called).toBe(false);
    });

    it("disabled 时触发器不可聚焦", async () => {
        const container = await mount(UiSelect, { options: OPTIONS, disabled: true });
        const trigger = $(container, "ui-select-trigger")!;
        expect(trigger.getAttribute("aria-disabled")).toBe("true");
        expect(trigger.getAttribute("tabindex")).toBe("-1");
    });
});

describe("UiMultiSelect", () => {
    it("勾选后 emit 新数组且面板保持打开", async () => {
        let model: string[] | undefined;
        let open: boolean | undefined;
        const container = await mount(UiMultiSelect, {
            open: true,
            options: OPTIONS,
            modelValue: ["a"],
            "onUpdate:modelValue": (v: string[]) => (model = v),
            "onUpdate:open": (v: boolean) => (open = v)
        });
        const items = $$(container, "ui-select-item");
        expect(items[0].className).toContain("checked");
        await click(items[1]);
        expect(model).toEqual(["a", "b"]);
        expect(open).toBeUndefined();
    });
});

describe("UiCombobox", () => {
    it("输入即过滤候选", async () => {
        const container = await mount(UiCombobox, { options: OPTIONS });
        const input = $(container, "ui-combobox-input input");
        await typeInto(input, "香");
        expect($$(container, "ui-combobox-item").length).toBe(1);
        expect($(container, "ui-combobox-item")!.textContent).toContain("香蕉");
    });

    it("无结果时输出空状态", async () => {
        const container = await mount(UiCombobox, { options: OPTIONS });
        await typeInto($(container, "ui-combobox-input input"), "zzz");
        expect($(container, "ui-combobox-empty")).not.toBeNull();
    });
});

describe("UiSlider", () => {
    it("方向键按步长调整并 emit", async () => {
        let model: number | undefined;
        const container = await mount(UiSlider, {
            modelValue: 20, min: 0, max: 100, step: 10,
            "onUpdate:modelValue": (v: number) => (model = v)
        });
        const thumb = $(container, "ui-slider-thumb")!;
        expect(thumb.getAttribute("role")).toBe("slider");
        await key(thumb, "ArrowRight");
        expect(model).toBe(30);
    });

    it("End 跳到最大值", async () => {
        let model: number | undefined;
        const container = await mount(UiSlider, {
            modelValue: 50,
            "onUpdate:modelValue": (v: number) => (model = v)
        });
        await key($(container, "ui-slider-thumb"), "End");
        expect(model).toBe(100);
    });

    it("disabled 时不响应键盘", async () => {
        let called = false;
        const container = await mount(UiSlider, {
            modelValue: 50, disabled: true,
            "onUpdate:modelValue": () => (called = true)
        });
        const thumb = $(container, "ui-slider-thumb")!;
        expect(thumb.getAttribute("tabindex")).toBe("-1");
        await key(thumb, "ArrowRight");
        expect(called).toBe(false);
    });
});

describe("UiOtp", () => {
    it("按 length 渲染输入格", async () => {
        const container = await mount(UiOtp, { modelValue: "", length: 4, ariaLabel: "验证码" });
        expect($$(container, "ui-otp-input").length).toBe(4);
        expect($(container, "ui-otp")!.getAttribute("role")).toBe("group");
    });

    it("输入一位后 emit 当前验证码", async () => {
        let model: string | undefined;
        const container = await mount(UiOtp, {
            modelValue: "",
            "onUpdate:modelValue": (v: string) => (model = v),
            onChange: (v: string) => (model = v)
        });
        await typeInto($(container, "ui-otp-input input"), "1");
        expect(model).toBe("1");
    });
});

describe("UiNumberInput", () => {
    it("点击增加 / 减少按钮步进", async () => {
        let model: number | undefined;
        const container = await mount(UiNumberInput, {
            modelValue: 2,
            "onUpdate:modelValue": (v: number) => (model = v)
        });
        await click($(container, "ui-number-button.up"));
        expect(model).toBe(3);
    });

    it("受 max 限制", async () => {
        let model: number | undefined;
        const container = await mount(UiNumberInput, {
            modelValue: 10, min: 0, max: 10,
            "onUpdate:modelValue": (v: number) => (model = v)
        });
        await click($(container, "ui-number-button.up"));
        expect(model).toBe(10);
    });
});

describe("UiTagInput", () => {
    it("回车生成标签并 emit 数组", async () => {
        let model: string[] | undefined;
        const container = await mount(UiTagInput, {
            modelValue: [],
            "onUpdate:modelValue": (v: string[]) => (model = v)
        });
        const field = $(container, "ui-tag-input input")!;
        await typeInto(field, "前端");
        await key(field, "Enter");
        expect(model).toEqual(["前端"]);
    });

    it("点击删除按钮移除标签", async () => {
        let model: string[] | undefined;
        const container = await mount(UiTagInput, {
            modelValue: ["a", "b"],
            "onUpdate:modelValue": (v: string[]) => (model = v)
        });
        await click($(container, "ui-tag-remove"));
        expect(model).toEqual(["b"]);
    });
});

describe("UiRating", () => {
    it("渲染 slider 语义与星标", async () => {
        const container = await mount(UiRating, { modelValue: 3, max: 5, ariaLabel: "评分" });
        const root = $(container, "ui-rating")!;
        expect(root.getAttribute("role")).toBe("slider");
        expect(root.getAttribute("aria-valuenow")).toBe("3");
        expect($$(container, "ui-rating-star").length).toBe(5);
    });

    it("键盘调整分数", async () => {
        let model: number | undefined;
        const container = await mount(UiRating, {
            modelValue: 3,
            "onUpdate:modelValue": (v: number) => (model = v)
        });
        await key($(container, "ui-rating"), "ArrowRight");
        expect(model).toBe(4);
    });

    it("readOnly 时不可聚焦", async () => {
        const container = await mount(UiRating, { modelValue: 2, readOnly: true });
        const root = $(container, "ui-rating")!;
        expect(root.className).toContain("readonly");
        expect(root.getAttribute("tabindex")).toBe("-1");
    });
});

describe("UiFileUpload", () => {
    it("选择文件后加入队列", async () => {
        let model: any[] | undefined;
        const container = await mount(UiFileUpload, {
            modelValue: [],
            "onUpdate:modelValue": (v: any[]) => (model = v)
        });
        const input = $(container, 'input[type="file"]') as HTMLInputElement;
        const file = new File(["x"], "a.txt", { type: "text/plain" });
        Object.defineProperty(input, "files", { value: [file], configurable: true });
        await fire(input, "change");
        expect(model && model.length).toBe(1);
        expect(model && model[0].name).toBe("a.txt");
    });
});

describe("UiMention", () => {
    it("输入 @ 后出现候选面板", async () => {
        const container = await mount(UiMention, {
            modelValue: "",
            options: [{ value: "alice", label: "Alice" }, { value: "bob", label: "Bob" }]
        });
        await typeInto($(container, "ui-mention textarea"), "@a");
        expect(document.querySelector("ui-mention-item")).not.toBeNull();
        expect($$(document.body, "ui-mention-item")[0].textContent).toContain("Alice");
    });
});
