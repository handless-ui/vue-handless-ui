<template>
    <div>
        <h3>提及输入</h3>
        <ui-mention v-model="val" :options="OPTIONS" :rows="4" placeholder="输入 @ 提及成员"></ui-mention>
            <p>内容：{{ val || "（空）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiMention } from '../../src/index';

const OPTIONS = [
    { value: "alice", label: "Alice" },
    { value: "bob", label: "Bob" },
    { value: "carol", label: "Carol" }
];
let val = ref("");
</script>
<style>
.ui-mention{position:relative;display:block;width:320px}
.ui-mention-textarea{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #dcdfe6;border-radius:8px;resize:vertical;outline:0;font:inherit}
.ui-mention-content{position:absolute;z-index:10;margin-top:4px;width:var(--ui-anchor-width, 100%);box-sizing:border-box;background:#fff;border:1px solid #e4e7ed;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.08);padding:4px}
.ui-mention-item{display:block;padding:8px 10px;border-radius:6px;cursor:pointer}
.ui-mention-item.active{background:#f0f7ff}
</style>
