<template>
    <div>
        <h3>级联选择</h3>
        <ui-cascader v-model="val" :options="REGIONS" placeholder="选择地区" separator=" / "></ui-cascader>
            <p>已选路径：{{ val.length ? val.join(" / ") : "（空）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiCascader } from '../../src/index';

const REGIONS = [
    { value: "zj", label: "浙江", children: [{ value: "hz", label: "杭州" }, { value: "nb", label: "宁波" }] },
    { value: "js", label: "江苏", children: [{ value: "nj", label: "南京" }, { value: "sz", label: "苏州" }] }
];
let val = ref([]);
</script>
<style>
.ui-cascader{position:relative;display:inline-block;min-width:240px}
.ui-cascader-trigger{padding:10px 12px;border:1px solid #dcdfe6;border-radius:8px;cursor:pointer}
.ui-cascader-content{display:flex;position:absolute;z-index:10;margin-top:6px;background:#fff;border:1px solid #e4e7ed;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.08);padding:4px}
.ui-cascader-column{min-width:110px;max-height:240px;overflow:auto}
.ui-cascader-option{display:block;padding:8px 10px;border-radius:6px;cursor:pointer;font-size:13px}
.ui-cascader-option.selected{background:#eef4ff;color:#1677ff}
</style>
