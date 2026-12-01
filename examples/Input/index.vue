<template>
    <div>
        输入框只能输入数字：
        <ui-input :format="formatFun" :pipe="pipeFun" v-model="val1"></ui-input>{{ val1 }}
        <button @click="changeVal(1314)">修改值 1314</button>
        <button @click="changeVal('newvalue')">修改值 'newvalue'</button>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiInput } from '../../src/index';

let formatFun = (input: any) => {
    return input;
};

let pipeFun = (newInput: any, oldInput: any) => {
    if (!newInput) return newInput;
    return /^\d+$/.test(newInput) ? newInput : oldInput
};

let val1 = ref(520);
// let val1 = ref(520);
let changeVal = (val: any) => {
    val1.value = val;
}
</script>
<style>
html,body{margin:0}body{padding:28px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:#303133;background:#fff}h3{margin:0 0 16px;font-size:15px;font-weight:600}p{margin:12px 0 0;font-size:13px;color:#606266}button{padding:8px 14px;border:1px solid #dcdfe6;background:#fff;border-radius:8px;cursor:pointer;font-size:13px;margin-right:8px}button:hover{border-color:#1677ff;color:#1677ff}ui-input{display:inline-block;margin:0 8px}.ui-input{display:inline-block;margin:0 8px;width:260px;padding:9px 12px;border:1px solid #dcdfe6;border-radius:8px;outline:0;font:inherit;font-size:13px;box-sizing:border-box}.ui-input:focus{border-color:#1677ff;box-shadow:0 0 0 3px rgba(22,119,255,.12)}
</style>