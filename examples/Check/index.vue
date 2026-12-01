<template>
    <div>
        <h3>
            喜欢吃的水果包括：
        </h3>
        <ui-check-group v-model="vals">
            <ui-check value="apple"></ui-check>苹果
            <ui-check value="strawberry"></ui-check>草莓
            <ui-check value="watermelon"></ui-check>西瓜
        </ui-check-group>
        <div>
            选择的是：{{ vals }}
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiCheckGroup, UiCheck } from '../../src/index';

let vals = ref(["apple", "watermelon"]);
</script>
<style>
html,body{margin:0}body{padding:28px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:#303133;background:#fff}h3{margin:0 0 16px;font-size:15px;font-weight:600}p{margin:12px 0 0;font-size:13px;color:#606266}button{padding:8px 14px;border:1px solid #dcdfe6;background:#fff;border-radius:8px;cursor:pointer;font-size:13px;margin-right:8px}button:hover{border-color:#1677ff;color:#1677ff}.ui-check-group{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:0}.ui-check{width:18px;height:18px;border:1.5px solid #c0c4cc;border-radius:4px;box-sizing:border-box;position:relative;display:inline-flex;cursor:pointer}.ui-check.checked{border-color:#1677ff;background:#1677ff}.ui-check.checked::after{content:"✓";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;line-height:1}
</style>