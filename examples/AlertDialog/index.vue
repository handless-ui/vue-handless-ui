<template>
    <div>
        <h3>确认弹窗</h3>
        <button @click="open = true">删除数据</button>
            <ui-alert-dialog v-model:open="open" title="确认删除" description="删除后不可恢复，确定继续吗？">
                <button @click="result = '已删除'; open = false">确认删除</button>
                <button @click="result = '已取消'; open = false">取消</button>
            </ui-alert-dialog>
            <p>结果：{{ result || "（未操作）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiAlertDialog } from '../../src/index';

let open = ref(false);
let result = ref("");
</script>
<style>
.ui-alertdialog{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center}
.ui-alertdialog-overlay{position:absolute;inset:0;background:rgba(0,0,0,.45)}
.ui-alertdialog-content{position:relative;z-index:1;width:320px;background:#fff;border-radius:12px;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.18)}
.ui-alertdialog-title{font-size:16px;font-weight:600;margin-bottom:8px}
.ui-alertdialog-description{font-size:13px;color:#909399;margin-bottom:16px}
</style>
