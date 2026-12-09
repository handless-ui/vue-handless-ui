<template>
    <div>
        <h3>触底加载</h3>
        <ui-infinite-scroll @loadmore="loadMore" :loading="loading" :height="260" :distance="40">
                <div v-for="row in rows" :key="row" style="padding:10px;border-bottom:1px solid #f2f3f5;font-size:13px">第 {{ row }} 项</div>
                <p v-if="loading" style="text-align:center">加载中…</p>
            </ui-infinite-scroll>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiInfiniteScroll } from '../../src/index';

let rows = ref(Array.from({ length: 20 }, (_, i) => i + 1));
let loading = ref(false);
let loadMore = () => {
    if (loading.value) return;
    loading.value = true;
    setTimeout(() => {
        rows.value = rows.value.concat(rows.value.length + 1);
        loading.value = false;
    }, 600);
};
</script>
<style>
.ui-infinite-scroll{display:block;box-sizing:border-box;width:320px;border:1px solid #e4e7ed;border-radius:10px}
.ui-infinite-scroll-sentinel{display:block;height:1px}
</style>
