<template>
    <div>
        <h3>标签页</h3>
        <ui-tabs v-model="val" :items="ITEMS" ariaLabel="面板">
                <template #default="{ item }">
                    <p>{{ item.label }} 面板内容，方向键可切换标签。</p>
                </template>
            </ui-tabs>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiTabs } from '../../src/index';

const ITEMS = [
    { key: "a", label: "概览" },
    { key: "b", label: "配置" },
    { key: "c", label: "日志" }
];
let val = ref("a");
</script>
<style>
.ui-tabs{width:360px}
.ui-tabs-list{display:flex;gap:6px;border-bottom:1px solid #e4e7ed;padding-bottom:6px}
.ui-tabs-trigger{padding:6px 12px;border-radius:8px;cursor:pointer;font-size:13px;outline:0}
.ui-tabs-trigger.selected{background:#eef4ff;color:#1677ff;font-weight:600}
.ui-tabs-panel{padding:14px 4px;font-size:13px;color:#606266}
</style>
