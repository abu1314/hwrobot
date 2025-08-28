<template>
  <el-card>
    <div>用户名：{{ user.username }}</div>
    <div>角色：{{ user.role }}</div>
    <el-button @click="logout">退出登录</el-button>
  </el-card>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import request from '@/api/request';
import { useRouter } from 'vue-router';

const user = ref<any>({});
const router = useRouter();

function load() {
  request.get('/api/me', {
    headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }
  }).then(res => user.value = res.data.user);
}
function logout() {
  localStorage.removeItem('token');
  router.push('/login');
}
onMounted(load);
</script>
