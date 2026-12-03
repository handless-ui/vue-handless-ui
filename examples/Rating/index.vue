<template>
    <div>
        <h3>评分</h3>
        <ui-rating v-model="val" :max="5" ariaLabel="评分"></ui-rating>
            <p>当前值：{{ val }} 分</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiRating } from '../../src/index';

let val = ref(3);
</script>
<style>
.ui-rating{display:inline-flex;gap:4px;cursor:pointer;outline:0}
.ui-rating-star{width:24px;height:24px;position:relative;display:inline-block;font-size:22px;line-height:24px}.ui-rating-star::before{content:"★";position:absolute;inset:0;text-align:center;color:#dcdfe6}
.ui-rating-star.filled::before,.ui-rating-star.full::before{color:#f7ba2a}
.ui-rating-star.half::before{color:#e6a23c}
</style>
