<template>
  <el-card>
    <div>订单号：{{ order.orderNo }}</div>
    <div>客户ID：{{ order.customerId }}</div>
    <div>车型ID：{{ order.carModelId }}</div>
    <div>总数量：{{ order.totalQty }}</div>
    <div>状态：{{ order.status }}</div>
    <el-table :data="order.items">
      <el-table-column prop="productId" label="产品ID"/>
      <el-table-column prop="quantity" label="数量"/>
      <el-table-column prop="status" label="状态"/>
    </el-table>
  </el-card>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getOrderDetail } from '@/api/order';
import { useRoute } from 'vue-router';

const route = useRoute();
const order = ref<any>({ items: [] });

function load() {
  getOrderDetail(Number(route.params.id)).then(res => order.value = res.data);
}
onMounted(load);
</script>
