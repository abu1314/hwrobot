<template>
  <el-card>
    <el-button type="primary" @click="dialogVisible = true">新增产品</el-button>
    <el-table :data="list">
      <el-table-column prop="name" label="产品名称"/>
      <el-table-column prop="sku" label="SKU"/>
      <el-table-column prop="unit" label="单位"/>
      <el-table-column prop="description" label="描述"/>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button @click="edit(scope.row)">编辑</el-button>
          <el-button type="danger" @click="remove(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="dialogVisible" title="产品信息">
      <el-form :model="form">
        <el-form-item label="名称"><el-input v-model="form.name"/></el-form-item>
        <el-form-item label="SKU"><el-input v-model="form.sku"/></el-form-item>
        <el-form-item label="单位"><el-input v-model="form.unit"/></el-form-item>
        <el-form-item label="描述"><el-input v-model="form.description"/></el-form-item>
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
import { getProducts, addProduct, updateProduct, deleteProduct } from '@/api/product';

const list = ref([]);
const dialogVisible = ref(false);
const form = ref<any>({});

function load() {
  getProducts().then(res => list.value = res.data);
}
function save() {
  if (form.value.id) {
    updateProduct(form.value.id, form.value).then(load);
  } else {
    addProduct(form.value).then(load);
  }
  dialogVisible.value = false;
}
function edit(row: any) {
  form.value = { ...row };
  dialogVisible.value = true;
}
function remove(id: number) {
  deleteProduct(id).then(load);
}
onMounted(load);
</script>
