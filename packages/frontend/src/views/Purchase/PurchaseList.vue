<template>
  <el-card>
    <el-button type="primary" @click="dialogVisible = true">新增采购单</el-button>
    <el-table :data="list">
      <el-table-column prop="purchaseNo" label="采购单号"/>
      <el-table-column prop="supplierId" label="供应商ID"/>
      <el-table-column prop="status" label="状态"/>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button @click="edit(scope.row)">编辑</el-button>
          <el-button type="danger" @click="remove(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="dialogVisible" title="采购单信息">
      <el-form :model="form">
        <el-form-item label="供应商ID"><el-input v-model="form.supplierId"/></el-form-item>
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
import { getPurchases, addPurchase, updatePurchase, deletePurchase } from '@/api/purchase';

const list = ref([]);
const dialogVisible = ref(false);
const form = ref<any>({});

function load() {
  getPurchases().then(res => list.value = res.data);
}
function save() {
  if (form.value.id) {
    updatePurchase(form.value.id, form.value).then(load);
  } else {
    addPurchase(form.value).then(load);
  }
  dialogVisible.value = false;
}
function edit(row: any) {
  form.value = { ...row };
  dialogVisible.value = true;
}
function remove(id: number) {
  deletePurchase(id).then(load);
}
onMounted(load);
</script>
