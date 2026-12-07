<template>
    <div>
        <h3>文件上传</h3>
        <ui-file-upload v-model="files" multiple :max-size="5 * 1024 * 1024">
                选择文件
            </ui-file-upload>
            <p>队列：{{ files.length ? files.map((item) => item.name).join("、") : "（空）" }}</p>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { UiFileUpload } from '../../src/index';

let files = ref([]);
</script>
<style>
.ui-file-upload{display:inline-block}.ui-file-input{display:none}
.ui-file-trigger{display:inline-flex;align-items:center;padding:9px 14px;border:1px dashed #c0c4cc;border-radius:8px;cursor:pointer;color:#606266}
.ui-file-list{margin-top:10px;display:flex;flex-direction:column;gap:6px}
.ui-file-item{display:flex;align-items:center;gap:10px;font-size:12px;padding:6px 10px;border:1px solid #ebeef5;border-radius:6px;background:#fafafa}
.ui-file-remove{cursor:pointer;color:#f56c6c}
</style>
