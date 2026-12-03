<template>
    <div>
        <h3>验证码</h3>
        <ui-otp v-model="val" :length="6" ariaLabel="验证码"></ui-otp>
            <p>当前值：{{ val || "（空）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiOtp } from '../../src/index';

let val = ref("");
</script>
<style>
.ui-otp{display:flex;gap:8px}
.ui-otp-input{width:40px;height:44px;border:1px solid #dcdfe6;border-radius:8px;display:flex;align-items:center;justify-content:center}
.ui-otp-input:focus-within{border-color:#1677ff}
.ui-otp-input input{width:100%;height:100%;border:0;outline:0;text-align:center;font-size:16px;background:transparent}
.ui-otp-input.filled{border-color:#1677ff}
</style>
