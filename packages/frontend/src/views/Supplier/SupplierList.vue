<template>
  <el-card>
    <el-button type="primary" @click="dialogVisible = true">新增供应商</el-button>
    <el-table :data="list">
      <el-table-column prop="name" label="供应商名称"/>
      <el-table-column prop="contact" label="联系人"/>
      <el-table-column prop="phone" label="电话"/>
      <el-table-column prop="address" label="地址"/>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button @click="edit(scope.row)">编辑</el-button>
          <el-button type="danger" @click="remove(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="dialogVisible" title="供应商信息">
      <el-form :model="form">
        <el-form-item label="名称"><el-input v-model="form.name"/></el-form-item>
        <el-form-item label="联系人"><el-input v-model="form.contact"/></el-form-item>
        <el-form-item label="电话"><el-input v-model="form.phone"/></el-form-item>
        <el-form-item label="地址"><el-input v-model="form.address"/></el-form-item>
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
import { getSuppliers, addSupplier, updateSupplier, deleteSupplier } from '@/api/supplier';

const list = ref([]);
const dialogVisible = ref(false);
const form = ref<any>({});

function load() {
  getSuppliers().then(res => list.value = res.data);
}
function save() {
  if (form.value.id) {
    updateSupplier(form.value.id, form.value).then(load);
  } else {
    addSupplier(form.value).then(load);
  }
  dialogVisible.value = false;
}
function edit(row: any) {
  form.value = { ...row };
  dialogVisible.value = true;
}
function remove(id: number) {
  deleteSupplier(id).then(load);
}
onMounted(load);
</script>
