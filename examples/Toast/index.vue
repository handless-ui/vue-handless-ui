<template>
    <div>
        <h3>轻提示</h3>
        <button @click="open = true">显示提示</button>
            <ui-toast v-model:open="open" :duration="2000" tone="success">
                保存成功，2 秒后自动消失
            </ui-toast>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiToast } from '../../src/index';

let open = ref(false);
</script>
<style>
.ui-toast-region{position:fixed;z-index:1000;top:24px;left:50%;transform:translateX(-50%)}
.ui-toast{position:relative;display:inline-flex;align-items:center;gap:12px;padding:10px 16px;border-radius:10px;background:#f0f9eb;color:#67c23a;box-shadow:0 8px 24px rgba(0,0,0,.1);font-size:13px}
.ui-toast-close{cursor:pointer;color:inherit;opacity:.7}
</style>
