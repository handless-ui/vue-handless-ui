<template>
    <div>
        <h3>数字输入</h3>
        <ui-number-input v-model="val" :min="0" :max="10"></ui-number-input>
            <p>当前值：{{ val }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiNumberInput } from '../../src/index';

let val = ref(3);
</script>
<style>
.ui-number{display:inline-flex;align-items:center;height:38px;border:1px solid #dcdfe6;border-radius:8px;overflow:hidden}
.ui-number-stepper{display:flex;flex-direction:row}.ui-number-button{width:32px;height:36px;display:flex;align-items:center;justify-content:center;cursor:pointer;background:#fafafa;user-select:none;position:relative}
.ui-number-button.up::after{content:"+"}
.ui-number-button.down::after{content:"−"}
.ui-number-input{display:flex;align-items:center;width:70px;height:36px;border:0;border-left:1px solid #ebeef5;border-right:1px solid #ebeef5;outline:0;text-align:center;font-size:13px;background:#fff;box-sizing:border-box}.ui-number-input input{width:100%;height:100%;border:0;outline:0;background:transparent;text-align:center;font-family:inherit;font-size:13px;color:#303133;box-sizing:border-box}
</style>
