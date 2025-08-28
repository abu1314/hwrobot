<template>
  <el-card>
    <el-table :data="list">
      <el-table-column prop="id" label="质检ID"/>
      <el-table-column prop="productionTaskId" label="生产任务ID"/>
      <el-table-column prop="result" label="结果"/>
      <el-table-column prop="checkedAt" label="时间"/>
      <el-table-column prop="notes" label="备注"/>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button type="danger" @click="remove(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getQualityChecks, deleteQualityCheck } from '@/api/qualityCheck';

const list = ref([]);
function load() {
  getQualityChecks().then(res => list.value = res.data);
}
function remove(id: number) {
  deleteQualityCheck(id).then(load);
}
onMounted(load);
</script>
