<template>
    <div>
        <h3>下拉菜单</h3>
        <ui-dropdown-menu v-model:open="open" :items="ITEMS" @select="last = $event">
                <template #trigger>
                    <button>操作菜单</button>
                </template>
            </ui-dropdown-menu>
            <p>最后选择：{{ last || "（无）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiDropdownMenu } from '../../src/index';

const ITEMS = [
    { key: "edit", label: "编辑" },
    { key: "copy", label: "复制链接" },
    { key: "delete", label: "删除", danger: true }
];
let open = ref(false);
let last = ref("");
</script>
<style>
.ui-dropdown{position:relative;display:inline-block}
.ui-dropdown-trigger{display:inline-block}
.ui-dropdown-content{position:absolute;z-index:10;margin-top:8px;min-width:180px;background:#fff;border:1px solid #e4e7ed;border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,.12);padding:4px}
.ui-dropdown-item{display:block;padding:8px 10px;border-radius:6px;cursor:pointer;font-size:13px}
.ui-dropdown-item.active{background:#f0f7ff}
.ui-dropdown-item.danger{color:#f56c6c}
</style>
