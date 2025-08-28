<template>
  <el-card>
    <el-button type="primary" @click="dialogVisible = true">新增发货单</el-button>
    <el-table :data="list">
      <el-table-column prop="shipmentNo" label="发货单号"/>
      <el-table-column prop="orderId" label="订单ID"/>
      <el-table-column prop="status" label="状态"/>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button @click="edit(scope.row)">编辑</el-button>
          <el-button type="danger" @click="remove(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="dialogVisible" title="发货单信息">
      <el-form :model="form">
        <el-form-item label="订单ID"><el-input v-model="form.orderId"/></el-form-item>
        <el-form-item label="状态"><el-input v-model="form.status"/></el-form-item>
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
import { getShipments, addShipment, updateShipment, deleteShipment } from '@/api/shipment';

const list = ref([]);
const dialogVisible = ref(false);
const form = ref<any>({});

function load() {
  getShipments().then(res => list.value = res.data);
}
function save() {
  if (form.value.id) {
    updateShipment(form.value.id, form.value).then(load);
  } else {
    addShipment(form.value).then(load);
  }
  dialogVisible.value = false;
}
function edit(row: any) {
  form.value = { ...row };
  dialogVisible.value = true;
}
function remove(id: number) {
  deleteShipment(id).then(load);
}
onMounted(load);
</script>
