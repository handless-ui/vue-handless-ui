<template>
    <div>
        <h3>可输入下拉</h3>
        <ui-combobox v-model="val" :options="OPTIONS" placeholder="输入城市名搜索"></ui-combobox>
            <p>当前值：{{ val || "（空）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiCombobox } from '../../src/index';

const OPTIONS = ["北京", "上海", "广州", "深圳", "杭州", "南京"].map((v) => ({ value: v, label: v }));
let val = ref("");
</script>
<style>
.ui-combobox{position:relative;display:inline-block;min-width:240px}
.ui-combobox-input{padding:10px 12px;border:1px solid #dcdfe6;border-radius:8px;display:block}
.ui-combobox-input input{width:100%;border:0;outline:0;font-size:13px}
.ui-combobox-content{position:absolute;z-index:10;margin-top:6px;margin-left:-12px;width:calc(var(--ui-anchor-width, 218px) + 24px);box-sizing:border-box;background:#fff;border:1px solid #e4e7ed;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.08);padding:4px}
.ui-combobox-item{display:block;padding:8px 10px;border-radius:6px;cursor:pointer}
.ui-combobox-item.active{background:#f0f7ff}
.ui-combobox-item.selected{color:#1677ff;font-weight:600}
.ui-combobox-empty{padding:10px;color:#909399;font-size:12px}
</style>
