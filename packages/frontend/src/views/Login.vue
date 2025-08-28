<template>
  <el-card class="login-card">
    <el-form :model="form" @submit.prevent="login">
      <el-form-item label="用户名"><el-input v-model="form.username"/></el-form-item>
      <el-form-item label="密码"><el-input v-model="form.password" type="password"/></el-form-item>
      <el-form-item>
        <el-button type="primary" @click="login">登录</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import request from '@/api/request';
import { useRouter } from 'vue-router';

const router = useRouter();
const form = ref({ username: '', password: '' });

function login() {
  request.post('/api/auth/login', form.value).then(res => {
    localStorage.setItem('token', res.data.token);
    router.push('/');
  });
}
</script>
<style scoped>
.login-card { max-width: 400px; margin: 100px auto; }
</style>
