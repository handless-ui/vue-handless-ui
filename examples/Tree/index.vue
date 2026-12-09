<template>
    <div>
        <h3>树形选择</h3>
        <ui-tree v-model="val" :items="TREE" :default-expanded="['src']" ariaLabel="文件树"></ui-tree>
            <p>已选：{{ val.join("、") || "（空）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiTree } from '../../src/index';

const TREE = [
    {
        key: "src",
        label: "src",
        children: [
            { key: "src-a", label: "a.ts" },
            { key: "src-b", label: "b.ts" }
        ]
    },
    { key: "readme", label: "README.md" }
];
let val = ref([]);
</script>
<style>
.ui-tree{font-size:13px;width:300px}
.ui-tree-item{padding:2px 0}
.ui-tree-node{display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:6px;cursor:pointer}
.ui-tree-node.selected{background:#eef4ff;color:#1677ff}
.ui-tree-toggle{width:14px;text-align:center;color:#909399}
.ui-tree-group{padding-left:18px}
</style>
