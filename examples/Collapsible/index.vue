<template>
    <div>
        <h3>折叠面板</h3>
        <ui-collapsible v-model:open="open" ariaLabel="说明">
                <template #trigger>
                    <span>展开更多说明</span>
                </template>
                <p>这里是折叠内容：组件只负责开合状态与 aria，样式全部由你决定。</p>
            </ui-collapsible>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiCollapsible } from '../../src/index';

let open = ref(false);
</script>
<style>
.ui-collapsible{border:1px solid #e4e7ed;border-radius:10px;overflow:hidden;width:320px}
.ui-collapsible-trigger{display:block;box-sizing:border-box;padding:12px 14px;cursor:pointer;background:#fafafa;font-size:13px;outline:0}
.ui-collapsible-trigger[aria-expanded="true"]{border-bottom:1px solid #e4e7ed}
.ui-collapsible-content{padding:14px;font-size:13px;color:#606266}
.ui-collapsible-content p{margin:0}
</style>
