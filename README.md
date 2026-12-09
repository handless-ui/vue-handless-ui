<p align="center">
  <img src="./docs/assets/img/home.png" alt="vue-handless-ui 文档站" width="100%">
</p>

<h1 align="center">vue-handless-ui</h1>

<p align="center">
  <b>把界面交给你，把交互交给 ui。</b><br>
  一个基于 Vue 3、不写一行默认样式的无头组件库。
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/vue-handless-ui"><img src="https://img.shields.io/npm/v/vue-handless-ui.svg" alt="Version"></a>
  <a href="https://zxl20070701.github.io/toolbox/#/npm-download?packages=vue-handless-ui&interval=7"><img src="https://img.shields.io/npm/dm/vue-handless-ui.svg" alt="Downloads"></a>
  <a href="https://github.com/handless-ui/vue-handless-ui"><img alt="GitHub stars" src="https://img.shields.io/github/stars/handless-ui/vue-handless-ui?style=social"></a>
  <img src="https://img.shields.io/badge/CSS-0%20default-42b883" alt="0 default CSS">
</p>

---

## 它是什么

`vue-handless-ui` 把「状态与交互」和「外观」彻底拆开。组件只负责前者：渲染 `ui-*` 自定义标签，把当前状态写在 `class` 上，不附带任何默认 CSS。

- 想用 Tailwind、UnoCSS、CSS Modules，或者自己的一套设计 token，都可以。
- 想换皮、换品牌、换圆角，不需要覆盖组件库的样式，因为没有样式可覆盖。

```vue
<script setup lang="ts">
import { ref } from "vue";
import { UiSwitch } from "vue-handless-ui";

const on = ref(false);
</script>

<template>
    <ui-switch v-model="on">夜间模式</ui-switch>
</template>
```

渲染结果：

```html
<ui-switch class="ui-switch off">夜间模式</ui-switch>
```

## 为什么是无头

- **零默认样式**：不注入任何 CSS，打包体积里只有逻辑。
- **状态即 class**：`on`、`checked` 等状态落在根元素，选择器短、优先级低、容易覆盖。
- **组合而非配置**：RadioGroup / CheckGroup 通过 `provide / inject` 与子项通信，符合 Vue 的组合习惯。
- **`v-model` 原生体验**：所有组件都支持双向绑定，事件命名与 Vue 生态一致。
- **TypeScript 支持**：提供类型声明，模板内属性有提示。

## 安装

```bash
npm install --save vue-handless-ui
```

## 快速上手

### 全局注册（可选）

```js
import { createApp } from "vue";
import VueHandlessUI from "vue-handless-ui";

createApp(App).use(VueHandlessUI).mount("#app");
```

### 按需导入（推荐）

```vue
<script setup lang="ts">
import { ref } from "vue";
import { UiRadioGroup, UiRadio } from "vue-handless-ui";

const value = ref("standard");
</script>

<template>
    <ui-radio-group v-model="value">
        <ui-radio value="standard">标准配送</ui-radio>
        <ui-radio value="express">加急配送</ui-radio>
    </ui-radio-group>
</template>
```

也可以直接引用单文件：

```js
import UiRadioGroup from "vue-handless-ui/src/RadioGroup";
```

## 文档

文档站包含每个组件的**可交互 demo、属性表、真实渲染结构、配套样式示例与无障碍说明**，并按访问方式自动选择运行时：本地（`file://`、`localhost`）直接用仓库里的构建产物与 `node_modules`，线上（GitHub Pages 等）自动走 CDN（unpkg，失败时依次回退 jsdelivr、npmmirror）。因此 `docs/` 可以单独发布，本地打开也不需要联网。

改文档在 `apis/`（见 [`apis/README.md`](./apis/README.md)），本地预览 `npm run docs:dev` 后打开 <http://localhost:20001/docs/>。

**入口： [`docs/index.html`](https://handless-ui.github.io/vue-handless-ui/)**

| 组件 | 文档 | 说明 |
| --- | --- | --- |
| Switch | [开关](https://handless-ui.github.io/vue-handless-ui/components/switch.html) | 两个互斥状态间切换，点击带节流 |
| RadioGroup / Radio | [单选](https://handless-ui.github.io/vue-handless-ui/components/radio.html) | 一组互斥选项，`provide / inject` 通信 |
| CheckGroup / Check | [多选](https://handless-ui.github.io/vue-handless-ui/components/check.html) | 字符串数组，选中项增减 |
| Input | [输入框](https://handless-ui.github.io/vue-handless-ui/components/input.html) | 聚焦原始值、失焦格式化、`pipe` 过滤 |
| Popup | [弹出层](https://handless-ui.github.io/vue-handless-ui/components/popup.html) | 全屏 fixed，300ms 淡入淡出 |

指南：[安装与引入](https://handless-ui.github.io/vue-handless-ui/guide/installation.html) · [样式约定](https://handless-ui.github.io/vue-handless-ui/guide/styling.html) 

<p align="center">
  <img src="./docs/assets/img/switch.png" alt="Switch 组件文档页" width="100%">
</p>

## 生态

- 同系列 React 版本：[`react-handless-ui`](https://github.com/handless-ui/react-handless-ui)
- 基于本库、自带默认主题的跨端组件库：[`OteUI`](https://github.com/handless-ui/OteUI)

## License

MIT License

Copyright (c) [zxl20070701](https://zxl20070701.github.io/notebook/home.html) 走一步，再走一步
