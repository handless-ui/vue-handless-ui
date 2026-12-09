import { describe, it, expect, afterEach } from "vitest";
import { UiTree, UiVirtualList, UiInfiniteScroll, UiCascader, UiTreeSelect } from "../src/index";
import { mount, cleanup, click, fire, $, $$, h } from "./helpers";

afterEach(cleanup);

const TREE = [
    {
        key: "src", label: "src", children: [
            { key: "src-a", label: "a.ts" },
            { key: "src-b", label: "b.ts" }
        ]
    },
    { key: "readme", label: "README" }
];

describe("UiTree", () => {
    it("输出 tree / treeitem 语义与层级", async () => {
        const container = await mount(UiTree, { items: TREE, defaultExpanded: ["src"], ariaLabel: "文件" });
        const root = $(container, "ui-tree")!;
        expect(root.getAttribute("role")).toBe("tree");
        expect(root.getAttribute("aria-label")).toBe("文件");
        const nodes = $$(container, "ui-tree-node");
        expect(nodes[0].getAttribute("aria-level")).toBe("1");
        expect(nodes[0].getAttribute("aria-expanded")).toBe("true");
    });

    it("点击有子节点的节点只展开，不 select", async () => {
        let selected: string[] | undefined;
        const container = await mount(UiTree, {
            items: TREE,
            onSelect: (v: string[]) => (selected = v)
        });
        await click($$(container, "ui-tree-node")[0]);
        expect(selected).toBeUndefined();
        expect($(container, "ui-tree-node")!.getAttribute("aria-expanded")).toBe("true");
    });

    it("点击叶子 emit 选中 key 数组", async () => {
        let model: string[] | undefined;
        const container = await mount(UiTree, {
            items: TREE, defaultExpanded: ["src"],
            "onUpdate:modelValue": (v: string[]) => (model = v),
            onSelect: (v: string[]) => (model = v)
        });
        const leaf = $$(container, "ui-tree-node").find((el) => el.textContent!.includes("a.ts"))!;
        await click(leaf);
        expect(model).toEqual(["src-a"]);
    });
});

describe("UiVirtualList", () => {
    const items = Array.from({ length: 100 }, (_, i) => `第 ${i} 行`);

    it("只渲染视口附近的行并输出上下占位", async () => {
        const container = await mount(UiVirtualList, { items, height: 260, itemHeight: 36, overscan: 3 }, {
            default: (scope: any) => `${scope.item}`
        });
        const root = $(container, "ui-virtual-list")!;
        expect(root.getAttribute("role")).toBe("list");
        const rows = $$(container, ".ui-virtual-list-item");
        expect(rows.length).toBeLessThan(items.length);
        expect(rows.length).toBeLessThanOrEqual(Math.ceil(260 / 36) + 6 + 1);
        expect($$(container, ".ui-virtual-list-spacer").length).toBe(2);
        expect($(container, ".ui-virtual-list-inner")!.style.height).toBe(`${100 * 36}px`);
    });
});

describe("UiInfiniteScroll", () => {
    it("滚到距底部距离内触发 onLoadmore", async () => {
        let loads = 0;
        const container = await mount(UiInfiniteScroll, { onLoadmore: () => (loads += 1) }, { default: () => "列表" });
        const root = $(container, "ui-infinite-scroll")!;
        Object.defineProperty(root, "scrollHeight", { value: 1000, configurable: true });
        Object.defineProperty(root, "clientHeight", { value: 200, configurable: true });
        root.scrollTop = 800;
        await fire(root, "scroll");
        expect(loads).toBe(1);
        expect($(container, "ui-infinite-scroll-sentinel")).not.toBeNull();
    });

    it("loading 期间不重复触发", async () => {
        let loads = 0;
        const container = await mount(UiInfiniteScroll, { loading: true, onLoadmore: () => (loads += 1) });
        const root = $(container, "ui-infinite-scroll")!;
        expect(root.getAttribute("aria-busy")).toBe("true");
        Object.defineProperty(root, "scrollHeight", { value: 1000, configurable: true });
        Object.defineProperty(root, "clientHeight", { value: 200, configurable: true });
        root.scrollTop = 900;
        await fire(root, "scroll");
        expect(loads).toBe(0);
    });
});

describe("UiCascader", () => {
    const options = [
        {
            value: "zj", label: "浙江", children: [
                { value: "hz", label: "杭州" },
                { value: "nb", label: "宁波" }
            ]
        },
        { value: "js", label: "江苏" }
    ];

    it("展开后按层级渲染列", async () => {
        const container = await mount(UiCascader, { open: true, options, placeholder: "请选择地区" });
        const trigger = $(container, "ui-cascader-trigger")!;
        expect(trigger.getAttribute("role")).toBe("combobox");
        expect(trigger.getAttribute("aria-expanded")).toBe("true");
        expect(document.querySelector("ui-cascader-content")).not.toBeNull();
        expect($$(document.body, "ui-cascader-column").length).toBe(1);
        await click($$(document.body, "ui-cascader-column")[0].children[0] as HTMLElement);
        expect($$(document.body, "ui-cascader-column").length).toBe(2);
    });

    it("选中叶子 emit 完整路径并收起", async () => {
        let path: string[] | undefined;
        let open: boolean | undefined;
        await mount(UiCascader, {
            open: true,
            options,
            "onUpdate:modelValue": (v: string[]) => (path = v),
            onChange: (v: string[]) => (path = v),
            "onUpdate:open": (v: boolean) => (open = v)
        });
        await click($$(document.body, "ui-cascader-column")[0].children[0] as HTMLElement);
        const leaf = $$(document.body, "ui-cascader-column")[1].children[0] as HTMLElement;
        await click(leaf);
        expect(path).toEqual(["zj", "hz"]);
        expect(open).toBe(false);
    });

    it("空值时展示占位文案", async () => {
        const container = await mount(UiCascader, { options, placeholder: "请选择地区" });
        expect(container.textContent).toContain("请选择地区");
    });
});

describe("UiTreeSelect", () => {
    it("展开后渲染树形面板", async () => {
        await mount(UiTreeSelect, { open: true, options: TREE, defaultExpanded: ["src"] });
        const content = document.querySelector("ui-tree-select-content")!;
        expect(content.getAttribute("role")).toBe("tree");
        expect($$(document.body, "ui-tree-select-node").length).toBeGreaterThan(1);
    });

    it("点击叶子 emit key 并收起", async () => {
        let selected: string | undefined;
        let open: boolean | undefined;
        await mount(UiTreeSelect, {
            open: true, options: TREE, defaultExpanded: ["src"],
            "onUpdate:modelValue": (k: string) => (selected = k),
            onSelect: (k: string) => (selected = k),
            "onUpdate:open": (v: boolean) => (open = v)
        });
        const leaf = $$(document.body, "ui-tree-select-node").find((el) => el.textContent!.includes("a.ts"))!;
        await click(leaf);
        expect(selected).toBe("src-a");
        expect(open).toBe(false);
    });

    it("点击父节点只展开/收起", async () => {
        let selected: string | undefined;
        await mount(UiTreeSelect, {
            open: true, options: TREE,
            "onUpdate:modelValue": (k: string) => (selected = k),
            onSelect: (k: string) => (selected = k)
        });
        await click($$(document.body, "ui-tree-select-node")[0]);
        expect(selected).toBeUndefined();
        expect($$(document.body, "ui-tree-select-node")[0].getAttribute("aria-expanded")).toBe("true");
    });
});
