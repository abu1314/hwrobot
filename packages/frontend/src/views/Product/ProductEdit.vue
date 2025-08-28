<template>
  <el-card>
    <el-form :model="form">
      <el-form-item label="名称"><el-input v-model="form.name"/></el-form-item>
      <el-form-item label="SKU"><el-input v-model="form.sku"/></el-form-item>
      <el-form-item label="单位"><el-input v-model="form.unit"/></el-form-item>
      <el-form-item label="描述"><el-input v-model="form.description"/></el-form-item>
      <el-form-item>
        <el-button type="primary" @click="save">保存</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { addProduct, updateProduct, getProducts } from '@/api/product';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const form = ref<any>({});

onMounted(() => {
  if (route.params.id) {
    getProducts().then(res => {
      const found = res.data.find((p: any) => p.id == route.params.id);
      if (found) form.value = found;
    });
  }
});

function save() {
  if (form.value.id) {
    updateProduct(form.value.id, form.value).then(() => router.push('/products'));
  } else {
    addProduct(form.value).then(() => router.push('/products'));
  }
}
</script>
