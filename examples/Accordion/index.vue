<template>
    <div>
        <h3>手风琴</h3>
        <ui-accordion v-model="val" :items="ITEMS">
                <template #default="{ item, open }">
                    <p>{{ open ? item.title + "：这里是展开内容" : "（收起）" }}</p>
                </template>
            </ui-accordion>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiAccordion } from '../../src/index';

const ITEMS = [
    { key: "intro", title: "组件介绍" },
    { key: "usage", title: "使用方式" },
    { key: "faq", title: "常见问题" }
];
let val = ref(["intro"]);
</script>
<style>
.ui-accordion{border:1px solid #e4e7ed;border-radius:10px;overflow:hidden;width:340px}
.ui-accordion-item + .ui-accordion-item{border-top:1px solid #f0f2f5}
.ui-accordion-trigger{padding:12px 14px;cursor:pointer;background:#fafafa;font-size:13px;outline:0}
.ui-accordion-trigger[aria-expanded="true"]{color:#1677ff}
.ui-accordion-panel{padding:14px;font-size:13px;color:#606266}
.ui-accordion-panel p{margin:0}
</style>
