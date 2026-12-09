<template>
    <div>
        <h3>虚拟列表</h3>
        <ui-virtual-list :items="ROWS" :height="260" :item-height="36">
                <template #default="{ item, index }">
                    <span style="display:block;padding:0 12px;line-height:36px;border-bottom:1px solid #f2f3f5">
                        {{ index % 2 === 0 ? "偶" : "奇" }} · {{ item }}
                    </span>
                </template>
            </ui-virtual-list>
            <p>共 500 行，实际只渲染视口附近的行。</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiVirtualList } from '../../src/index';

const ROWS = Array.from({ length: 500 }, (_, index) => "第 " + (index + 1) + " 行");
</script>
<style>
.ui-virtual-list{display:block;box-sizing:border-box;border:1px solid #e4e7ed;border-radius:10px;width:320px}
.ui-virtual-list-inner{position:relative}
</style>
