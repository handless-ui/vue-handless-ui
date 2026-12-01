<template>
    <div>
        <h3>
            最喜欢吃的水果：
        </h3>
        <ui-radio-group v-model="val">
            <ui-radio value="apple"></ui-radio>苹果
            <ui-radio value="strawberry"></ui-radio>草莓
            <ui-radio value="watermelon"></ui-radio>西瓜
        </ui-radio-group>
        <div>
            选择的是：{{ val }}
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiRadioGroup, UiRadio } from '../../src/index';

let val = ref("apple");
</script>
<style>
html,body{margin:0}body{padding:28px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:#303133;background:#fff}h3{margin:0 0 16px;font-size:15px;font-weight:600}p{margin:12px 0 0;font-size:13px;color:#606266}button{padding:8px 14px;border:1px solid #dcdfe6;background:#fff;border-radius:8px;cursor:pointer;font-size:13px;margin-right:8px}button:hover{border-color:#1677ff;color:#1677ff}.ui-radio-group{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:0}.ui-radio{width:18px;height:18px;border:1.5px solid #c0c4cc;border-radius:50%;box-sizing:border-box;position:relative;display:inline-flex;cursor:pointer}.ui-radio.checked{border-color:#1677ff}.ui-radio.checked::after{content:"";position:absolute;inset:3px;border-radius:50%;background:#1677ff}
</style>