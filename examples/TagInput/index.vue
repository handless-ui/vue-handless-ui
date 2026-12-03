<template>
    <div>
        <h3>标签输入</h3>
        <ui-tag-input v-model="val" :max="5" placeholder="输入后回车添加"></ui-tag-input>
            <p>标签：{{ val.join("、") || "（空）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiTagInput } from '../../src/index';

let val = ref(["React"]);
</script>
<style>
.ui-tag-input{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-width:280px;max-width:360px;padding:6px;border:1px solid #dcdfe6;border-radius:8px}
.ui-tag{display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border-radius:999px;background:#eef4ff;color:#1677ff;font-size:12px}
.ui-tag-remove{cursor:pointer;color:#1677ff}
.ui-tag-input-field{flex:1;min-width:120px}
.ui-tag-input-field input{width:100%;border:0;outline:0;font-size:13px;padding:4px}
</style>
