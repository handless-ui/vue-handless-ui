<template>
    <div>
        <ui-popup v-model="val" @click="doit()">
            <div class="demo-value" @click.stop>
                你好呀！
                <button @click="val = false">关闭</button>
            </div>
        </ui-popup>
        <button @click="val = true">
            点击我试试
        </button>
    </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from "vue";
import { UiPopup } from '../../src/index';

let val = ref(false);

onMounted(() => {
    setTimeout(() => {
        val.value = true;
    }, 500);
});

let doit = () => {
    console.log("点击了popup");
};
</script>
<style>
html,body{margin:0}body{padding:28px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:#303133;background:#fff}h3{margin:0 0 16px;font-size:15px;font-weight:600}p{margin:12px 0 0;font-size:13px;color:#606266}button{padding:8px 14px;border:1px solid #dcdfe6;background:#fff;border-radius:8px;cursor:pointer;font-size:13px;margin-right:8px}button:hover{border-color:#1677ff;color:#1677ff}.ui-popup{background:rgba(15,17,21,.5)}.demo-value{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:320px;max-width:calc(100vw - 32px);padding:28px;border-radius:14px;background:#fff;color:#303133;text-align:center;box-shadow:0 24px 60px rgba(15,17,21,.24);box-sizing:border-box}.demo-value button{margin-top:16px}
</style>