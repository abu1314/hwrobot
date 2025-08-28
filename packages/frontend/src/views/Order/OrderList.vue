<template>
  <el-card>
    <el-button type="primary" @click="dialogVisible = true">新增订单</el-button>
    <el-table :data="list">
      <el-table-column prop="orderNo" label="订单号"/>
      <el-table-column prop="customerId" label="客户ID"/>
      <el-table-column prop="carModelId" label="车型ID"/>
      <el-table-column prop="totalQty" label="总数量"/>
      <el-table-column prop="status" label="状态"/>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button @click="view(scope.row)">详情</el-button>
          <el-button type="danger" @click="remove(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="dialogVisible" title="订单信息">
      <el-form :model="form">
        <el-form-item label="客户ID"><el-input v-model="form.customerId"/></el-form-item>
        <el-form-item label="车型ID"><el-input v-model="form.carModelId"/></el-form-item>
        <el-form-item label="总数量"><el-input v-model="form.totalQty"/></el-form-item>
        <el-form-item label="交付日期"><el-date-picker v-model="form.deliveryDate" type="date"/></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible=false">取消</el-button>
        <el-button type="primary" @click="save">保存</el-button>
      </template>
    </el-dialog>
  </el-card>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getOrders, addOrder, updateOrder, deleteOrder } from '@/api/order';

const list = ref([]);
const dialogVisible = ref(false);
const form = ref<any>({});

function load() {
  getOrders().then(res => list.value = res.data);
}
function save() {
  if (form.value.id) {
    updateOrder(form.value.id, form.value).then(load);
  } else {
    addOrder(form.value).then(load);
  }
  dialogVisible.value = false;
}
function view(row: any) {
  // 可跳转详情页
}
function remove(id: number) {
  deleteOrder(id).then(load);
}
onMounted(load);
</script>
