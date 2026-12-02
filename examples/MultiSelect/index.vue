<template>
    <div>
        <h3>下拉多选</h3>
        <ui-multi-select v-model="val" :options="OPTIONS" placeholder="选择框架"></ui-multi-select>
            <p>已选：{{ val.join("、") || "（空）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiMultiSelect } from '../../src/index';

const OPTIONS = [
    { value: "react", label: "React" },
    { value: "vue", label: "Vue" },
    { value: "svelte", label: "Svelte" }
];
let val = ref(["react"]);
</script>
<style>
.ui-multi-select{position:relative;display:inline-block;min-width:240px}
.ui-select-trigger{padding:10px 12px;border:1px solid #dcdfe6;border-radius:8px;cursor:pointer}
.ui-select-content{position:absolute;z-index:10;margin-top:6px;width:var(--ui-anchor-width, 100%);box-sizing:border-box;background:#fff;border:1px solid #e4e7ed;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.08);padding:4px}
.ui-select-item{display:block;padding:8px 10px;border-radius:6px;cursor:pointer;display:flex;justify-content:space-between}
.ui-select-item.active{background:#f0f7ff}
.ui-select-item.checked{color:#1677ff;font-weight:600}
.ui-select-item.checked::after{content:"✓"}
</style>
