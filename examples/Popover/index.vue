<template>
    <div>
        <h3>气泡浮层</h3>
        <ui-popover v-model:open="open" ariaLabel="帮助">
                <template #trigger>
                    <button>点我打开气泡</button>
                </template>
                <p>这里是气泡内容，点外部或按 Esc 关闭。</p>
            </ui-popover>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiPopover } from '../../src/index';

let open = ref(false);
</script>
<style>
.ui-popover{position:relative;display:inline-block}
.ui-popover-trigger{display:inline-block}
.ui-popover-content{position:absolute;z-index:10;margin-top:8px;width:240px;background:#fff;border:1px solid #e4e7ed;border-radius:10px;padding:12px;box-shadow:0 12px 32px rgba(0,0,0,.12);font-size:13px}
</style>
