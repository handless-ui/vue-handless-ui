<template>
    <div>
        <h3>滑块</h3>
        <ui-slider v-model="val" :min="0" :max="100" :step="10" ariaLabel="音量"></ui-slider>
            <p>当前值：{{ val }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiSlider } from '../../src/index';

let val = ref(40);
</script>
<style>
.ui-slider{position:relative;display:block;width:280px;height:28px}
.ui-slider-track{position:absolute;top:12px;left:0;right:0;height:4px;border-radius:2px;background:#e4e7ed}
.ui-slider-track::after{content:"";position:absolute;top:0;bottom:0;left:var(--ui-slider-from);right:calc(100% - var(--ui-slider-to));border-radius:2px;background:#1677ff}.ui-slider.single .ui-slider-track::after{left:0;right:calc(100% - var(--ui-slider-to))}
.ui-slider-thumb{position:absolute;top:6px;left:var(--ui-slider-from);width:16px;height:16px;margin-left:-8px;border-radius:50%;background:#fff;border:2px solid #1677ff;box-sizing:border-box;cursor:grab;outline:0}
</style>
