<template>
    <div>
        <h3>右键菜单</h3>
        <ui-context-menu v-model:open="open" :items="ITEMS" @select="last = $event">
                <div style="padding:40px;border:1px dashed #dcdfe6;border-radius:10px;text-align:center;color:#909399">
                    在这个区域点右键（或按 Shift+F10）呼出菜单
                </div>
            </ui-context-menu>
            <p>最后选择：{{ last || "（无）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiContextMenu } from '../../src/index';

const ITEMS = [
    { key: "copy", label: "复制" },
    { key: "rename", label: "重命名" },
    { key: "delete", label: "删除", danger: true }
];
let open = ref(false);
let last = ref("");
</script>
<style>
.ui-context-menu{display:block}
.ui-context-menu-content{position:fixed;z-index:1000;min-width:160px;background:#fff;border:1px solid #e4e7ed;border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,.16);padding:4px}
.ui-context-menu-item{display:block;padding:8px 10px;border-radius:6px;cursor:pointer;font-size:13px}
.ui-context-menu-item.active{background:#f0f7ff}
.ui-context-menu-item.danger{color:#f56c6c}
</style>
