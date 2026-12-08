<template>
    <div>
        <h3>对话框</h3>
        <button @click="open = true">打开对话框</button>
            <ui-dialog v-model:open="open" title="编辑资料" description="修改后点击保存生效">
                <p>这里是对话框正文，Esc、遮罩和右上角关闭按钮都可以关掉它。</p>
                <button @click="open = false">关闭</button>
            </ui-dialog>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiDialog } from '../../src/index';

let open = ref(false);
</script>
<style>
.ui-dialog{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center}
.ui-dialog-overlay{position:absolute;inset:0;background:rgba(0,0,0,.45)}
.ui-dialog-content{position:relative;z-index:1;width:360px;background:#fff;border-radius:12px;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.18)}
.ui-dialog-title{font-size:16px;font-weight:600;margin-bottom:8px}
.ui-dialog-description{font-size:13px;color:#909399;margin-bottom:12px}
.ui-dialog-close{position:absolute;top:14px;right:16px;cursor:pointer;color:#909399}
</style>
