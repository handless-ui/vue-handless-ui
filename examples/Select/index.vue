<template>
    <div>
        <h3>下拉选择</h3>
        <ui-select v-model="val" :options="OPTIONS" placeholder="选择水果"></ui-select>
            <p>当前值：{{ val }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiSelect } from '../../src/index';

const OPTIONS = [
    { value: "apple", label: "苹果" },
    { value: "banana", label: "香蕉" },
    { value: "cherry", label: "樱桃" }
];
let val = ref("apple");
</script>
<style>
.ui-select{position:relative;display:inline-block;min-width:240px}
.ui-select-trigger{padding:10px 12px;border:1px solid #dcdfe6;border-radius:8px;cursor:pointer}
.ui-select-content{position:absolute;z-index:10;margin-top:6px;width:var(--ui-anchor-width, 100%);box-sizing:border-box;background:#fff;border:1px solid #e4e7ed;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.08);padding:4px}
.ui-select-item{display:block;padding:8px 10px;border-radius:6px;cursor:pointer}
.ui-select-item.active{background:#f0f7ff}
.ui-select-item.selected{color:#1677ff;font-weight:600}
</style>
