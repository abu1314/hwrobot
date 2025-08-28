<template>
  <el-card>
    <el-table :data="list">
      <el-table-column prop="product.name" label="产品"/>
      <el-table-column prop="warehouse.name" label="仓库"/>
      <el-table-column prop="quantity" label="库存数量"/>
    </el-table>
  </el-card>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getStocks } from '@/api/stock';

const list = ref([]);
function load() {
  getStocks().then(res => list.value = res.data);
}
onMounted(load);
</script>
