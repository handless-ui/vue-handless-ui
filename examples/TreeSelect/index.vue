<template>
    <div>
        <h3>树形下拉</h3>
        <ui-tree-select v-model="val" :options="TREE" :default-expanded="['dept']" placeholder="选择部门"></ui-tree-select>
            <p>当前值：{{ val || "（空）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiTreeSelect } from '../../src/index';

const TREE = [
    {
        key: "dept",
        label: "研发部",
        children: [{ key: "fe", label: "前端组" }, { key: "be", label: "后端组" }]
    },
    { key: "ops", label: "运维部" }
];
let val = ref("");
</script>
<style>
.ui-tree-select{position:relative;display:inline-block;min-width:240px}
.ui-tree-select-trigger{display:flex;justify-content:space-between;padding:10px 12px;border:1px solid #dcdfe6;border-radius:8px;cursor:pointer}
.ui-tree-select-content{position:absolute;z-index:10;margin-top:6px;width:var(--ui-anchor-width, 100%);box-sizing:border-box;background:#fff;border:1px solid #e4e7ed;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.08);padding:6px}
.ui-tree-select-node{display:flex;align-items:center;gap:6px;padding:7px 8px;border-radius:6px;cursor:pointer;font-size:13px}
.ui-tree-select-node.selected{background:#eef4ff;color:#1677ff}
.ui-tree-select-group{padding-left:18px}
.ui-tree-select-arrow{color:#909399}
</style>
