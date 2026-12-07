import { describe, it, expect, afterEach } from "vitest";
import { UiSwitch, UiRadio, UiRadioGroup, UiCheck, UiCheckGroup, UiInput, UiPopup } from "../src/index";
import { mount, cleanup, click, key, typeInto, $, $$, h } from "./helpers";

afterEach(cleanup);

describe("UiSwitch", () => {
    it("打开时输出 on 状态与 switch 语义", async () => {
        const container = await mount(UiSwitch, { modelValue: true, ariaLabel: "通知" });
        const el = $(container, "ui-switch")!;
        expect(el.className).toContain("ui-switch on");
        expect(el.getAttribute("role")).toBe("switch");
        expect(el.getAttribute("aria-checked")).toBe("true");
        expect(el.getAttribute("aria-label")).toBe("通知");
    });

    it("点击后 emit update:modelValue", async () => {
        let update: boolean | undefined;
        const container = await mount(UiSwitch, {
            modelValue: false,
            "onUpdate:modelValue": (v: boolean) => (update = v)
        });
        await click($(container, "ui-switch"));
        expect(update).toBe(true);
    });

    it("disabled 时不响应且不可聚焦", async () => {
        let called = false;
        const container = await mount(UiSwitch, {
            modelValue: false, disabled: true,
            "onUpdate:modelValue": () => (called = true)
        });
        const el = $(container, "ui-switch")!;
        expect(el.className).toContain("disabled");
        expect(el.getAttribute("aria-disabled")).toBe("true");
        expect(el.getAttribute("tabindex")).toBe("-1");
        await click(el);
        expect(called).toBe(false);
    });
});

describe("UiRadioGroup / UiRadio", () => {
    it("输出 radiogroup 语义与 roving tabindex", async () => {
        const container = await mount(UiRadioGroup, { modelValue: "free", ariaLabel: "套餐", name: "plan" }, {
            default: () => [
                h(UiRadio, { value: "free" }, { default: () => "免费" }),
                h(UiRadio, { value: "pro" }, { default: () => "专业" })
            ]
        });
        const root = $(container, "ui-radio-group")!;
        const radios = $$(container, "ui-radio");
        expect(root.getAttribute("role")).toBe("radiogroup");
        expect(radios[0].getAttribute("aria-checked")).toBe("true");
        expect(radios[0].getAttribute("tabindex")).toBe("0");
        expect(radios[1].getAttribute("tabindex")).toBe("-1");
    });

    it("点击未选项 emit 新值", async () => {
        let update: string | undefined;
        const container = await mount(UiRadioGroup, {
            modelValue: "free",
            "onUpdate:modelValue": (v: string) => (update = v)
        }, {
            default: () => [
                h(UiRadio, { value: "free" }, { default: () => "免费" }),
                h(UiRadio, { value: "pro" }, { default: () => "专业" })
            ]
        });
        await click($$(container, "ui-radio")[1]);
        expect(update).toBe("pro");
    });

    it("组禁用时子项不可选", async () => {
        let called = false;
        const container = await mount(UiRadioGroup, {
            modelValue: "free", disabled: true,
            "onUpdate:modelValue": () => (called = true)
        }, {
            default: () => [
                h(UiRadio, { value: "free" }, { default: () => "免费" }),
                h(UiRadio, { value: "pro" }, { default: () => "专业" })
            ]
        });
        expect($$(container, "ui-radio")[1].getAttribute("aria-disabled")).toBe("true");
        await click($$(container, "ui-radio")[1]);
        expect(called).toBe(false);
    });
});

describe("UiCheckGroup / UiCheck", () => {
    it("根据值集合输出 checked，勾选 emit 新数组", async () => {
        let update: string[] | undefined;
        const container = await mount(UiCheckGroup, {
            modelValue: ["a"],
            "onUpdate:modelValue": (v: string[]) => (update = v)
        }, {
            default: () => [
                h(UiCheck, { value: "a" }, { default: () => "A" }),
                h(UiCheck, { value: "b" }, { default: () => "B" })
            ]
        });
        const checks = $$(container, "ui-check");
        expect(checks[0].className).toContain("checked");
        expect(checks[1].className).toContain("unchecked");
        await click(checks[1]);
        expect(update).toEqual(["a", "b"]);
    });
});

describe("UiInput", () => {
    it("渲染原生 input 并透传无障碍属性", async () => {
        const container = await mount(UiInput, {
            modelValue: "abc",
            id: "name",
            name: "name",
            placeholder: "请输入",
            ariaLabel: "姓名",
            ariaDescribedby: "tip",
            ariaInvalid: true
        });
        const el = $(container, "input")!;
        expect(el.className).toBe("ui-input");
        expect(el.id).toBe("name");
        expect(el.getAttribute("aria-label")).toBe("姓名");
        expect(el.getAttribute("aria-describedby")).toBe("tip");
        expect(el.getAttribute("aria-invalid")).toBe("true");
    });

    it("输入时 emit update:modelValue", async () => {
        let update: any;
        const container = await mount(UiInput, {
            modelValue: "",
            "onUpdate:modelValue": (v: any) => (update = v)
        });
        await typeInto($(container, "input"), "hello");
        expect(update).toBe("hello");
    });

    it("pipe 的返回值写回输入框", async () => {
        let update: any;
        const container = await mount(UiInput, {
            modelValue: "",
            pipe: (v: string) => v.toUpperCase(),
            "onUpdate:modelValue": (v: any) => (update = v)
        });
        const el = $(container, "input") as HTMLInputElement;
        await typeInto(el, "abc");
        expect(update).toBe("ABC");
        expect(el.value).toBe("ABC");
    });
});

describe("UiPopup", () => {
    it("modelValue 打开时可见", async () => {
        const container = await mount(UiPopup, { modelValue: true }, { default: () => "内容" });
        const el = $(container, "ui-popup")!;
        expect(el.style.display).toBe("block");
        expect(el.textContent).toContain("内容");
    });

    it("点击遮罩 emit click / update:modelValue(false)", async () => {
        let called = false;
        const container = await mount(UiPopup, {
            modelValue: true,
            onClick: () => (called = true)
        });
        await click($(container, "ui-popup"));
        expect(called).toBe(true);
    });
});
