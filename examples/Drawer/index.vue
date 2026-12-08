<template>
    <div>
        <h3>抽屉</h3>
        <button @click="open = true">打开抽屉</button>
            <button @click="placement = placement === 'right' ? 'left' : 'right'">切换方向</button>
            <ui-drawer v-model:open="open" :placement="placement" title="筛选条件">
                <p>抽屉从 {{ placement }} 侧滑出，Esc 与遮罩都能关闭。</p>
                <button @click="open = false">关闭</button>
            </ui-drawer>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiDrawer } from '../../src/index';

let open = ref(false);
let placement = ref<"left" | "right">("right");
</script>
<style>
.ui-drawer{position:fixed;inset:0;z-index:1000}
.ui-drawer-overlay{position:absolute;inset:0;background:rgba(0,0,0,.45)}
.ui-drawer-content{position:absolute;background:#fff;padding:24px;box-shadow:0 20px 60px rgba(0,0,0,.18);width:320px;box-sizing:border-box}
.ui-drawer[data-placement="right"] .ui-drawer-content{top:0;right:0;height:100%}
.ui-drawer[data-placement="left"] .ui-drawer-content{top:0;left:0;height:100%}
.ui-drawer-title{font-size:16px;font-weight:600;margin-bottom:12px}
</style>
